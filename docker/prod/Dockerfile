# Production image: release binary + built assets on a slim Debian runtime.
# Build: docker build -f docker/prod/Dockerfile -t secret-manager .

FROM node:24-bookworm-slim AS assets
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY vite.config.ts tsconfig.json ./
COPY resources ./resources
COPY lang ./lang
COPY public ./public
RUN npm run build

FROM rust:1.100.1-bookworm AS chef
RUN cargo install cargo-chef --version 0.1.78 --locked
WORKDIR /app

FROM chef AS planner
COPY rust-toolchain.toml Cargo.toml Cargo.lock build.rs ./
COPY tools ./tools
COPY src ./src
COPY database ./database
RUN cargo chef prepare --recipe-path recipe.json

# Dependencies build in their own layer, which the CI layer cache keeps until Cargo.lock changes.
FROM chef AS binary
COPY rust-toolchain.toml ./
COPY --from=planner /app/recipe.json ./
RUN cargo chef cook --release --locked --bin secret-manager --recipe-path recipe.json
COPY Cargo.toml Cargo.lock build.rs ./
COPY tools ./tools
COPY src ./src
COPY database ./database
RUN cargo build --release --locked --bin secret-manager \
    && cp target/release/secret-manager /usr/local/bin/secret-manager

FROM debian:bookworm-slim AS runtime
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates curl tini \
    && rm -rf /var/lib/apt/lists/* \
    && useradd --system --uid 10001 --home-dir /app app
WORKDIR /app
COPY --from=binary /usr/local/bin/secret-manager /usr/local/bin/secret-manager
COPY --from=assets /app/public ./public
COPY resources/views ./resources/views
COPY lang ./lang
COPY docker/prod/entrypoint.sh /usr/local/bin/entrypoint
RUN mkdir -p storage/logs storage/app && chown -R app:app storage

ENV APP_ENV=production \
    APP_DEBUG=false \
    APP_BASE_PATH=/app \
    SERVER_HOST=0.0.0.0 \
    SERVER_PORT=8000 \
    LOG_CHANNEL=stderr

USER app
EXPOSE 8000
HEALTHCHECK --interval=15s --timeout=3s --start-period=20s CMD curl -fsS http://127.0.0.1:8000/up || exit 1
ENTRYPOINT ["/usr/bin/tini", "--", "entrypoint"]
CMD ["secret-manager"]
