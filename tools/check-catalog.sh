#!/bin/sh
# 2.0 D9: the docs name only tools the catalog has, and the two generated blocks are current.
# Run from the repo root with the agent package installed: npx theprototype-agent (2.0 or later).
set -e
pages=$(find docs -name '*.md' ! -name upgrade-to-2-0.md ! -name whats-new.md)
npx theprototype-agent catalog blocks docs --check
# shellcheck disable=SC2086
npx theprototype-agent catalog scan $pages --allow catalog-names-allow.txt
