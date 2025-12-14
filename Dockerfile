FROM oven/bun
WORKDIR /untangled
COPY package.json .
COPY bun.lock* .
COPY tsconfig.json .
RUN bun install
COPY acl.json .
COPY src/ src/
ENV ENV=dev
ARG VERSION
ENV VERSION=${VERSION}
ENTRYPOINT [ "bun", "./src/index.ts" ]
