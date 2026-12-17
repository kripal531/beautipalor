FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=5192 BEAUTIPALOR_DATA=/data/live.json SALON_DEMO=0
COPY package.json salon.mjs server.mjs ./
COPY public ./public
COPY automation ./automation
RUN mkdir -p /data && chown node:node /data
USER node
VOLUME /data
EXPOSE 5192
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:5192/healthz || exit 1
CMD ["node", "server.mjs"]
