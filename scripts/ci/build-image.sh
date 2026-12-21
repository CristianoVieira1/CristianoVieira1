#!/bin/sh
set -eu
: "${CI_REGISTRY:?}"
: "${CI_REGISTRY_USER:?}"
: "${CI_REGISTRY_PASSWORD:?}"
: "${CI_REGISTRY_IMAGE:?}"
: "${CI_COMMIT_SHA:?}"
image_ref="$CI_REGISTRY_IMAGE:$CI_COMMIT_SHA"
printf '%s' "$CI_REGISTRY_PASSWORD" | docker login "$CI_REGISTRY" -u "$CI_REGISTRY_USER" --password-stdin >/dev/null
docker buildx build --pull --output "type=registry,name=$image_ref" .
printf 'PORTFOLIO_IMAGE=%s\n' "$image_ref" > build.env
