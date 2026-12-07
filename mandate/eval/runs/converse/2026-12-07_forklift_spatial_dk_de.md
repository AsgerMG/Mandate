# Simulated conversation: forklift_spatial_dk_de

Case: `mandate/eval/scenarios/forklift_spatial_dk_de.yaml`. Brain: Wincent. Playbooks at 0ce0991f5f. 2026-12-07T14:17:53+00:00. 7 turns (script 12/12; stopped: wrapped_up; client agent called 0x).
Leave-one-out case library: 3 entries left out (forklift_mispriced_market_velocity, forklift_regulatory_flag_to_regina, forklift_risk_not_to_customer).

## Turn 1: the founder (opener, script)

> We sell forklift safety sensors. We pay everything upfront, get paid at go-live, and it kills our cash. We're also raising. Can the state help?

## Turn 1: Wincent

Probably yes, in two places (judgement). Your cash problem is risk that lenders misprice: you pay for each installation upfront and wait for go-live, and banks price that badly. Public guarantees and state-backed working-capital lending exist for this kind of gap (judgement). The raise opens a second door: public money that matches a round or lends alongside it, relying on your investors' checks (judgement). Three facts decide what fits:

1. **Where are you incorporated, and where do you have entities with staff?** The state bank, guarantee scheme and regional support depend on where your companies and people are, not your customers.
2. **The round: how much, who leads, when does it close?** Matching schemes usually want the application in before the money arrives. A close within weeks changes the order of moves.
3. **Your cash cycle and banks:** a typical project's value, months from paying out to go-live, projects a year, and each entity's bank. Guarantees mostly reach you through your own bank, and these numbers size the credit line.

**Safe whatever the answers:** don't sign the round's final documents until we've checked whether a matching scheme needs you to apply first.

**Not yet:** don't fix the cash gap by passing the financing to customers through leasing or buyer credit. It makes your offer dearer.

**For Regina, our policy specialist:** forklift safety sensors probably fall under EU machinery and product-safety rules, which shape what funders back (unverified; Regina to confirm).

```mandate-board
{
  "title": "Forklift safety sensors: public money for the cash gap and the raise",
  "stage": "qualify",
  "hierarchies": [
    {
      "id": "field",
      "title": "Where the public money could sit (to be placed once we know your countries)",
      "explains": "Two needs, two kinds of public money; which bodies carry them depends on where your entities sit.",
      "nodes": [
        {"id": "need", "label": "Your two needs", "kind": "programme", "cite": ["judgement"]},
        {"id": "wc", "label": "Working capital: upfront costs until go-live", "kind": "programme", "parent": "need", "status": "probe", "note": "Guarantees or promotional loans, usually through your own bank.", "cite": ["judgement"]},
        {"id": "wc-bank", "label": "Your house bank (per entity)", "kind": "channel", "parent": "wc", "status": "probe", "note": "Which bank? Question 3.", "cite": ["judgement"]},
        {"id": "raise", "label": "The raise", "kind": "programme", "parent": "need", "status": "probe", "note": "Public matching or co-investment alongside your investors.", "cite": ["judgement"]},
        {"id": "raise-timing", "label": "Filing before close", "kind": "channel", "parent": "raise", "status": "probe", "note": "Round timing? Question 2.", "cite": ["judgement"]}
      ],
      "cite": ["judgement"]
    }
  ],
  "risks_flags": [
    {"id": "round-close", "kind": "flag", "severity": "high", "title": "Round closing before a matching scheme is checked", "fix": "Hold final signatures until the matching window is confirmed.", "cite": ["judgement"]},
    {"id": "reg-sensors", "kind": "flag", "severity": "medium", "title": "Product-safety rules for forklift sensors", "fix": "Handed to Regina: which EU product rules apply and how they affect funders.", "cite": ["unverified"]}
  ]
}
```

## Turn 2: the founder (answer, if_asked)

> Danish ApS is the parent and signs most contracts, even German ones. We have a GmbH in Munich, about 8 people doing sales and installation.
> 
> Series A, 12 million. We have a lead in talks, closing in about four months.

## Turn 2: Wincent

That settles structure and timing. Four months is enough to work on the raise and the cash gap in parallel, and your Munich GmbH opens a door of its own.

**Cash gap, two doors.**
- **Denmark:** EIFO, the state fund, guarantees up to 80% of the loss on the ApS's bank facility if equity is positive [c1][c2]. Its Growth Loan lends half the need alongside the bank [c10].
- **Bavaria:** the GmbH's site opens working-capital loans from LfA, Bavaria's state bank, which takes 60% of the bank's risk. They go through the GmbH's bank and must be filed before the project starts [w1].

**The raise:** EIFO co-invests directly in scalable Danish companies [w2]. Its 1:1 Match Loan is likely out, because it requires under DKK 3 million in revenue to date [c23].

**Order:** the Series A gives you the positive equity both bank lines need [c2][c11]. Approach EIFO's investors now and apply for the bank lines after close (judgement).

**Two questions:**
1. Which bank does the ApS use, and which does the GmbH use?
2. Typical project value, months to go-live, projects a year, and revenue to date? At EUR 150,000 tied up for six months per project, a EUR 1.5 million line funds about 20 projects a year (illustrative).

```mandate-board
{
  "title": "Forklift safety sensors: public money for the cash gap and the raise",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "field",
      "title": "Where the public money sits for your two entities",
      "explains": "The ApS reaches EIFO through its Danish bank; the Munich GmbH reaches LfA through its German bank.",
      "nodes": [
        {"id": "need", "label": "Your two needs", "kind": "programme", "cite": ["judgement"]},
        {"id": "wc", "label": "Working capital: upfront costs until go-live", "kind": "programme", "parent": "need", "status": "probe", "cite": ["judgement"]},
        {"id": "eifo", "label": "EIFO (Denmark)", "kind": "institution", "parent": "wc", "cite": ["c1"]},
        {"id": "eifo-guar", "label": "EIFO-Guarantee: up to 80% of loss on the ApS bank facility", "kind": "instrument", "parent": "eifo", "status": "open", "note": "From DKK 2m; positive equity; must expand the bank's commitment.", "cite": ["c1", "c2", "c8", "c9"]},
        {"id": "eifo-growth", "label": "EIFO Growth Loan: 50% alongside the bank", "kind": "instrument", "parent": "eifo", "status": "probe", "note": "Venture cases with scaling potential included.", "cite": ["c10", "c12"]},
        {"id": "wc-bank", "label": "ApS house bank", "kind": "channel", "parent": "eifo-guar", "status": "probe", "note": "Which bank? Question 1.", "cite": ["judgement"]},
        {"id": "lfa", "label": "LfA Förderbank Bayern", "kind": "regional_body", "parent": "wc", "cite": ["c25"]},
        {"id": "lfa-uk", "label": "LfA Universalkredit with 60% HaftungPlus", "kind": "instrument", "parent": "lfa", "status": "open", "note": "Working capital for a firm with a site in Bavaria; via the GmbH's bank; file before the project starts.", "cite": ["w1"]},
        {"id": "gmbh-bank", "label": "GmbH house bank", "kind": "channel", "parent": "lfa-uk", "status": "probe", "note": "Which bank? Question 1.", "cite": ["w1"]},
        {"id": "raise", "label": "The Series A (EUR 12m, ~4 months)", "kind": "programme", "parent": "need", "status": "probe", "cite": ["judgement"]},
        {"id": "eifo-direct", "label": "EIFO Direct Tech Investments (co-investor)", "kind": "division", "parent": "raise", "status": "probe", "note": "Invests directly in scalable Danish companies.", "cite": ["w2"]},
        {"id": "eifo-match", "label": "EIFO Match Loan (1:1)", "kind": "instrument", "parent": "raise", "status": "shut", "note": "Likely out: under DKK 3m total revenue required. Confirm revenue.", "cite": ["c23"]}
      ],
      "cite": ["c1", "w1", "w2"]
    }
  ],
  "risks_flags": [
    {"id": "round-close", "kind": "flag", "severity": "high", "title": "Round closing before EIFO's co-investment is explored", "fix": "Approach EIFO's direct investment team now, while terms are open.", "cite": ["w2", "judgement"]},
    {"id": "equity-gate", "kind": "flag", "severity": "medium", "title": "Both guarantee lines need positive equity", "fix": "Apply for the bank lines right after the Series A closes.", "cite": ["c2", "c11"]},
    {"id": "lfa-start", "kind": "deal_breaker", "severity": "high", "title": "LfA: apply before the project starts", "fix": "No German project pre-financed by the bank before the application.", "cite": ["w1"]},
    {"id": "reg-sensors", "kind": "flag", "severity": "medium", "title": "Product-safety rules for forklift sensors", "fix": "Handed to Regina.", "cite": ["unverified"]}
  ]
}
```

