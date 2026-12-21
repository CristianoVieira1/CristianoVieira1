FROM public.ecr.aws/docker/library/nginx:stable-alpine
COPY dist/ /usr/share/nginx/html/
COPY docker/default.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 CMD wget -qO- http://127.0.0.1/health >/dev/null || exit 1
