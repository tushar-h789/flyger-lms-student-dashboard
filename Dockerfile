FROM cgr.dev/chainguard/wolfi-base:latest AS bun_wolfi_base


RUN \
    apk update --no-cache ;\
    apk upgrade --no-cache ;\
    apk add --no-cache bun ;\
    bun -v

FROM bun_wolfi_base AS bun_wolfi_build

WORKDIR /app

COPY . .

RUN \
    bun install ;\
    bun run build


FROM bun_wolfi_base AS bun_wolfi_run

RUN \
    addgroup --system --gid 1001 nobin ;\
    adduser --system --uid 1001 nobin

WORKDIR /app

# Copy the standalone output from the builder stage
COPY --from=bun_wolfi_build /app/.next/standalone ./
# Copy public assets and the static build
COPY --from=bun_wolfi_build /app/public ./public
COPY --from=bun_wolfi_build /app/.next/static ./.next/static

RUN chown -R nobin:nobin .
USER nobin
EXPOSE 3000

CMD [ "sh", "-c", "bun server.js" ]
