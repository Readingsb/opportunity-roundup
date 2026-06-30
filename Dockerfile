# Static hosting for Opportunity Roundup, served by Caddy.
# Railway builds this Dockerfile and injects $PORT.
FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY index.html /srv/index.html
COPY apps-script /srv/apps-script
