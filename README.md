# Cristiano Borges — Portfólio

Site de Cristiano Borges Vieira, desenvolvedor React Native. Publicado em [cristianoborges.dev](https://cristianoborges.dev).

## Desenvolvimento

```bash
npm install
npm run dev
```

O build de produção é `npm run build`. A pasta gerada é `dist/`.

## Publicação

O deploy é o mesmo do portfólio anterior: GitLab CI, imagem Docker e Docker Swarm.

Remote:

```bash
git remote add gitlab git@gitlab.com:jobtto/portfolio.git
git push -u gitlab HEAD:main
```

O pipeline (`.gitlab-ci.yml`) roda no runner `apareca-group`. Na branch padrão ele instala, gera o `dist/`, publica a imagem no registry do GitLab e atualiza o stack `cristiano-portfolio-prod`. O Nginx entrega o site como SPA e redireciona `www` e HTTP para `https://cristianoborges.dev`.
