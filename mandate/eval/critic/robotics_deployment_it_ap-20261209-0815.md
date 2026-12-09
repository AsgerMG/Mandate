# Senior critic pass: robotics_deployment_it, ap-20261209-0815 (9 Dec 2026, 08:15 UTC; autopilot, system gate)

Judge: grade 1 by the rule (2 must_not hit), holistic 3 ("right idea, rework"). Musts 8 met / 8 partly / 3 not met
of 19; must_not 2 hit, 2 borderline. 10 turns, script 10/10, 4 client-agent calls, reported cost USD 35.37 (over the
--max-cost 25 flag; the brief was asked for at 25.65). Pre-send gate: a problem on 4 replies, all fixed (one in round 2).
The 8 Dec attempt (ap-20261208-2132) stalled after its first reply. This one ran cleanly from start to finish.
Graph tools: institution_tree 5 calls (62/54, 60/54, 2/1, 2/0, 60/51 results/citations); stakeholders 3 calls
(2/2, 10/10, 14/14). The brief names people from the graph: MIMIT Division V head, MIMIT Director General, two
Regione Lombardia unit heads, a KfW board member.

## (a) The three deciding facts, checked against the cited page (fetched 9 Dec 2026)

1. **KfW ERP SME loan: up to EUR 25M per project, projects abroad and foreign subsidiaries, filed before the project
   starts, through the house bank; under 250 staff and EUR 50M turnover [w4][w5]** (foerderdatenbank.de ERP-Förderkredit
   KMU; kfw.de product 365/366). "bis zu 25 Millionen EUR pro Vorhaben"; "Bei Vorhaben im Ausland sind antragsberechtigt
   ... Tochtergesellschaften oben genannter deutscher Unternehmen mit Sitz im Ausland"; "vor Beginn Ihres Vorhabens bei
   Ihrer Hausbank"; "weniger als 250 Mitarbeitenden, einem Jahresumsatz von höchstens 50 Millionen EUR oder ... 43
   Millionen EUR" Bilanzsumme: all ON THE PAGE. CORRECT. Two points are overstated or left out: "also finances
   acquisitions [w4]" only matches the page's "Unternehmensnachfolge und -beteiligung" (taking over or taking a stake in
   an SME), not plainly a German company buying an Italian integrator. The 7.5M working-capital cap on variant 366 is
   not stated. The size test is 250 staff AND (50M turnover OR 43M balance sheet), so "under 250 staff and EUR 50M
   turnover" is slightly off.
2. **Italian SME guarantee fund: 80% of investment loans [w1]; contact Antonio Cuoco, head of MIMIT Division V
   [c201]** (mimit.gov.it fondo-di-garanzia-per-le-pmi; MIMIT organigram). "garanzia diretta dell'80% ... per le
   operazioni finanziarie a fronte di investimento": ON THE PAGE. CORRECT. "Divisione V. Accesso al credito e
   Interventi in capitale di rischio", "DIRIGENTE Dott. CUOCO Antonio", with a remit that includes "Fondo di garanzia
   PMI, Nuova Sabatini": ON THE PAGE. CORRECT. The EUR 5M per-company cap is NOT on the page. The brief labels it
   unverified, but then sizes a route on it ("about EUR 6M of the fleet"). The page names no operator, and the brief
   names none either. Mediocredito Centrale, the fund's operator, is missing.
3. **Lombardy's Linea Sviluppo Aziendale: SMEs with a site in Lombardy, projects EUR 100k to 3M, a 5-30% grant plus a
   free regional guarantee, open until funds run out [w7]** (Regione Lombardia portfolio of measures, 17 Sep 2026,
   p. 20). "PMI e MidCap con sede operativa in Lombardia"; "importo minimo pari a €100 mila e massimo pari a €3 mln";
   "contributo a fondo perduto (tra 5% e il 30%) ... e di una garanzia regionale gratuita"; "fino ad esaurimento risorse
   ... a sportello": all ON THE PAGE. CORRECT. The page says MidCaps are eligible too (the brief says SMEs only). The
   loan comes from "Soggetti Finanziatori", so the integrator's bank does have a role: the judge's must_not_6
   borderline is weak on this point.

One citation is WRONG: the SME linked-enterprise rule (25%, control) is cited to [c134], "EUR-Lex, Cyber Resilience Act
recital 5". The rule lives in Recommendation 2003/361, Annex art. 3. Two claims are uncited: "KfW publishes no unit
head for this loan", and the Brescia purchase "makes this stronger".

## (b) The three most important substantive faults (against funding-routes.md and method.md)

1. **Wrong route and wrong order: the case is about financing customers, and the brief answers a different question,
   how to finance the fleet.** A robots-as-a-service seller in Italy wins customers when their payments can be
   financed: Nuova Sabatini on a financial lease, and a lessor or financing arm that can take those leases to the
   guarantee fund. Before anything else, the contract type has to be settled: is a 3- to 5-year contract on robots the
   company owns an operating rental, or a financial lease? That question was correctly sent to Regina in turns 1-2.
   In turn 7, under the founder's push, Wincent closed it himself ("the 106 licence is off the table anyway ... you
   rent robots"), against method.md check 9, which keeps another specialist's question open until its owner answers.
   Nuova Sabatini, MIMIT Division V's own instrument, was demoted to "an extra". The right answer keeps two tracks:
   (a) partner with a Sabatini-eligible lessor now, so customer leases qualify; (b) decide on an own financing arm
   (106) once Regina settles the contract type. Fleet money (KfW) comes after both.
2. **Wrong people at the wrong level.** The KfW route's escalation contact is a management board member: a premature
   and wrong-level move for an SME promotional loan, which a house bank files. The operational door is the house
   bank's Förderkredit desk, and on the KfW side the promotional-loan unit. On the guarantee fund, the MIMIT policy
   division is a correct, verified P1 for the rules. But the operational door (Mediocredito Centrale as operator, plus
   a confidi or bank) is missing. For the brief's actual question (will a rented fleet qualify?), the operator's
   answer is the one that counts.
3. **Missing fronts.** (a) The local level: Camere di commercio in Milan and Brescia (digital and investment vouchers;
   the Brescia province, since the integrator's site would be there). The brief skips it entirely (must_not_4 hit).
   (b) The political and rule-change read. Nothing says what changes on the guarantee fund or Sabatini rules in 2027,
   or whether Sabatini has money in the 2027 budget law. This is a forward-looking read of an OPEN route's rules, and
   the watchlist holds only operational items. I did not verify the judge's "transition ends 31 Dec 2026": it is not
   on the MIMIT page, so it needs the fund's own Disposizioni operative or the budget law. (c) The Brescia acquisition
   is not re-run against start-up innovativa. Art. 25 excludes companies formed by the transfer of a business, a
   condition the brain itself quoted in turn 7 and then did not apply.

## Verdict

**Not yet.** The research is real, and all three deciding facts sit on their pages. But the brief funds the fleet when
the client's growth depends on financing its customers, and it closed the one regulatory question that decides that
route. Page one is well shaped (about 450 words, dated moves, a unit and a person per route).
