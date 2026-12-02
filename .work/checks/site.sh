#!/usr/bin/env bash
# Promise 2: the VitePress site installs from its lockfile and builds, with every page of the docs map.
set -eu
cd "$(git rev-parse --show-toplevel)/docs"
pnpm install --frozen-lockfile --silent
pnpm run build
node tools/docs.mjs built .vitepress/dist
