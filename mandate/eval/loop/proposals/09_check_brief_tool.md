# Proposal 9: the pre-send test as code (check_brief), not an instruction

Both 6 Dec examples broke the written pre-send test of proposal 8 (page one 517 and 490 words; Italy, the UK and
the French region unworked). Instructions the brain does not follow are replaced by a tool it must pass:
`check_brief` {text, kind: turn|brief, fronts} (web/lib/mandate/agent/briefcheck.ts, tests): page one over 450
words, a missing section, moves without a date, a named front with no row (the Route cell names the country) and
no parked line, no regional body, an unchecked 'by function' row, more than two 'unverified' on page one, a turn's
prose over 250 words. Run on the two 6 Dec briefs it flags exactly the faults the critic pass found.
Decide on: the uk_scaleup re-run (Mon 7 Dec) and the deeptech_fr re-run.

## Re-test (6 Dec, one reply, resumed UK session)
Asked to run check_brief and fix, the brain called it three times and returned a brief with every front covered
(Italy and the UK parked with reasons and named contacts), the deciding facts fetched and cited (Innovation Fund
deadline 22 April 2027; the difficulty test from the regulation; the coal-region districts in law), the CINEA
department head named, and 'by function' rows saying the charts were checked. Not yet shown: that it runs the
check unprompted. So the check is now ALSO a gate in the system: conversation.py runs check_brief on every reply
and, on problems, hands them back once for the corrected reply (as CI before a merge; the product does the same).