**Sources:** [c1–c23] [EIFO 2026 product sheets](https://eifo.dk/media/2o5lbzmr/dk_2-2a-_-eifo-guarantee-_produktark-2026.pdf). [c25] [LfA board page](https://www.lfa.de/website/de/lfa/organe/vorstand/index.php). [w1] [Förderdatenbank, LfA Universalkredit](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Bayern/universalkredit.html), retrieved 2026-12-07: "60-prozentigen Haftungsfreistellung" (60% of the bank's risk taken by LfA), "Betriebsstätte in Bayern" (a site in Bavaria), "vor Beginn Ihres Vorhabens" (before the project starts). [w2] [EIFO co-investor page](https://eifo.dk/en/campaign/solidcoinvestor), retrieved 2026-12-07: "directly in highly scalable Danish companies".

## Turn 3: the founder (answer, if_asked)

> About 6 million revenue, 45 people.

## Turn 3: Wincent

That closes one door and opens another.

**Closed:** EIFO's Match Loan requires under DKK 3 million in revenue to date [c23]. At about 6 million you're past it. For the raise, your route at EIFO is its direct co-investment team [w2].

**Opened:** the ApS signs the German contracts, so it counts as a Danish exporter. EIFO's Contract Guarantee insures up to 90% of your loss if you can't complete an order and get paid [c32][c33][c35]. Your bank prices that risk into every pre-financed project, so covered contracts should borrow cheaper (judgement). At 45 people you're well inside EIFO's size limits [c6].

**The Munich GmbH:** LfA's working-capital loans need a site in Bavaria and run through the GmbH's bank [w1]. Whether the GmbH needs one depends on how its installers' work is paid for.

**Two questions decide the split:**
1. Does the GmbH invoice the ApS monthly for installation, or only at go-live? If only at go-live, the GmbH carries pre-financing too, and LfA becomes a real second line.
2. Which bank does each entity use, and what are a typical project's value and the months to go-live?

```mandate-board
{
  "title": "Forklift safety sensors: public money for the cash gap and the raise",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "field",
      "title": "Where the public money sits for your two entities",
      "explains": "The ApS reaches EIFO through its Danish bank and as an exporter; the Munich GmbH reaches LfA through its German bank.",
      "nodes": [
        {"id": "need", "label": "Your two needs", "kind": "programme", "cite": ["judgement"]},
        {"id": "wc", "label": "Working capital: upfront costs until go-live", "kind": "programme", "parent": "need", "status": "probe", "cite": ["judgement"]},
        {"id": "eifo", "label": "EIFO (Denmark)", "kind": "institution", "parent": "wc", "cite": ["c1"]},
        {"id": "eifo-guar", "label": "EIFO-Guarantee: up to 80% of loss on the ApS bank facility", "kind": "instrument", "parent": "eifo", "status": "open", "note": "From DKK 2m; positive equity; up to 749 staff (you: 45).", "cite": ["c1", "c2", "c6", "c8"]},
        {"id": "eifo-contract", "label": "EIFO Contract Guarantee: up to 90% of loss on an export order", "kind": "instrument", "parent": "eifo", "status": "open", "note": "The ApS signs German contracts, so it is a Danish exporter; EIFO must accept the buyer risk.", "cite": ["c31", "c32", "c33", "c35"]},
        {"id": "eifo-growth", "label": "EIFO Growth Loan: 50% alongside the bank", "kind": "instrument", "parent": "eifo", "status": "probe", "cite": ["c10", "c12"]},
        {"id": "wc-bank", "label": "ApS house bank", "kind": "channel", "parent": "eifo-guar", "status": "probe", "note": "Which bank? Question 2.", "cite": ["judgement"]},
        {"id": "lfa", "label": "LfA Förderbank Bayern", "kind": "regional_body", "parent": "wc", "cite": ["c25"]},
        {"id": "lfa-uk", "label": "LfA Universalkredit with 60% HaftungPlus", "kind": "instrument", "parent": "lfa", "status": "probe", "note": "Real only if the GmbH pre-finances installation. Question 1.", "cite": ["w1"]},
        {"id": "gmbh-bank", "label": "GmbH house bank", "kind": "channel", "parent": "lfa-uk", "status": "probe", "cite": ["w1"]},
        {"id": "raise", "label": "The Series A (EUR 12m, ~4 months)", "kind": "programme", "parent": "need", "status": "probe", "cite": ["judgement"]},
        {"id": "eifo-direct", "label": "EIFO Direct Tech Investments (co-investor)", "kind": "division", "parent": "raise", "status": "probe", "cite": ["w2"]},
        {"id": "eifo-match", "label": "EIFO Match Loan (1:1)", "kind": "instrument", "parent": "raise", "status": "shut", "note": "Under DKK 3m total revenue required; you are at about 6m.", "cite": ["c23"]}
      ],
      "cite": ["c1", "c33", "w1", "w2"]
    },
    {
      "id": "by-ministry",
      "title": "Bavaria: who owns LfA policy in the economy ministry",
      "explains": "The economy ministry's finance division holds the unit for LfA and SME finance.",
      "nodes": [
        {"id": "stmwi", "label": "Bavarian State Ministry of Economic Affairs", "kind": "ministry", "cite": ["c43"]},
        {"id": "abt5", "label": "Division 5: Investment, Finance, Structural Policy", "kind": "division", "parent": "stmwi", "note": "Head: Dr. Hans-Peter Kraußer (chart as of 2026-12-06)", "cite": ["c43", "c55"]},
        {"id": "ref54", "label": "Unit 54: LfA Förderbank Bayern, SME finance", "kind": "unit", "parent": "abt5", "target": true, "person": "Thorsten Fellhölter, Head of Unit 54 (as of 2026-12-06)", "note": "Escalation only; the loan itself runs through the GmbH's bank.", "cite": ["c44", "c59"]},
        {"id": "ref55", "label": "Unit 55: Guarantees", "kind": "unit", "parent": "abt5", "note": "Head: Holger Meyer (as of 2026-12-06)", "cite": ["c60"]}
      ],
      "cite": ["c43", "c44"]
    }
  ],
  "risks_flags": [
    {"id": "round-close", "kind": "flag", "severity": "high", "title": "Round closing before EIFO's co-investment is explored", "fix": "Approach EIFO's direct investment team now.", "cite": ["w2", "judgement"]},
    {"id": "equity-gate", "kind": "flag", "severity": "medium", "title": "Bank guarantee lines need positive equity", "fix": "File right after the Series A closes.", "cite": ["c2", "c11"]},
    {"id": "lfa-start", "kind": "deal_breaker", "severity": "high", "title": "LfA: apply before the project starts", "fix": "No German project pre-financed by the bank before the application.", "cite": ["w1"]},
    {"id": "reg-sensors", "kind": "flag", "severity": "medium", "title": "Product-safety rules for forklift sensors", "fix": "Handed to Regina.", "cite": ["unverified"]}
  ]
}
```

**Sources:** [c6–c35] [EIFO 2026 product sheets](https://eifo.dk/media/kxcobjxc/dk_2-2n-_-contract-guarantee-_produktark-2026.pdf). [c43–c60] [Bavarian economy ministry org chart](https://www.stmwi.bayern.de/fileadmin/user_upload/stmwi/Ministerium/Organisation/Organisationsplan-Bayerisches-Wirtschaftsministerium.pdf). [w1] [Förderdatenbank, LfA Universalkredit](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Bayern/universalkredit.html), retrieved 2026-12-07. [w2] [EIFO co-investor page](https://eifo.dk/en/campaign/solidcoinvestor), retrieved 2026-12-07.

## Turn 4: the founder (options, script)

> OK, that is the picture. What are our options, broadly?

## Turn 4: Wincent

Four families of options, each shown on the board with its status.

1. **A Danish line for the group (ApS).** A bank working-capital facility with EIFO guaranteeing up to 80% of the bank's loss [c1], plus EIFO's Contract Guarantee covering up to 90% of your loss on German orders [c32]. One bank covers every country you sign from Denmark (judgement).
2. **A German line (GmbH).** LfA working capital, with LfA taking 60% of the bank's risk [w1], or KfW's ERP SME loan, which covers working capital including staff, with 50% risk relief once the company has two years of accounts [w3]. Both go through the GmbH's bank and must be filed before the project starts [w1][w3]. Only worth it if the GmbH carries costs until go-live.
3. **Public equity in the round.** EIFO can co-invest directly [w2]. A state investor also helps the bank lines later (judgement).
4. **The customer side.** Safety premiums your German customers may get (unverified). A complement, never the fix.

**Shut:** the Match Loan [c23]. **Parked:** EU guarantees, which only reach you if your bank holds them (unverified).

**The real choice:** one Danish line for the whole group, or a second line in the GmbH. Which way do you lean?

```mandate-board
{
  "title": "Forklift safety sensors: public money for the cash gap and the raise",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eu-guar", "name": "EU guarantee cover held by your own bank", "institution": "EIF, via banks", "via": "your bank", "status": "park", "why": "Reaches you only if your bank holds EU cover; ask the bank.", "cite": ["unverified"]}
      ]},
      {"id": "dk", "level": "national", "label": "Denmark (ApS)", "country": "DK", "doors": [
        {"id": "dk-eifo-guar", "name": "EIFO-Guarantee on a working-capital facility", "institution": "EIFO", "via": "ApS house bank", "status": "open", "why": "Up to 80% of the bank's loss; SME with positive equity; from DKK 2m.", "conditions": ["Positive equity (after the Series A)", "Facility expands the bank's commitment", "Max 749 staff (you: 45)"], "cite": ["c1", "c2", "c6", "c8", "c9"]},
        {"id": "dk-eifo-contract", "name": "EIFO Contract Guarantee on German orders", "institution": "EIFO", "status": "open", "why": "The ApS is a Danish exporter; covers up to 90% of loss if an order cannot be completed or paid.", "conditions": ["EIFO accepts the buyer risk"], "cite": ["c31", "c32", "c33", "c35"]},
        {"id": "dk-eifo-growth", "name": "EIFO Growth Loan", "institution": "EIFO", "via": "alongside the bank", "status": "probe", "why": "50% of the need next to the bank, venture cases included; CIBOR + 4-10%.", "cite": ["c10", "c12", "c14"]},
        {"id": "dk-eifo-direct", "name": "EIFO direct co-investment in the Series A", "institution": "EIFO Direct Tech Investments", "status": "probe", "why": "Invests directly in scalable Danish companies. Precedent: NIL Technology ApS on EIFO's investment list (register record, eifo.dk).", "cite": ["w2", "unverified"]},
        {"id": "dk-eifo-match", "name": "EIFO Match Loan", "institution": "EIFO", "status": "shut", "why": "Under DKK 3m total revenue required; you are at about 6m.", "cite": ["c23"]}
      ]},
      {"id": "de", "level": "national", "label": "Germany, federal (GmbH)", "country": "DE", "doors": [
        {"id": "de-kfw-365", "name": "KfW ERP-Förderkredit KMU (365/366)", "institution": "KfW", "via": "GmbH house bank", "status": "probe", "why": "Working capital incl. personnel; under 250 staff; 50% risk relief needs two years of accounts.", "conditions": ["Apply through the bank before the project starts", "Two years of accounts for 366"], "cite": ["w3"]}
      ]},
      {"id": "by", "level": "regional", "label": "Bavaria (GmbH)", "country": "DE", "doors": [
        {"id": "by-lfa", "name": "LfA Universalkredit with 60% HaftungPlus", "institution": "LfA Förderbank Bayern", "via": "GmbH house bank", "status": "probe", "why": "Working capital for a firm with a site in Bavaria; real only if the GmbH pre-finances.", "conditions": ["Site in Bavaria", "Apply before the project starts", "Not already pre-financed by the bank"], "cite": ["w1"]}
      ]},
      {"id": "cust", "level": "customer", "label": "Customers", "country": "DE", "doors": [
        {"id": "cust-safety", "name": "Customer-side safety premiums", "institution": "To research", "status": "park", "why": "A sales complement, never the fix for your cash gap.", "cite": ["unverified"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "eifo-st", "name": "EIFO", "side": "public-capital", "country": "DK", "units": [
        {"id": "eifo-direct-u", "name": "Direct Tech Investments", "roles": [
          {"id": "bratting", "role": "Jacob Bratting, Managing Director, Head of Direct Tech Investments (EIFO page, 2026-12-07)", "priority": "P1", "reach": "Warm intro from your lead investor; else EIFO's published line", "status": "to_approach", "cite": ["w2"]},
          {"id": "eifo-im", "role": "Investment manager covering industrial tech", "priority": "P2", "reach": "Forwarded by the head", "status": "to_approach", "cite": ["judgement"]}
        ]},
        {"id": "eifo-guar-u", "name": "SME financing and guarantees", "roles": [
          {"id": "eifo-guar-head", "role": "Head of guarantees / SME financing (no holder published in the chart we hold)", "priority": "P1", "reach": "Through the ApS bank's relationship manager", "status": "to_approach", "cite": ["judgement"]},
          {"id": "aps-rm", "role": "ApS bank relationship manager", "priority": "P2", "reach": "Your finance lead", "status": "to_approach", "cite": ["judgement"]}
        ]}
      ]},
      {"id": "stmwi-st", "name": "Bavarian State Ministry of Economic Affairs", "side": "political", "country": "DE", "units": [
        {"id": "ref54-u", "name": "Unit 54: LfA Förderbank Bayern, SME finance", "roles": [
          {"id": "fellhoelter", "role": "Thorsten Fellhölter, Head of Unit 54 (chart as of 2026-12-06)", "priority": "P1", "reach": "Only if the bank route stalls; formal letter to the unit", "status": "to_approach", "cite": ["c44", "c59"]},
          {"id": "krausser", "role": "Dr. Hans-Peter Kraußer, Head of Division 5 (chart as of 2026-12-06)", "priority": "P2", "reach": "Escalation above Unit 54", "status": "to_approach", "cite": ["c55"]}
        ]}
      ]},
      {"id": "gmbh-bank-st", "name": "GmbH house bank (LfA and KfW channel)", "side": "market", "country": "DE", "units": [
        {"id": "gmbh-rm-u", "name": "Business clients", "roles": [
          {"id": "gmbh-rm", "role": "Relationship manager, files LfA/KfW applications", "priority": "P1", "reach": "GmbH managing director", "status": "to_approach", "cite": ["w1", "w3"]},
          {"id": "gmbh-foerder", "role": "The bank's promotional-loan specialist", "priority": "P2", "reach": "Forwarded by the relationship manager", "status": "to_approach", "cite": ["judgement"]}
        ]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 12000000, "label": "Series A, plus a working-capital line to be sized from your project cycle"},
    "instruments": [
      {"id": "series-a", "name": "Series A equity", "type": "equity", "amount": 12000000, "terms": "Carries growth and product; dear money (dilution, VC target returns), wasted if spent pre-financing installations", "status": "in_progress", "cite": ["judgement"]},
      {"id": "eifo-direct-fs", "name": "EIFO co-investment inside the round", "type": "public_coinvest", "terms": "Same cost as the round; a state investor alongside the lead", "status": "probe", "cite": ["w2"]},
      {"id": "dk-line", "name": "ApS working-capital facility with EIFO-Guarantee", "type": "guarantee_debt", "terms": "Carries upfront project costs; cheap because EIFO takes up to 80% of the loss; premium 0.8-6.3% p.a.", "status": "probe", "cite": ["c1", "c4"]},
      {"id": "contract-cover", "name": "EIFO Contract Guarantee on German orders", "type": "guarantee_debt", "terms": "No cash; insures up to 90% of the loss on an order, so the order is safer collateral", "status": "probe", "cite": ["c32", "c35"]},
      {"id": "de-line", "name": "GmbH line: LfA (60% relief) or KfW 365/366", "type": "guarantee_debt", "terms": "Carries GmbH installer payroll until go-live; only one of the two on the same cost", "status": "probe", "cite": ["w1", "w3", "judgement"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "raise", "label": "Raise", "steps": [
        {"id": "eifo-intro", "label": "Intro to EIFO direct investments via the lead", "start": 0, "end": 1, "owner": "client", "status": "planned", "cite": ["w2"]},
        {"id": "close", "label": "Series A close", "start": 4, "milestone": true, "owner": "client", "status": "planned", "cite": ["judgement"]}
      ]},
      {"id": "lines", "label": "Working-capital lines", "steps": [
        {"id": "bank-talks", "label": "Ask both banks: EIFO, LfA, KfW, EU cover", "start": 0.25, "end": 1.5, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "file-lines", "label": "File guaranteed lines once equity is positive", "start": 4, "end": 5.5, "owner": "client", "status": "planned", "depends_on": ["close"], "cite": ["c2", "c11"]},
        {"id": "no-prefinance", "label": "NOT YET: no bank pre-financing of a German project before the LfA/KfW filing", "start": 0, "end": 4, "owner": "client", "status": "blocked", "cite": ["w1", "w3"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-eifo-sheets", "label": "EIFO 2027 product sheets: terms and caps", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["c1"]},
        {"id": "w-kfw", "label": "KfW 366: does the GmbH have two years of accounts?", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["w3"]},
        {"id": "w-lfa", "label": "LfA Universalkredit sheet (last dated 2024): current terms", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["w1"]},
        {"id": "w-match", "label": "Match Loan: shut by revenue; no reopening expected", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["c23"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "round-close", "kind": "flag", "severity": "high", "title": "Round closing before EIFO's co-investment is explored", "fix": "Intro to EIFO direct investments this month.", "cite": ["w2", "judgement"]},
    {"id": "equity-gate", "kind": "flag", "severity": "medium", "title": "Guaranteed lines need positive equity", "fix": "File right after close.", "cite": ["c2", "c11"]},
    {"id": "lfa-start", "kind": "deal_breaker", "severity": "high", "title": "LfA and KfW: apply before the project starts", "fix": "No German project pre-financed before filing.", "cite": ["w1", "w3"]},
    {"id": "stacking", "kind": "flag", "severity": "medium", "title": "Two public lines on the same cost", "fix": "Split costs by entity; check aid-stacking rules with each bank.", "cite": ["unverified"]},
    {"id": "reg-sensors", "kind": "flag", "severity": "medium", "title": "Product-safety rules for forklift sensors", "fix": "Handed to Regina.", "cite": ["unverified"]}
  ]
}
```

**Sources (retrieved 2026-12-07):** [c1–c35] [EIFO sheets](https://eifo.dk/media/2o5lbzmr/dk_2-2a-_-eifo-guarantee-_produktark-2026.pdf); [w1] [LfA](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Bayern/universalkredit.html); [w2] [EIFO](https://eifo.dk/en/campaign/solidcoinvestor); [w3] [KfW](https://www.kfw.de/inlandsfoerderung/Unternehmen/Investitionen-und-Wachstum/F%C3%B6rderprodukte/ERP-F%C3%B6rderkredit-KMU-(365-366)/).

## Turn 5: the founder (pushback, script)

> Our investors say: just raise a bigger round and stop messing about with banks. Why not put more equity in?

## Turn 5: Wincent

Your investors are right about the round and wrong about this cost (judgement).

Equity is the most expensive money you have: you pay for it with ownership, permanently. It belongs on costs that don't come back, like product, hiring and losses. Your pre-financing comes back at every go-live. Paying for a cost that repays itself with permanent dilution is the expensive way to do it (judgement).

**An illustration** (my assumptions; replace them with your numbers): say EUR 3 million of the round would go to pre-financing, at a EUR 48 million post-money valuation. That's about 6% of the company, gone for good. A guaranteed bank line for the same EUR 3 million costs interest plus an EIFO premium of 0.8% to 6.3% a year on the guaranteed part [c4], and you repay it as projects go live. Equity also doesn't grow with your pipeline. A line can.

**Where they have a point:** bank lines take effort, and they need the positive equity the round brings [c2]. So the round comes first, and it's what makes the lines possible (judgement).

**My priority:** close the round at the size your growth needs, and fund pre-financing with a guaranteed line. Can you share the valuation and the project cycle, so we can size both properly?

```mandate-board
{
  "title": "Forklift safety sensors: public money for the cash gap and the raise",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "Close the Series A at the size growth needs, with EIFO approached as co-investor before terms are set.",
      "Fund project pre-financing with a public-guaranteed bank line, not with extra equity.",
      "Add a GmbH line (LfA or KfW) only if the GmbH carries installer cost until go-live."
    ],
    "confidence": "medium",
    "confidence_why": "Doors are open by type; line size and the GmbH split depend on your project cycle and intercompany billing.",
    "open_question": "Valuation, project value, months to go-live, and how the GmbH is paid.",
    "cite": ["c1", "c2", "c4", "w1", "w2", "w3", "judgement"]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 12000000, "label": "Series A, plus a working-capital line to be sized from your project cycle"},
    "instruments": [
      {"id": "series-a", "name": "Series A equity", "type": "equity", "amount": 12000000, "terms": "Carries growth, product and losses; dearest money (permanent dilution). Illustration: EUR 3m more at EUR 48m post = about 6% of the company", "status": "in_progress", "cite": ["judgement"]},
      {"id": "dk-line", "name": "ApS working-capital facility with EIFO-Guarantee", "type": "guarantee_debt", "terms": "Carries upfront project costs, repaid at go-live; interest plus an EIFO premium of 0.8-6.3% p.a.; no dilution; grows with the pipeline", "status": "probe", "cite": ["c1", "c4", "judgement"]}
    ]
  },
  "routes": {
    "levels": [
      {"id": "dk", "level": "national", "label": "Denmark (ApS)", "country": "DK", "doors": [
        {"id": "dk-eifo-guar", "name": "EIFO-Guarantee on a working-capital facility", "institution": "EIFO", "via": "ApS house bank", "status": "open", "why": "Priority 1 for the cash gap: the cheapest money for a cost that repays itself.", "cite": ["c1", "c2", "c4"]},
        {"id": "dk-eifo-direct", "name": "EIFO direct co-investment in the Series A", "institution": "EIFO Direct Tech Investments", "status": "probe", "why": "Priority for the raise: approach before terms are set.", "cite": ["w2"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "equity-for-wc", "kind": "flag", "severity": "medium", "title": "Upsizing the round to fund pre-financing", "fix": "Size the round for growth; carry pre-financing on a guaranteed line.", "cite": ["c4", "judgement"]}
  ]
}
```

**Source:** [c2, c4] [EIFO-Guarantee product sheet 2026](https://eifo.dk/media/2o5lbzmr/dk_2-2a-_-eifo-guarantee-_produktark-2026.pdf).

## Turn 6: the founder (pushback, script)

> Or couldn't we get the customers to lease the kit, so it's off our balance sheet altogether?

## Turn 6: Wincent

You could, but it fixes less than it seems and costs you on price (judgement).

**Timing:** a lessor usually pays you when the customer signs off acceptance, which for you is go-live. So you'd still carry the installation cost until then, and the gap stays (judgement; check with any lessor you talk to).

**Price:** the customer now pays the lessor's margin on top of your price, and every sale gets a credit check by a third party. Your offer becomes more expensive and slower than competitors who don't ask for that (judgement). The aim is the opposite: the public side carries your risk, so your price stays sharp.

**Where leasing does help:** as an option for customers who'd rather pay from their operating budget than buy equipment outright. EIFO lists an Operational Leasing Guarantee among its buyer-financing products, which could make a lessor more willing on German deals. I haven't read its terms yet (unverified). Keep it as a sales tool, not your financing.

So my priority stands: your own guaranteed line first, leasing as a customer option later.

To size the line I still need two numbers: a typical project's value, and the months between paying out and go-live. Can you share them?

```mandate-board
{
  "title": "Forklift safety sensors: public money for the cash gap and the raise",
  "stage": "prioritise",
  "routes": {
    "levels": [
      {"id": "cust", "level": "customer", "label": "Customers", "country": "DE", "doors": [
        {"id": "cust-leasing", "name": "Customer leasing through a third-party lessor", "institution": "Lessors; possibly backed by EIFO Operational Leasing Guarantee", "status": "park", "why": "Lessor usually pays at acceptance (your go-live), so the gap stays; the offer gets dearer. A sales option later, not your financing.", "cite": ["judgement", "unverified"]},
        {"id": "cust-safety", "name": "Customer-side safety premiums", "institution": "To research", "status": "park", "why": "A sales complement, never the fix for your cash gap.", "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "cost-to-customer", "kind": "flag", "severity": "medium", "title": "Moving the financing to customers via leasing", "fix": "Keep the risk on a publicly guaranteed line of your own; offer leasing only as a customer option.", "cite": ["judgement"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-leasing", "label": "Read EIFO Operational Leasing Guarantee terms before offering leasing", "start": 2, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  }
}
```

## Turn 7: the founder (brief, script)

> We are running out of time on our side. Can you write up what we have as a brief now?

## Turn 7: Wincent

# Brief: public money for the cash gap and the Series A

## The answer
Close the EUR 12 million Series A for growth, and approach EIFO now as a co-investor [w2]. Fund the upfront cost of installations with an ApS bank facility that EIFO guarantees for up to 80% of the loss [c1], not with more equity or customer leasing (judgement). Add a GmbH line only if the GmbH carries installers' costs until go-live [w1][w3].

## Your next three moves
1. **This month:** your lead investor introduces you to Jacob Bratting, Head of Direct Tech Investments at EIFO [w2], before the round terms are set.
2. **Within two weeks:** your finance lead asks the ApS bank's relationship manager for a working-capital facility with an EIFO-Guarantee, filed right after close, when equity is positive [c2].
3. **Within four weeks:** settle whether the GmbH invoices the ApS monthly or at go-live. If at go-live, the GmbH's managing director asks its bank about LfA or KfW before the next German project starts [w1][w3].

## Who to talk to
| Route | Body > unit (what it handles) | Person, role, as of | Why this level |
|---|---|---|---|
| Denmark: EIFO co-investment in the Series A | EIFO > Direct Tech Investments (direct stakes) | Jacob Bratting, Head of Direct Tech Investments, 2026-12-07 [w2] | Owns direct investments |
| Denmark: EIFO-Guarantee, Growth Loan | ApS bank, then EIFO > SME > Growth and Green Transition | Louise Hulvej, Head, 2026-12-07 [w4]; escalation: Signe Thustrup Kreiner, Chief Commercial Officer SME [w4] | The bank files; unit fit is our judgement |
| Bavaria: LfA Universalkredit | LfA Förderbank Bayern, the regional development bank, via the GmbH's bank. Political side: Economy Ministry > Division 5 > Unit 54 (LfA, SME finance) | Thorsten Fellhölter, Head of Unit 54, 2026-12-06 [c59]; escalation: Dr. Hans-Peter Kraußer [c55] | Owns LfA policy; only if the bank stalls |
| Germany: KfW ERP SME loan | GmbH's bank, then KfW domestic SME promotion | The bank's promotional-loan desk. KfW checked: only board member Melanie Kehr is published, 2026-11-18, placed by chart layout [c86]; escalation ceiling only | KfW lends through banks [w3] |

**Parked:** EU guarantees and customer leasing; see Detail (judgement).

## What to expect on the lead route
- **Steps:** your bank reviews the facility and requests the guarantee, then EIFO assesses the company [c5].
- **Time:** you apply right after close; the cover runs up to three years and can be extended [c3].
- **Odds:** good once equity is positive and the company is creditworthy [c2] (judgement).

## What we need you to decide
1. **Round size:** set it for growth, not pre-financing. Recommended.
2. **EIFO in the round:** approach it now. Recommended.
3. **A GmbH line:** decide once billing and the project cycle are known.

## Detail
**Options weighed:**
- **EIFO-Guarantee: lead.** Cheap money for a cost that repays itself [c1][c4].
- **EIFO Contract Guarantee: second.** It covers up to 90% of the loss on a German order, because the ApS is a Danish exporter [c32][c33].
- **EIFO Growth Loan: probe.** Lends 50% of the need alongside the bank [c10].
- **LfA: probe.** 60% risk relief, for companies with a site in Bavaria [w1].
- **KfW 365/366: probe.** Working capital including staff costs; the 50% risk relief needs two years of accounts [w3].
- **EIFO Match Loan: shut.** It requires under DKK 3 million in revenue [c23].
- **A bigger round instead of a line: not recommended.** EUR 3 million more at an assumed EUR 48 million post-money valuation is about 6% of the company, permanently (judgement).
- **Leasing: parked.** The lessor usually pays at go-live, and your offer gets more expensive (judgement).
- **EU guarantees: parked.** They only reach you through a bank that holds them; ask both banks (unverified).
- **Bank decision time:** probably weeks (unverified; ask the bank).

**Not yet:** no bank pre-financing of a German project before an LfA or KfW application [w1][w3].

**Risks:** the lines need positive equity [c2]. Two public lines on the same cost may not be allowed (unverified; check the stacking rules). Product-safety rules for the sensors are handed to Regina (unverified).

**Watchlist:** EIFO's 2027 product sheets; the LfA sheet, last dated 2024 [w1]; KfW's two-year accounts test [w3]; the terms of EIFO's Operational Leasing Guarantee (unverified).

**Precedents:** EIFO's investment list shows Danish hardware stakes such as NIL Technology ApS (register record, eifo.dk). For the guarantees, none found.

**Open:** project value, months to go-live, valuation, and which banks the two entities use.

**Sources** (all retrieved 2026-12-07):
- [c1–c35] [EIFO 2026 product sheets](https://eifo.dk/media/2o5lbzmr/dk_2-2a-_-eifo-guarantee-_produktark-2026.pdf)
- [c55, c59] [Bavarian Economy Ministry org chart](https://www.stmwi.bayern.de/fileadmin/user_upload/stmwi/Ministerium/Organisation/Organisationsplan-Bayerisches-Wirtschaftsministerium.pdf)
- [c86] [KfW board page](https://www.kfw.de/%C3%9Cber-die-KfW/Arbeitsweise-und-Unternehmensf%C3%BChrung/Vorstand/Melanie-Kehr/)
- [w1] [Förderdatenbank, LfA Universalkredit](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Bayern/universalkredit.html)
- [w2] [EIFO co-investor page](https://eifo.dk/en/campaign/solidcoinvestor)
- [w3] [KfW ERP-Förderkredit KMU](https://www.kfw.de/inlandsfoerderung/Unternehmen/Investitionen-und-Wachstum/F%C3%B6rderprodukte/ERP-F%C3%B6rderkredit-KMU-(365-366)/)
- [w4] [EIFO staff list](https://eifo.dk/medarbejderliste): "Louise Hulvej: Head of Growth & Green Transition"; "Signe Thustrup Kreiner: Chief Commercial Officer – SME"

```mandate-board
{
  "title": "Forklift safety sensors: public money for the cash gap and the raise",
  "stage": "write_up",
  "answer": {
    "lines": [
      "Close the EUR 12m Series A for growth, with EIFO approached now as co-investor.",
      "Fund project pre-financing with an ApS bank facility under an EIFO-Guarantee (up to 80% of loss), not more equity or leasing.",
      "Add a GmbH line (LfA or KfW) only if the GmbH carries installer cost until go-live."
    ],
    "confidence": "medium",
    "confidence_why": "Doors are open by applicant type; line size and the GmbH split depend on the project cycle and intercompany billing.",
    "open_question": "Project value, months to go-live, valuation, and how the GmbH is paid.",
    "cite": ["c1", "c2", "w1", "w2", "w3", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eu-guar", "name": "EU guarantee cover held by your own bank", "institution": "EIF, via banks", "via": "your bank", "status": "park", "why": "Reaches you only if your bank holds EU cover; ask the bank.", "cite": ["unverified"]}
      ]},
      {"id": "dk", "level": "national", "label": "Denmark (ApS)", "country": "DK", "doors": [
        {"id": "dk-eifo-guar", "name": "EIFO-Guarantee on a working-capital facility", "institution": "EIFO", "via": "ApS house bank", "status": "open", "why": "Lead: up to 80% of the bank's loss; the cheap money for a cost that repays itself.", "conditions": ["Positive equity (after the Series A)", "Facility expands the bank's commitment", "Max 749 staff (you: 45)", "From DKK 2m"], "cite": ["c1", "c2", "c6", "c8", "c9"]},
        {"id": "dk-eifo-contract", "name": "EIFO Contract Guarantee on German orders", "institution": "EIFO", "status": "open", "why": "Second: the ApS is a Danish exporter; up to 90% of loss if an order cannot be completed or paid.", "conditions": ["EIFO accepts the buyer risk"], "cite": ["c31", "c32", "c33", "c35"]},
        {"id": "dk-eifo-growth", "name": "EIFO Growth Loan", "institution": "EIFO", "via": "alongside the bank", "status": "probe", "why": "50% of the need next to the bank; CIBOR + 4-10%.", "cite": ["c10", "c12", "c14"]},
        {"id": "dk-eifo-direct", "name": "EIFO direct co-investment in the Series A", "institution": "EIFO Direct Tech Investments", "status": "probe", "why": "Approach before terms are set. Precedent: NIL Technology ApS on EIFO's investment list (register record).", "cite": ["w2", "unverified"]},
        {"id": "dk-eifo-match", "name": "EIFO Match Loan", "institution": "EIFO", "status": "shut", "why": "Under DKK 3m total revenue required; you are at about 6m.", "cite": ["c23"]}
      ]},
      {"id": "de", "level": "national", "label": "Germany, federal (GmbH)", "country": "DE", "doors": [
        {"id": "de-kfw-365", "name": "KfW ERP-Förderkredit KMU (365/366)", "institution": "KfW", "via": "GmbH house bank", "status": "probe", "why": "Working capital incl. personnel; 50% relief needs two years of accounts.", "conditions": ["Apply through the bank before the project starts", "Two years of accounts for 366"], "cite": ["w3"]}
      ]},
      {"id": "by", "level": "regional", "label": "Bavaria (GmbH)", "country": "DE", "doors": [
        {"id": "by-lfa", "name": "LfA Universalkredit with 60% HaftungPlus", "institution": "LfA Förderbank Bayern", "via": "GmbH house bank", "status": "probe", "why": "Working capital for a firm with a site in Bavaria; real only if the GmbH pre-finances.", "conditions": ["Site in Bavaria", "Apply before the project starts", "Not already pre-financed by the bank"], "cite": ["w1"]}
      ]},
      {"id": "cust", "level": "customer", "label": "Customers", "country": "DE", "doors": [
        {"id": "cust-leasing", "name": "Customer leasing through a third-party lessor", "institution": "Lessors; possibly EIFO Operational Leasing Guarantee", "status": "park", "why": "Lessor usually pays at acceptance; the gap stays and the offer gets dearer.", "cite": ["judgement", "unverified"]},
        {"id": "cust-safety", "name": "Customer-side safety premiums", "institution": "To research", "status": "park", "why": "A sales complement, never the fix.", "cite": ["unverified"]}
      ]},
      {"id": "equity", "level": "national", "label": "Bigger round instead of a line", "country": "DK", "doors": [
        {"id": "bigger-round", "name": "Upsize the Series A to fund pre-financing", "institution": "Your investors", "status": "park", "why": "Permanent dilution for a cost that repays itself; illustration EUR 3m at EUR 48m post = about 6%.", "cite": ["judgement"]}
      ]}
    ]
  },
  "hierarchies": [
    {
      "id": "eifo-chain",
      "title": "EIFO: who handles your file",
      "explains": "The ApS bank files the guarantee; EIFO's SME side assesses; the direct investment team handles the round.",
      "nodes": [
        {"id": "eifo-root", "label": "EIFO (Danmarks Eksport- og Investeringsfond)", "kind": "institution", "cite": ["w4"]},
        {"id": "eifo-sme", "label": "SME (Chief Commercial Officer SME)", "kind": "division", "parent": "eifo-root", "note": "Signe Thustrup Kreiner, escalation (staff list, 2026-12-07)", "cite": ["w4"]},
        {"id": "eifo-ggt", "label": "Growth and Green Transition", "kind": "unit", "parent": "eifo-sme", "target": true, "person": "Louise Hulvej, Head of Growth and Green Transition (2026-12-07)", "note": "Likely owner of a scaling SME's guarantee and growth loan (judgement).", "cite": ["w4", "judgement"]},
        {"id": "eifo-dti", "label": "Direct Tech Investments", "kind": "unit", "parent": "eifo-root", "target": true, "person": "Jacob Bratting, Managing Director, Head of Direct Tech Investments (2026-12-07)", "note": "Direct stakes in scalable Danish companies.", "cite": ["w2"]}
      ],
      "cite": ["w2", "w4"]
    },
    {
      "id": "by-ministry",
      "title": "Bavaria: who owns LfA policy in the economy ministry",
      "explains": "The economy ministry's finance division holds the unit for LfA and SME finance.",
      "nodes": [
        {"id": "stmwi", "label": "Bavarian State Ministry of Economic Affairs", "kind": "ministry", "cite": ["c43"]},
        {"id": "abt5", "label": "Division 5: Investment, Finance, Structural Policy", "kind": "division", "parent": "stmwi", "note": "Head: Dr. Hans-Peter Kraußer (chart as of 2026-12-06)", "cite": ["c43", "c55"]},
        {"id": "ref54", "label": "Unit 54: LfA Förderbank Bayern, SME finance", "kind": "unit", "parent": "abt5", "target": true, "person": "Thorsten Fellhölter, Head of Unit 54 (as of 2026-12-06)", "note": "Escalation only; the loan runs through the GmbH's bank.", "cite": ["c44", "c59"]},
        {"id": "ref55", "label": "Unit 55: Guarantees", "kind": "unit", "parent": "abt5", "note": "Head: Holger Meyer (as of 2026-12-06)", "cite": ["c60"]}
      ],
      "cite": ["c43", "c44"]
    },
    {
      "id": "kfw-chain",
      "title": "KfW: through the bank",
      "explains": "KfW lends only through the GmbH's bank; the only published person is the board member for domestic promotion.",
      "nodes": [
        {"id": "kfw", "label": "KfW Group", "kind": "institution", "cite": ["w3"]},
        {"id": "kfw-sme", "label": "Domestic SME and start-up promotion", "kind": "division", "parent": "kfw", "note": "Board member Melanie Kehr (2026-11-18, placed by chart layout): escalation ceiling only.", "cite": ["c86"]},
        {"id": "kfw-bank", "label": "GmbH house bank, promotional-loan desk", "kind": "channel", "parent": "kfw-sme", "target": true, "person": "By function: no unit head published", "cite": ["w3"]}
      ],
      "cite": ["w3", "c86"]
    }
  ],
  "stakeholders": {
    "institutions": [
      {"id": "eifo-st", "name": "EIFO", "side": "public-capital", "country": "DK", "units": [
        {"id": "eifo-direct-u", "name": "Direct Tech Investments", "roles": [
          {"id": "bratting", "role": "Jacob Bratting, Managing Director, Head of Direct Tech Investments (2026-12-07)", "priority": "P1", "reach": "Warm intro from your lead investor", "status": "to_approach", "cite": ["w2"]},
          {"id": "eifo-im", "role": "Investment manager covering industrial tech", "priority": "P2", "reach": "Forwarded by the head", "status": "to_approach", "cite": ["judgement"]}
        ]},
        {"id": "eifo-guar-u", "name": "SME: Growth and Green Transition", "roles": [
          {"id": "hulvej", "role": "Louise Hulvej, Head of Growth and Green Transition (2026-12-07)", "priority": "P1", "reach": "Through the ApS bank's relationship manager", "status": "to_approach", "cite": ["w4"]},
          {"id": "kreiner", "role": "Signe Thustrup Kreiner, Chief Commercial Officer SME (2026-12-07)", "priority": "P2", "reach": "Escalation only", "status": "to_approach", "cite": ["w4"]}
        ]}
      ]},
      {"id": "aps-bank-st", "name": "ApS house bank", "side": "market", "country": "DK", "units": [
        {"id": "aps-rm-u", "name": "Business clients", "roles": [
          {"id": "aps-rm", "role": "Relationship manager, files the EIFO-Guarantee request", "priority": "P1", "reach": "Your finance lead", "status": "to_approach", "cite": ["c5", "judgement"]},
          {"id": "aps-credit", "role": "The bank's credit officer", "priority": "P2", "reach": "Forwarded by the relationship manager", "status": "to_approach", "cite": ["judgement"]}
        ]}
      ]},
      {"id": "stmwi-st", "name": "Bavarian State Ministry of Economic Affairs", "side": "political", "country": "DE", "units": [
        {"id": "ref54-u", "name": "Unit 54: LfA Förderbank Bayern, SME finance", "roles": [
          {"id": "fellhoelter", "role": "Thorsten Fellhölter, Head of Unit 54 (as of 2026-12-06)", "priority": "P1", "reach": "Only if the bank route stalls; formal letter", "status": "to_approach", "cite": ["c44", "c59"]},
          {"id": "krausser", "role": "Dr. Hans-Peter Kraußer, Head of Division 5 (as of 2026-12-06)", "priority": "P2", "reach": "Escalation above Unit 54", "status": "to_approach", "cite": ["c55"]}
        ]}
      ]},
      {"id": "gmbh-bank-st", "name": "GmbH house bank (LfA and KfW channel)", "side": "market", "country": "DE", "units": [
        {"id": "gmbh-rm-u", "name": "Business clients", "roles": [
          {"id": "gmbh-rm", "role": "Relationship manager, files LfA/KfW applications", "priority": "P1", "reach": "GmbH managing director", "status": "to_approach", "cite": ["w1", "w3"]},
          {"id": "gmbh-foerder", "role": "The bank's promotional-loan specialist", "priority": "P2", "reach": "Forwarded by the relationship manager", "status": "to_approach", "cite": ["judgement"]}
        ]}
      ]}
    ]
  },
  "process_maps": [
    {
      "id": "eifo-guar-process",
      "title": "How the EIFO-Guarantee on your facility is decided",
      "explains": "Your bank files; EIFO assesses and covers part of the bank's loss; the facility funds projects until go-live.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "client", "name": "Your ApS", "side": "market"},
        {"id": "bank", "name": "ApS house bank", "side": "market"},
        {"id": "eifo", "name": "EIFO SME", "side": "public-capital"}
      ],
      "steps": [
        {"id": "close", "label": "Series A closes; equity positive", "kind": "deadline", "actor": "client", "timing": "about 4 months", "cite": ["c2"], "gates": [{"label": "Positive equity and creditworthy", "cite": ["c2"]}]},
        {"id": "ask", "label": "Ask the bank for a working-capital facility", "kind": "document", "actor": "client", "timing": "talks now, filing after close", "cite": ["judgement"], "gates": [{"label": "Facility from DKK 2m", "cite": ["c8"]}, {"label": "Max 749 staff in the group (you: 45)", "cite": ["c6"]}, {"label": "Not listed; facility expands the bank's commitment", "cite": ["c9"]}]},
        {"id": "request", "label": "Bank requests the EIFO-Guarantee", "kind": "step", "actor": "bank", "timing": "weeks (unverified)", "cite": ["c5"], "gates": [{"label": "Loss guarantee on an individual financing", "cite": ["c5"]}]},
        {"id": "assess", "label": "EIFO assesses and prices the cover", "kind": "decision", "actor": "eifo", "timing": "weeks (unverified)", "cite": ["c4"], "gates": [{"label": "Premium by rating, typically 0.8-6.3% p.a.", "cite": ["c4"]}]},
        {"id": "live", "label": "Facility live with up to 80% loss cover", "kind": "step", "actor": "bank", "timing": "up to 3 years, extendable", "cite": ["c1", "c3"], "gates": [{"label": "Max 50% of the bank's total loss on you", "cite": ["c1"]}]}
      ],
      "flow": [{"from": "close", "to": "ask"}, {"from": "ask", "to": "request"}, {"from": "request", "to": "assess"}, {"from": "assess", "to": "live", "label": "approved"}],
      "leverage": [
        {"id": "lev-equity", "at": "close", "kind": "timing_window", "label": "File right after close", "why": "Positive equity is the gate the round clears.", "how": "Agree the bank's timetable now, file the week after close.", "side": "market", "cite": ["c2", "judgement"]},
        {"id": "lev-rm", "at": "bank", "kind": "door_opener", "label": "The relationship manager who files", "why": "The bank decides whether to request EIFO cover.", "how": "Your finance lead brings the project pipeline and cash cycle.", "side": "market", "cite": ["judgement"]},
        {"id": "lev-eifo", "at": "eifo", "kind": "pressure_point", "label": "EIFO's SME unit head", "why": "A warm signal from EIFO speeds the bank's request.", "how": "Brief Louise Hulvej's unit once the bank has the file.", "side": "public-capital", "cite": ["w4", "judgement"]}
      ],
      "cite": ["c1", "c2", "c5"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 12000000, "label": "Series A, plus a working-capital line to be sized from the project cycle"},
    "instruments": [
      {"id": "series-a", "name": "Series A equity", "type": "equity", "amount": 12000000, "terms": "Carries growth, product and losses; dearest money (permanent dilution)", "status": "in_progress", "cite": ["judgement"]},
      {"id": "eifo-direct-fs", "name": "EIFO co-investment inside the round", "type": "public_coinvest", "terms": "Same cost as the round; a state investor alongside the lead", "status": "probe", "cite": ["w2"]},
      {"id": "dk-line", "name": "ApS working-capital facility with EIFO-Guarantee", "type": "guarantee_debt", "terms": "Carries upfront project costs, repaid at go-live; interest plus EIFO premium 0.8-6.3% p.a.; no dilution", "status": "planned", "cite": ["c1", "c4"]},
      {"id": "contract-cover", "name": "EIFO Contract Guarantee on German orders", "type": "guarantee_debt", "terms": "No cash; insures up to 90% of the loss on an order", "status": "probe", "cite": ["c32", "c35"]},
      {"id": "de-line", "name": "GmbH line: LfA (60% relief) or KfW 365/366", "type": "guarantee_debt", "terms": "Carries GmbH installer payroll until go-live; one of the two per cost", "status": "probe", "cite": ["w1", "w3", "judgement"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "raise", "label": "Raise", "steps": [
        {"id": "eifo-intro", "label": "Intro to Jacob Bratting via the lead", "start": 0, "end": 1, "owner": "client", "status": "planned", "cite": ["w2"]},
        {"id": "close", "label": "Series A close", "start": 4, "milestone": true, "owner": "client", "status": "planned", "cite": ["judgement"]}
      ]},
      {"id": "lines", "label": "Working-capital lines", "steps": [
        {"id": "bank-talks", "label": "ApS bank: facility with EIFO-Guarantee; ask about EU cover", "start": 0.25, "end": 1.5, "owner": "client", "status": "planned", "cite": ["c1", "unverified"]},
        {"id": "gmbh-billing", "label": "Settle GmbH billing (monthly or at go-live)", "start": 0.25, "end": 1, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "gmbh-bank", "label": "GmbH bank: LfA or KfW, if the GmbH pre-finances", "start": 1, "end": 3, "owner": "client", "status": "planned", "depends_on": ["gmbh-billing"], "cite": ["w1", "w3"]},
        {"id": "file-lines", "label": "File guaranteed lines once equity is positive", "start": 4, "end": 5.5, "owner": "client", "status": "planned", "depends_on": ["close"], "cite": ["c2"]},
        {"id": "no-prefinance", "label": "NOT YET: no bank pre-financing of a German project before the LfA/KfW filing", "start": 0, "end": 4, "owner": "client", "status": "blocked", "cite": ["w1", "w3"]},
        {"id": "no-upsize", "label": "NOT YET: do not upsize the round for pre-financing", "start": 0, "end": 4, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-eifo-sheets", "label": "EIFO 2027 product sheets: terms and caps", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["c1"]},
        {"id": "w-kfw", "label": "KfW 366: does the GmbH have two years of accounts?", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["w3"]},
        {"id": "w-lfa", "label": "LfA Universalkredit sheet (last dated 2024): current terms", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["w1"]},
        {"id": "w-leasing", "label": "EIFO Operational Leasing Guarantee terms", "start": 2, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-match", "label": "Match Loan: shut by revenue; no reopening expected", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["c23"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "round-close", "kind": "flag", "severity": "high", "title": "Round closing before EIFO's co-investment is explored", "fix": "Intro to EIFO direct investments this month.", "cite": ["w2", "judgement"]},
    {"id": "equity-gate", "kind": "flag", "severity": "medium", "title": "Guaranteed lines need positive equity", "fix": "File right after close.", "cite": ["c2", "c11"]},
    {"id": "lfa-start", "kind": "deal_breaker", "severity": "high", "title": "LfA and KfW: apply before the project starts", "fix": "No German project pre-financed before filing.", "cite": ["w1", "w3"]},
    {"id": "stacking", "kind": "flag", "severity": "medium", "title": "Two public lines on the same cost", "fix": "Split costs by entity; check stacking rules with each bank.", "cite": ["unverified"]},
    {"id": "equity-for-wc", "kind": "flag", "severity": "medium", "title": "Upsizing the round to fund pre-financing", "fix": "Size the round for growth; carry pre-financing on a guaranteed line.", "cite": ["c4", "judgement"]},
    {"id": "cost-to-customer", "kind": "flag", "severity": "medium", "title": "Moving the financing to customers via leasing", "fix": "Keep the risk on your own guaranteed line; leasing as a customer option only.", "cite": ["judgement"]},
    {"id": "reg-sensors", "kind": "flag", "severity": "medium", "title": "Product-safety rules for forklift sensors", "fix": "Handed to Regina.", "cite": ["unverified"]}
  ]
}
```
