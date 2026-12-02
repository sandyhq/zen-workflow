#!/usr/bin/env bash
# Promise 5: each fluency exercise's check fails on the sample project as handed out and passes on its solution.
set -eu
cd "$(git rev-parse --show-toplevel)"
node docs/tools/docs.mjs exercises
