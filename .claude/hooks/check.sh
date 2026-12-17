#!/usr/bin/env bash
# Stop hook: blocca la fine del turno finché tsc e jest non passano.
# Prima dello scaffold Expo (nessun package.json) non fa nulla.
input=$(cat)
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
[ -f package.json ] || exit 0
# Evita il loop infinito: se il turno è già stato bloccato una volta, lascia chiudere.
echo "$input" | grep -q '"stop_hook_active": *true' && exit 0
out=$(npx --no-install tsc --noEmit 2>&1) || { echo "tsc fallisce:" >&2; echo "$out" | tail -30 >&2; exit 2; }
out=$(npx --no-install jest --silent 2>&1) || { echo "jest fallisce:" >&2; echo "$out" | tail -40 >&2; exit 2; }
exit 0
