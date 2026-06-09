#!/bin/sh
set -e

export NGINX_API_PROXY_TARGET="${NGINX_API_PROXY_TARGET:-http://backend:8080}"

envsubst '${NGINX_API_PROXY_TARGET}' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf

exec "$@"
