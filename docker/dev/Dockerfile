# Development image: Rust toolchain + Node, source bind-mounted at /app.
FROM rust:1.100.1-bookworm

ARG UID=1000
ARG GID=1000

COPY --from=node:24-bookworm-slim /usr/local/bin/node /usr/local/bin/node
COPY --from=node:24-bookworm-slim /usr/local/lib/node_modules /usr/local/lib/node_modules

RUN ln -s ../lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
    && ln -s ../lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx \
    && rustup component add clippy rustfmt \
    && apt-get update \
    && apt-get install -y --no-install-recommends postgresql-client \
    && rm -rf /var/lib/apt/lists/* \
    && groupadd --gid "$GID" app \
    && useradd --uid "$UID" --gid "$GID" --create-home app \
    && mkdir -p /cargo /app/target /app/node_modules \
    && chown -R app:app /cargo /app

ENV CARGO_HOME=/cargo \
    PATH=/usr/local/cargo/bin:/cargo/bin:$PATH \
    CARGO_TERM_COLOR=always

USER app
WORKDIR /app

ENTRYPOINT ["/app/docker/dev/entrypoint.sh"]
CMD ["npm", "run", "dev"]
