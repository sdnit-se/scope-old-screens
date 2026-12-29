#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
at=${SCOPE_AT:-$(cat scope.commit)}
if [ "$(git -C .scope rev-parse HEAD 2> /dev/null)" != "$(git ls-remote https://github.com/sdnit-se/scope.git "$at" 2> /dev/null | cut -f1 | grep . || echo "$at")" ]; then
  rm -rf .scope; git init -q .scope
  git -C .scope fetch -q --depth 1 --filter=blob:none https://github.com/sdnit-se/scope.git "$at"
  git -C .scope sparse-checkout set server screens/part cloud
  git -C .scope checkout -q FETCH_HEAD
fi
bun install --frozen-lockfile
bun run packages
case ${1:-} in
  types) bun run typecheck ;;
  build) bun run lint; bun run typecheck; bun run build ;;
  tests) bun run test ${2:+--shard="$2"} ;;
  packages) bun run test:packages ;;
  "") bun run lint; bun run typecheck; bun run build; bun run test; bun run test:packages ;;
  *) echo "It is: ./check.sh [types | build | tests N/M | packages]" >&2; exit 1 ;;
esac
