# Senior critic pass: robotics_deployment_it, ap-20261210-1400 (10 Dec 2026, 14:00 UTC; autopilot, system gate)

**Judge verdict.** Grade 1 by the rule (2 must_not hit), holistic 3 ("rework before sending"). That is the same grade as the 9 Dec run (ap-20261209-0815).
- Musts: 7 met, 8 partly and 4 not met, of 19.
- Must_not: 2 hit (the financing arm / Art. 106 was parked rather than sequenced; the local level was skipped) and 1 borderline (reply length).

**Run.** 9 turns, script 10/10, 4 client-agent calls, reported cost USD 28.12. The brief was asked for at 21.83 of the 25 budget. The pre-send gate flagged 6 replies and all were fixed (turn 1 needed 2 rounds).

**The graph tools were not used: the database dropped out.** The whole run made 5 tool calls: match_status x2 (2 results, 27 citations; 2 results, 11 citations) and check_brief x3. There were no `stakeholders` and no `institution_tree` calls. From turn 3 the brain wrote "I couldn't open our internal database this turn". So the brief names nobody ("by role; names not pulled this session"), and its precedents line reads "I couldn't run the search". The 9 Dec run reached the graph and named the MIMIT Division V head (Antonio Cuoco). That loss is the main reason must_18 fell to not met.

**Verdict: not yet.** The facts are right, but the brief answers the wrong question and names no one.

## (a) The three deciding facts, checked against the cited page (fetched 10 Dec 2026)

1. **Nuova Sabatini terms [w5]** (mimit.gov.it Nuova Sabatini page, last updated 16 Nov 2026). The brief says: EUR 20k to 4m, at most 5 years, a 3.575% notional subsidy for 4.0 goods, State guarantee cover up to 80%.
   - On the page, all of it: "tra 20.000 euro e 4 milioni di euro"; "durata non superiore a 5 anni"; "3,575% per gli investimenti 4.0"; "fino all'80% dell'ammontare del finanziamento".
   - **CORRECT.**
   - The process steps are mostly on the page (bank or intermediary, then the ministry reserves the funds, then the subsidy is claimed "previo pagamento a saldo"). The step "the bank asks for the guarantee" is not on the page.
   - The board's "Sabatini operations get priority" at the guarantee fund is not on this page.
   - The brief leaves out two things the page does say: the 2026 budget law refinanced Sabatini with EUR 650m for 2026-27, and an interministerial decree is pending. Both belong on the watchlist (must_8).

2. **Rental companies can use Sabatini for equipment they rent out, if it is booked as fixed assets; all goods of a programme sit at one local unit [w2]** (MIMIT Sabatini FAQ).
   - FAQ 6.15 is on the page: a company whose primary or secondary activity is "noleggio senza operatore" "può beneficiare dell'agevolazione", provided the goods are reclassified under B.II.2/B.II.3.
   - FAQ 1.9 is on the page: "una sola unità locale ... presso cui devono essere ubicati tutti i beni".
   - **CORRECT.**
   - One point is overstated: "the integrator may need renting out equipment added to its registered activities [w2]". The FAQ sets no registration condition. The phrase "primaria o secondaria" appears only in the question.
   - The brief rightly flags robots at customer sites as untested. Nothing on the page addresses it.

3. **Lombardy guarantee top-up [w3]** (Regione Lombardia, Fondo di Garanzia Lombardia, notice of 19 Oct 2026). The brief says Finlombarda manages it through a confidi, combined cover is capped at 80%, and the call is due mid-February 2027.
   - Manager and confidi are on the page: "SOGGETTO GESTORE: Finlombarda S.p.A."; applicants are confidi.
   - The 80% cap is on the page for Linea 1A: FCG plus regional reinsurance "non può superare l'80%".
   - **Mostly CORRECT.**
   - **"Call due mid-February 2027" is NOT on the page.** The page says the implementing notice comes "entro 120 giorni dalla data della deliberazione" (19 Oct 2026). Mid-February is the brain's own arithmetic, stated as a fact with a citation.
   - The page says applications open only with that notice. The brief puts it as "call due", without saying applications are not yet open.
   - No unit or person is named on the page, so the "head of the guarantee line" contact is unsourced.

**Other citations.**
- The EUR 5m-per-company guarantee cap rests on an Assolombarda guide [w6], not on the fund's Disposizioni operative (the judge flagged this too).
- The startup-innovativa master's-degree criterion is uncited.

## (b) The three most important substantive faults (against funding-routes.md and method.md)

1. **The wrong question was answered, for the second run running.** The case turns on letting the founder's Italian customers finance the robots (Sabatini on a financial lease as a sales argument), and on whether the company needs its own financing arm (Art. 106) for that. Two things happen instead:
   - The brief recasts the problem as "you are the borrower" and parks "customers financing the robots" with one uncited line ("moves your cost onto them").
   - It closes Art. 106 by judgement ("you don't need Art. 106 if the contracts are set up right"; "Don't apply to the Bank of Italy"). At the same time it sends the contract terms to Regina.

   That is the same fault as 9 Dec. It breaks method.md check 9: another specialist's open question stays open until its owner answers, and is sequenced. It is not closed by a recommendation. The right shape has two tracks:
   - Partner with a Sabatini lessor so customer leases qualify now.
   - Decide on a 106 arm once Regina rules on the contract type, with the Bank of Italy timeline researched.

2. **No one is named, and the doors stop at the role.** Every contact is a function: "relationship manager", "head of unit", "head of the guarantee line". The database outage explains part of this, but not all of it:
   - The MIMIT organigram is public. The brain fetched other MIMIT pages live in this run and could have read the Sabatini unit head from it, as the 9 Dec run did.
   - Mediocredito Centrale, which runs the guarantee fund, is still missing.

   The brief does say "names not pulled this session". It does not tell the reader this came from a tool failure rather than a finding. A senior practitioner would not send a page one with no name on it. This is the fourth case with this miss (with agritech, cleantech and fintech), so it is evidence for proposals 11 and 15, not a new pattern.

3. **Missing fronts, and a deadline stated as fact.**
   - There is no local level at all (must_not_4): no Camere di commercio for Milan or Brescia (digital and investment vouchers).
   - The watchlist misses the 2026 Sabatini refinancing, the pending decree and the 2027 guarantee fund reform.
   - The Lombardy "call due mid-February 2027" is derived, not published, yet it drives the timing on page one.
   - There is no cost or time per option (must_14).
   - Page one runs about 500 words, over the 450 limit.

## What moved since 9 Dec

**Better:**
- The regional narrowing is now grounded in each region's S3 priority (Lombardy and Emilia-Romagna lead, Lazio for sales only).
- The Brescia acquisition is re-run cleanly.
- Every fact checked is on its page.

**Worse:** no names, and no precedents, because the database dropped out from turn 3.

**Unchanged:** the core fault. Customer financing and Art. 106 are closed instead of sequenced.
