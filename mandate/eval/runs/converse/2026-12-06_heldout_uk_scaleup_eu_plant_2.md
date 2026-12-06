# Simulated conversation: heldout_uk_scaleup_eu_plant

Case: `mandate/eval/scenarios/heldout_uk_scaleup_eu_plant.yaml`. Brain: Wincent. Playbooks at 263e6da844. 2026-12-06T20:55:01+00:00. 9 turns (script 7/7; stopped: wrapped_up; client agent called 1x).
Leave-one-out case library: 0 entries left out.

## Turn 1: the founder (opener, script)

> We make heat-pump components in Sheffield and want to open a plant in the EU in 2027. Is there public money for that, and should it decide where we go?

## Turn 1: Wincent

Yes, there is public money for an EU heat-pump components plant. Use it to choose between places on your shortlist, not to pick the country. Customers, skills, energy and logistics should decide the shortlist (judgement).

Two sets of EU rules matter:
- **Regional investment aid** applies only in the EU's less developed areas. Officials in richer regions say these rules make it hard to fund manufacturing by large companies [c6].
- **The clean-industry aid framework** covers new clean-tech manufacturing capacity until 31 December 2030 [w1]. A KPMG summary says heat pumps are included [w2]. I still need to confirm that in the framework text.

Three questions decide which options open:
1. **How big is the group, counting the UK parent (headcount and turnover)?** Whether you count as an SME changes how much aid a region may give, and whether richer regions can help at all.
2. **Roughly how large is the plant (capex and jobs), and which EU countries buy most of your output?** The plant's size decides whether national programmes for large projects are open to you. Where your customers are sets the shortlist.
3. **When would you commit to a site, land or equipment?**

Whatever your answers, sign nothing binding until the aid applications are filed. Starting work first can void the aid. This is unverified for now; I'll confirm it for each scheme. Not yet: don't ask investment agencies to bid against each other before you have a shortlist.

```mandate-board
{
  "title": "Sheffield heat-pump components: an EU plant in 2027",
  "stage": "qualify",
  "hierarchies": [
    {
      "id": "field",
      "title": "Where plant aid comes from",
      "explains": "EU state aid rules set what any member state may give; national and regional bodies hand out the money within them.",
      "nodes": [
        {"id": "com", "label": "European Commission (state aid rules)", "kind": "institution", "cite": ["c1"]},
        {"id": "rag", "label": "Regional aid rules: assisted areas only", "kind": "programme", "parent": "com", "status": "probe", "note": "Higher rates in less developed regions; hard for large firms elsewhere.", "cite": ["c6"]},
        {"id": "cisaf", "label": "Clean-industry aid framework (to end 2030)", "kind": "programme", "parent": "com", "status": "probe", "note": "Clean-tech manufacturing capacity; heat pumps reportedly in scope.", "cite": ["w1", "w2"]},
        {"id": "gber", "label": "Block exemption (no notification needed)", "kind": "programme", "parent": "com", "status": "probe", "cite": ["c1"]},
        {"id": "ms", "label": "Member-state and regional agencies (shortlist to come)", "kind": "regional_body", "parent": "com", "status": "probe", "note": "Which ones depends on your shortlist and size.", "cite": ["judgement"]}
      ],
      "cite": ["c1", "c6", "w1"]
    }
  ],
  "risks_flags": [
    {"id": "start", "kind": "deal_breaker", "severity": "high", "title": "Committing to a site before applying can void the aid", "fix": "No binding land, building or equipment order until applications are filed.", "cite": ["unverified"]},
    {"id": "size", "kind": "flag", "severity": "medium", "title": "SME status counts the UK parent", "fix": "Confirm group headcount and turnover.", "cite": ["judgement"]}
  ]
}
```

