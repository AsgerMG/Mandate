# Proposal 15: a route through an intermediary names the desk, not the board (drafted by the autopilot, 9 Dec 2026; NOT applied)

Drafted in the 14:00 UTC window, from two critic passes the same day. For the owner's session to decide.

## The property
When the money reaches the client through an intermediary (a house bank for a promotional loan, a lessor or confidi
for a guarantee), the person to talk to sits at the level that handles that kind of application. On the
intermediary's side that is the desk that files it. On the issuer's side it is the product or advisory unit that
answers applicants. When the issuer publishes no unit holder, the brief says so and names the unit or advisory
line. It does not fall back to the top of the institution. A management-board member is a contact only when the
ticket or the policy question is board-sized (a bespoke deal, a mandate change), and the brief says why.

Test: does the named person's level match what the client is asking for? A EUR 5-25M standard product filed by a
bank is decided below board level. If the only named person on such a route is a board member, the route's contact
is wrong.

This is next to proposal 11 (drill to the owning unit, applied 7 Dec). Proposal 11 covers a unit that exists in the
chart and was skipped. This one covers what happens when the chart shows no unit for the product: today the brain
climbs to the board instead of naming the desk.

## The cases and the evidence
- **train_cleantech_se_de, ap-20261209-1400:** "KfW loan: Bank relationship manager; escalation: Melanie Kehr, KfW
  board, 2026-11-18 [c40]" on page one. Judge must_18 PARTLY: "The KfW escalation goes to a board member (top by
  default)". Weakest move: "The KfW board escalation is also at the wrong level."
  Critic: `mandate/eval/critic/train_cleantech_se_de_ap-20261209-1400.md` fault 2.
- **robotics_deployment_it, ap-20261209-0815:** judge must_18 PARTLY: "KfW has no unit, only a board member"; "KfW
  falls back to a board member". The same run named MIMIT policy, not the operator (Mediocredito Centrale), for
  the guarantee fund: the intermediary/operator desk is missing there too. Critic:
  `mandate/eval/critic/robotics_deployment_it_ap-20261209-0815.md` fault 2.

## Where it would go (for the owner's session to decide)
One sentence in funding-routes.md next to the owning-unit rule (4e2), and one line in the write-brief "Who to talk
to" test: "on a route through an intermediary, the first row is the intermediary's desk; the issuer's row is its
product or advisory unit; a board member only with a stated reason". No word lists, no institution patches.

## Decide on
The next train_cleantech_se_de and robotics_deployment_it runs: is any KfW (or other promotional-bank) contact on page
one a board member without a stated reason?
