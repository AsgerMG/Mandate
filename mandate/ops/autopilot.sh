#!/usr/bin/env bash
# The milestone autopilot (owner, 4 Dec 2026: "scheduled + daily digest"). launchd runs this every 5 hours
# (~/Library/LaunchAgents/com.mandate.autopilot.plist); it runs ONE window of mandate/ops/autopilot.md in its
# own worktree, headless, on the Claude subscription, and logs to ~/Mandate-backups/autopilot/.
#   bash mandate/ops/autopilot.sh            # one window now
#   bash mandate/ops/autopilot.sh --dry      # print what it would run, run nothing
# Stop it: launchctl unload ~/Library/LaunchAgents/com.mandate.autopilot.plist
set -uo pipefail
WT="$HOME/Mandate/.claude/worktrees/autopilot"
LOGDIR="$HOME/Mandate-backups/autopilot"
LOCK="$LOGDIR/.lock"
mkdir -p "$LOGDIR"
# a case run takes 20-40 min and runs as a background shell: wait for it (7-8 Dec: the default 10-minute ceiling
# killed both night windows mid-run)
export CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS=0
export PATH="/opt/homebrew/opt/node@22/bin:/opt/homebrew/bin:/usr/local/bin:/Library/Frameworks/Python.framework/Versions/3.11/bin:$PATH"
# a second window never starts while one runs (a stale lock older than 4 hours is cleared)
if [ -d "$LOCK" ] && [ -z "$(find "$LOCK" -maxdepth 0 -mmin +240 2>/dev/null)" ]; then
  echo "$(date -u +%FT%TZ) skipped: a window is running" >> "$LOGDIR/autopilot.log"; exit 0
fi
rm -rf "$LOCK"; mkdir "$LOCK"; trap 'rm -rf "$LOCK"' EXIT
[ -d "$WT" ] || { echo "$(date -u +%FT%TZ) no worktree $WT: bash scripts/agent-worktree.sh autopilot" >> "$LOGDIR/autopilot.log"; exit 1; }
cd "$WT" || exit 1
PROMPT="$(cat "$WT/mandate/ops/autopilot.md")"
if [ "${1:-}" = "--dry" ]; then echo "would run: claude -p <autopilot.md> --permission-mode auto in $WT"; exit 0; fi
LOG="$LOGDIR/$(date -u +%Y%m%d-%H%M).log"
caffeinate -i claude -p "$PROMPT" --permission-mode auto --output-format text > "$LOG" 2>&1
echo "$(date -u +%FT%TZ) exit $? $(tail -1 "$LOG" | cut -c1-200)" >> "$LOGDIR/autopilot.log"