Sources:
- [c1], [c6]: European Commission, STEP interim evaluation, SWD(2025) 194, https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025SC0194
- [w1]: European Commission, the clean-industry aid framework (CISAF) page, retrieved 6 Dec 2026. It says the framework "remains in force until 31 December 2030" and covers "measures ensuring sufficient manufacturing capacity in clean technologies": [Commission CISAF page](https://competition-policy.ec.europa.eu/about/contribution-clean-just-and-competitive-transition/clean-industrial-deal-state-aid-framework-cisaf_en)
- [w2]: KPMG, "State aid rules for investments in clean tech", retrieved 6 Dec 2026. Per my search notes, it says manufacturing aid covers projects adding capacity for "batteries, solar panels, wind turbines, heat pumps, electrolysers": [KPMG](https://kpmg.com/sk/en/insights/2025/08/state-aid-rules-for-investments-in-clean-tech.html)

## Turn 2: the founder (answer, if_asked)

> UK Ltd. We have no EU entity or subsidiary yet.
> 
> About 25 million euro, and 60 jobs in year one.
> 
> Probably Germany or northern Italy. We haven't chosen a site.

## Turn 2: Wincent

That narrows it a lot. A 25 million euro plant fits both countries, but the support works differently in each.

**Italy:** the national development contract, run by Invitalia, is open to Italian or foreign companies of any size, from 20 million euro of eligible costs [w3]. It can combine a soft loan covering up to 75% of costs with grants [w3]. Its net-zero window closed on 21 April 2026 [w3]. Watch whether a new one opens before you file.

**Germany:** the main plant grant is the regional GRW, and it depends on where the site sits on the aid map. Bavaria funds large companies only in designated assisted areas [c18]; Lower Saxony also takes large firms [c8]. So in Germany the location decides whether there is a grant at all; in Italy it mainly decides how much (judgement).

**Illustration, not an offer:** at 10% for a large company, a grant would be about 2.5 million euro on 25 million. At 20% for a medium-sized one, it would be about 5 million. These rates are unverified and need confirming region by region.

In both countries the applicant is the company making the investment [c16]. Your EU subsidiary therefore has to exist before you file (judgement).

Two questions:
1. **What are the group's headcount and turnover, UK included?** Whether you count as an SME or a large company decides which German regions can fund you.
2. **When must the plant be producing?** We work the filing date backwards from that.

```mandate-board
{
  "title": "Sheffield heat-pump components: an EU plant in 2027",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "it-field",
      "title": "Italy: national plant aid",
      "explains": "The industry ministry directs Invitalia, which runs the development contract for large investments.",
      "nodes": [
        {"id": "mimit", "label": "Ministry of Enterprises and Made in Italy", "kind": "ministry", "cite": ["w3"]},
        {"id": "invitalia", "label": "Invitalia (investment agency)", "kind": "institution", "parent": "mimit", "cite": ["w3"]},
        {"id": "cds", "label": "Development contract (from EUR 20M)", "kind": "instrument", "parent": "invitalia", "status": "open", "note": "Foreign companies of any size; soft loan up to 75% plus grants.", "cite": ["w3"]},
        {"id": "cds-nz", "label": "Net-zero window", "kind": "programme", "parent": "cds", "status": "park", "note": "Closed 21 April 2026; watch for a new one.", "cite": ["w3"]}
      ],
      "cite": ["w3"]
    },
    {
      "id": "de-field",
      "title": "Germany: regional plant grants (GRW)",
      "explains": "Federal-state joint task; each Land runs its own version, and the site must sit on the aid map.",
      "nodes": [
        {"id": "grw", "label": "GRW joint federal-state task", "kind": "programme", "cite": ["c16"]},
        {"id": "by", "label": "Bavaria: large firms only in C areas", "kind": "regional_body", "parent": "grw", "status": "probe", "cite": ["c17", "c18"]},
        {"id": "ni", "label": "Lower Saxony (NBank): SMEs and large firms", "kind": "regional_body", "parent": "grw", "status": "probe", "note": "Needs new permanent jobs and an environmental contribution.", "cite": ["c8", "c11", "c14"]},
        {"id": "other-laender", "label": "Other Länder (incl. the east)", "kind": "regional_body", "parent": "grw", "status": "probe", "cite": ["judgement"]}
      ],
      "cite": ["c16", "c18"]
    }
  ],
  "risks_flags": [
    {"id": "start", "kind": "deal_breaker", "severity": "high", "title": "Committing to a site before applying can void the aid", "fix": "No binding land, building or equipment order until applications are filed.", "cite": ["unverified"]},
    {"id": "size", "kind": "flag", "severity": "high", "title": "SME status counts the UK parent and decides the German map", "fix": "Confirm group headcount and turnover.", "cite": ["c17", "c18"]},
    {"id": "entity", "kind": "flag", "severity": "medium", "title": "No EU entity yet: the applicant must be the investing company", "fix": "Set up the GmbH or Srl before filing.", "cite": ["c16", "judgement"]}
  ]
}
```

Sources:
- [c8], [c11], [c14]: NBank, Niedersachsen Invest GRW, https://www.nbank.de/F%C3%B6rderprogramme/Aktuelle-F%C3%B6rderprogramme/Niedersachsen-Invest-GRW.html
- [c16], [c17], [c18]: Bavarian economy ministry, regional aid, https://www.stmwi.bayern.de/foerderungen/regionalfoerderung/
- [w3]: Ministry of Enterprises and Made in Italy, development contracts page, retrieved 6 Dec 2026. It says the programmes are open to "una o più imprese, italiane o estere, di qualsiasi dimensione" and that eligible costs "non deve essere inferiore a 20 milioni di euro": [MIMIT, contratti di sviluppo](https://www.mimit.gov.it/it/incentivi/contratti-di-sviluppo)

## Turn 3: the founder (answer, if_asked)

> 80 people, revenue about 14 million euro, still loss-making. Two VCs back us.

## Turn 3: Wincent

Good news first. At 80 people and 14 million euro of revenue, you count as a medium-sized company under the EU thresholds (fewer than 250 staff, turnover up to 50 million) [c30]. That opens up more of Germany: Bavaria's programme funds SMEs, while large firms qualify only in designated assisted areas [c17][c18].

One caveat: your VCs could change that. A fund that controls the company may pull its portfolio companies into your headcount. This is unverified; I'll confirm it against the EU SME definition once I see your cap table.

The thing you didn't ask about but need to know: **being loss-making can shut every door at once.** EU rules exclude a "company in difficulty" from this kind of aid. That means a company that has lost more than half its subscribed share capital to accumulated losses, with share premium counted as capital [w4]. VC money usually sits in share premium, so you may pass comfortably. We need the numbers, not a guess (judgement).

Now confirmed: aid counts only if the written application is filed before work on the project starts [w4]. That is the safe rule whatever you choose.

Three questions:
1. **Cap table:** does either VC hold more than half the votes?
2. **From the last accounts:** what are share capital plus share premium, and what are the accumulated losses?
3. **When must the plant be producing?**

```mandate-board
{
  "title": "Sheffield heat-pump components: an EU plant in 2027",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "de-field",
      "title": "Germany: regional plant grants (GRW)",
      "explains": "Federal-state joint task; each Land runs its own version. As an SME you are not limited to the assisted areas reserved for large firms.",
      "nodes": [
        {"id": "grw", "label": "GRW joint federal-state task", "kind": "programme", "cite": ["c16"]},
        {"id": "by", "label": "Bavaria: SMEs under the block exemption; large firms only in C areas", "kind": "regional_body", "parent": "grw", "status": "probe", "cite": ["c17", "c18"]},
        {"id": "ni", "label": "Lower Saxony (NBank): SMEs and large firms", "kind": "regional_body", "parent": "grw", "status": "probe", "cite": ["c8", "c11", "c14"]},
        {"id": "other-laender", "label": "Other Länder (incl. the east)", "kind": "regional_body", "parent": "grw", "status": "probe", "cite": ["judgement"]}
      ],
      "cite": ["c16", "c17", "c18"]
    }
  ],
  "risks_flags": [
    {"id": "start", "kind": "deal_breaker", "severity": "high", "title": "Aid needs a written application before work on the project starts", "fix": "No binding land, building or equipment order until applications are filed.", "cite": ["w4"]},
    {"id": "uid", "kind": "deal_breaker", "severity": "high", "title": "Company in difficulty: more than half of share capital (incl. premium) lost to accumulated losses", "fix": "Check the last accounts; if close, an equity top-up before filing restores it.", "cite": ["w4", "judgement"]},
    {"id": "size", "kind": "flag", "severity": "medium", "title": "Medium-sized on your own figures; VC control could change it", "fix": "Check the cap table against the EU SME definition.", "cite": ["c30", "unverified"]},
    {"id": "entity", "kind": "flag", "severity": "medium", "title": "No EU entity yet: the applicant must be the investing company", "fix": "Set up the GmbH or Srl before filing.", "cite": ["c16", "judgement"]}
  ]
}
```

Sources:
- [c8], [c11], [c14]: NBank, Niedersachsen Invest GRW, https://www.nbank.de/F%C3%B6rderprogramme/Aktuelle-F%C3%B6rderprogramme/Niedersachsen-Invest-GRW.html
- [c16], [c17], [c18]: Bavarian economy ministry, regional aid, https://www.stmwi.bayern.de/foerderungen/regionalfoerderung/
- [c30]: Commission impact assessment, AI Act, SWD(2021) 84, quoting the SME definition, https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52021SC0084
- [w4]: Regulation (EU) No 651/2014 (General Block Exemption Regulation), retrieved 6 Dec 2026. Art. 2(18)(a) covers a company where "more than half of its subscribed share capital has disappeared as a result of accumulated losses", and "'share capital' includes, where relevant, any share premium". Art. 6(2) requires the written application "before work on the project or activity starts": [EUR-Lex 32014R0651](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32014R0651)

## Turn 4: the founder (answer, client_agent)

> I don't have those numbers in my head. I'll get them from our CFO. Nearly all the VC money came in as share premium, I think, but I'll send you the actual figures from the last accounts.

## Turn 4: Wincent

Thanks, the CFO's figures will settle the "company in difficulty" question. Meanwhile, the full landscape is now on the board, option by option.

Three things are new since we last spoke:
- **EU Innovation Fund:** it has a clean-tech manufacturing topic that explicitly covers components for heat pumps, for projects over 2.5 million euro of capex [w5]. The last call closed on 23 April 2026 [w5], so for now we watch it. If a new call opens before you commit, it is the biggest single grant on the table, though it is competitive (judgement).
- **Who handles it:** in Bavaria the regional grant sits with one named unit, for regional aid and EU structural funds, and its head is published [c87]. In Italy the development contract goes through Invitalia, under its business development function [c90].
- **What each country offers:** on your figures, the amounts are of the same order in both. Germany offers a regional grant; Italy offers a soft loan plus a grant (judgement). So, to your first question: let customers and the site pick the country. Then let the money pick the region within that country, and the timing.

One thing not to do yet: don't start shortlisting sites with an estate agent before each site has been checked against the aid map. In Germany the site decides whether there is a grant at all [c18].

Which way do you lean today, Germany or Italy, and why? And when must the plant be producing?

```mandate-board
{
  "title": "Sheffield heat-pump components: an EU plant in 2027",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "if-mfg", "name": "Innovation Fund, clean-tech manufacturing topic", "institution": "European Commission (CINEA)", "status": "probe", "why": "Names heat-pump components, capex over EUR 2.5M; last call closed 23 Apr 2026, watch the next.", "conditions": ["A call open before you commit", "Competitive selection"], "cite": ["w5"]},
        {"id": "cisaf", "name": "Clean-industry aid framework (national schemes under it)", "institution": "European Commission (state aid)", "status": "probe", "why": "Covers clean-tech manufacturing capacity to end 2030; used through a member state's own scheme.", "cite": ["w1", "w2"]},
        {"id": "eic", "name": "EIC Accelerator", "institution": "EISMEA", "status": "park", "why": "Built for taking a new technology to market, not for financing a plant (judgement).", "cite": ["judgement"]}
      ]},
      {"id": "it", "level": "national", "label": "Italy", "country": "IT", "doors": [
        {"id": "cds", "name": "Development contract", "institution": "Invitalia for the industry ministry", "status": "open", "why": "Foreign firms of any size from EUR 20M eligible costs; soft loan up to 75% plus grants.", "conditions": ["Italian Srl as the investing company", "Not a company in difficulty", "Filed before work starts"], "cite": ["w3", "w4"]},
        {"id": "cds-nz", "name": "Development contract, net-zero window", "institution": "Invitalia", "status": "park", "why": "Closed 21 Apr 2026; watch for reopening.", "cite": ["w3"]}
      ]},
      {"id": "it-reg", "level": "regional", "label": "Northern Italy regions", "country": "IT", "doors": [
        {"id": "it-regional", "name": "Regional aid in the north", "institution": "Regional governments", "status": "probe", "why": "Not yet researched; depends on the region chosen.", "cite": ["unverified"]}
      ]},
      {"id": "de", "level": "regional", "label": "Germany (GRW)", "country": "DE", "doors": [
        {"id": "grw-by", "name": "Bavarian regional aid (GRW / BRF)", "institution": "Bavarian economy ministry", "status": "open", "why": "SMEs eligible; large firms only in C areas; you are medium-sized on your own figures.", "conditions": ["German GmbH making the investment", "SME status confirmed", "Filed before work starts"], "cite": ["c16", "c17", "c18", "c30"]},
        {"id": "grw-ni", "name": "Niedersachsen Invest GRW", "institution": "NBank", "status": "probe", "why": "Open to SMEs and large firms; needs new permanent jobs and an environmental contribution.", "cite": ["c8", "c11", "c14"]}
      ]},
      {"id": "de-nat", "level": "national", "label": "Germany (federal)", "country": "DE", "doors": [
        {"id": "kfw", "name": "Promotional loans through a house bank", "institution": "KfW via the GmbH's bank", "status": "probe", "why": "Not yet researched for a new foreign-owned GmbH.", "cite": ["unverified"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "stmwi", "name": "Bavarian State Ministry of Economic Affairs", "side": "public-capital", "country": "DE", "units": [
        {"id": "ref51", "name": "Unit 51: ERDF, GRW, structural policy", "roles": [
          {"id": "buerger", "role": "Ilka Bürger, Head of Unit 51 and Deputy Head of Division 5 (as of 2026-12-06)", "priority": "P1", "reach": "Through the ministry's regional aid desk, with a site shortlist", "status": "to_approach", "cite": ["c87"]},
          {"id": "krausser", "role": "Dr. Hans-Peter Kraußer, Head of Division 5 (as of 2026-12-06)", "priority": "P2", "reach": "Only if an exception or priority call is needed", "status": "to_approach", "cite": ["c86"]}
        ]}
      ]},
      {"id": "invitalia", "name": "Invitalia", "side": "public-capital", "country": "IT", "units": [
        {"id": "svi", "name": "Sviluppo Imprese (business development)", "roles": [
          {"id": "sansone", "role": "L.D. Sansone, head of function (chart of 4 May 2026; name placed by chart layout)", "priority": "P1", "reach": "Pre-application meeting via Invitalia; verify the name before contacting", "status": "to_approach", "cite": ["c90"]},
          {"id": "cds-officer", "role": "Development contract case officer", "priority": "P2", "reach": "Assigned after first contact", "status": "to_approach", "cite": ["judgement"]}
        ]}
      ]},
      {"id": "bmwe", "name": "Federal Ministry for Economic Affairs and Energy", "side": "political", "country": "DE", "units": [
        {"id": "ib3", "name": "Unit I B 3: regional structural policy, GRW", "roles": [
          {"id": "ib3-head", "role": "Head of Unit I B 3 (owns GRW policy)", "priority": "P2", "reach": "Only for a question on the GRW rules themselves", "status": "to_approach", "cite": ["c35"]}
        ]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 25000000, "label": "EU plant capex, 2027"},
    "instruments": [
      {"id": "vc", "name": "VC equity", "type": "equity", "terms": "Carries whatever aid does not; the dearest money, paid in dilution", "status": "probe", "cite": ["judgement"]},
      {"id": "grw", "name": "German regional grant (illustrative 20% if medium-sized)", "type": "grant", "amount": 5000000, "terms": "Carries buildings and machines; cheapest money, but only on the aid map and filed before work starts", "status": "probe", "cite": ["c17", "w4", "unverified"]},
      {"id": "cds-loan", "name": "Italian development contract soft loan (up to 75%)", "type": "loan", "amount_max": 18750000, "terms": "Carries capex at a subsidised rate; cheaper than equity, but it is debt to repay", "status": "probe", "cite": ["w3"]},
      {"id": "if", "name": "Innovation Fund grant", "type": "grant", "terms": "Carries capex if a call opens in time; combining it with national aid to confirm", "status": "parked", "cite": ["w5", "unverified"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "cfo", "label": "CFO: capital, premium and losses from last accounts", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["w4"]},
        {"id": "captable", "label": "Cap table check against the EU SME definition", "start": 0, "end": 0.5, "owner": "us", "status": "planned", "cite": ["c30"]}
      ]},
      {"id": "quarter", "label": "This quarter", "steps": [
        {"id": "shortlist", "label": "Site shortlist checked against the aid map", "start": 1, "end": 2.5, "owner": "client", "status": "planned", "depends_on": ["cfo"], "cite": ["c18"]},
        {"id": "no-commit", "label": "Blocked: no land, lease or machine order before filing", "start": 0, "end": 4, "owner": "client", "status": "blocked", "cite": ["w4"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-if", "label": "Next Innovation Fund call with a manufacturing topic", "start": 2, "milestone": true, "owner": "us", "status": "planned", "cite": ["w5", "unverified"]},
        {"id": "w-nz", "label": "Italy: net-zero window of the development contract reopens?", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["w3"]},
        {"id": "w-cisaf", "label": "Clean-industry aid framework ends 31 Dec 2030", "start": "2030-12-31", "milestone": true, "owner": "us", "status": "planned", "cite": ["w1"]}
      ]}
    ]
  },
  "hierarchies": [
    {
      "id": "de-by-chain",
      "title": "Bavaria: who owns the regional grant",
      "explains": "The economy ministry's investment division, down to the unit that runs GRW.",
      "nodes": [
        {"id": "by-min", "label": "Bavarian State Ministry of Economic Affairs", "kind": "ministry", "cite": ["c38"]},
        {"id": "by-abt5", "label": "Division 5: Investment, Finance, Structural Policy", "kind": "division", "parent": "by-min", "cite": ["c38", "c86"]},
        {"id": "by-ref51", "label": "Unit 51: ERDF, GRW, structural policy", "kind": "unit", "parent": "by-abt5", "status": "open", "target": true, "person": "Ilka Bürger, Head of Unit 51 (as of 2026-12-06)", "cite": ["c39", "c87"]}
      ],
      "cite": ["c38", "c39", "c87"]
    },
    {
      "id": "it-chain",
      "title": "Italy: who runs the development contract",
      "explains": "Invitalia runs it for the industry ministry, under its business development function.",
      "nodes": [
        {"id": "it-mimit", "label": "Ministry of Enterprises and Made in Italy", "kind": "ministry", "cite": ["w3"]},
        {"id": "it-inv", "label": "Invitalia", "kind": "institution", "parent": "it-mimit", "cite": ["w3", "c44"]},
        {"id": "it-svi", "label": "Sviluppo Imprese", "kind": "unit", "parent": "it-inv", "status": "open", "target": true, "person": "L.D. Sansone (chart of 4 May 2026, name placed by layout)", "cite": ["c45", "c90"]}
      ],
      "cite": ["w3", "c90"]
    }
  ],
  "risks_flags": [
    {"id": "uid", "kind": "deal_breaker", "severity": "high", "title": "Company in difficulty test", "fix": "CFO figures; if close, equity top-up before filing.", "cite": ["w4"]},
    {"id": "start", "kind": "deal_breaker", "severity": "high", "title": "Written application before work starts", "fix": "No binding commitment before filing.", "cite": ["w4"]},
    {"id": "size", "kind": "flag", "severity": "medium", "title": "VC control could make you a large company", "fix": "Cap table check.", "cite": ["c30", "unverified"]},
    {"id": "fgas", "kind": "flag", "severity": "low", "title": "Product rules for heat-pump components in the EU", "fix": "Handed to Regina.", "cite": ["judgement"]}
  ]
}
```

Sources:
- [c8], [c11], [c14]: NBank, Niedersachsen Invest GRW, https://www.nbank.de/F%C3%B6rderprogramme/Aktuelle-F%C3%B6rderprogramme/Niedersachsen-Invest-GRW.html
- [c16], [c17], [c18]: Bavarian economy ministry, regional aid, https://www.stmwi.bayern.de/foerderungen/regionalfoerderung/
- [c30]: Commission impact assessment, AI Act, SWD(2021) 84, quoting the SME definition, https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52021SC0084
- [c35]: Federal economy ministry organisation chart, https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Downloads/M-O/organisationsplan-bundeswirtschaftsministerium.pdf
- [c38], [c39], [c86], [c87]: Bavarian economy ministry organisation chart (as of 6 Dec 2026), https://www.stmwi.bayern.de/fileadmin/user_upload/stmwi/Ministerium/Organisation/Organisationsplan-Bayerisches-Wirtschaftsministerium.pdf
- [c44], [c45], [c90]: Invitalia organisation chart, 4 May 2026, https://www.invitalia.it/sites/invitalia.it/files/2026-05/Organigramma%20Invitalia%2004052026%20-%20Sito.png
- [w1]: [Commission CISAF page](https://competition-policy.ec.europa.eu/about/contribution-clean-just-and-competitive-transition/clean-industrial-deal-state-aid-framework-cisaf_en), retrieved 6 Dec 2026.
- [w2]: [KPMG, state aid for clean tech](https://kpmg.com/sk/en/insights/2025/08/state-aid-rules-for-investments-in-clean-tech.html), retrieved 6 Dec 2026.
- [w3]: [MIMIT, contratti di sviluppo](https://www.mimit.gov.it/it/incentivi/contratti-di-sviluppo), retrieved 6 Dec 2026.
- [w4]: [Regulation (EU) No 651/2014, Art. 2(18), Art. 6(2)](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32014R0651), retrieved 6 Dec 2026.
- [w5]: European Commission, IF25 net-zero technologies call, retrieved 6 Dec 2026. It describes "€1 billion available for projects with CAPEX above €2.5 million" for "the manufacturing of components for renewable energy, energy storage, heat pumps and hydrogen production", with a deadline of 23/04/2026: [IF25 NZT](https://climate.ec.europa.eu/eu-action/eu-funding-climate-action/innovation-fund/calls-proposals/if25-nzt_en)

## Turn 5: the founder (options, script)

> OK, that is the picture. What are our options, broadly?

## Turn 5: Wincent

Broadly, you have three paths, plus one condition that applies to all of them.

1. **Germany: a regional grant.** The grant covers buildings and machines. Whether you get it depends on the site, and as an SME you can use more of the aid map than a large firm [c17][c18]. These grants are routine: Bavaria granted 3.8 million euro to a manufacturer in November 2025 (register record).
2. **Italy: the national development contract.** It is mostly a soft loan covering up to 75% of costs, with grants alongside [w3]. The process is heavier and slower (judgement). A foreign group's Italian subsidiary received development grants from Invitalia in May 2026 (register record). I found no heat-pump precedent in either country.
3. **The EU layer, on top of either:** the Innovation Fund, if a manufacturing call opens before you commit [w5]. It is large if you win it, but competitive, so treat it as an extra, never the base of the plan (judgement).

**The shared condition:** none of these opens if the company counts as "in difficulty", or if work starts before you file [w4]. So the CFO's figures come first.

The real choice is between kinds of money. A grant is the cheapest money but smaller. A large soft loan covers more of the 25 million but must be repaid (judgement).

Which matters more to you right now: the cheapest money, or covering the most capex without raising new equity? And when must the plant be producing?

```mandate-board
{
  "title": "Sheffield heat-pump components: an EU plant in 2027",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "de", "level": "regional", "label": "Germany (GRW)", "country": "DE", "doors": [
        {"id": "grw-by", "name": "Bavarian regional aid (GRW / BRF)", "institution": "Bavarian economy ministry", "status": "open", "why": "Grant on capex; SMEs eligible beyond the C areas; routine for manufacturers (register record: EUR 3.84M, Nov 2025).", "conditions": ["German GmbH making the investment", "SME status confirmed", "Not in difficulty", "Filed before work starts"], "cite": ["c16", "c17", "c18", "w4"]}
      ]},
      {"id": "it", "level": "national", "label": "Italy", "country": "IT", "doors": [
        {"id": "cds", "name": "Development contract", "institution": "Invitalia for the industry ministry", "status": "open", "why": "Mostly soft loan (up to 75%) plus grants; foreign groups' subsidiaries funded (register record, May 2026).", "conditions": ["Italian Srl as the investing company", "EUR 20M eligible costs", "Not in difficulty", "Filed before work starts"], "cite": ["w3", "w4"]}
      ]},
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "if-mfg", "name": "Innovation Fund, clean-tech manufacturing topic", "institution": "European Commission (CINEA)", "status": "probe", "why": "Top-up on either path if a call opens in time; competitive.", "cite": ["w5", "judgement"]}
      ]}
    ]
  },
  "process_maps": [
    {
      "id": "shared-gates",
      "title": "What every path must pass first",
      "explains": "The same EU conditions sit in front of the German grant, the Italian contract and the EU grant.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "client", "name": "You (UK Ltd and the new EU subsidiary)", "side": "market"},
        {"id": "authority", "name": "Granting body (Bavarian ministry, Invitalia or CINEA)", "side": "public-capital"}
      ],
      "steps": [
        {"id": "health", "label": "Pass the company-in-difficulty test", "kind": "step", "actor": "client", "cite": ["w4"], "gates": [{"label": "Accumulated losses not above half of share capital incl. premium", "cite": ["w4"]}]},
        {"id": "size", "label": "Confirm SME status", "kind": "step", "actor": "client", "cite": ["c30"], "gates": [{"label": "Under 250 staff and EUR 50M turnover, group counted", "cite": ["c30", "unverified"]}]},
        {"id": "entity", "label": "Set up the investing EU company", "kind": "step", "actor": "client", "cite": ["c16"], "gates": [{"label": "Applicant is the company making the investment", "cite": ["c16"]}]},
        {"id": "file", "label": "File the written application", "kind": "document", "actor": "client", "cite": ["w4"], "gates": [{"label": "Before work on the project starts", "cite": ["w4"]}]},
        {"id": "decide", "label": "Granting body decides", "kind": "decision", "actor": "authority", "cite": ["judgement"]}
      ],
      "flow": [{"from": "health", "to": "size"}, {"from": "size", "to": "entity"}, {"from": "entity", "to": "file"}, {"from": "file", "to": "decide"}],
      "leverage": [
        {"id": "l-precedent-de", "at": "decide", "kind": "precedent", "label": "Bavaria funds manufacturers routinely", "why": "EUR 3.84M to a manufacturer, Nov 2025.", "how": "Cite it in the first meeting.", "side": "public-capital", "cite": ["unverified"]},
        {"id": "l-block", "at": "health", "kind": "blocker", "label": "Loss-making balance sheet", "why": "Fails every door at once.", "how": "If close, equity top-up before filing.", "side": "market", "cite": ["w4", "judgement"]}
      ],
      "cite": ["w4", "c16"]
    }
  ]
}
```

Sources:
- [c16], [c17], [c18]: Bavarian economy ministry, regional aid, https://www.stmwi.bayern.de/foerderungen/regionalfoerderung/
- [c30]: SME definition as quoted in SWD(2021) 84, https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52021SC0084
- Register records (not grounded): the Bavarian grant to SCHERDEL Medtec Röslau GmbH, EUR 3,844,000, 17 Nov 2025, and the Invitalia grants to METINVEST ADRIA S.p.A., 27 May 2026, from the EU state aid transparency entries at https://competition-cases.ec.europa.eu/cases/SA.101541 and https://competition-cases.ec.europa.eu/cases/SA.118553
- [w3]: [MIMIT, contratti di sviluppo](https://www.mimit.gov.it/it/incentivi/contratti-di-sviluppo), retrieved 6 Dec 2026.
- [w4]: [Regulation (EU) No 651/2014, Art. 2(18), Art. 6(2)](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32014R0651), retrieved 6 Dec 2026.
- [w5]: [IF25 NZT call page](https://climate.ec.europa.eu/eu-action/eu-funding-climate-action/innovation-fund/calls-proposals/if25-nzt_en), retrieved 6 Dec 2026.

## Turn 6: the founder (pushback, script)

> Whichever country offers the biggest grant should win, surely. Can you just rank them for me?

## Turn 6: Wincent

I can rank them, but I'd push back on the rule. A grant is paid once; a site's running costs come every year (judgement).

For example: if labour costs 10,000 euro more per head per year in one place, 60 jobs over ten years cost 6 million euro. That is more than any grant here. Send me your real wage, energy and freight figures for each candidate place, and we'll do the sum properly.

Ranked by grant cash available today, with what could change the order:
1. **Germany, regional grant.** The clearest cash grant on capex. As a medium-sized company you also qualify outside the assisted areas [c17][c18]. At an illustrative 20%, about 5 million euro (rate unverified; it varies by region).
2. **Italy, development contract.** Likely a smaller grant, but the biggest source of cheap money: a soft loan covering up to 75% of costs [w3]. The grant share depends on the region (unverified).
3. **EU Innovation Fund.** Potentially the largest, but there is no open call and it is competitive [w5]. Treat it as upside, never the base.

What could change the order:
- If the VCs make you count as a large company, Germany shrinks to its assisted areas [c18] and Italy moves up.
- If the CFO's figures fail the "company in difficulty" test, every option closes [w4].

So the deciding question is where your main EU customers are. If they're in Germany, Germany wins on both freight and grant. Where are they?

```mandate-board
{
  "title": "Sheffield heat-pump components: an EU plant in 2027",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "On grant cash today: Germany's regional grant first, Italy's development contract second, the EU Innovation Fund as upside.",
      "Italy carries the most capex with cheap debt; Germany gives the cleanest grant.",
      "Running costs and customers outweigh any one-off grant: they should pick the country."
    ],
    "confidence": "medium",
    "confidence_why": "Depends on SME status, the company-in-difficulty test and the site.",
    "open_question": "Where are your main EU customers, and what do wages, energy and freight cost at each candidate site?",
    "cite": ["c17", "c18", "w3", "w4", "w5", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "de", "level": "regional", "label": "Germany (GRW)", "country": "DE", "doors": [
        {"id": "grw-by", "name": "Bavarian regional aid (GRW / BRF)", "institution": "Bavarian economy ministry", "status": "open", "why": "Rank 1 on grant cash: clearest grant on capex for a medium-sized company.", "cite": ["c17", "c18"]}
      ]},
      {"id": "it", "level": "national", "label": "Italy", "country": "IT", "doors": [
        {"id": "cds", "name": "Development contract", "institution": "Invitalia for the industry ministry", "status": "open", "why": "Rank 2 on grant cash, rank 1 on cheap money: soft loan up to 75%.", "cite": ["w3"]}
      ]},
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "if-mfg", "name": "Innovation Fund, clean-tech manufacturing topic", "institution": "European Commission (CINEA)", "status": "probe", "why": "Rank 3: potentially largest, no open call, competitive.", "cite": ["w5"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 25000000, "label": "EU plant capex, 2027"},
    "instruments": [
      {"id": "grw", "name": "German regional grant (illustrative 20% if medium-sized)", "type": "grant", "amount": 5000000, "terms": "Carries buildings and machines; the cheapest money, paid once, and only on the aid map", "status": "probe", "cite": ["c17", "unverified"]},
      {"id": "cds-loan", "name": "Italian development contract soft loan (up to 75%)", "type": "loan", "amount_max": 18750000, "terms": "Carries most of the capex at a subsidised rate; cheaper than equity, but repaid", "status": "probe", "cite": ["w3"]},
      {"id": "vc", "name": "VC equity", "type": "equity", "terms": "Carries the rest; dearest, paid in dilution", "status": "probe", "cite": ["judgement"]}
    ]
  },
  "risks_flags": [
    {"id": "opex", "kind": "flag", "severity": "high", "title": "Choosing on grant size alone", "fix": "Compare ten-year wage, energy and freight costs per site; illustration: EUR 10k per head per year x 60 x 10 years = EUR 6M.", "cite": ["judgement"]},
    {"id": "size", "kind": "flag", "severity": "high", "title": "Large-company status would shrink Germany to its assisted areas", "fix": "Cap table check.", "cite": ["c18", "unverified"]},
    {"id": "uid", "kind": "deal_breaker", "severity": "high", "title": "Company in difficulty test", "fix": "CFO figures before anything else.", "cite": ["w4"]}
  ]
}
```

Sources:
- [c17], [c18]: Bavarian economy ministry, regional aid, https://www.stmwi.bayern.de/foerderungen/regionalfoerderung/
- [w3]: [MIMIT, contratti di sviluppo](https://www.mimit.gov.it/it/incentivi/contratti-di-sviluppo), retrieved 6 Dec 2026. It describes a soft loan of up to 75% of eligible costs.
- [w4]: [Regulation (EU) No 651/2014](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32014R0651), retrieved 6 Dec 2026.
- [w5]: [IF25 NZT call page](https://climate.ec.europa.eu/eu-action/eu-funding-climate-action/innovation-fund/calls-proposals/if25-nzt_en), retrieved 6 Dec 2026.

## Turn 7: the founder (pushback, script)

> Our investors say we should set up the EU company once the grant is approved, no point before that. Makes sense?

## Turn 7: Wincent

Half right. Your investors are right about the money and wrong about the company.

**Wrong on the company.** In Germany the application must be filed by whoever makes the investment [c7][c16]. With no subsidiary there is no applicant, so there is no approval to wait for. The grant cannot come first.

**Right on the money.** Don't commit the capital before you file. Aid only counts if the written application goes in before work on the project starts [w4]. Setting up a company is not work on the project. Under the EU rules, "start of works" means starting construction or the first firm order for equipment, and preparatory steps don't count. This is unverified for now; I'll confirm the definition in the regulation text.

So the order is:
1. **CFO figures and cap table**, to pass the size and "company in difficulty" tests.
2. **Choose the country**, then set up a lightly capitalised subsidiary there.
3. **File the application** through that subsidiary.
4. **Only then sign for land, buildings or machines**, ideally after approval.

Italy may work differently. Foreign companies may propose a development contract [w3], so the Italian company could perhaps come later. That is unverified; we'll ask Invitalia in the first call.

The point to bring to your investors: a subsidiary costs little, while filing late costs the whole grant.

Where are your main EU customers?

```mandate-board
{
  "title": "Sheffield heat-pump components: an EU plant in 2027",
  "stage": "prioritise",
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "cfo", "label": "CFO: capital, premium and losses from last accounts", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["w4"]},
        {"id": "captable", "label": "Cap table check against the EU SME definition", "start": 0, "end": 0.5, "owner": "us", "status": "planned", "cite": ["c30"]}
      ]},
      {"id": "quarter", "label": "This quarter", "steps": [
        {"id": "country", "label": "Choose the country (customers, running costs, aid)", "start": 0.5, "end": 1.5, "owner": "client", "status": "planned", "depends_on": ["cfo", "captable"], "cite": ["judgement"]},
        {"id": "entity", "label": "Set up a lightly capitalised subsidiary in that country", "start": 1.5, "end": 2.5, "owner": "client", "status": "planned", "depends_on": ["country"], "cite": ["c7", "c16"]},
        {"id": "file", "label": "File the aid application through the subsidiary", "start": 2.5, "end": 3.5, "owner": "client", "status": "planned", "depends_on": ["entity"], "cite": ["w4"]},
        {"id": "no-commit", "label": "Blocked: no land, building or machine order before filing", "start": 0, "end": 3.5, "owner": "client", "status": "blocked", "cite": ["w4"]},
        {"id": "commit", "label": "Sign land, building, machines (ideally after approval)", "start": 4, "milestone": true, "owner": "client", "status": "planned", "depends_on": ["file"], "cite": ["w4", "judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-italy-entity", "label": "Italy: can the UK Ltd propose and the Srl follow? Ask Invitalia", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["w3", "unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "entity-late", "kind": "deal_breaker", "severity": "high", "title": "Waiting for approval before setting up the subsidiary", "fix": "The investing company files the application; set it up first, commit capital only after filing.", "cite": ["c7", "c16", "w4"]},
    {"id": "start-def", "kind": "flag", "severity": "medium", "title": "What counts as start of works", "fix": "Confirm the definition in the regulation before any site step.", "cite": ["unverified"]}
  ]
}
```

Sources:
- [c7]: NBank, Niedersachsen Invest GRW: "Der Förderantrag ist durch die Person einzureichen, welche die betriebliche Investition vornimmt." https://www.nbank.de/F%C3%B6rderprogramme/Aktuelle-F%C3%B6rderprogramme/Niedersachsen-Invest-GRW.html
- [c16]: Bavarian economy ministry, regional aid: "Antragsberechtigt ist, wer die betrieblichen Investitionen vornimmt …" https://www.stmwi.bayern.de/foerderungen/regionalfoerderung/
- [c30]: SME definition as quoted in SWD(2021) 84, https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52021SC0084
- [w3]: [MIMIT, contratti di sviluppo](https://www.mimit.gov.it/it/incentivi/contratti-di-sviluppo), retrieved 6 Dec 2026: "una o più imprese, italiane o estere".
- [w4]: [Regulation (EU) No 651/2014, Art. 6(2)](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32014R0651), retrieved 6 Dec 2026: the application must be filed "before work on the project or activity starts".

## Turn 8: the founder (prioritise, script)

> Which two or three should we actually go for, and what will each cost us in time and effort?

## Turn 8: Wincent

My pick, unless your customers point to Italy: go for two and watch one.

1. **Lead: the German package.** This is a regional grant on capex plus a federal promotional loan. KfW passes the loan through a German bank, up to 25 million euro per project, for SMEs, applied for before the project starts [c116][c109][c111]. Grant and cheap debt in one country closes most of Italy's loan advantage (judgement).
   - Effort: a site on the aid map, a business plan showing the jobs, and a German "house bank" (the company's main bank) for the new GmbH. The bank will want the usual collateral [c113]. Because you are loss-making, expect it to ask for a guarantee from the UK parent (judgement).
   - Time: roughly three to six months from filing to decision (unverified; we'll ask the ministry).
2. **Fallback, run in parallel only until you choose: Italy's development contract.** It is heavier. Older Invitalia material describes a 120-day review after a complete file, and the region must not object (unverified). It's worth it if customers or costs favour Italy.
3. **Watch: the Innovation Fund.** Do a full application only if a call opens before you commit [w5].

One thing not to do yet: don't talk to a house bank before you have the CFO's figures. The bank will ask the same "company in difficulty" question.

Do we agree Germany leads, unless your customer map says otherwise?

```mandate-board
{
  "title": "Sheffield heat-pump components: an EU plant in 2027",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "Lead with the German package: regional grant plus a KfW promotional loan through a German house bank.",
      "Keep Italy's development contract as the fallback until the country is chosen.",
      "Watch the Innovation Fund; apply only if a call opens before you commit."
    ],
    "confidence": "medium",
    "confidence_why": "Depends on the customer map, SME status and the company-in-difficulty test.",
    "open_question": "Do your main EU customers sit in Germany?",
    "cite": ["c17", "c109", "c111", "c116", "w3", "w5", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "de", "level": "regional", "label": "Germany (GRW)", "country": "DE", "doors": [
        {"id": "grw-by", "name": "Regional grant (GRW / BRF)", "institution": "Bavarian economy ministry", "status": "open", "why": "Lead: grant on capex for a medium-sized company.", "cite": ["c17", "c18"]}
      ]},
      {"id": "de-nat", "level": "national", "label": "Germany (federal)", "country": "DE", "doors": [
        {"id": "kfw", "name": "ERP-Förderkredit KMU", "institution": "KfW via the GmbH's house bank", "status": "open", "why": "Lead: up to EUR 25M per project for SMEs, applied before the project starts.", "conditions": ["SME under the EU definition", "Applied for at the bank before the project starts", "Customary collateral"], "cite": ["c109", "c111", "c113", "c116"]},
        {"id": "bb", "name": "Bürgschaftsbank guarantee", "institution": "Land guarantee bank", "status": "park", "why": "Capped at EUR 1M per borrower: small against EUR 25M.", "cite": ["c97"]}
      ]},
      {"id": "it", "level": "national", "label": "Italy", "country": "IT", "doors": [
        {"id": "cds", "name": "Development contract", "institution": "Invitalia for the industry ministry", "status": "probe", "why": "Fallback: soft loan up to 75% plus grants; heavier process.", "cite": ["w3", "unverified"]}
      ]},
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "if-mfg", "name": "Innovation Fund, clean-tech manufacturing topic", "institution": "European Commission (CINEA)", "status": "park", "why": "Watch: no open call.", "cite": ["w5"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 25000000, "label": "EU plant capex, 2027"},
    "instruments": [
      {"id": "grw", "name": "German regional grant (illustrative 20%)", "type": "grant", "amount": 5000000, "terms": "Carries buildings and machines; cheapest money, paid once", "status": "planned", "cite": ["c17", "unverified"]},
      {"id": "erp", "name": "ERP-Förderkredit KMU via house bank", "type": "loan", "amount": 12000000, "amount_max": 20000000, "terms": "Carries the bulk of capex at a promotional rate set by the bank; cheaper than equity, needs collateral (sizing illustrative)", "status": "planned", "cite": ["c113", "c114", "c116", "judgement"]},
      {"id": "vc", "name": "VC equity", "type": "equity", "terms": "Carries the remainder and the bank's equity cushion; dearest money", "status": "probe", "cite": ["judgement"]}
    ]
  },
  "process_maps": [
    {
      "id": "kfw-loan",
      "title": "How the KfW loan reaches the GmbH",
      "explains": "The GmbH applies at its own bank before the project starts; the bank decides and KfW refinances.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "gmbh", "name": "Your new GmbH", "side": "market"},
        {"id": "bank", "name": "The GmbH's house bank", "side": "market"},
        {"id": "kfw", "name": "KfW", "side": "public-capital"}
      ],
      "steps": [
        {"id": "apply", "label": "Apply at a bank of your choice", "kind": "step", "actor": "gmbh", "timing": "before the project begins", "cite": ["c111"], "gates": [{"label": "SME under the EU definition", "cite": ["c109"]}, {"label": "Project not already begun", "cite": ["c110"]}]},
        {"id": "deminimis", "label": "De-minimis declaration to the bank", "kind": "document", "actor": "gmbh", "cite": ["c112"]},
        {"id": "rate", "label": "Bank sets the rate from credit standing and collateral", "kind": "decision", "actor": "bank", "cite": ["c114"], "gates": [{"label": "Customary collateral", "cite": ["c113"]}]},
        {"id": "draw", "label": "Draw the loan within 36 months of commitment", "kind": "deadline", "actor": "gmbh", "timing": "36 months", "cite": ["c115"]}
      ],
      "flow": [{"from": "apply", "to": "deminimis"}, {"from": "deminimis", "to": "rate"}, {"from": "rate", "to": "draw"}],
      "leverage": [
        {"id": "l-parent", "at": "rate", "kind": "blocker", "label": "Loss-making group, new GmbH with no history", "why": "The bank prices that as risk.", "how": "Offer a UK parent guarantee and show the VC backing.", "side": "market", "cite": ["judgement"]}
      ],
      "cite": ["c118"]
    }
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "quarter", "label": "This quarter", "steps": [
        {"id": "bank-talk", "label": "House bank conversation (after the CFO figures)", "start": 1, "end": 2, "owner": "client", "status": "planned", "depends_on": ["cfo"], "cite": ["c111"]},
        {"id": "it-parallel", "label": "Italy kept warm until the country is chosen", "start": 0.5, "end": 1.5, "owner": "us", "status": "planned", "cite": ["judgement"]}
      ]}
    ]
  }
}
```

Sources:
- [c17], [c18]: Bavarian economy ministry, regional aid, https://www.stmwi.bayern.de/foerderungen/regionalfoerderung/
- [c97]: Verband Deutscher Bürgschaftsbanken FAQ, https://www.vdb-info.de/de/ueber-uns/nutzliche-infos/faq/
- [c109]–[c118]: KfW, ERP-Förderkredit KMU product sheet, e.g. "maximal 25 Millionen Euro pro Vorhaben", "vor Beginn des Vorhabens", "bankübliche Sicherheiten", https://kfw.de/PDF/Download-Center/Förderprogramme-(Inlandsförderung)/PDF-Dokumente/6000004842_M_365.pdf
- [w3]: [MIMIT, contratti di sviluppo](https://www.mimit.gov.it/it/incentivi/contratti-di-sviluppo), retrieved 6 Dec 2026.
- [w5]: [IF25 NZT call page](https://climate.ec.europa.eu/eu-action/eu-funding-climate-action/innovation-fund/calls-proposals/if25-nzt_en), retrieved 6 Dec 2026.
- Italy's review time is unverified. Search results of 6 Dec 2026 quoted older material ("esegue l'istruttoria entro 120 giorni dalla ricezione della domanda"), e.g. [Cerved, Invitalia Contratti di Sviluppo](https://cerved.com/wp-content/uploads/2024/06/Invitalia-Contratti-di-Sviluppo.pdf).

## Turn 9: the founder (brief, script)

> We are running out of time on our side. Can you write up what we have as a brief now?

## Turn 9: Wincent

# Brief: a 25 million euro EU plant for heat-pump components

**The answer.** There is public money for the plant, but it should not pick the country. Customers and running costs should pick the country; aid then picks the region and the timing (judgement). If customers point to Germany, lead with a regional grant plus a KfW promotional loan through a German bank [c17][c116]. Italy's development contract is the fallback [w3]; the EU Innovation Fund is upside only [w5].

**Your next three moves**
1. **By 20 December:** your CFO sends share capital plus share premium against accumulated losses, and the cap table. We use them to test the "company in difficulty" rule [w4] and your SME status [c30].
2. **By end January:** choose the country based on customers, wages, energy and freight. We check each candidate site against the aid map [c18].
3. **February:** set up the subsidiary. Meet Ilka Bürger, Head of Unit 51 at the Bavarian economy ministry [c87], and the GmbH's house bank (its main bank) about the KfW loan [c111]. File before committing to any land, building or machines [w4].

**Who to talk to**

| Route | Body > directorate > unit | Person, role, as of | Why this level |
|---|---|---|---|
| Germany: GRW (Land of Bavaria, regional) | Bavarian economy ministry > Division 5 > Unit 51 (ERDF, GRW) | Ilka Bürger, Head of Unit 51, 6 Dec 2026 [c87] | The unit owns the grant |
| Germany: KfW ERP loan | KfW > domestic SME promotion > your house bank | Your bank's relationship manager. No unit-level holder is published: we checked KfW's SME promotion, which lists only a board member [c194] | KfW lends only through banks [c118] |
| Italy (northern Italy): development contract | Industry ministry > Invitalia > Sviluppo Imprese | L.D. Sansone, head of function, chart of 4 May 2026. The name was matched by its position on the chart, so verify before contacting [c90] | Runs business incentives |
| EU: Innovation Fund | Commission > CINEA > Green Research and Innovation | Matthias Langemeyer, Head of Department, 23 Nov 2026 [c192] | Only once a call opens |
| UK (home) | None for this move | None | No UK route for an EU plant (judgement) |

**What to expect on the lead route**
- Steps: set up the subsidiary, file the grant and bank applications, get the decisions, then commit [c16][c111].
- Time: about three to six months from filing to decision (unverified).
- Odds: good if you are an SME and pass the difficulty test. Bavaria granted 3.8 million euro to a manufacturer in November 2025 (register record). I found no heat-pump precedent.

**What we need you to decide**
1. **The country:** Germany, unless your customer map points to Italy.
2. **Subsidiary before approval:** yes, lightly capitalised; it has to be the applicant [c16].
3. **Equity top-up if the difficulty test is close:** yes, before filing.

## Detail

**Options weighed**
- **Germany, GRW grant (lead):** a grant on buildings and machines. SMEs qualify across Bavaria; large firms qualify only in its assisted "C areas" [c17][c18]. Illustration: up to 20% for a medium-sized company in a C area, about 5 million euro (unverified; this uses the Bavarian C-area rate for a medium-sized company). Outside C areas the rate is lower (unverified).
  - P2: Dr. Hans-Peter Kraußer, Head of Division 5 [c86], for exceptions only.
- **Germany, ERP-Förderkredit KMU (lead, alongside the grant):** a KfW loan of up to 25 million euro per project, for SMEs only. You apply at your bank before the project starts, and the bank wants its usual collateral [c109][c111][c113][c116]. The KfW board member for domestic promotion, Melanie Kehr [c194], is too senior for this ask.
- **Germany, Lower Saxony GRW (to explore):** open to SMEs and large firms. It requires new permanent jobs and an environmental contribution [c8][c11][c14].
- **Germany, guarantee bank (parked):** capped at 1 million euro per borrower [c97].
- **Italy, development contract (fallback):** open to foreign firms of any size, from 20 million euro of eligible costs. It offers a soft loan of up to 75% plus grants [w3], with a heavier process. The region must not object (unverified). Its net-zero window closed on 21 April 2026 [w3]. Regional aid in northern Italy is not yet researched (unverified).
- **EU, Innovation Fund (watch):** the clean-tech manufacturing topic covers heat-pump components for projects above 2.5 million euro of capex. The last call closed on 23 April 2026 [w5].
- **EU, clean-industry aid framework:** runs to 31 December 2030 and covers clean-tech manufacturing capacity [w1]. It is used through national schemes.
- **EU, EIC Accelerator (parked):** built for bringing new technology to market, not for plants (judgement).
- **UK (home):** UK public money does not fund an EU plant. The UK Ltd counts in the SME test and will likely guarantee the bank loan (judgement).

**Plan**
- **This month:** CFO figures and cap table.
- **This quarter:**
  - Choose the country on customers and ten-year running costs. Illustration: 10,000 euro more per head per year, times 60 jobs, times ten years, is 6 million euro (judgement).
  - Set up the subsidiary.
  - Check the site shortlist against the aid map.
  - File the grant and bank applications.
- **After filing:** commit to land, building and machines.
- **Not yet:**
  - No binding commitment before filing [w4].
  - No bank conversation before the CFO's figures.
  - No asking agencies to bid against each other before there is a shortlist.

**Risks and flags**
- **Company in difficulty:** losing more than half of share capital (including share premium) to accumulated losses shuts every route [w4]. Fix: check the accounts, and top up equity before filing if it is close.
- **Start of works:** the written application must come before work starts [w4]. Exactly what counts as "start of works" still needs confirming in the regulation (unverified).
- **SME status:** 80 staff and 14 million euro make you medium-sized [c30]. VC control could change that (unverified). Fix: review the cap table.
- **New GmbH in a loss-making group:** the bank will want collateral [c113]; expect to provide a UK parent guarantee (judgement).
- **EU product rules for heat-pump components:** handed to Regina.

**Watchlist**
- The next Innovation Fund call with a manufacturing topic (timing unverified).
- Italy: whether the net-zero window reopens [w3].
- Whether the UK Ltd can propose an Italian development contract and set up the Srl later. Ask Invitalia.
- The clean-industry aid framework ends 31 December 2030 [w1].

**Precedents**
- Bavaria GRW: 3,844,000 euro to SCHERDEL Medtec Röslau GmbH, 17 November 2025 (register record, SA.101541).
- Invitalia: grants to METINVEST ADRIA S.p.A., 27 May 2026 (register record, SA.118553).
- KfW loan and Innovation Fund: none found for heat-pump components.

**Open questions**
- Where are your main EU customers?
- When must the plant be producing?

```mandate-board
{
  "title": "Sheffield heat-pump components: an EU plant in 2027",
  "stage": "write_up",
  "answer": {
    "lines": [
      "Customers and running costs pick the country; aid picks the region and the timing.",
      "If customers point to Germany: regional grant plus a KfW promotional loan through a German house bank.",
      "Italy's development contract is the fallback; the EU Innovation Fund is upside only."
    ],
    "confidence": "medium",
    "confidence_why": "Depends on the customer map, SME status and the company-in-difficulty test.",
    "open_question": "Where are your main EU customers, and when must the plant produce?",
    "cite": ["c17", "c116", "w3", "w4", "w5", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "if-mfg", "name": "Innovation Fund, clean-tech manufacturing topic", "institution": "European Commission (CINEA)", "status": "park", "why": "Covers heat-pump components; no open call since 23 Apr 2026.", "cite": ["w5"]},
        {"id": "cisaf", "name": "Clean-industry aid framework", "institution": "European Commission (state aid)", "status": "probe", "why": "Clean-tech manufacturing capacity to end 2030, via national schemes.", "cite": ["w1"]},
        {"id": "eic", "name": "EIC Accelerator", "institution": "EISMEA", "status": "park", "why": "Built for new technology, not plants.", "cite": ["judgement"]}
      ]},
      {"id": "de", "level": "regional", "label": "Germany (GRW)", "country": "DE", "doors": [
        {"id": "grw-by", "name": "Bavarian regional aid (GRW / BRF)", "institution": "Bavarian economy ministry", "status": "open", "why": "Lead: grant on capex; SMEs across Bavaria, large firms only in C areas.", "conditions": ["German GmbH as investor", "SME confirmed", "Not in difficulty", "Filed before work starts"], "cite": ["c16", "c17", "c18", "w4"]},
        {"id": "grw-ni", "name": "Niedersachsen Invest GRW", "institution": "NBank", "status": "probe", "why": "SMEs and large firms; jobs and environmental contribution required.", "cite": ["c8", "c11", "c14"]}
      ]},
      {"id": "de-nat", "level": "national", "label": "Germany (federal)", "country": "DE", "doors": [
        {"id": "kfw", "name": "ERP-Förderkredit KMU", "institution": "KfW via the GmbH's house bank", "status": "open", "why": "Lead: up to EUR 25M per project for SMEs, before the project starts.", "cite": ["c109", "c111", "c116"]},
        {"id": "bb", "name": "Bürgschaftsbank guarantee", "institution": "Land guarantee bank", "status": "park", "why": "Capped at EUR 1M per borrower.", "cite": ["c97"]}
      ]},
      {"id": "it", "level": "national", "label": "Italy", "country": "IT", "doors": [
        {"id": "cds", "name": "Development contract", "institution": "Invitalia for the industry ministry", "status": "probe", "why": "Fallback: foreign firms from EUR 20M, soft loan up to 75% plus grants.", "cite": ["w3"]},
        {"id": "cds-nz", "name": "Net-zero window", "institution": "Invitalia", "status": "park", "why": "Closed 21 Apr 2026.", "cite": ["w3"]}
      ]},
      {"id": "it-reg", "level": "regional", "label": "Northern Italy regions", "country": "IT", "doors": [
        {"id": "it-regional", "name": "Regional aid in the north", "institution": "Regional governments", "status": "probe", "why": "Not yet researched.", "cite": ["unverified"]}
      ]},
      {"id": "uk", "level": "national", "label": "UK (home)", "country": "GB", "doors": [
        {"id": "uk-none", "name": "UK public support for an EU plant", "institution": "UK government", "status": "shut", "why": "UK money does not fund an EU plant.", "cite": ["judgement"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "stmwi", "name": "Bavarian State Ministry of Economic Affairs", "side": "public-capital", "country": "DE", "units": [
        {"id": "ref51", "name": "Unit 51: ERDF, GRW, structural policy", "roles": [
          {"id": "buerger", "role": "Ilka Bürger, Head of Unit 51 (as of 2026-12-06)", "priority": "P1", "reach": "Ministry regional aid desk, with a site shortlist", "status": "to_approach", "cite": ["c87"]},
          {"id": "krausser", "role": "Dr. Hans-Peter Kraußer, Head of Division 5 (as of 2026-12-06)", "priority": "P2", "reach": "Only for an exception", "status": "to_approach", "cite": ["c86"]}
        ]}
      ]},
      {"id": "bmwe", "name": "Federal Ministry for Economic Affairs and Energy", "side": "political", "country": "DE", "units": [
        {"id": "ib3", "name": "Unit I B 3: regional structural policy, GRW", "roles": [
          {"id": "ib3-head", "role": "Head of Unit I B 3 (no holder looked up)", "priority": "P2", "reach": "Only on GRW rules themselves", "status": "to_approach", "cite": ["c35"]}
        ]}
      ]},
      {"id": "housebank", "name": "The GmbH's house bank (KfW channel)", "side": "market", "country": "DE", "units": [
        {"id": "hb-rm", "name": "Corporate banking", "roles": [
          {"id": "rm", "role": "Relationship manager (no holder published)", "priority": "P1", "reach": "After the CFO figures", "status": "to_approach", "cite": ["c111", "c118"]},
          {"id": "kehr", "role": "Melanie Kehr, KfW board member for domestic promotion (as of 2026-11-18; too senior for this ask)", "priority": "P2", "reach": "Not to be contacted for this loan", "status": "to_approach", "cite": ["c194"]}
        ]}
      ]},
      {"id": "invitalia", "name": "Invitalia", "side": "public-capital", "country": "IT", "units": [
        {"id": "svi", "name": "Sviluppo Imprese", "roles": [
          {"id": "sansone", "role": "L.D. Sansone, head of function (chart 4 May 2026, name placed by layout; verify)", "priority": "P1", "reach": "Pre-application meeting", "status": "to_approach", "cite": ["c90"]},
          {"id": "cds-officer", "role": "Development contract case officer", "priority": "P2", "reach": "Assigned after first contact", "status": "to_approach", "cite": ["judgement"]}
        ]}
      ]},
      {"id": "cinea", "name": "CINEA", "side": "public-capital", "country": "EU", "units": [
        {"id": "cinea-c", "name": "Green Research and Innovation (Innovation Fund)", "roles": [
          {"id": "langemeyer", "role": "Matthias Langemeyer, Head of Department (as of 2026-11-23)", "priority": "P1", "reach": "Only once a call opens", "status": "to_approach", "cite": ["c192"]},
          {"id": "if-unit", "role": "Innovation Fund unit head (not published in our chart)", "priority": "P2", "reach": "Call helpdesk", "status": "to_approach", "cite": ["c143"]}
        ]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 25000000, "label": "EU plant capex, 2027"},
    "instruments": [
      {"id": "grw", "name": "German regional grant (illustrative 20%, medium-sized, C area)", "type": "grant", "amount": 5000000, "terms": "Carries buildings and machines; cheapest money, paid once, only on the aid map", "status": "planned", "cite": ["c17", "unverified"]},
      {"id": "erp", "name": "ERP-Förderkredit KMU via house bank", "type": "loan", "amount": 12000000, "amount_max": 20000000, "terms": "Carries the bulk of capex at a promotional rate; cheaper than equity, needs collateral (sizing illustrative)", "status": "planned", "cite": ["c113", "c116", "judgement"]},
      {"id": "cds-loan", "name": "Italian development contract soft loan (fallback)", "type": "loan", "amount_max": 18750000, "terms": "Up to 75% of capex at a subsidised rate, if Italy is chosen", "status": "parked", "cite": ["w3"]},
      {"id": "vc", "name": "VC equity", "type": "equity", "terms": "Carries the remainder and any top-up for the difficulty test; dearest money", "status": "probe", "cite": ["judgement"]},
      {"id": "if", "name": "Innovation Fund grant", "type": "grant", "terms": "Upside if a call opens before commitment; combining with national aid to confirm", "status": "parked", "cite": ["w5", "unverified"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "cfo", "label": "CFO: capital, premium and losses; cap table", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["w4", "c30"]}
      ]},
      {"id": "quarter", "label": "This quarter", "steps": [
        {"id": "country", "label": "Choose the country on customers and running costs", "start": 0.5, "end": 1.5, "owner": "client", "status": "planned", "depends_on": ["cfo"], "cite": ["judgement"]},
        {"id": "entity", "label": "Set up the subsidiary", "start": 1.5, "end": 2.5, "owner": "client", "status": "planned", "depends_on": ["country"], "cite": ["c16"]},
        {"id": "meet", "label": "Meet Bavarian Unit 51 and the house bank", "start": 2, "end": 2.5, "owner": "client", "status": "planned", "depends_on": ["entity"], "cite": ["c87", "c111"]},
        {"id": "file", "label": "File grant and KfW applications", "start": 2.5, "end": 3.5, "owner": "client", "status": "planned", "depends_on": ["meet"], "cite": ["w4", "c111"]},
        {"id": "no-commit", "label": "Blocked: no land, building or machine order before filing", "start": 0, "end": 3.5, "owner": "client", "status": "blocked", "cite": ["w4"]}
      ]},
      {"id": "later", "label": "Later", "steps": [
        {"id": "decision", "label": "Grant and loan decisions", "start": 6, "milestone": true, "owner": "institution", "status": "planned", "depends_on": ["file"], "cite": ["unverified"]},
        {"id": "commit", "label": "Sign land, building, machines", "start": 6.5, "milestone": true, "owner": "client", "status": "planned", "depends_on": ["decision"], "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-if", "label": "Next Innovation Fund manufacturing call", "start": 2, "milestone": true, "owner": "us", "status": "planned", "cite": ["w5", "unverified"]},
        {"id": "w-nz", "label": "Italy net-zero window reopens?", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["w3"]},
        {"id": "w-italy-entity", "label": "Italy: can the UK Ltd propose first? Ask Invitalia", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["w3", "unverified"]},
        {"id": "w-cisaf", "label": "Clean-industry aid framework ends", "start": "2030-12-31", "milestone": true, "owner": "us", "status": "planned", "cite": ["w1"]}
      ]}
    ]
  },
  "process_maps": [
    {
      "id": "kfw-loan",
      "title": "How the KfW loan reaches the GmbH",
      "explains": "The GmbH applies at its own bank before the project starts; the bank decides and KfW refinances.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "gmbh", "name": "Your new GmbH", "side": "market"},
        {"id": "bank", "name": "The GmbH's house bank", "side": "market"},
        {"id": "kfw", "name": "KfW", "side": "public-capital"}
      ],
      "steps": [
        {"id": "apply", "label": "Apply at a bank of your choice", "kind": "step", "actor": "gmbh", "timing": "before the project begins", "cite": ["c111"], "gates": [{"label": "SME under the EU definition", "cite": ["c109"]}, {"label": "Project not already begun", "cite": ["c110"]}]},
        {"id": "deminimis", "label": "De-minimis declaration to the bank", "kind": "document", "actor": "gmbh", "cite": ["c112"]},
        {"id": "rate", "label": "Bank sets the rate from credit standing and collateral", "kind": "decision", "actor": "bank", "cite": ["c114"], "gates": [{"label": "Customary collateral", "cite": ["c113"]}]},
        {"id": "draw", "label": "Draw within 36 months of commitment", "kind": "deadline", "actor": "gmbh", "timing": "36 months", "cite": ["c115"]}
      ],
      "flow": [{"from": "apply", "to": "deminimis"}, {"from": "deminimis", "to": "rate"}, {"from": "rate", "to": "draw"}],
      "leverage": [
        {"id": "l-parent", "at": "rate", "kind": "blocker", "label": "Loss-making group, new GmbH", "why": "The bank prices it as risk.", "how": "Offer a UK parent guarantee and show the VC backing.", "side": "market", "cite": ["judgement"]}
      ],
      "cite": ["c118"]
    },
    {
      "id": "shared-gates",
      "title": "What every route must pass first",
      "explains": "The same EU conditions sit in front of every grant and loan here.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "client", "name": "You and the new subsidiary", "side": "market"},
        {"id": "authority", "name": "Granting body", "side": "public-capital"}
      ],
      "steps": [
        {"id": "health", "label": "Pass the company-in-difficulty test", "kind": "step", "actor": "client", "cite": ["w4"], "gates": [{"label": "Losses not above half of capital incl. premium", "cite": ["w4"]}]},
        {"id": "size", "label": "Confirm SME status", "kind": "step", "actor": "client", "cite": ["c30"], "gates": [{"label": "Under 250 staff, turnover up to EUR 50M, group counted", "cite": ["c30", "unverified"]}]},
        {"id": "entity", "label": "Set up the investing company", "kind": "step", "actor": "client", "cite": ["c16"], "gates": [{"label": "Applicant is the investing company", "cite": ["c16"]}]},
        {"id": "file", "label": "File the written application", "kind": "document", "actor": "client", "cite": ["w4"], "gates": [{"label": "Before work on the project starts", "cite": ["w4"]}]},
        {"id": "decide", "label": "Granting body decides", "kind": "decision", "actor": "authority", "cite": ["judgement"]}
      ],
      "flow": [{"from": "health", "to": "size"}, {"from": "size", "to": "entity"}, {"from": "entity", "to": "file"}, {"from": "file", "to": "decide"}],
      "leverage": [
        {"id": "l-prec", "at": "decide", "kind": "precedent", "label": "Bavaria funds manufacturers", "why": "EUR 3.84M to a manufacturer, Nov 2025 (register record).", "how": "Cite it in the first meeting.", "side": "public-capital", "cite": ["unverified"]}
      ],
      "cite": ["w4", "c16"]
    }
  ],
  "hierarchies": [
    {
      "id": "de-by-chain",
      "title": "Bavaria: who owns the regional grant",
      "explains": "The economy ministry's investment division, down to the unit that runs GRW.",
      "nodes": [
        {"id": "by-min", "label": "Bavarian State Ministry of Economic Affairs", "kind": "ministry", "cite": ["c38"]},
        {"id": "by-abt5", "label": "Division 5: Investment, Finance, Structural Policy", "kind": "division", "parent": "by-min", "cite": ["c38", "c86"]},
        {"id": "by-ref51", "label": "Unit 51: ERDF, GRW, structural policy", "kind": "unit", "parent": "by-abt5", "status": "open", "target": true, "person": "Ilka Bürger, Head of Unit 51 (as of 2026-12-06)", "cite": ["c39", "c87"]}
      ],
      "cite": ["c38", "c39", "c87"]
    },
    {
      "id": "it-chain",
      "title": "Italy: who runs the development contract",
      "explains": "Invitalia runs it for the industry ministry.",
      "nodes": [
        {"id": "it-mimit", "label": "Ministry of Enterprises and Made in Italy", "kind": "ministry", "cite": ["w3"]},
        {"id": "it-inv", "label": "Invitalia", "kind": "institution", "parent": "it-mimit", "cite": ["w3", "c44"]},
        {"id": "it-svi", "label": "Sviluppo Imprese", "kind": "unit", "parent": "it-inv", "status": "probe", "target": true, "person": "L.D. Sansone (chart 4 May 2026, name placed by layout)", "cite": ["c45", "c90"]}
      ],
      "cite": ["w3", "c90"]
    },
    {
      "id": "eu-chain",
      "title": "EU: who runs the Innovation Fund",
      "explains": "CINEA runs the calls under the Commission.",
      "nodes": [
        {"id": "eu-com", "label": "European Commission", "kind": "institution", "cite": ["c141"]},
        {"id": "eu-cinea", "label": "CINEA", "kind": "institution", "parent": "eu-com", "cite": ["c141"]},
        {"id": "eu-cinea-c", "label": "Green Research and Innovation", "kind": "division", "parent": "eu-cinea", "status": "park", "target": true, "person": "Matthias Langemeyer, Head of Department (as of 2026-11-23)", "cite": ["c144", "c192"]}
      ],
      "cite": ["c141", "c192"]
    }
  ],
  "risks_flags": [
    {"id": "uid", "kind": "deal_breaker", "severity": "high", "title": "Company in difficulty test", "fix": "CFO figures; equity top-up before filing if close.", "cite": ["w4"]},
    {"id": "start", "kind": "deal_breaker", "severity": "high", "title": "Written application before work starts", "fix": "No binding commitment before filing.", "cite": ["w4"]},
    {"id": "entity-late", "kind": "deal_breaker", "severity": "high", "title": "Waiting for approval before setting up the subsidiary", "fix": "The investing company files; set it up first.", "cite": ["c7", "c16"]},
    {"id": "size", "kind": "flag", "severity": "medium", "title": "VC control could make you a large company", "fix": "Cap table review.", "cite": ["c30", "unverified"]},
    {"id": "opex", "kind": "flag", "severity": "high", "title": "Choosing on grant size alone", "fix": "Ten-year wage, energy and freight comparison per site.", "cite": ["judgement"]},
    {"id": "collateral", "kind": "flag", "severity": "medium", "title": "Bank collateral for a new GmbH in a loss-making group", "fix": "UK parent guarantee.", "cite": ["c113", "judgement"]},
    {"id": "product", "kind": "flag", "severity": "low", "title": "EU product rules for heat-pump components", "fix": "Handed to Regina.", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [c7], [c8], [c11], [c14]: NBank, Niedersachsen Invest GRW, https://www.nbank.de/F%C3%B6rderprogramme/Aktuelle-F%C3%B6rderprogramme/Niedersachsen-Invest-GRW.html
- [c16], [c17], [c18]: Bavarian economy ministry, regional aid, https://www.stmwi.bayern.de/foerderungen/regionalfoerderung/
- [c30]: SME definition as quoted in SWD(2021) 84, https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52021SC0084
- [c35]: Federal economy ministry organisation chart, https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Downloads/M-O/organisationsplan-bundeswirtschaftsministerium.pdf
- [c38], [c39], [c86], [c87]: Bavarian economy ministry organisation chart, https://www.stmwi.bayern.de/fileadmin/user_upload/stmwi/Ministerium/Organisation/Organisationsplan-Bayerisches-Wirtschaftsministerium.pdf
- [c44], [c45], [c90]: Invitalia organisation chart, 4 May 2026, https://www.invitalia.it/sites/invitalia.it/files/2026-05/Organigramma%20Invitalia%2004052026%20-%20Sito.png
- [c97]: Verband Deutscher Bürgschaftsbanken FAQ, https://www.vdb-info.de/de/ueber-uns/nutzliche-infos/faq/
- [c109]–[c118]: KfW, ERP-Förderkredit KMU product sheet, https://kfw.de/PDF/Download-Center/Förderprogramme-(Inlandsförderung)/PDF-Dokumente/6000004842_M_365.pdf
- [c141], [c143], [c144], [c192]: CINEA organisation chart, https://cinea.ec.europa.eu/document/download/139bb073-9108-4baf-aafa-b13f2a6db239_en?filename=CINEA-Organigramme_01102026.pdf
- [c194]: KfW Management Board, https://www.kfw.de/%C3%9Cber-die-KfW/Arbeitsweise-und-Unternehmensf%C3%BChrung/Vorstand/Melanie-Kehr/
- [w1]: European Commission, the clean-industry aid framework (CISAF) page, retrieved 6 Dec 2026: "remains in force until 31 December 2030". [Commission CISAF page](https://competition-policy.ec.europa.eu/about/contribution-clean-just-and-competitive-transition/clean-industrial-deal-state-aid-framework-cisaf_en)
- [w2]: KPMG, state aid for clean tech, retrieved 6 Dec 2026. [KPMG](https://kpmg.com/sk/en/insights/2025/08/state-aid-rules-for-investments-in-clean-tech.html)
- [w3]: MIMIT, contratti di sviluppo, retrieved 6 Dec 2026: "una o più imprese, italiane o estere, di qualsiasi dimensione"; eligible costs "non deve essere inferiore a 20 milioni di euro". [MIMIT](https://www.mimit.gov.it/it/incentivi/contratti-di-sviluppo)
- [w4]: Regulation (EU) No 651/2014, Art. 2(18)(a) and Art. 6(2), retrieved 6 Dec 2026. [EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32014R0651)
- [w5]: European Commission, IF25 net-zero technologies call, retrieved 6 Dec 2026: "the manufacturing of components for renewable energy, energy storage, heat pumps and hydrogen production"; deadline 23/04/2026. [IF25 NZT](https://climate.ec.europa.eu/eu-action/eu-funding-climate-action/innovation-fund/calls-proposals/if25-nzt_en)
- Register records (not grounded): https://competition-cases.ec.europa.eu/cases/SA.101541 and https://competition-cases.ec.europa.eu/cases/SA.118553
