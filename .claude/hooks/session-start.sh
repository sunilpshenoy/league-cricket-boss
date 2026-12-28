#!/bin/bash
set -uo pipefail

cd "$CLAUDE_PROJECT_DIR"

echo "== League Cricket Boss: session-start verification =="

if ! command -v node >/dev/null 2>&1; then
  echo "FAIL  node is not available in this environment"
  exit 0
fi
echo "node: $(node --version)"

status=0

echo ""
echo "-- Syntax check (production HTML bundles) --"
if ! node tools/check_syntax.js; then
  status=1
fi

for t in "test_engine.js" "test_build.js" "test_auction_distribution.js" "test_sp_prematch_cancel.js" "test_sp_chase.js" "test_sp_bowlers.js" "test_sp_simall.js" "test_sp_recap.js" "test_sp_auction_save.js" "test_sp_playoff_tie.js" "test_sp_champions_league.js" "test_mp_auction.js" "test_roster27.js"; do
  echo ""
  echo "-- $t --"
  if node "tools/$t"; then
    echo "PASS  $t"
  else
    echo "FAIL  $t"
    status=1
  fi
done

echo ""
echo "(Full playthroughs in a real browser: cd tools/e2e && npm install && node run.js)"

echo ""
if [ "$status" -eq 0 ]; then
  echo "== All checks passed =="
else
  echo "== One or more checks FAILED — see above before trusting any 'it's fixed' claim =="
fi

exit 0
