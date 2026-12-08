# Simulated conversation: edtech_ai_kids

Case: `mandate/eval/scenarios/edtech_ai_kids.yaml`. Brain: Wincent. Playbooks at 04e79ad472. 2026-12-08T09:33:39+00:00. 12 turns (script 11/11; stopped: wrapped_up; client agent called 4x).
Leave-one-out case library: 1 entry left out (edtech_intent_first).

## Turn 1: the founder (opener, script)

> We're an AI-native startup building learning tech that young kids love. We already have private investors. How can public money help us?

## Turn 1: Wincent

Public money can help, but which money depends on what it should pay for, and you have not said yet. So I will not name a fund. Two things are settled: you have private investors, which matters because much public money follows private money; and your product is AI used by young children, a regulated area.

Three questions decide which doors open:

1. **Where is the company incorporated, and where do your people work?** Public money is gated by location first: a national or regional programme is closed to a company with no entity or staff there. I will check every country where you have people.

2. **Are you raising now, and when does the round close?** If a round is open, matching money usually comes first: the state invests or lends alongside investors who have done their due diligence, often lined up before close. If not, grants come first.

3. **What would the money pay for: new AI and learning research, or hiring and selling into schools or new markets?** Research grants pay for research; growth money pays for sales. Schools as customers open public buying too.

**Safe whatever you answer:** do not sign the round or start new research until we check what must be filed first (judgement). Some grants pay nothing for work already started.

Regina, our regulation specialist, takes one question: how the AI and child-data rules shape what funders back.

So: which country, and is a round open?

```mandate-board
{
  "title": "AI learning for young children: where public money fits",
  "stage": "qualify",
  "risks_flags": [
    {
      "id": "intent",
      "kind": "flag",
      "severity": "high",
      "title": "What the money is for is not known yet",
      "fix": "Answer the three questions: country and people, round timing, what the money pays for.",
      "cite": ["judgement"]
    },
    {
      "id": "sequencing",
      "kind": "flag",
      "severity": "medium",
      "title": "Signing the round or starting R&D before filing can close doors",
      "fix": "Check what must be filed first before close or project start.",
      "cite": ["judgement"]
    },
    {
      "id": "regina",
      "kind": "flag",
      "severity": "medium",
      "title": "AI used by young children: regulatory read handed to Regina",
      "fix": "Regina assesses how the AI and child-data rules shape funder appetite and positioning.",
      "cite": ["judgement"]
    }
  ]
}
```

## Turn 2: the founder (answer, if_asked)

> We're a Dutch BV in Amsterdam, 12 of us.
> 
> We raised 1.5 million from angels. Now raising a 4 million seed in about six months, one VC is close to a term sheet.
> 
> Yes, real R&D. We're building our own speech model that listens to kids reading aloud, four engineers on it.

## Turn 2: Wincent

Your facts settle the shape: a Dutch BV with four engineers on real R&D, and a round six months out. That makes it an R&D-plus-raise case, Netherlands first, EU in parallel.

**One move this week, before anything else.** The Dutch R&D payroll credit (WBSO) only covers future work, never work already done [w1], and to use it from 1 January 2027 you must file by 20 December 2026 [w2]. Four engineers on a speech model is exactly the payroll it carries (judgement). Miss the date and the first months of 2027 are lost (judgement).

**The raise is your lever, not just your runway.** The state innovation loan for risky tech projects needs co-financing, with at least 55% of costs from other money, and counts AI projects [w5]: your seed round is that co-financing. The regional investor for Noord-Holland takes stakes in fast-growing innovative firms [w4]. And the state lends interest-free to seed funds that invest in tech starters [w3], so your VC may itself carry public money.

At EU level, the single-company accelerator is open to a Dutch SME [c1][c7], but wants technology near market readiness [c4].

Regina takes one point: speech recordings of young children.

Two questions: **which VC is close to a term sheet?** And **is the speech model already working with real children, or still in the lab?**

