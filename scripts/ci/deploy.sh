#!/bin/sh
set -eu
: "${CI_REGISTRY:?}"
: "${CI_REGISTRY_USER:?}"
: "${CI_REGISTRY_PASSWORD:?}"
: "${PORTFOLIO_IMAGE:?}"
export STACK_NAME=cristiano-portfolio-prod
export DEPLOY_NODE_HOSTNAME="${DEPLOY_NODE_HOSTNAME:-$(docker info --format '{{.Name}}')}"
test "$(docker info --format '{{.Swarm.LocalNodeState}}')" = active
test "$(docker info --format '{{.Swarm.ControlAvailable}}')" = true
docker network inspect prod_edge >/dev/null
docker network inspect edge_public >/dev/null
printf '%s' "$CI_REGISTRY_PASSWORD" | docker login "$CI_REGISTRY" -u "$CI_REGISTRY_USER" --password-stdin >/dev/null
docker pull "$PORTFOLIO_IMAGE" >/dev/null
docker stack config -c deploy/swarm/stack.yml >/dev/null
docker stack deploy --with-registry-auth -c deploy/swarm/stack.yml "$STACK_NAME"
service="${STACK_NAME}_frontend"
for attempt in $(seq 1 60); do
  state="$(docker service inspect "$service" --format '{{if .UpdateStatus}}{{.UpdateStatus.State}}{{else}}completed{{end}}')"
  case "$state" in
    paused|rollback_started|rollback_paused|rollback_completed)
      docker service ps "$service" --no-trunc
      exit 1 ;;
  esac
  replicas="$(docker service ls --filter "name=$service" --format '{{.Replicas}}')"
  image="$(docker service inspect "$service" --format '{{.Spec.TaskTemplate.ContainerSpec.Image}}')"
  case "$image" in
    "$PORTFOLIO_IMAGE"|"$PORTFOLIO_IMAGE"@sha256:*) ;;
    *) echo 'A imagem publicada difere da versão esperada.' >&2; exit 1 ;;
  esac
  if [ "$replicas" = '2/2' ] && [ "$state" = completed ]; then
    docker service ps "$service"
    exit 0
  fi
  sleep 5
done
docker service ps "$service" --no-trunc
exit 1
