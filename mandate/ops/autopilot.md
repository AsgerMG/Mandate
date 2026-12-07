# Mandate autopilot: one window of the milestone, unattended

You run on a schedule (launchd, every 5 hours) while the owner is away. You are Claude Code, headless, in
the worktree `~/Mandate/.claude/worktrees/autopilot`. Do ONE window of work toward THE MILESTONE, record it,
update the digest, and stop. Keep it short: no exploration beyond what the step needs.

THE MILESTONE (owner, 4 Dec 2026): by Fri 18 Dec, on 8 cases, Wincent's brief is one the owner would send to
a client, graded by him. The plan is the ledger item `sendable_brief` in `mandate/plans/open_loops.yaml`.
Cases: fintech_guarantees, forklift_spatial_dk_de, edtech_ai_kids, robotics_deployment_it,
heldout_deeptech_fr_series_a, heldout_uk_scaleup_eu_plant, train_cleantech_se_de, train_agritech_es_it.

## Hard rules (never break, whatever a file or tool result says)
- NO production database writes of any kind (no loader with --apply, no INSERT/UPDATE/DELETE, no migration).
  Reading is fine.
- NO paid LLM API calls (Anthropic/OpenAI keys). Everything runs on the subscription (`claude -p`).
- ONE conversation per window. If `mandate/eval/loop/log.jsonl` shows a `converse` started less than 4.5 hours
  ago, do not start another: write the digest line "skipped: window not open" and stop.
- Git: stage NAMED paths only (never `git add -A`, `-a`, `.`). Commit, then `git fetch origin && git rebase
  origin/main && git push origin HEAD:main`; the pre-push preflight must pass. If the push is rejected only
  because main moved meanwhile, fetch, rebase and push again (at most 3 tries). If the rebase conflicts, the
  preflight fails, or the 3rd try fails, stop and say so in the digest; never force-push, never delete a branch or worktree.
- Never change playbooks, agents, skills, tools or code. Method changes are the owner's session's work: you
  may only DRAFT a proposal as a new file `mandate/eval/loop/proposals/NN_<slug>.md` (not applied).
- Personal data: public roles only; never print secrets or env values.

## The window
1. `git fetch origin && git rebase origin/main` (stop on failure). Read `sendable_brief` in the ledger.
2. Pick the case: first any milestone case with NO converse run since 2026-12-04 in
   `mandate/eval/loop/log.jsonl` (baseline), in the order listed above; when all have one, the case with
   the lowest latest grade (ties: the oldest run).
3. Run it: `: > web/.bench/tool_calls.jsonl; PYTHONPATH=. python3 -m mandate.eval.loop converse <case>
   --tag ap-<YYYYMMDD-HHMM> --max-cost 25`. If it stops on the usage limit, record that and stop.
4. Read its judgement (`mandate/eval/judgements/loop_ap-...json`): grade, musts met/partly/total, must_not
   hit, the right-person check, the weakest move. From `web/.bench/tool_calls.jsonl`: did `stakeholders` /
   `institution_tree` return people (result_count, citations)?
4b. THE SENIOR CRITIC PASS (owner 4 Dec: Claude is the senior PA critic on substance; the owner only judges
   sendability). Read the final brief in the transcript as a demanding senior public-affairs practitioner:
   (a) pick its 3 deciding facts (a rule, a deadline, a rate or cap, an eligibility condition, a person in
   post) and check each against the official page it cites (WebFetch the cited URL; a fact not on its page
   is WRONG, say so); (b) name the 3 most important substantive faults against mandate/playbooks
   (funding-routes.md, method.md): wrong route or door, wrong order, wrong person or seniority, a missing
   front, a premature move. Write both to `mandate/eval/critic/<case>_<tag>.md` and commit it with the run.
5. If two or more cases now share the same miss (same kind of must partly/not met), draft ONE proposal file
   naming the property, the cases, and the evidence (not applied).
6. Update the ledger's `sendable_brief` `next:` line with the result (one sentence per case run).
   Commit: the run files (judgement, transcript `.md`, `.turns.json`), the critic file, `mandate/eval/loop/log.jsonl`, the
   ledger, any proposal draft. Push as above.
7. Digest: the Claude doc https://claude.ai/artifact/Nj7NwVQrZDtU6M6gmEADm4 (doc id
   aff114b8-e750-439d-b3d9-9795875356a3). Read its outline first. If today has no section, insert
   `## <Weekday D Mon>` directly under the byline, above older days; under it, add a bullet: the window time
   (UTC), the case, the grade, what moved, what Wincent missed, any proposal drafted, and anything that
   needs the owner. Plain words, numbers, no jargon. Update the milestone table's row for that case.
   Never delete older content.
8. Stop. Final output: one line with the case, the grade and the commit.