```mandate-board
{
  "title": "Dutch AI reading-speech startup: public money around the seed",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "field",
      "title": "Who sits under whom",
      "explains": "The national agency runs the R&D credit, the innovation loan and the seed-fund scheme; the province's investor co-invests; the EU accelerator is a separate door.",
      "nodes": [
        {"id": "ezk", "label": "Ministry of Economic Affairs (NL)", "kind": "ministry", "cite": ["unverified"]},
        {"id": "rvo", "label": "RVO, Netherlands Enterprise Agency", "kind": "institution", "parent": "ezk", "cite": ["w1"]},
        {"id": "wbso", "label": "WBSO R&D payroll credit", "kind": "instrument", "parent": "rvo", "status": "open", "note": "File by 20 Dec 2026 for 2027; future work only.", "cite": ["w1", "w2"]},
        {"id": "ik", "label": "Innovatiekrediet (innovation loan)", "kind": "instrument", "parent": "rvo", "status": "probe", "note": "Risky tech incl. AI; at least 55% co-financed: the seed round.", "cite": ["w5"]},
        {"id": "seed", "label": "Seed Capital (state loans to VC funds)", "kind": "programme", "parent": "rvo", "status": "probe", "note": "Reaches you only through a backed fund: is your VC one?", "cite": ["w3"]},
        {"id": "nh", "label": "Province of Noord-Holland", "kind": "regional_body", "cite": ["w4"]},
        {"id": "rom", "label": "ROM InWest (regional development company)", "kind": "institution", "parent": "nh", "status": "probe", "note": "Equity in innovative, fast-growing regional firms; co-investor in the round.", "cite": ["w4"]},
        {"id": "eu", "label": "EISMEA (EU agency)", "kind": "institution", "cite": ["c1"]},
        {"id": "eic", "label": "EIC Accelerator", "kind": "instrument", "parent": "eu", "status": "probe", "note": "Open to a Dutch SME; wants TRL 6-8.", "cite": ["c1", "c4", "c7"]}
      ],
      "cite": ["w1", "w3", "w4", "c1"]
    }
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This week", "steps": [
        {"id": "wbso-file", "label": "File WBSO for 2027 (speech-model work)", "start": 0, "end": 0.4, "owner": "client", "status": "active", "cite": ["w1", "w2"]},
        {"id": "wbso-deadline", "label": "WBSO deadline for a 1 Jan start", "start": "2026-12-20", "milestone": true, "owner": "institution", "status": "planned", "cite": ["w2"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-seed", "label": "Seed Capital: closed for fund applications; next tender", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["w3"]},
        {"id": "w-ik", "label": "Innovatiekrediet 2027 budget and terms", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "sequencing", "kind": "deal_breaker", "severity": "high", "title": "WBSO covers only future work; 20 Dec deadline for 2027", "fix": "File this week through the RVO portal (needs eHerkenning level 3).", "cite": ["w1", "w2", "unverified"]},
    {"id": "intent", "kind": "flag", "severity": "medium", "title": "Which VC, and does it carry public backing?", "fix": "Name the VC; check it against the Seed Capital fund list.", "cite": ["w3", "judgement"]},
    {"id": "regina", "kind": "flag", "severity": "medium", "title": "Speech recordings of young children: regulatory read handed to Regina", "fix": "Regina assesses the AI and child-data rules and how they shape funder appetite.", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [w1] RVO, WBSO application process, retrieved 8 Dec 2026: "u kunt alleen WBSO aanvragen voor toekomstige werkzaamheden" — https://www.rvo.nl/subsidies-financiering/wbso/aanvraagproces
- [w2] Taxlive, retrieved 8 Dec 2026: "dienen hun aanvraag uiterlijk 20 december 2026 in te dienen" (for WBSO from 1 January 2027) — https://www.taxlive.nl/nl/documenten/nieuws/wbso-aanvraag-2027-uiterlijk-20-december-indienen/ (secondary source; confirm on RVO's WBSO calendar)
- [w3] RVO, Seed Capital, retrieved 8 Dec 2026: "De Staat verstrekt via de Seed Capital-regeling een renteloze geldlening aan een investeringsfonds" — https://www.rvo.nl/subsidies-financiering/seed-capital
- [w4] business.gov.nl, Regional development agencies, retrieved 8 Dec 2026: "ROMs primarily invest in innovative and fast-growing businesses in their own region" — https://business.gov.nl/finance-and-taxes/arrange-financing/regional-development-agencies-roms/
- [w5] RVO, Innovatiekrediet, retrieved 8 Dec 2026: "Minimaal 55% van de projectkosten financiert u uit overige middelen"; "Software-, IT- en AI-projecten vallen hier ook onder" — https://www.rvo.nl/subsidies-financiering/innovatiekrediet
- [c1] [c4] [c7] EIC Accelerator, eligibility — https://eic.ec.europa.eu/eic-funding-opportunities/eic-accelerator_en

## Turn 3: the founder (answer, client_agent)

> I'd rather not name the VC until the term sheet's actually in, sorry! The speech model is still being built, but it's not only in the lab. We have a small pilot with two Dutch primary schools, and the kids there are reading aloud to it.

## Turn 3: Wincent

No problem on the VC. You can run the one test yourself when the term sheet lands: if the fund is on the state's seed-fund list, it already lends public money to tech starters [w3], and the regional investor can join alongside it [w4]. Either way, the round is what unlocks the rest.

The school pilot changes the EU picture. Real children using a model still in development reads to me as roughly mid-stage readiness (judgement). That is close to the EU accelerator's band [c4], so it moves from "later" to a 2027 option. Even a near miss earns a quality seal that other funders recognise [c5]. I found no close edtech precedent yet; the awards I see are mostly hardware and AI infrastructure (register records).

The pilot also helps the Dutch innovation loan, which wants steps already taken (unverified, RVO's own guidance). A rough sum: if the speech-model project costs about EUR 1.2M over 18 months, the round must cover at least 55% [w5], and the loan could carry up to about EUR 540k if the small-firm ceiling is 45% (unverified). That is cheap debt carrying the riskiest cost, so less dilution.

The pilot recordings stay with Regina.

Two questions: **is the WBSO filing under way for 20 December?** And **what will the speech model cost over the next 18 months?**

```mandate-board
{
  "title": "Dutch AI reading-speech startup: public money around the seed",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "field",
      "title": "Who sits under whom",
      "explains": "The national agency runs the R&D credit, the innovation loan and the seed-fund scheme; the province's investor co-invests; the EU accelerator is a separate door.",
      "nodes": [
        {"id": "ik", "label": "Innovatiekrediet (innovation loan)", "kind": "instrument", "parent": "rvo", "status": "probe", "note": "Risky tech incl. AI; at least 55% co-financed by the seed round; the school pilot shows steps taken.", "cite": ["w5", "unverified"]},
        {"id": "seed", "label": "Seed Capital (state loans to VC funds)", "kind": "programme", "parent": "rvo", "status": "probe", "note": "Test: is your VC on RVO's fund list?", "cite": ["w3"]},
        {"id": "eic", "label": "EIC Accelerator", "kind": "instrument", "parent": "eu", "status": "probe", "note": "School pilot puts you near TRL 6-8; 2027 option. A near miss earns a Seal of Excellence.", "cite": ["c4", "c5", "judgement"]}
      ],
      "cite": ["w3", "w5", "c4"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 1200000, "label": "Speech-model project, 18 months (assumption, to confirm)"},
    "instruments": [
      {"id": "seed-round", "name": "Seed round (VC lead)", "type": "equity", "amount": 660000, "terms": "Carries at least 55% of project cost as co-financing; dearest money (dilution)", "status": "in_progress", "cite": ["w5", "judgement"]},
      {"id": "ik-loan", "name": "Innovatiekrediet", "type": "loan", "amount": 540000, "terms": "Carries the riskiest development cost; cheap, can be partly forgiven if the tech fails", "status": "probe", "cite": ["w5", "unverified"]},
      {"id": "wbso-credit", "name": "WBSO payroll credit", "type": "grant", "terms": "Reduces the engineers' payroll cost for 2027; future work only", "status": "planned", "cite": ["w1", "w2"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-eic", "label": "EIC Accelerator 2027 cut-offs: confirm in the 2027 Work Programme", "start": 1.5, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "precedent", "kind": "flag", "severity": "low", "title": "No close edtech precedent found at the EU accelerator", "fix": "Frame the speech model as deep tech; keep searching awards for speech and education AI.", "cite": ["judgement"]},
    {"id": "regina", "kind": "flag", "severity": "medium", "title": "Pilot already records young children reading aloud: handed to Regina", "fix": "Regina assesses the AI and child-data rules for the pilot and for funders.", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [w3] RVO, Seed Capital, retrieved 8 Dec 2026: "De Staat verstrekt via de Seed Capital-regeling een renteloze geldlening aan een investeringsfonds" — https://www.rvo.nl/subsidies-financiering/seed-capital (fund list: https://www.rvo.nl/subsidies-financiering/seed-capital/totaaloverzicht-fondsen)
- [w4] business.gov.nl, Regional development agencies, retrieved 8 Dec 2026: "ROMs primarily invest in innovative and fast-growing businesses in their own region" — https://business.gov.nl/finance-and-taxes/arrange-financing/regional-development-agencies-roms/
- [w5] RVO, Innovatiekrediet, retrieved 8 Dec 2026: "Minimaal 55% van de projectkosten financiert u uit overige middelen" — https://www.rvo.nl/subsidies-financiering/innovatiekrediet
- [c4] [c5] EIC Accelerator — https://eic.ec.europa.eu/eic-funding-opportunities/eic-accelerator_en
- Register records (not grounded): EIC Accelerator awards in Wincent's corpus.

## Turn 4: the founder (answer, if_asked+client_agent)

> Never claimed anything like that. I don't really know how it works.
> 
> No WBSO filing yet, honestly. We've never claimed any R&D tax relief, so this is new to me. On the cost, I don't have a number. It's mostly the four engineers' salaries plus computing costs, and I'll ask my co-founder to work it out properly.

## Turn 4: Wincent

That's fine. Most founders meet it for the first time this way. Here is how it works.

WBSO is not a grant. It lowers the wage tax you already pay on staff doing R&D, and as an employer you can also count other R&D costs [w6]. Building new software counts, as long as the work is planned and still to come [w6]. For 2027 the rate is 36% of R&D wages in the first band, and 50% for starters [w6]. Having never claimed, you are probably a starter (unverified; check RVO's definition).

A rough sum: if the four engineers cost about EUR 280k in R&D wages a year, the starter rate is worth about EUR 140k off your wage tax in 2027 (judgement, from that assumption). Your co-founder's number will replace mine.

The catch is the date. To start on 1 January you file by 20 December [w6], logging in with eHerkenning level 3 [w6]. You also need to keep a record of R&D hours per person, per day [w6]. A two-page description of the speech-model project is enough to start; you do not need the cost number to file (unverified).

The one thing not to do: wait for the round. Hours worked in January before you have filed don't count, ever [w1].

One question: **does the company already have eHerkenning level 3?** If not, getting it is the first call tomorrow.

```mandate-board
{
  "title": "Dutch AI reading-speech startup: public money around the seed",
  "stage": "investigate",
  "process_maps": [
    {
      "id": "wbso-filing",
      "title": "How the WBSO filing works",
      "explains": "File before the work, keep hours, take the credit through your wage-tax returns.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "bv", "name": "Your BV (finance lead)", "side": "market"},
        {"id": "rvo", "name": "RVO, WBSO team", "side": "public-capital"}
      ],
      "steps": [
        {"id": "eh3", "label": "Get eHerkenning level 3 with RVO authorisation", "kind": "document", "actor": "bv", "timing": "this week", "cite": ["w6"], "gates": [{"label": "eHerkenning level 3 plus RVO services authorisation", "cite": ["w6"]}]},
        {"id": "file", "label": "File the speech-model project for 2027", "kind": "deadline", "actor": "bv", "timing": "by 20 Dec 2026", "cite": ["w6"], "gates": [{"label": "Future work only", "cite": ["w1"]}, {"label": "New software, planned systematically, in the EU", "cite": ["w6"]}]},
        {"id": "decide", "label": "RVO issues the decision (S&O-verklaring)", "kind": "decision", "actor": "rvo", "cite": ["unverified"]},
        {"id": "log", "label": "Keep R&D hours per person, per project, per day", "kind": "step", "actor": "bv", "timing": "all of 2027", "cite": ["w6"], "gates": [{"label": "Records and evidence of progress kept", "cite": ["w6"]}]},
        {"id": "claim", "label": "Take the reduction in the monthly wage-tax return", "kind": "step", "actor": "bv", "cite": ["unverified"]}
      ],
      "flow": [{"from": "eh3", "to": "file"}, {"from": "file", "to": "decide"}, {"from": "decide", "to": "log"}, {"from": "log", "to": "claim"}],
      "leverage": [
        {"id": "deadline", "at": "file", "kind": "timing_window", "label": "20 December for a 1 January start", "why": "Hours before the filing never count.", "how": "File first; refine with a second filing later in the year.", "side": "public-capital", "cite": ["w1", "w6"]}
      ],
      "cite": ["w6"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "instruments": [
      {"id": "wbso-credit", "name": "WBSO payroll credit (starter rate)", "type": "grant", "amount": 140000, "terms": "Cuts wage tax on the engineers' R&D hours; the cheapest money, no dilution. Assumes EUR 280k R&D wages at 50%", "status": "planned", "cite": ["w6", "judgement"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This week", "steps": [
        {"id": "eh3", "label": "Get eHerkenning level 3", "start": 0, "end": 0.25, "owner": "client", "status": "planned", "cite": ["w6"]},
        {"id": "wbso-file", "label": "File WBSO for 2027 (speech-model work)", "start": 0.1, "end": 0.4, "owner": "client", "status": "active", "depends_on": ["eh3"], "cite": ["w6"]},
        {"id": "cost", "label": "Co-founder costs the speech model over 18 months", "start": 0, "end": 1, "owner": "client", "status": "planned", "cite": ["judgement"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "sequencing", "kind": "deal_breaker", "severity": "high", "title": "WBSO covers only future work; 20 Dec deadline for 2027", "fix": "Get eHerkenning 3 now and file before 20 December.", "cite": ["w1", "w6"]},
    {"id": "starter", "kind": "flag", "severity": "low", "title": "Starter rate assumed, not confirmed", "fix": "Check RVO's starter definition when filing.", "cite": ["unverified"]}
  ]
}
```

**Sources**
- [w1] RVO, WBSO application process, retrieved 8 Dec 2026: "u kunt alleen WBSO aanvragen voor toekomstige werkzaamheden" — https://www.rvo.nl/subsidies-financiering/wbso/aanvraagproces
- [w6] RVO, WBSO, retrieved 8 Dec 2026. The page states: the first-band rate of 36% (50% for starters), a 2027 first-band threshold of EUR 401,187, login with eHerkenning level 3, the 20 December deadline for a 1 January start, and that hours are kept per person, per project, per day. These words are summarised from RVO's Dutch page, not quoted verbatim, so re-read the page when filing. — https://www.rvo.nl/subsidies-financiering/wbso

## Turn 5: the founder (answer, client_agent)

> No idea, honestly. I've heard the word but I don't think we've ever used it. I'll ask our bookkeeper tomorrow morning. If we don't have it, I'll sort it out straight away.

## Turn 5: Wincent

Good. If the bookkeeper says no, there is a fallback: an adviser or your bookkeeper can often file on your behalf under their own authorisation (unverified; ask them tomorrow too). Either way, the 20 December deadline holds [w6].

With WBSO moving, here is the whole field, drawn on the board. Four doors fit you; none is a recommendation yet.

- **WBSO** (national): open, filing now [w6].
- **Innovation loan** (national): fits the speech model, with the round as co-financing [w5]. It is debt, partly forgiven if the technology fails [w5].
- **Regional investor, ROM InWest**: you qualify because you are based in Noord-Holland, and digital is one of its focus areas [w7]. It invests directly or brings in investors [w7]. It would come in as part of your round, so your VC's view matters (judgement).
- **EU accelerator**: a large grant, optionally with EU equity (unverified on amounts), open to you [c1][c7]. The most competitive door and the slowest (judgement).

Two more are parked. The state seed-fund scheme reaches you only through your VC [w3]. Selling to schools is a customer route, not funding (judgement).

Which way do you lean: **keep it Dutch and fast around the round, or also go for the EU grant, which is bigger but slower and uncertain?**

```mandate-board
{
  "title": "Dutch AI reading-speech startup: public money around the seed",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eic", "name": "EIC Accelerator", "institution": "EISMEA", "status": "probe", "why": "Open to a Dutch SME; school pilot puts you near TRL 6-8; very competitive.", "conditions": ["Single SME applicant", "TRL 6-8", "Short application, then full application and interview"], "cite": ["c1", "c4", "c7", "judgement"]}
      ]},
      {"id": "nl", "level": "national", "label": "Netherlands", "country": "NL", "doors": [
        {"id": "wbso", "name": "WBSO R&D payroll credit", "institution": "RVO", "status": "open", "why": "Engineers' R&D wages on new software; file by 20 Dec for 2027.", "conditions": ["Future work only", "eHerkenning level 3", "Hours log per person per day"], "cite": ["w1", "w6"]},
        {"id": "ik", "name": "Innovatiekrediet", "institution": "RVO", "status": "probe", "why": "Risky tech incl. AI; seed round as the 55% co-financing.", "conditions": ["At least 55% co-financed", "First pledge on project assets", "No dividends or other repayments while outstanding"], "cite": ["w5"]},
        {"id": "seed", "name": "Seed Capital", "institution": "RVO", "via": "a backed VC fund only", "status": "park", "why": "State loans go to funds, not startups; test the VC against the list.", "cite": ["w3"]}
      ]},
      {"id": "nh", "level": "regional", "label": "Noord-Holland", "country": "NL", "doors": [
        {"id": "rom", "name": "ROM InWest investment", "institution": "ROM InWest", "status": "probe", "why": "Based in Noord-Holland; digital is a focus; invests or brings investors.", "cite": ["w4", "w7"]}
      ]},
      {"id": "ams", "level": "regional", "label": "Amsterdam (local)", "country": "NL", "doors": [
        {"id": "ams-local", "name": "City of Amsterdam innovation support", "institution": "Gemeente Amsterdam", "status": "probe", "why": "Not yet researched; to confirm.", "cite": ["unverified"]}
      ]},
      {"id": "cust", "level": "customer", "label": "Schools", "country": "NL", "doors": [
        {"id": "schools", "name": "Sales to primary schools", "institution": "School boards", "status": "park", "why": "Customer route, not funding; revisit after the raise.", "cite": ["judgement"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "rvo", "name": "RVO (Netherlands Enterprise Agency)", "side": "public-capital", "country": "NL", "units": [
        {"id": "rvo-ik", "name": "Innovatiekrediet team", "roles": [
          {"id": "ik-p1", "role": "Head of the Innovatiekrediet line", "priority": "P1", "reach": "Through the free Quick Scan and the advisor it assigns", "status": "to_approach", "cite": ["unverified"]},
          {"id": "ik-p2", "role": "Innovatiekrediet advisor", "priority": "P2", "reach": "Monthly online Q&A hour or the Quick Scan", "status": "to_approach", "cite": ["unverified"]}
        ]},
        {"id": "rvo-wbso", "name": "WBSO team", "roles": [
          {"id": "wbso-p2", "role": "WBSO advisor", "priority": "P2", "reach": "RVO's WBSO helpdesk", "status": "to_approach", "cite": ["unverified"]}
        ]}
      ]},
      {"id": "rom", "name": "ROM InWest", "side": "public-capital", "country": "NL", "units": [
        {"id": "rom-inv", "name": "Investments", "roles": [
          {"id": "rom-p1", "role": "Investment manager, digital", "priority": "P1", "reach": "Quickscan on rominwest.nl, or info@rominwest.nl", "status": "to_approach", "cite": ["w7", "unverified"]},
          {"id": "rom-p2", "role": "Business developer", "priority": "P2", "reach": "Quickscan intake", "status": "to_approach", "cite": ["w7"]}
        ]}
      ]},
      {"id": "nh-prov", "name": "Province of Noord-Holland", "side": "political", "country": "NL", "units": [
        {"id": "nh-ez", "name": "Economic affairs", "roles": [
          {"id": "nh-p2", "role": "Deputy (gedeputeerde) for economy, ROM shareholder", "priority": "P2", "reach": "Only if the ROM stalls; through the provincial economy team", "status": "to_approach", "cite": ["unverified"]}
        ]}
      ]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This week", "steps": [
        {"id": "eh3-check", "label": "Bookkeeper: do we have eHerkenning 3? Can they file for us?", "start": 0.05, "end": 0.1, "owner": "client", "status": "active", "cite": ["w6", "unverified"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-seed", "label": "Seed Capital: is the VC on RVO's fund list (at term sheet)", "start": 1, "milestone": true, "owner": "client", "status": "planned", "cite": ["w3"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "ik-terms", "kind": "flag", "severity": "medium", "title": "Innovation loan takes first pledge on project assets and blocks dividends and other repayments", "fix": "Raise it with the VC before the term sheet is final.", "cite": ["w5"]}
  ]
}
```

**Sources**
- [w3] RVO, Seed Capital — https://www.rvo.nl/subsidies-financiering/seed-capital
- [w4] business.gov.nl, Regional development agencies — https://business.gov.nl/finance-and-taxes/arrange-financing/regional-development-agencies-roms/
- [w5] RVO, Innovatiekrediet, retrieved 8 Dec 2026: "Minimaal 55% van de projectkosten financiert u uit overige middelen" — https://www.rvo.nl/subsidies-financiering/innovatiekrediet
- [w6] RVO, WBSO — https://www.rvo.nl/subsidies-financiering/wbso
- [w7] ROM InWest, homepage, retrieved 8 Dec 2026: "ambitieuze start- en scale-ups en mkb-bedrijven in Noord-Holland"; "We brengen je in contact met mogelijke investeerders en investeren waar nodig ook zelf in jouw onderneming" — https://www.rominwest.nl
- [c1] [c7] EIC Accelerator — https://eic.ec.europa.eu/eic-funding-opportunities/eic-accelerator_en

## Turn 6: the founder (options, script)

> OK, that is the picture. What are our options, broadly?

## Turn 6: Wincent

Broadly, there are three ways to play it, from least to most effort.

**1. Tax credit only.** WBSO, filed now, and the round as planned. Low effort and no dilution, but public money stays a small share of your budget (judgement).

**2. Dutch package around the round.** WBSO, plus the innovation loan for the speech model, plus asking ROM InWest into the round. The order matters: the loan needs the round as co-financing [w5], so you file once the term sheet is in. RVO decides within 8 to 16 weeks of a complete application (unverified, RVO guidance), which fits a six-month raise (judgement). The loan is cheaper than equity because you give up no shares. But it gives RVO first claim on the project's assets and blocks dividends until repaid [w5].

**3. Dutch package plus the EU accelerator.** The biggest prize that costs you no shares, but slow and highly competitive (judgement). Even if you narrowly miss, you earn a seal that other funders recognise [c5]. It's a 2027 effort to run in parallel, not something to lean on for this round (judgement).

One thing to check on options 2 and 3: whether WBSO and the loan can both cover the same engineers' salaries. I haven't confirmed that. RVO can answer it in the loan's free quick scan (unverified).

My early read is that option 2 is the core. **Do you have the bandwidth to add the EU application in the next six months, while raising?**

```mandate-board
{
  "title": "Dutch AI reading-speech startup: public money around the seed",
  "stage": "options",
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 1200000, "label": "Speech-model project, 18 months (assumption, co-founder to confirm)"},
    "instruments": [
      {"id": "wbso-credit", "name": "WBSO payroll credit (starter rate)", "type": "grant", "amount": 140000, "terms": "Cuts wage tax on the engineers' R&D hours; cheapest money, no dilution", "status": "planned", "cite": ["w6", "judgement"]},
      {"id": "seed-round", "name": "Seed round (VC lead)", "type": "equity", "amount": 660000, "terms": "At least 55% of project cost as the loan's co-financing; dearest money (dilution)", "status": "in_progress", "cite": ["w5", "judgement"]},
      {"id": "ik-loan", "name": "Innovatiekrediet", "type": "loan", "amount": 540000, "terms": "Carries the riskiest development cost; no dilution; first pledge on project assets, no dividends until repaid", "status": "probe", "cite": ["w5", "unverified"]},
      {"id": "rom-equity", "name": "ROM InWest in the round", "type": "public_coinvest", "terms": "Same price as VC equity; adds a public co-investor to the round, size to confirm", "status": "probe", "cite": ["w7", "judgement"]},
      {"id": "eic-grant", "name": "EIC Accelerator grant (and optional EU equity)", "type": "grant", "terms": "Non-dilutive grant for scale-up of the model; equity part dilutes; slow and competitive", "status": "parked", "cite": ["c4", "unverified"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "dutch", "label": "Option 2: Dutch stack", "steps": [
        {"id": "wbso-file", "label": "File WBSO for 2027", "start": 0.1, "end": 0.4, "owner": "client", "status": "active", "cite": ["w6"]},
        {"id": "ik-quickscan", "label": "Innovatiekrediet free Quick Scan", "start": 1, "end": 2, "owner": "client", "status": "planned", "cite": ["unverified"]},
        {"id": "rom-intake", "label": "ROM InWest quickscan intake", "start": 2, "end": 3, "owner": "client", "status": "planned", "cite": ["w7"]},
        {"id": "ts", "label": "Term sheet in", "start": 3, "milestone": true, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "ik-file", "label": "File Innovatiekrediet with the round as co-financing", "start": 3, "end": 4, "owner": "client", "status": "planned", "depends_on": ["ts", "ik-quickscan"], "cite": ["w5"]}
      ]},
      {"id": "eu", "label": "Option 3: EU accelerator", "steps": [
        {"id": "eic-short", "label": "EIC short application (if bandwidth allows)", "start": 2, "end": 4, "owner": "client", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "cumulation", "kind": "flag", "severity": "medium", "title": "Can WBSO and the innovation loan both cover the same salaries?", "fix": "Ask RVO in the Innovatiekrediet Quick Scan.", "cite": ["unverified"]},
    {"id": "bandwidth", "kind": "flag", "severity": "medium", "title": "Raising and an EU application at once can stretch a 12-person team", "fix": "Decide now whether EU runs in parallel or waits until after the close.", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [w5] RVO, Innovatiekrediet — https://www.rvo.nl/subsidies-financiering/innovatiekrediet
- [w6] RVO, WBSO — https://www.rvo.nl/subsidies-financiering/wbso
- [w7] ROM InWest — https://www.rominwest.nl
- [c5] EIC Accelerator, Seal of Excellence — https://eic.ec.europa.eu/eic-funding-opportunities/eic-accelerator_en

## Turn 7: the founder (pushback, script)

> Honestly I was hoping for a grant. Isn't there EU money for edtech and AI? Horizon or something?

## Turn 7: Wincent

There is EU money, but less of it than the word Horizon suggests for a company of your size.

The Horizon grant you can win on your own is the EU accelerator I mentioned: it takes single startups [c1], and it is the one for you. Most other Horizon money funds partnerships of at least three organisations in three countries (unverified; each call sets its own rule). Those are usually led by universities and take a year or more, and you would get only a share of the money (judgement).

Two things are worth knowing before you set your heart on a grant.

First, WBSO is effectively grant money: you never pay it back [w6]. At about EUR 140k it may be your biggest early win (judgement).

Second, there is a real grant close to home. Noord-Holland and the national government jointly fund R&D partnerships: 35% of costs, up to EUR 350k, but only where at least two SMEs work together [w8]. This year's window closed on 15 September [w8]. A 2027 round is likely, but not confirmed (unverified).

So the honest picture: the EU accelerator is your shot at a grant, the regional partnership grant is open to you if you have a partner, and the Dutch loan is the reliable core.

One question decides which grant: **would you build part of the speech model with a partner, such as a university speech lab or another small company?**

```mandate-board
{
  "title": "Dutch AI reading-speech startup: public money around the seed",
  "stage": "prioritise",
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eic", "name": "EIC Accelerator", "institution": "EISMEA", "status": "probe", "why": "The Horizon grant a single startup can win alone; very competitive.", "cite": ["c1", "c4", "judgement"]},
        {"id": "horizon-collab", "name": "Horizon Europe collaborative calls (AI, education)", "institution": "European Commission", "via": "a multi-country consortium", "status": "park", "why": "Partnerships across countries, usually university-led; slow; you would hold a slice.", "cite": ["unverified", "judgement"]}
      ]},
      {"id": "nh", "level": "regional", "label": "Noord-Holland", "country": "NL", "doors": [
        {"id": "mit-rd", "name": "MIT R&D partnership grant, Noord-Holland", "institution": "Province of Noord-Holland with the state", "via": "at least two SMEs together", "status": "park", "why": "35% up to EUR 350k; 2026 window closed 15 Sept; needs an SME partner; 2027 round to confirm.", "conditions": ["Lead applicant established in Noord-Holland", "At least two SMEs", "Industrial research or experimental development"], "cite": ["w8", "unverified"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "instruments": [
      {"id": "mit-grant", "name": "MIT R&D partnership grant", "type": "grant", "amount": 350000, "terms": "Carries 35% of a joint R&D project's costs; non-dilutive; only with an SME partner", "status": "parked", "cite": ["w8"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-mit", "label": "Noord-Holland MIT 2027 regulation and window", "start": 4, "milestone": true, "owner": "us", "status": "planned", "cite": ["w8", "unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "grant-bias", "kind": "flag", "severity": "medium", "title": "Chasing a grant can crowd out the reliable money", "fix": "Keep WBSO and the Dutch loan as the core; treat the EU grant as a parallel shot.", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [c1] EIC Accelerator, "Single start-up or SME (including spin-outs)" — https://eic.ec.europa.eu/eic-funding-opportunities/eic-accelerator_en
- [w6] RVO, WBSO — https://www.rvo.nl/subsidies-financiering/wbso
- [w8] Province of Noord-Holland, Uitvoeringsregeling MKB innovatiestimulering R&D samenwerkingsprojecten 2026, retrieved 8 Dec 2026: "minimaal twee MKB-ondernemingen in een samenwerkingsverband"; "35% van de subsidiabele kosten tot een maximum van € 350.000,-"; "in de periode van 9 juni 2026 tot en met 15 september 2026 voor 17:00 uur" — https://lokaleregelgeving.overheid.nl/CVDR757568

## Turn 8: the founder (answer, client_agent)

> Right now the four of us, well, our four engineers, are building it all in-house. No partner yet. I'd be open to a university speech lab if it actually helps the model and doesn't slow us down. I just don't know anyone there yet.

## Turn 8: Wincent

I found the lab, and something you should know about it.

Radboud University's Centre for Language and Speech Technology built the first Dutch reading tutor that listens to children read aloud and gives instant feedback [w9]. The project was publicly funded by NRO, the national education research body, with a publisher and a speech company as partners [w9]. That is your precedent: public money has already backed a lab-plus-company team on exactly your problem. The project coordinator named is Helmer Strik [w9] (the page is undated, so verify before contacting).

Three consequences:

- **A lab partner does not open the regional grant.** That grant needs two SMEs [w8], and a university is not one (judgement).
- **It opens a different door:** education-research funding of the kind NRO gave [w9]. I haven't checked NRO's current calls yet (unverified).
- **There is already a competitor in schools.** The publisher and the speech company went on to build a new version with the researchers [w9]. EU evaluators and the lab itself will ask what you do that it doesn't (judgement).

One thing not to do yet: approach the lab before you can answer that question. They already have industry partners (judgement).

So the deciding question: **what does your speech model do that the existing Dutch reading tutor doesn't?**

```mandate-board
{
  "title": "Dutch AI reading-speech startup: public money around the seed",
  "stage": "prioritise",
  "routes": {
    "levels": [
      {"id": "nl", "level": "national", "label": "Netherlands", "country": "NL", "doors": [
        {"id": "nro", "name": "NRO education-research funding (lab plus company)", "institution": "NRO", "via": "a university research partner", "status": "probe", "why": "Funded the Radboud reading tutor with industry partners; current calls not yet checked.", "cite": ["w9", "unverified"]}
      ]},
      {"id": "nh", "level": "regional", "label": "Noord-Holland", "country": "NL", "doors": [
        {"id": "mit-rd", "name": "MIT R&D partnership grant, Noord-Holland", "institution": "Province of Noord-Holland with the state", "via": "at least two SMEs together", "status": "park", "why": "A university partner does not count as the second SME; needs an SME partner.", "cite": ["w8", "judgement"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "radboud", "name": "Radboud University", "side": "market", "country": "NL", "units": [
        {"id": "clst", "name": "Centre for Language and Speech Technology (CLST)", "roles": [
          {"id": "clst-p1", "role": "Helmer Strik, coordinator of the DART reading-tutor project (page undated; verify before contacting)", "priority": "P1", "reach": "Only once the differentiation is clear; warm intro preferred", "status": "to_approach", "cite": ["w9"]}
        ]}
      ]},
      {"id": "nro", "name": "NRO (National Education Research Organisation)", "side": "public-capital", "country": "NL", "units": [
        {"id": "nro-prog", "name": "Programme team for education research calls", "roles": [
          {"id": "nro-p1", "role": "Programme manager for the relevant call", "priority": "P1", "reach": "Through the call page, once a call is identified", "status": "to_approach", "cite": ["unverified"]}
        ]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "competitor", "kind": "flag", "severity": "high", "title": "An ASR reading tutor already runs in Dutch schools (Radboud with Zwijsen and NovoLanguage)", "fix": "Write down your differentiation before any EU application or lab approach.", "cite": ["w9", "judgement"]},
    {"id": "ip", "kind": "flag", "severity": "medium", "title": "A university partnership raises IP and speed questions", "fix": "Agree IP ownership and scope before any joint application.", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [w8] Province of Noord-Holland, MIT R&D partnership regulation 2026: "minimaal twee MKB-ondernemingen in een samenwerkingsverband" — https://lokaleregelgeving.overheid.nl/CVDR757568
- [w9] Radboud University, "Learning to read better with software that listens and gives feedback", retrieved 8 Dec 2026: "very first Reading Tutor with automatic speech recognition (ASR) developed for Dutch that provides instant feedback"; DART "was funded by the National Education Research Organisation (NRO)" — https://www.ru.nl/en/research/research-news/learning-to-read-better-with-software-that-listens-and-gives-feedback

## Turn 9: the founder (fact_change, script)

> Big news: our VC wants to close the seed in six weeks, not six months!

## Turn 9: Wincent

Good news, and it changes the order of the plan. Three things move.

**ROM InWest: now or not in this round.** It invests directly or brings in investors [w7]. But a public investor joining a round that closes in six weeks, over the holidays, is tight (judgement). If you want it in, send its intake form this week and tell your VC first (judgement). If not, keep it for the next round.

**The innovation loan: the round still provides the co-financing [w5].** The risk is timing. Ask RVO in the free quick scan whether money raised and spent before you apply still counts (unverified). Define the loan's project as the next phase of the model, starting after you file, so nothing you have already spent is at stake (judgement). This year's loan budget runs to 31 December; I haven't seen the 2027 terms yet (unverified).

**The term sheet itself.** The loan gives RVO first claim on the project's assets and blocks dividends and other repayments [w5]. Your VC should see that before signing, not after (judgement). When the term sheet lands, check the fund against the state's seed-fund list [w3].

Unchanged: WBSO by 20 December [w6].

The decision for you this week: **do you want ROM InWest in this round, yes or no?**

```mandate-board
{
  "title": "Dutch AI reading-speech startup: public money around the seed",
  "stage": "prioritise",
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This week", "steps": [
        {"id": "eh3-check", "label": "Bookkeeper: do we have eHerkenning 3? Can they file for us?", "start": 0.05, "end": 0.1, "owner": "client", "status": "active", "cite": ["w6", "unverified"]},
        {"id": "wbso-file", "label": "File WBSO for 2027", "start": 0.1, "end": 0.4, "owner": "client", "status": "active", "depends_on": ["eh3-check"], "cite": ["w6"]},
        {"id": "rom-decide", "label": "Decide: ROM InWest in this round? If yes, intake and tell the VC", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["w7", "judgement"]}
      ]},
      {"id": "dutch", "label": "Option 2: Dutch stack", "steps": [
        {"id": "ik-quickscan", "label": "Innovatiekrediet Quick Scan: does pre-application round money count?", "start": 0.25, "end": 1, "owner": "client", "status": "planned", "cite": ["unverified"]},
        {"id": "ts", "label": "Term sheet in: check fund list; show VC the loan terms", "start": 0.75, "milestone": true, "owner": "client", "status": "planned", "cite": ["w3", "w5"]},
        {"id": "close", "label": "Seed closes (about six weeks)", "start": 1.5, "milestone": true, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "ik-file", "label": "File Innovatiekrediet for the next model phase, round as co-financing", "start": 1.5, "end": 2.5, "owner": "client", "status": "planned", "depends_on": ["close", "ik-quickscan"], "cite": ["w5"]},
        {"id": "rom-intake", "label": "ROM InWest intake (only if yes this week; else next round)", "start": 0.25, "end": 1.5, "owner": "client", "status": "planned", "depends_on": ["rom-decide"], "cite": ["w7"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-ik", "label": "Innovatiekrediet 2027 budget and terms (2026 programme ends 31 Dec)", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "ik-terms", "kind": "flag", "severity": "high", "title": "Innovation loan takes first pledge on project assets and blocks dividends and repayments", "fix": "Show the VC before the term sheet is signed.", "cite": ["w5", "judgement"]},
    {"id": "ik-timing", "kind": "flag", "severity": "high", "title": "Round closes before the loan is filed: does the money still count as co-financing?", "fix": "Ask in the Quick Scan; scope the loan to the next model phase starting after filing.", "cite": ["unverified", "judgement"]},
    {"id": "rom-timing", "kind": "flag", "severity": "medium", "title": "Six weeks over the holidays is tight for a public co-investor", "fix": "Intake this week or plan ROM InWest for the next round.", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [w3] RVO, Seed Capital — https://www.rvo.nl/subsidies-financiering/seed-capital
- [w5] RVO, Innovatiekrediet — https://www.rvo.nl/subsidies-financiering/innovatiekrediet
- [w6] RVO, WBSO — https://www.rvo.nl/subsidies-financiering/wbso
- [w7] ROM InWest — https://www.rominwest.nl

## Turn 10: the founder (regulatory, script)

> One of our angels asked whether the AI Act makes us high risk. Should I worry about that for funding?

## Turn 10: Wincent

Whether you count as high risk is Regina's call, not mine, and I've passed her the exact question. Does a speech model that listens to young children reading, used in schools, fall into the AI Act's high-risk categories? And what does recording children in the pilot require? She will come back with the answer and what it means for you.

On the funding side, here is what I can tell you:

- **Your VC will ask before closing.** With six weeks left, you want Regina's answer in the data room, not a shrug (judgement).
- **The EU accelerator and the Dutch loan will both judge how credible the plan is.** A clear compliance plan reads as maturity; a vague one reads as risk (judgement).
- **If compliance work is needed, it's a cost to plan for, not a reason to stop.** Part of it may fall inside the R&D project the loan pays for (unverified; depends on Regina's answer and RVO).

So: until Regina has looked, worry about having an answer, not about what the answer is (judgement).

Meanwhile, one decision is still open this week: **ROM InWest in this round, yes or no?**

```mandate-board
{
  "title": "Dutch AI reading-speech startup: public money around the seed",
  "stage": "prioritise",
  "risks_flags": [
    {"id": "regina", "kind": "flag", "severity": "high", "title": "AI Act classification and children's voice data: handed to Regina", "fix": "Regina answers whether the model is high risk and what the pilot recordings require; answer goes in the data room before close.", "cite": ["judgement"]},
    {"id": "compliance-cost", "kind": "flag", "severity": "medium", "title": "Compliance work may add cost to the R&D plan", "fix": "Budget it once Regina has answered; ask RVO whether it can sit in the loan's project.", "cite": ["unverified"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This week", "steps": [
        {"id": "regina-read", "label": "Regina: AI Act and child-data read for the data room", "start": 0, "end": 1, "owner": "us", "status": "active", "cite": ["judgement"]}
      ]}
    ]
  }
}
```

## Turn 11: the founder (answer, if_asked)

> Parents pay a monthly subscription, kids are 4 to 8. We have a small pilot with two Dutch schools too.

## Turn 11: Wincent

Useful, thank you. I've passed both facts to Regina: parents are the paying customers, the children are aged 4 to 8, and there's the school pilot. Who signs up and where the model is used both matter to her answer (judgement).

On the money side, this helps you in two ways.

- **Paying parents prove there's a market.** The innovation loan is for technology that private funders find too risky [w5], so RVO will want to see that the market is real. A paid subscription is the strongest evidence you can bring (judgement). The same goes for the EU accelerator, which backs innovations with the potential to create or disrupt markets [c4].
- **The schools stay a pilot, not a funding route,** for now. They matter later as a second channel and as evidence that teachers use the product (judgement).

One boundary to keep clean: WBSO covers the technical work on the model [w6], not app features, marketing or support for subscribers (judgement). Keep those hours separate in the engineers' hours log from day one.

Two things from you:

1. **ROM InWest in this round, yes or no?** That's the one with a deadline on it.
2. **Roughly how many families pay today?** That sets how strong the market case is for the loan and the EU grant.

```mandate-board
{
  "title": "Dutch AI reading-speech startup: public money around the seed",
  "stage": "prioritise",
  "routes": {
    "levels": [
      {"id": "cust", "level": "customer", "label": "Schools", "country": "NL", "doors": [
        {"id": "schools", "name": "Sales to primary schools", "institution": "School boards", "status": "park", "why": "Two-school pilot; parents pay today. A later second channel and usage evidence.", "cite": ["judgement"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "wbso-scope", "kind": "flag", "severity": "medium", "title": "WBSO covers model R&D, not app features, marketing or support", "fix": "Split the engineers' hours log by project from 1 January.", "cite": ["w6", "judgement"]},
    {"id": "regina", "kind": "flag", "severity": "high", "title": "AI Act and child data: B2C parents, children 4 to 8, school pilot, handed to Regina", "fix": "Regina's answer in the data room before close.", "cite": ["judgement"]}
  ]
}
```

## Turn 12: the founder (brief, script)

> We are running out of time on our side. Can you write up what we have as a brief now?

## Turn 12: Wincent

# Brief: public money around the seed

## The answer
Lead with the Dutch package around your seed round: WBSO, the R&D payroll tax credit, on your engineers' wages now; then the innovation loan (Innovatiekrediet) on the next phase of the speech model, with the round as its co-financing [w5][w6]. The EU accelerator is your 2027 grant shot, once you can say what you do that the existing Dutch reading tutor does not [c1][w9]. ROM InWest joins this round only if you say yes this week (judgement).

## Your next three moves
1. **By 20 December:** file WBSO for 2027 on RVO's portal with eHerkenning level 3 [w6]. Your bookkeeper checks tomorrow whether you have it.
2. **This week:** decide on ROM InWest. If yes, tell your VC, then contact Gijs Schot, Investment Manager Digitalisering [w10].
3. **Before signing the term sheet:** take RVO's no-obligation loan quick scan [w5], show your VC the loan terms [w5], check the fund against RVO's seed-fund list [w3].

## Who to talk to
| Route | Body > unit | Person, role, as of | Why this level |
|---|---|---|---|
| Netherlands: WBSO | RVO > WBSO [w6] | By function: WBSO helpdesk. Stakeholders tool checked for RVO: no chart held, no holder published | A filing, not a negotiation |
| Netherlands: Innovatiekrediet | RVO > Innovatiekrediet [w5] | By function: the advisor the quick scan assigns. Stakeholders tool checked for RVO: no holder published | Owns the eligibility read |
| Noord-Holland: ROM InWest | ROM InWest > Investments, digital [w10] | Gijs Schot, Investment Manager Digitalisering; P2 Jorn Eiting van Liempt, Business Developer Digitalisering; 8 Dec 2026 [w10] | Owns digital deals |
| EU: EIC Accelerator | EISMEA > EIC > E.03 Accelerator > E.03.1 Open Accelerator [c10][c11] | Marco Grancagnolo, Head of Sector, Nov 2026 [c11]; escalation Denisa Perrin, Head of Unit [c10] | Apply via the portal; contact on programme questions only |

**Parked:** Horizon Europe partnership calls (multi-country, slow; judgement); Seed Capital (only through your VC [w3]); NRO with the Radboud lab (after the differentiation [w9]); schools (a sales channel; judgement); Amsterdam city support (not researched; judgement).

## What to expect on the lead route (Innovatiekrediet)
- Quick scan, then a full application with the round as at least 55% co-financing [w5].
- A decision within 8 to 16 weeks [w11].
- Odds: fair, if technical risk and paying parents are both shown (judgement).

## What we need you to decide
1. **ROM InWest in this round?** Yes only if your VC welcomes it this week (judgement).
2. **Accept the loan terms** (first pledge on project assets, no dividends until repaid) [w5]? Yes; cheaper than equity (judgement).
3. **EU accelerator in 2027?** Yes, after the close (judgement).

## Detail

**Options weighed**
- Netherlands, WBSO: lead, open now; 36% of R&D wages in the first band, 50% for starters [w6]; about EUR 140k if R&D wages are EUR 280k (judgement, assumption).
- Netherlands, Innovatiekrediet: lead loan; covers AI projects, at least 55% co-financed [w5]; partly forgivable if the technology fails [w5].
- Noord-Holland, ROM InWest: probe; invests in firms based in Noord-Holland, digital is a focus [w7].
- EU, EIC Accelerator: second; single startups, TRL 6-8 [c1][c4]; a near miss earns a Seal of Excellence [c5].
- EU, Horizon Europe partnership calls: parked; multi-country (unverified), slow, a share for you (judgement).
- Netherlands, Seed Capital: parked; the state lends to VC funds, not to you [w3].
- Noord-Holland, MIT R&D grant: parked; 35% up to EUR 350k, needs two SMEs; 2026 window closed 15 Sept [w8]; 2027 round to confirm (unverified).
- Netherlands, NRO with a university lab: probe later; NRO funded Radboud's reading tutor with industry partners [w9]; calls not checked (unverified).
- Amsterdam, city support: not researched (unverified).
- Schools: parked as funding; a later sales channel (judgement).

**Plan.** This week: eHerkenning, WBSO, ROM decision. Before signing: quick scan, VC sees the loan terms, fund list check. After the close (about six weeks): file the loan for the next model phase. 2027: EIC short application. Not yet: approaching the Radboud lab before the differentiation is written (judgement).

**Risks.** WBSO covers future work only [w1]: file first. Round money spent before the loan is filed may not count: ask in the quick scan (unverified). WBSO covers model R&D, not app features or marketing: keep those hours separate (judgement). A speech-recognition reading tutor already runs in Dutch schools [w9]. AI Act classification and children's voice data: with Regina; her answer goes in the data room before close.

**Watchlist.** Innovatiekrediet 2027 budget (2026 programme ends 31 Dec [w5]); EIC 2027 deadlines (unverified); Noord-Holland MIT 2027 regulation (unverified); Seed Capital next tender [w3].

**Precedents.** Innovatiekrediet: none found. ROM InWest: Healthplus.ai, a digital health company it backs [w7]. EIC Accelerator: no close edtech award found; nearest are AI infrastructure firms (register records). NRO: the DART reading tutor [w9].

**Open questions.** How many families pay today; the model's 18-month cost (co-founder); your VC's name at term sheet.

**Sources.** [w1] [w6] RVO WBSO; [w3] RVO Seed Capital; [w5] [w11] RVO Innovatiekrediet; [w7] [w10] ROM InWest; [w8] Noord-Holland MIT regulation; [w9] Radboud University; [c1] [c4] [c5] EIC Accelerator; [c10] [c11] EISMEA organisation chart.

- [w1] RVO, WBSO application process (retrieved 8 Dec 2026): "u kunt alleen WBSO aanvragen voor toekomstige werkzaamheden" — https://www.rvo.nl/subsidies-financiering/wbso/aanvraagproces
- [w3] RVO, Seed Capital: "De Staat verstrekt via de Seed Capital-regeling een renteloze geldlening aan een investeringsfonds" — https://www.rvo.nl/subsidies-financiering/seed-capital
- [w5] RVO, Innovatiekrediet: "Minimaal 55% van de projectkosten financiert u uit overige middelen"; "Met de Quick Scan legt u uw plan of projectidee aan ons voor en krijgt u vrijblijvend advies"; end date 31 December 2026 — https://www.rvo.nl/subsidies-financiering/innovatiekrediet
- [w6] RVO, WBSO: 2027 rates, eHerkenning level 3, 20 December deadline for a 1 January start, and the hours log. These are summarised from the Dutch page, not quoted. — https://www.rvo.nl/subsidies-financiering/wbso
- [w7] ROM InWest: "ambitieuze start- en scale-ups en mkb-bedrijven in Noord-Holland" — https://www.rominwest.nl
- [w8] Noord-Holland MIT R&D regulation 2026: "minimaal twee MKB-ondernemingen in een samenwerkingsverband"; "35% van de subsidiabele kosten tot een maximum van € 350.000,-" — https://lokaleregelgeving.overheid.nl/CVDR757568
- [w9] Radboud University: "very first Reading Tutor with automatic speech recognition (ASR) developed for Dutch"; DART "was funded by the National Education Research Organisation (NRO)" — https://www.ru.nl/en/research/research-news/learning-to-read-better-with-software-that-listens-and-gives-feedback
- [w10] ROM InWest team page (retrieved 8 Dec 2026): Gijs Schot, Investment Manager Digitalisering; Jorn Eiting van Liempt, Business Developer Digitalisering — https://www.rominwest.nl/team
- [w11] RVO, Innovatiekrediet decision: "binnen 8 tot 16 weken een besluit" — https://www.rvo.nl/subsidies-financiering/innovatiekrediet/besluit-aanvraag
- [c1] [c4] [c5] EIC Accelerator — https://eic.ec.europa.eu/eic-funding-opportunities/eic-accelerator_en
- [c9] [c10] [c11] EISMEA organisation chart — https://commission.europa.eu/document/download/492a939f-8945-4eb7-8683-83f8b2c499f0_en

```mandate-board
{
  "title": "Dutch AI reading-speech startup: public money around the seed",
  "stage": "write_up",
  "answer": {
    "lines": [
      "File WBSO by 20 December: the engineers' R&D wages, no dilution.",
      "Innovation loan on the next model phase, with the seed round as co-financing.",
      "EU accelerator as the 2027 grant shot, once the differentiation is written; ROM InWest only if yes this week."
    ],
    "confidence": "medium",
    "confidence_why": "WBSO and the loan fit by type; loan timing against the fast close and the competitor question still open.",
    "open_question": "ROM InWest in this round, yes or no?",
    "cite": ["w5", "w6", "c1", "w9", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eic", "name": "EIC Accelerator", "institution": "EISMEA", "status": "probe", "why": "Single-startup grant; TRL 6-8; 2027, after the close.", "conditions": ["Single SME applicant", "TRL 6-8", "Differentiation from the existing tutor"], "cite": ["c1", "c4", "judgement"]},
        {"id": "horizon-collab", "name": "Horizon Europe collaborative calls", "institution": "European Commission", "via": "a multi-country consortium", "status": "park", "why": "Partnerships, slow, a share for you.", "cite": ["unverified", "judgement"]}
      ]},
      {"id": "nl", "level": "national", "label": "Netherlands", "country": "NL", "doors": [
        {"id": "wbso", "name": "WBSO R&D payroll credit", "institution": "RVO", "status": "open", "why": "File by 20 Dec for 2027; future work only.", "conditions": ["Future work only", "eHerkenning level 3", "Hours log per person per day"], "cite": ["w1", "w6"]},
        {"id": "ik", "name": "Innovatiekrediet", "institution": "RVO", "status": "open", "why": "AI projects; seed round as the 55% co-financing; decision in 8-16 weeks.", "conditions": ["At least 55% co-financed", "First pledge on project assets", "No dividends or other repayments while outstanding"], "cite": ["w5", "w11"]},
        {"id": "seed", "name": "Seed Capital", "institution": "RVO", "via": "a backed VC fund only", "status": "park", "why": "State loans go to funds; check the VC against the list.", "cite": ["w3"]},
        {"id": "nro", "name": "NRO education-research funding", "institution": "NRO", "via": "a university research partner", "status": "park", "why": "Funded the Radboud tutor; after the differentiation is written; calls not checked.", "cite": ["w9", "unverified"]}
      ]},
      {"id": "nh", "level": "regional", "label": "Noord-Holland", "country": "NL", "doors": [
        {"id": "rom", "name": "ROM InWest investment", "institution": "ROM InWest", "status": "probe", "why": "Based in Noord-Holland, digital focus; this round only if yes this week.", "cite": ["w7", "judgement"]},
        {"id": "mit-rd", "name": "MIT R&D partnership grant", "institution": "Province of Noord-Holland with the state", "via": "at least two SMEs", "status": "park", "why": "Needs an SME partner; 2026 window closed 15 Sept.", "cite": ["w8"]}
      ]},
      {"id": "ams", "level": "regional", "label": "Amsterdam (local)", "country": "NL", "doors": [
        {"id": "ams-local", "name": "City of Amsterdam innovation support", "institution": "Gemeente Amsterdam", "status": "probe", "why": "Not yet researched.", "cite": ["unverified"]}
      ]},
      {"id": "cust", "level": "customer", "label": "Schools", "country": "NL", "doors": [
        {"id": "schools", "name": "Sales to primary schools", "institution": "School boards", "status": "park", "why": "Pilot only; parents pay today; a later channel.", "cite": ["judgement"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "rvo", "name": "RVO (Netherlands Enterprise Agency)", "side": "public-capital", "country": "NL", "units": [
        {"id": "rvo-ik", "name": "Innovatiekrediet team", "roles": [
          {"id": "ik-p1", "role": "Head of the Innovatiekrediet line (stakeholders checked: no Dutch chart held, no holder published)", "priority": "P1", "reach": "Escalation only, through the advisor", "status": "to_approach", "cite": ["unverified"]},
          {"id": "ik-p2", "role": "Innovatiekrediet advisor assigned by the Quick Scan", "priority": "P2", "reach": "The Quick Scan on RVO's page", "status": "to_approach", "cite": ["w5"]}
        ]},
        {"id": "rvo-wbso", "name": "WBSO team", "roles": [
          {"id": "wbso-p2", "role": "WBSO helpdesk advisor (no holder published)", "priority": "P2", "reach": "RVO's WBSO helpdesk", "status": "to_approach", "cite": ["unverified"]}
        ]}
      ]},
      {"id": "rom", "name": "ROM InWest", "side": "public-capital", "country": "NL", "units": [
        {"id": "rom-inv", "name": "Investments, digital", "roles": [
          {"id": "rom-p1", "role": "Gijs Schot, Investment Manager Digitalisering (as of 8 Dec 2026)", "priority": "P1", "reach": "After telling the VC; via the quickscan or info@rominwest.nl", "status": "to_approach", "cite": ["w10"]},
          {"id": "rom-p2", "role": "Jorn Eiting van Liempt, Business Developer Digitalisering (as of 8 Dec 2026)", "priority": "P2", "reach": "Quickscan intake", "status": "to_approach", "cite": ["w10"]}
        ]}
      ]},
      {"id": "eismea", "name": "EISMEA, European Innovation Council", "side": "public-capital", "country": "EU", "units": [
        {"id": "e031", "name": "E.03.1 EIC Open Accelerator", "roles": [
          {"id": "eic-p1", "role": "Marco Grancagnolo, Head of Sector (chart Nov 2026)", "priority": "P1", "reach": "Programme questions only; apply via the Funding & Tenders portal", "status": "to_approach", "cite": ["c11"]},
          {"id": "eic-p2", "role": "Denisa Perrin, Head of Unit E.03 EIC Accelerator (chart Nov 2026)", "priority": "P2", "reach": "Escalation only", "status": "to_approach", "cite": ["c10"]}
        ]}
      ]},
      {"id": "nh-prov", "name": "Province of Noord-Holland", "side": "political", "country": "NL", "units": [
        {"id": "nh-ez", "name": "Economic affairs", "roles": [
          {"id": "nh-p2", "role": "Deputy for economy (role; holder not checked)", "priority": "P2", "reach": "Only if ROM InWest or MIT stalls", "status": "to_approach", "cite": ["unverified"]}
        ]}
      ]},
      {"id": "radboud", "name": "Radboud University", "side": "market", "country": "NL", "units": [
        {"id": "clst", "name": "Centre for Language and Speech Technology", "roles": [
          {"id": "clst-p1", "role": "Helmer Strik, DART project coordinator (page undated; verify before contacting)", "priority": "P1", "reach": "After the differentiation is written; warm intro", "status": "to_approach", "cite": ["w9"]}
        ]}
      ]}
    ]
  },
  "hierarchies": [
    {
      "id": "field",
      "title": "Who sits under whom",
      "explains": "The national agency runs the credit, the loan and the seed-fund scheme; the province's investor co-invests; the EU accelerator is separate.",
      "nodes": [
        {"id": "ezk", "label": "Ministry of Economic Affairs (NL)", "kind": "ministry", "cite": ["unverified"]},
        {"id": "rvo", "label": "RVO, Netherlands Enterprise Agency", "kind": "institution", "parent": "ezk", "cite": ["w1"]},
        {"id": "wbso", "label": "WBSO R&D payroll credit", "kind": "instrument", "parent": "rvo", "status": "open", "note": "File by 20 Dec 2026 for 2027.", "cite": ["w6"]},
        {"id": "ik", "label": "Innovatiekrediet", "kind": "instrument", "parent": "rvo", "status": "open", "note": "Seed round as the 55% co-financing.", "cite": ["w5"]},
        {"id": "seed", "label": "Seed Capital", "kind": "programme", "parent": "rvo", "status": "park", "note": "Only through a backed VC fund.", "cite": ["w3"]},
        {"id": "nh", "label": "Province of Noord-Holland", "kind": "regional_body", "cite": ["w8"]},
        {"id": "rom", "label": "ROM InWest", "kind": "institution", "parent": "nh", "status": "probe", "note": "This round only if yes this week.", "cite": ["w7", "unverified"]},
        {"id": "mit", "label": "MIT R&D partnership grant", "kind": "instrument", "parent": "nh", "status": "park", "note": "Needs two SMEs.", "cite": ["w8"]}
      ],
      "cite": ["w3", "w5", "w6", "w7", "w8"]
    },
    {
      "id": "eic-chain",
      "title": "EU accelerator: down to the unit",
      "explains": "The Commission's agency EISMEA runs the EIC; the Open Accelerator sector handles open applications like yours.",
      "nodes": [
        {"id": "com", "label": "European Commission", "kind": "institution", "cite": ["c8"]},
        {"id": "eismea", "label": "EISMEA", "kind": "institution", "parent": "com", "cite": ["c8"]},
        {"id": "eic-dept", "label": "Department E: European Innovation Council", "kind": "division", "parent": "eismea", "note": "Head of Department: Stéphane Ouaki (chart Nov 2026)", "cite": ["c9"]},
        {"id": "e03", "label": "E.03 EIC Accelerator", "kind": "unit", "parent": "eic-dept", "note": "Head of Unit: Denisa Perrin (escalation)", "cite": ["c10"]},
        {"id": "e031", "label": "E.03.1 EIC Open Accelerator", "kind": "unit", "parent": "e03", "status": "probe", "target": true, "person": "Marco Grancagnolo, Head of Sector, chart of Nov 2026", "note": "Open (non-challenge) applications", "cite": ["c11"]}
      ],
      "cite": ["c8", "c9", "c10", "c11"]
    },
    {
      "id": "rom-chain",
      "title": "ROM InWest: down to the person",
      "explains": "The regional development company's digital investment manager owns a deal like yours.",
      "nodes": [
        {"id": "rom-top", "label": "ROM InWest", "kind": "institution", "cite": ["w7"]},
        {"id": "rom-inv", "label": "Investments, digital", "kind": "unit", "parent": "rom-top", "status": "probe", "target": true, "person": "Gijs Schot, Investment Manager Digitalisering, as of 8 Dec 2026", "note": "P2: Jorn Eiting van Liempt, Business Developer Digitalisering", "cite": ["w10"]}
      ],
      "cite": ["w10"]
    }
  ],
  "process_maps": [
    {
      "id": "ik-decision",
      "title": "How the innovation loan is decided",
      "explains": "Quick Scan, application with the round as co-financing, RVO decision.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "bv", "name": "Your BV", "side": "market"},
        {"id": "vc", "name": "Your seed investors", "side": "market"},
        {"id": "rvo", "name": "RVO, Innovatiekrediet team", "side": "public-capital"}
      ],
      "steps": [
        {"id": "qs", "label": "Quick Scan: no-obligation advice on fit", "kind": "step", "actor": "rvo", "timing": "before the term sheet is signed", "cite": ["w5"], "gates": [{"label": "Technical risk private funders will not carry; AI projects count", "cite": ["w5"]}]},
        {"id": "cofin", "label": "Seed round committed as co-financing", "kind": "document", "actor": "vc", "timing": "close in about six weeks", "cite": ["w5"], "gates": [{"label": "At least 55% of project costs from other money", "cite": ["w5"]}, {"label": "VC accepts first pledge and no-dividend terms", "cite": ["w5", "judgement"]}]},
        {"id": "apply", "label": "Full application for the next model phase", "kind": "document", "actor": "bv", "timing": "after the close", "cite": ["w5"], "gates": [{"label": "Project starts after filing so nothing spent is at stake", "cite": ["judgement"]}]},
        {"id": "decide", "label": "RVO decides: grant, with or without conditions, or reject", "kind": "decision", "actor": "rvo", "timing": "8 to 16 weeks", "cite": ["w11"]}
      ],
      "flow": [{"from": "qs", "to": "cofin"}, {"from": "cofin", "to": "apply"}, {"from": "apply", "to": "decide"}],
      "leverage": [
        {"id": "market-proof", "at": "apply", "kind": "pressure_point", "label": "Paying parents as market proof", "why": "Shows the market is real behind the technical risk.", "how": "Put subscriber numbers in the application.", "side": "public-capital", "cite": ["judgement"]},
        {"id": "budget", "at": "decide", "kind": "timing_window", "label": "2026 programme ends 31 December", "why": "2027 budget and terms not yet seen.", "how": "Ask about 2027 in the Quick Scan.", "side": "public-capital", "cite": ["w5"]}
      ],
      "cite": ["w5", "w11"]
    },
    {
      "id": "wbso-filing",
      "title": "How the WBSO filing works",
      "explains": "File before the work, keep hours, take the credit through wage tax.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "bv", "name": "Your BV (finance lead)", "side": "market"},
        {"id": "rvo", "name": "RVO, WBSO team", "side": "public-capital"}
      ],
      "steps": [
        {"id": "eh3", "label": "Get eHerkenning level 3 with RVO authorisation", "kind": "document", "actor": "bv", "timing": "this week", "cite": ["w6"], "gates": [{"label": "eHerkenning level 3 plus RVO authorisation", "cite": ["w6"]}]},
        {"id": "file", "label": "File the speech-model project for 2027", "kind": "deadline", "actor": "bv", "timing": "by 20 Dec 2026", "cite": ["w6"], "gates": [{"label": "Future work only", "cite": ["w1"]}, {"label": "New software, planned, in the EU", "cite": ["w6"]}]},
        {"id": "log", "label": "Keep R&D hours per person, per project, per day", "kind": "step", "actor": "bv", "timing": "all of 2027", "cite": ["w6"], "gates": [{"label": "Model R&D only, not app features or marketing", "cite": ["judgement"]}]}
      ],
      "flow": [{"from": "eh3", "to": "file"}, {"from": "file", "to": "log"}],
      "cite": ["w6"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 1200000, "label": "Speech-model project, 18 months (assumption; co-founder to confirm)"},
    "instruments": [
      {"id": "wbso-credit", "name": "WBSO payroll credit (starter rate)", "type": "grant", "amount": 140000, "terms": "Cuts wage tax on the engineers' R&D hours; cheapest money, no dilution", "status": "planned", "cite": ["w6", "judgement"]},
      {"id": "seed-round", "name": "Seed round (VC lead)", "type": "equity", "amount": 660000, "terms": "At least 55% of project cost as co-financing; dearest money (dilution)", "status": "in_progress", "cite": ["w5", "judgement"]},
      {"id": "ik-loan", "name": "Innovatiekrediet", "type": "loan", "amount": 540000, "terms": "Carries the riskiest development cost; no dilution; partly forgivable on technical failure; first pledge, no dividends", "status": "planned", "cite": ["w5", "unverified"]},
      {"id": "rom-equity", "name": "ROM InWest in the round", "type": "public_coinvest", "terms": "Same price as VC equity; adds a public co-investor", "status": "probe", "cite": ["w7", "judgement"]},
      {"id": "eic-grant", "name": "EIC Accelerator grant", "type": "grant", "terms": "Non-dilutive grant for scaling the model; optional EU equity dilutes", "status": "parked", "cite": ["c4", "unverified"]},
      {"id": "mit-grant", "name": "MIT R&D partnership grant", "type": "grant", "amount_max": 350000, "terms": "35% of a joint project's costs; only with an SME partner", "status": "parked", "cite": ["w8"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This week", "steps": [
        {"id": "eh3-check", "label": "Bookkeeper: do we have eHerkenning 3?", "start": 0.05, "end": 0.1, "owner": "client", "status": "active", "cite": ["w6"]},
        {"id": "wbso-file", "label": "File WBSO for 2027", "start": 0.1, "end": 0.4, "owner": "client", "status": "active", "depends_on": ["eh3-check"], "cite": ["w6"]},
        {"id": "rom-decide", "label": "Decide: ROM InWest in this round?", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "regina-read", "label": "Regina: AI Act and child-data read for the data room", "start": 0, "end": 1, "owner": "us", "status": "active", "cite": ["judgement"]}
      ]},
      {"id": "dutch", "label": "Dutch stack", "steps": [
        {"id": "ik-quickscan", "label": "Innovatiekrediet Quick Scan", "start": 0.25, "end": 1, "owner": "client", "status": "planned", "cite": ["w5"]},
        {"id": "ts", "label": "Term sheet: fund list check; VC sees loan terms", "start": 0.75, "milestone": true, "owner": "client", "status": "planned", "cite": ["w3", "w5"]},
        {"id": "close", "label": "Seed closes", "start": 1.5, "milestone": true, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "ik-file", "label": "File Innovatiekrediet for the next model phase", "start": 1.5, "end": 2.5, "owner": "client", "status": "planned", "depends_on": ["close", "ik-quickscan"], "cite": ["w5"]},
        {"id": "ik-decision", "label": "RVO decision", "start": 5, "milestone": true, "owner": "institution", "status": "planned", "depends_on": ["ik-file"], "cite": ["w11"]}
      ]},
      {"id": "eu", "label": "EU accelerator", "steps": [
        {"id": "diff", "label": "Write the differentiation vs the existing tutor", "start": 1.5, "end": 3, "owner": "client", "status": "planned", "cite": ["w9", "judgement"]},
        {"id": "eic-short", "label": "EIC short application", "start": 3, "end": 5, "owner": "client", "status": "planned", "depends_on": ["diff"], "cite": ["c1"]},
        {"id": "lab-not-yet", "label": "Not yet: approach the Radboud lab before the differentiation is written", "start": 0, "end": 3, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-ik", "label": "Innovatiekrediet 2027 budget and terms (2026 ends 31 Dec)", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["w5"]},
        {"id": "w-eic", "label": "EIC 2027 cut-offs in the 2027 Work Programme", "start": 1.5, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-mit", "label": "Noord-Holland MIT 2027 regulation and window", "start": 4, "milestone": true, "owner": "us", "status": "planned", "cite": ["w8", "unverified"]},
        {"id": "w-seed", "label": "Seed Capital next tender; VC on the fund list", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["w3"]},
        {"id": "w-nro", "label": "NRO calls for lab-plus-company research", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "sequencing", "kind": "deal_breaker", "severity": "high", "title": "WBSO covers only future work; 20 Dec deadline", "fix": "eHerkenning 3 now; file before 20 December.", "cite": ["w1", "w6"]},
    {"id": "ik-timing", "kind": "flag", "severity": "high", "title": "Round closes before the loan is filed", "fix": "Ask in the Quick Scan; scope the loan to the next phase starting after filing.", "cite": ["unverified", "judgement"]},
    {"id": "ik-terms", "kind": "flag", "severity": "high", "title": "Loan takes first pledge and blocks dividends and repayments", "fix": "Show the VC before signing.", "cite": ["w5"]},
    {"id": "competitor", "kind": "flag", "severity": "high", "title": "An ASR reading tutor already runs in Dutch schools", "fix": "Write the differentiation before the EU application or lab approach.", "cite": ["w9"]},
    {"id": "regina", "kind": "flag", "severity": "high", "title": "AI Act classification and children's voice data (B2C parents, ages 4-8, school pilot): with Regina", "fix": "Regina's answer in the data room before close.", "cite": ["judgement"]},
    {"id": "wbso-scope", "kind": "flag", "severity": "medium", "title": "WBSO covers model R&D only", "fix": "Split the hours log by project from 1 January.", "cite": ["w6", "judgement"]},
    {"id": "rom-timing", "kind": "flag", "severity": "medium", "title": "Six weeks over the holidays is tight for a public co-investor", "fix": "Decide this week or plan for the next round.", "cite": ["judgement"]}
  ]
}
```
