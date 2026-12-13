# Proposal 17 (DRAFT, not applied): a stack of public money is checked against its cumulation rule before it is recommended

Drafted by the autopilot, 13 Dec 2026 14:xx UTC. Owner's session decides; nothing here is applied.

## The property

When a brief puts two or more public instruments on the same project or the same loan (grant + loan, national + regional
guarantee, guarantee + export cover), it states the rule that governs the combination, read on its page: the combined
cover or intensity ceiling, whether the same costs may be covered twice, and the channel each one comes through.
A stack whose combination rule was not read is not a recommendation; it is a task (proposal 12), and page one does not
present it as the plan.

**Test:** for every route the brief layers on another, there is a cited sentence saying how they combine (the cap, and
whether they can sit on the same operation). If the instruments' pages give a ceiling, the brief's numbers respect it.

## Evidence (three cases, same miss)

- **robotics_deployment_it, ap-20261213-1400:** the brief stacks the Fondo di Garanzia Lombardia as a "second layer" on a
  bank loan already guaranteed 80% by the national SME Fund, and sends the client to the Region for it. The decree it
  cites (DGR XII/6951) says "la quota complessiva di rischio coperta da garanzie pubbliche sulla medesima operazione non
  può superare l'80%" and that the aid goes "per il tramite del Confidi". The brain had the page and quoted it, but not
  this line. Critic: `mandate/eval/critic/robotics_deployment_it_ap-20261213-1400.md`.
- **forklift_spatial_dk_de, ap-20261207-1417:** the stacking of the two public lines is left "unverified" though the
  GBER / de minimis cumulation rule is readable. Critic: `mandate/eval/critic/forklift_spatial_dk_de_ap-20261207-1417.md`.
- **train_cleantech_se_de, ap-20261209-1400:** "The stack is named, not built": grant, KfW loan and Series B listed,
  but not which cost each carries. Critic: `mandate/eval/critic/train_cleantech_se_de_ap-20261209-1400.md`.

## Where it would land (owner's session)

`mandate/playbooks/funding-routes.md` (the funding stack section) and the brief's pre-send test (`check_brief`): a layered
route with no combination sentence is flagged like an uncited fact. No word list; the check is the property above.
