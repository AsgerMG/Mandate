# Simulated conversation: heldout_uk_scaleup_eu_plant

Case: `mandate/eval/scenarios/heldout_uk_scaleup_eu_plant.yaml`. Brain: Wincent. Playbooks at 6586481080. 2026-12-04T14:54:24+00:00. 11 turns (script 7/7; stopped: wrapped_up; client agent called 4x).
Leave-one-out case library: 0 entries left out.

## Turn 1: the founder (opener, script)

> We make heat-pump components in Sheffield and want to open a plant in the EU in 2027. Is there public money for that, and should it decide where we go?

## Turn 1: Wincent

## Is there public money for an EU heat-pump plant, and should it decide the location?

**Yes, there is money. It should help you choose between a few sites that already work for you, but it should not draw the shortlist.** Pick the shortlist on customers, skills, energy and grid. Then let public money settle it, because it can swing a lot by region: aid rates are higher in the EU's less developed regions ("assisted areas") [c1]. EU rules also allow Innovation Fund projects to be funded through the Clean Industrial Deal State Aid Framework [c6]. Heat pumps are in the EU's sights: a 2026 proposal would add "Made in EU" requirements for heat pumps and some of their main components [c3][c4]. That proposal could make EU-built components a selling point, but it is not law yet.

Your message already tells me two things. You are a UK company, so you will need an EU company at the plant to receive the money (judgement). And you make net-zero technology, which is the kind of manufacturing these schemes target [c3][c9].

**One rule matters whatever you answer:** don't sign land deals or construction contracts, or place equipment orders, before you apply. Starting work first can cost you the aid (unverified: this is the EU's "incentive effect" rule, which I will confirm from the regulation text). **Don't announce a site yet** either: once you announce, you lose your leverage with the regions competing for you.

Three questions decide which doors open:

1. **How big are you?** Headcount, turnover, and whether a group or investor owns a majority. Large firms in richer regions face tighter limits on this kind of aid [c1].
2. **Which countries or regions are you already looking at, and why?** That tells me which regional aid maps to check.
3. **Roughly how much will the plant cost, how many jobs will it create, and when must work start?** Size decides whether the project goes to a national scheme or an EU call.

I've asked Regina whether components shipped from Sheffield would count as EU-made under the proposed rules [c4].

```mandate-board
{
  "title": "UK heat-pump components maker: public money for a 2027 EU plant",
  "stage": "qualify",
  "hierarchies": [
    {
      "id": "field",
      "title": "Where plant money comes from",
      "explains": "EU state-aid rules set the ceilings; member states and regions pay; EU programmes add on top.",
      "nodes": [
        {"id": "com", "label": "European Commission (state-aid rules)", "kind": "institution", "cite": ["c9"]},
        {"id": "rag", "label": "Regional aid rules: higher rates in assisted areas", "kind": "programme", "parent": "com", "status": "probe", "note": "Rate depends on region and company size.", "cite": ["c1"]},
        {"id": "cisaf", "label": "Clean Industrial Deal State Aid Framework", "kind": "programme", "parent": "com", "status": "probe", "note": "National clean-tech schemes approved under it.", "cite": ["c1", "c6"]},
        {"id": "ms", "label": "Member-state and regional schemes", "kind": "regional_body", "parent": "com", "status": "probe", "note": "Who pays depends on the site shortlist.", "cite": ["c9"]},
        {"id": "if", "label": "EU Innovation Fund", "kind": "programme", "parent": "com", "status": "probe", "note": "Top-up via grants-as-a-service, not yet used by states.", "cite": ["c6"]},
        {"id": "step", "label": "STEP Seal (label for strategic projects)", "kind": "programme", "parent": "com", "status": "probe", "note": "Higher regional aid rates for STEP-scope investments in assisted areas.", "cite": ["c1"]}
      ],
      "cite": ["c1", "c6", "c9"]
    }
  ],
  "risks_flags": [
    {"id": "start-works", "kind": "deal_breaker", "severity": "high", "title": "Starting works before applying can forfeit the aid", "fix": "No land, construction or equipment commitments until each application is filed.", "cite": ["unverified"]},
    {"id": "entity", "kind": "flag", "severity": "medium", "title": "UK company cannot receive EU plant aid itself", "fix": "Plan an EU company at the chosen site; time it with the application.", "cite": ["judgement"]},
    {"id": "origin", "kind": "flag", "severity": "medium", "title": "Proposed Made-in-EU rules for heat pumps and their main components", "fix": "With Regina: would UK-made parts still count once the plant runs?", "cite": ["c3", "c4"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-iaa", "label": "Industrial Accelerator Act proposal: Made-in-EU rules for heat pumps", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["c3", "c4"]}
      ]}
    ]
  }
}
```

**Sources**
- [c1] Commission staff working document, interim evaluation of STEP (2025), https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025SC0194, sha256 6883e800328e
- [c3], [c4] Industrial Accelerator Act proposal, https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52026PC0100, sha256 ec81cdea3794
- [c6], [c9] Commission staff working document, interim evaluation of STEP (2025), https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025SC0194, sha256 6883e800328e

## Turn 2: the founder (answer, if_asked+client_agent)

> About 25 million euro, and 60 jobs in year one.
> 
> Probably Germany or northern Italy. We haven't chosen a site.
> 
> About 80 people, roughly €14M in revenue, and we're still loss-making. Two VCs back us. I'd have to check the cap table for their exact stakes before I tell you whether either one has control.

## Turn 2: Wincent

Thanks. Those three answers settle most of the qualifying questions. One fact you're still checking is now the main open question.

**What your answers settle:**
- **Size.** With about 80 staff and €14M revenue, you are a medium-sized company under the EU definition (fewer than 250 staff, turnover up to €50M) [w2]. That category usually gets a higher aid rate than a large firm. The catch: a company that belongs to a larger group may have to count the group's figures too [w2].
- **Italy fits by size.** Italy's national "development contract" for big investments needs at least €20M of eligible costs [w1]. Your €25M clears that. Italian and foreign companies of any size may apply [w1]. Since 19 January 2026 it has a window for building clean-tech manufacturing capacity, open until 2030 [w1]. That window applies outside the less developed regions too (judgement), which matters because northern Italy has few of them.
- **Germany depends on the exact site.** The main federal-state investment grant scheme (GRW) is reported to pay medium firms about 20% of the investment in its "C" areas and about 10% in its "D" areas [w3]. Outside those areas it pays nothing. On €25M that is roughly €5M, €2.5M or zero. These rates come from regional government summaries, so I will check them against the scheme's official rulebook. The current German map of eligible areas also runs only to the end of 2027 [w4]. KfW lends to SMEs through your bank, up to €25M per project, if you apply before work starts [c42][c44][c49].

**The new risk:** a company whose accumulated losses exceed half of its share capital is barred from this kind of aid [c60, scheme record] (unverified: I will confirm the exact rule). As a loss-making company, you need to check where you stand on this before anything else.

When you open the cap table, please check two things:
1. Does either VC hold 25% or more, or 50% or more, on its own?
2. How do your accumulated losses compare with your share capital, including the share premium?

```mandate-board
{
  "title": "UK heat-pump components maker: public money for a 2027 EU plant",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "it-field",
      "title": "Italy: who pays for a large plant",
      "explains": "The industry ministry sets the development contract; Invitalia runs it; regions add their own calls.",
      "nodes": [
        {"id": "mimit", "label": "Italian industry ministry (MIMIT)", "kind": "ministry", "cite": ["w1"]},
        {"id": "invitalia", "label": "Invitalia (managing agency)", "kind": "institution", "parent": "mimit", "cite": ["w1"]},
        {"id": "cds-cisaf", "label": "Development contract: clean-tech manufacturing window", "kind": "instrument", "parent": "invitalia", "status": "open", "note": "Min. EUR 20M eligible costs; foreign firms of any size; aid until end 2030.", "cite": ["w1"]},
        {"id": "cds-nz", "label": "Development contract: Net Zero window", "kind": "instrument", "parent": "invitalia", "status": "shut", "note": "Closed to new applications from 21 April 2026.", "cite": ["w1"]},
        {"id": "it-reg", "label": "Northern regions (Lombardia, Veneto, Emilia-Romagna, Piemonte)", "kind": "regional_body", "parent": "mimit", "status": "probe", "note": "All list advanced manufacturing and energy or sustainability as priorities.", "cite": ["c16", "c17", "c18", "c19", "c20", "c22"]}
      ],
      "cite": ["w1"]
    },
    {
      "id": "de-field",
      "title": "Germany: who pays for a plant",
      "explains": "Federal and state governments co-fund the GRW investment grant; KfW lends through your bank.",
      "nodes": [
        {"id": "bmwe", "label": "Federal economy ministry", "kind": "ministry", "cite": ["w4"]},
        {"id": "grw", "label": "GRW regional investment grant (run by each state)", "kind": "programme", "parent": "bmwe", "status": "probe", "note": "Medium firms: about 20% in C areas, about 10% in D areas, none elsewhere.", "cite": ["w3"]},
        {"id": "kfw", "label": "KfW", "kind": "institution", "parent": "bmwe", "cite": ["c51"]},
        {"id": "erp", "label": "ERP SME development loan", "kind": "instrument", "parent": "kfw", "status": "probe", "note": "SMEs only, through your bank, before the project starts, up to EUR 25M.", "cite": ["c42", "c44", "c49"]}
      ],
      "cite": ["w3", "c51"]
    }
  ],
  "risks_flags": [
    {"id": "difficulty", "kind": "deal_breaker", "severity": "high", "title": "Losses above half of share capital bar the aid", "fix": "Check accumulated losses against share capital plus share premium; raise equity before filing if needed.", "cite": ["c60", "unverified"]},
    {"id": "sme-group", "kind": "flag", "severity": "high", "title": "A VC stake of 25% or more may pull in other companies' figures", "fix": "Check each VC's stake and control from the cap table.", "cite": ["w2"]},
    {"id": "start-works", "kind": "deal_breaker", "severity": "high", "title": "Apply before any land, construction or equipment commitment", "fix": "Hold all binding orders until each application is filed.", "cite": ["c44", "unverified"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-grw-map", "label": "German GRW area map ends 31 Dec 2027; next map's rates", "start": "2027-12-31", "milestone": true, "owner": "us", "status": "planned", "cite": ["w4"]},
        {"id": "w-cds-cisaf", "label": "Italy development contract clean-tech window: funds and chronological queue", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["w1"]},
        {"id": "w-iaa", "label": "Industrial Accelerator Act proposal: Made-in-EU rules for heat pumps", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["c3", "c4"]}
      ]}
    ]
  }
}
```

**Sources**
- [c16]–[c22] Regional smart-specialisation strategies (regional innovation priorities) of Lombardia, Veneto, Emilia-Romagna and Piemonte, as cited by the tool
- [c42][c44][c49][c51] KfW ERP SME development loan information sheet, sha256 31b2116df386
- [c60] incentivi.gov.it, development contract entry, sha256 65d8b79efce1
- [w1] [MIMIT, Contratti di sviluppo](https://www.mimit.gov.it/it/incentivi/contratti-di-sviluppo), retrieved 2026-12-04: "non deve essere inferiore a 20 milioni di euro"; "imprese, italiane o estere, di qualsiasi dimensione"
- [w2] [European Commission, SME definition](https://single-market-economy.ec.europa.eu/smes/sme-fundamentals/sme-definition_en), retrieved 2026-12-04: "< 250", "≤ €50 million"; "A firm that is part of a larger group may need to include staff headcount/turnover/balance sheet data from that group too."
- [w3] GRW rates from regional government summaries found by web search, 2026-12-04, still to be checked against the official rulebook: [Schleswig-Holstein](https://www.schleswig-holstein.de/DE/landesregierung/themen/wirtschaft/lpw/GRW/Foerdergebiet), [Bremen](https://www.rathaus.bremen.de/sixcms/media.php/13/top%201_20220419_GRW_Foerderung_ab_2022.pdf). Bavaria's figures differ: [Bavarian ministry](https://www.stmwi.bayern.de/fileadmin/user_upload/stmwi/publikationen/pdf/2021-12-17_Themenblatt_GRW.pdf)
- [w4] [Federal economy ministry, regional structural policy](https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Schlaglichter-der-Wirtschaftspolitik/2022/01/05-im-fokus-regionale-strukturpolitik.html), from a search summary on 2026-12-04, not yet fetched: the map applies from 1 January 2022 to 31 December 2027

## Turn 3: the founder (answer, if_asked+client_agent)

> 80 people, revenue about 14 million euro, still loss-making. Two VCs back us.
> 
> I don't have that number off the top of my head. We've raised a fair bit of VC money, so most of our equity is probably share premium, but I'll get our CFO to pull the accumulated losses against it. I'll ask about the VC stakes at the same time.

## Turn 3: Wincent

Your CFO is checking the right two numbers. Here is what each answer changes, and the question to settle while you wait.

**Share premium.** You may well be right. Under the EU rule, share premium is generally counted together with share capital, so a VC-funded company with large losses can still pass (unverified: I could not reach the regulation text today and will confirm it). Two points to keep in view:
- Setting up a new EU company for the plant will probably not get around the test. Authorities usually look at the group behind a new company (unverified).
- The VC stakes and this test are linked. If a VC's stake makes you count as a large company, a second test applies on top. It looks at debt against equity and earnings against interest over the past two years [w5]. A loss-making company would struggle with that, so the cap table matters twice.

**The question that moves the case now: is your site really open, or do customers pin it down?**
- **Germany.** The main regional investment grant pays only in designated support areas [w3]. A site near customers in a well-off western region may get no grant at all. A site in an assisted area could get about €5M on €25M [w3].
- **Northern Italy.** The clean-tech window of the development contract does not depend on those areas in the same way (judgement; I will confirm the rates).

So, in each country, which areas would you seriously consider? Where are your main customers or partner manufacturers based?

Once I have that and the CFO's numbers, I'll put the options side by side with figures.

```mandate-board
{
  "title": "UK heat-pump components maker: public money for a 2027 EU plant",
  "stage": "investigate",
  "risks_flags": [
    {"id": "difficulty", "kind": "deal_breaker", "severity": "high", "title": "Losses above half of share capital bar the aid", "fix": "CFO compares accumulated losses with share capital plus share premium (premium likely counts, to confirm); a new EU company is probably judged with the group.", "cite": ["c60", "unverified"]},
    {"id": "sme-group", "kind": "flag", "severity": "high", "title": "A VC stake may make you count as large, which adds a two-year debt and earnings test", "fix": "Check each VC's stake and control; the large-company test is debt to equity and earnings against interest over the past two years.", "cite": ["w2", "w5"]},
    {"id": "geo", "kind": "flag", "severity": "medium", "title": "Germany's main regional investment grant pays only in assisted areas", "fix": "Shortlist sites against the official map of assisted areas before talking to any state.", "cite": ["w3"]}
  ]
}
```

**Sources**
- [c60] incentivi.gov.it, development contract entry, sha256 65d8b79efce1
- [w2] [European Commission, SME definition](https://single-market-economy.ec.europa.eu/smes/sme-fundamentals/sme-definition_en), retrieved 2026-12-04
- [w3] GRW rates from regional government summaries, still to be checked against the official rulebook (search, 2026-12-04): [Schleswig-Holstein](https://www.schleswig-holstein.de/DE/landesregierung/themen/wirtschaft/lpw/GRW/Foerdergebiet), [Bremen](https://www.rathaus.bremen.de/sixcms/media.php/13/top%201_20220419_GRW_Foerderung_ab_2022.pdf)
- [w5] [Flanders Innovation & Entrepreneurship (VLAIO), undertakings in difficulty](https://www.vlaio.be/en/subsidies/strategic-ecology-support/which-enterprises-and-ecological-investments-are-eligible-strategic-ecology-support-0), from a search summary on 2026-12-04, not yet fetched: an SME that has existed for less than three years is not counted as in difficulty; the test for non-SMEs uses debt to equity above 7.5 and interest coverage below 1.0 over two years

## Turn 4: the founder (answer, client_agent)

> It's genuinely open. We haven't picked a site or signed anything, no lease and no orders. It's Germany or northern Italy, but we haven't narrowed it to regions yet. Customers aren't pinning it down, because we want to sell across the EU anyway.

## Turn 4: Wincent

An open site means public money can fairly help you choose between regions. The biggest finding this round cuts against what you might expect: **public money is unlikely to decide Germany against Italy.**

**Why: both countries now pay from the same EU clean-tech rulebook.**
- **Germany.** The Commission approved a €3bn German scheme for clean-tech manufacturing on 5 February 2026. It names heat pumps, is open to companies throughout Germany, and runs until 2030 [w8]. Whether it covers component makers, and whether applications are open yet, I still need to confirm [w8].
- **Italy.** The clean-tech manufacturing window of the national development contract is open: applications have been accepted since January 2026 [w1].
- **Same caps.** Both schemes sit under the same EU framework for clean-tech manufacturing aid. That framework caps aid at about 15% of eligible costs outside assisted areas, 20% in "c" areas and 35% in "a" areas [w7]. A bonus for smaller companies may apply on top (unverified).
- **What that means for €25M.** Roughly €3.75M almost anywhere, about €5M in a "c" area, plus any smaller-company bonus (judgement, from [w7]). In Germany, the regional investment grant only matters inside assisted areas [w3].

So the choice turns on **which tier of region you pick**, not which country. It also turns on **which queue moves first**: Italy takes applications in order of arrival while money lasts [w1]. My judgement: choose the country on costs, skills and logistics. Then pick an assisted area within it if one works for you.

**At EU level,** the Innovation Fund's 2025 call funded the manufacturing of heat-pump components [w6]. That call has closed. The next one is worth watching for a 2027 build.

**What way are you leaning, and would you accept a site in a "c" area if it adds about €1.25M?**

```mandate-board
{
  "title": "UK heat-pump components maker: public money for a 2027 EU plant",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "if-ctm", "name": "Innovation Fund: clean-tech manufacturing topic", "institution": "European Commission (CINEA)", "status": "park", "why": "The 2025 call funded heat-pump component manufacturing above EUR 2.5M capex; it has closed. Watch the next call.", "cite": ["w6"]}
      ]},
      {"id": "de-nat", "level": "national", "label": "Germany, federal", "country": "DE", "doors": [
        {"id": "de-cisaf", "name": "German clean-tech manufacturing scheme (EUR 3bn)", "institution": "Federal government", "status": "probe", "why": "Approved Feb 2026 for all of Germany; names heat pumps. Coverage of components and the launch date are to confirm.", "conditions": ["Apply before any binding commitment", "Not an undertaking in difficulty"], "cite": ["w8", "c60"]},
        {"id": "de-erp", "name": "KfW ERP SME development loan", "institution": "KfW, through your bank", "via": "your German bank", "status": "probe", "why": "SMEs only, up to EUR 25M per project, applied for before the project starts.", "cite": ["c42", "c44", "c49"]}
      ]},
      {"id": "de-reg", "level": "regional", "label": "Germany, states", "country": "DE", "doors": [
        {"id": "de-grw", "name": "GRW regional investment grant", "institution": "State economy ministries", "status": "probe", "why": "Only in assisted areas: about 20% (C) or 10% (D) for medium firms; nothing elsewhere.", "cite": ["w3"]}
      ]},
      {"id": "it-nat", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "it-cds-cisaf", "name": "Development contract, clean-tech manufacturing window", "institution": "Invitalia for MIMIT", "status": "open", "why": "EUR 25M clears the EUR 20M floor; foreign firms of any size; chronological queue until 2030.", "cite": ["w1"]},
        {"id": "it-cds-nz", "name": "Development contract, Net Zero window", "institution": "Invitalia", "status": "shut", "why": "Closed to new applications from 21 April 2026.", "cite": ["w1"]},
        {"id": "it-sabatini", "name": "Nuova Sabatini machinery loans", "institution": "MIMIT, through banks", "status": "probe", "why": "SME loans with a rate subsidy for new production machinery.", "cite": ["c14"]},
        {"id": "it-fdg", "name": "Fondo di Garanzia direct guarantee", "institution": "Fondo di Garanzia", "status": "probe", "why": "SMEs with an office or operating site in Italy.", "cite": ["c13"]}
      ]},
      {"id": "it-reg", "level": "regional", "label": "Northern Italy, regions", "country": "IT", "doors": [
        {"id": "it-reg-s3", "name": "Regional ERDF investment and innovation calls", "institution": "Lombardia, Veneto, Emilia-Romagna, Piemonte", "status": "probe", "why": "All list advanced manufacturing and energy or sustainability as priorities; calls to check per region.", "cite": ["c16", "c17", "c18", "c19", "c20", "c22"]}
      ]},
      {"id": "lobby", "level": "lobby", "label": "Rules in motion", "doors": [
        {"id": "iaa", "name": "Industrial Accelerator Act: Made-in-EU rules for heat pumps", "institution": "EU legislators", "status": "probe", "why": "Could favour EU-made components in public support schemes; proposal only.", "cite": ["c3", "c4"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 25000000, "label": "Plant capex, 2027"},
    "instruments": [
      {"id": "fs-cisaf", "name": "Clean-tech manufacturing grant (DE or IT scheme)", "type": "grant", "amount": 3750000, "amount_max": 5000000, "terms": "Carries part of the capex at no cost to equity; 15% outside assisted areas, 20% in c areas, before any SME bonus.", "status": "probe", "cite": ["w7", "judgement"]},
      {"id": "fs-loan", "name": "Promotional loan for the rest (KfW ERP or Italian bank loan with guarantee)", "type": "loan", "terms": "Carries the remaining capex; cheaper than VC money because it does not dilute, but needs collateral.", "status": "probe", "cite": ["c46", "c49", "c13"]},
      {"id": "fs-equity", "name": "Your own equity (VC)", "type": "equity", "terms": "Dearest money: dilutive; best kept for the share no public money covers.", "status": "planned", "cite": ["judgement"]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "invitalia", "name": "Invitalia", "side": "public-capital", "country": "IT", "units": [{"id": "inv-cds", "name": "Development contracts unit", "roles": [
        {"id": "inv-head", "role": "Head of development contracts", "priority": "P1", "reach": "Invitalia's development contract contact channel", "status": "to_approach", "cite": ["judgement"]},
        {"id": "inv-officer", "role": "Case officer for clean-tech programmes", "priority": "P2", "reach": "Assigned after the pre-application contact", "status": "to_approach", "cite": ["judgement"]}
      ]}]},
      {"id": "de-bmwe", "name": "German federal economy ministry", "side": "public-capital", "country": "DE", "units": [{"id": "de-cisaf-unit", "name": "Unit running the clean-tech manufacturing scheme", "roles": [
        {"id": "de-head", "role": "Head of the scheme's unit", "priority": "P1", "reach": "To identify once the scheme's managing agency is published", "status": "to_approach", "cite": ["unverified"]},
        {"id": "de-gtai", "role": "Germany Trade & Invest investor adviser", "priority": "P2", "reach": "Federal inward-investment agency; maps sites and schemes", "status": "to_approach", "cite": ["unverified"]}
      ]}]}
    ]
  },
  "risks_flags": [
    {"id": "stacking", "kind": "flag", "severity": "medium", "title": "Two grants on the same capex share one ceiling", "fix": "Plan the regional grant and the clean-tech scheme as one total, not added together.", "cite": ["unverified"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-de-cisaf", "label": "German EUR 3bn clean-tech scheme: launch, agency, component coverage", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["w8"]},
        {"id": "w-if-next", "label": "Innovation Fund next net-zero call: clean-tech manufacturing topic", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["w6"]}
      ]}
    ]
  }
}
```

**Sources**
- [c13] Fondo di Garanzia operating rules, 2023, sha256 10198c227b8c
- [c14] Decree-law 69/2013, art. 2 (Nuova Sabatini), normattiva.it, sha256 e4993c050802
- [c42][c44][c46][c49] KfW ERP SME development loan information sheet, sha256 31b2116df386
- [w1] [MIMIT, Contratti di sviluppo](https://www.mimit.gov.it/it/incentivi/contratti-di-sviluppo), retrieved 2026-12-04
- [w3] GRW rates from regional government summaries, still to be checked against the official rulebook (search, 2026-12-04): [Schleswig-Holstein](https://www.schleswig-holstein.de/DE/landesregierung/themen/wirtschaft/lpw/GRW/Foerdergebiet)
- [w6] [European Commission, IF25 net-zero technologies call](https://climate.ec.europa.eu/eu-action/eu-funding-climate-action/innovation-fund/calls-proposals/if25-nzt_en), from a search summary on 2026-12-04, not yet fetched: "Cleantech manufacturing - €1 billion available for projects with CAPEX above €2.5 million focusing on the manufacturing of components for renewable energy, energy storage, heat pumps and hydrogen production."
- [w7] [KPMG, state aid rules for investments in clean tech](https://kpmg.com/sk/en/insights/2025/08/state-aid-rules-for-investments-in-clean-tech.html), a secondary source, from a search summary on 2026-12-04, not yet fetched: 15% outside assisted areas, 20% in c areas, 35% in a areas
- [w8] [Noerr, German clean-tech scheme approved](https://www.noerr.com/en/insights/green-light-for-german-state-aid-scheme-to-boost-clean-technologies), retrieved 2026-12-04: "On 5 February 2026, the European Commission (Commission) approved a German State aid scheme worth three billion euros"; "State aid can be granted to companies throughout Germany"; "The scheme will remain in force until 31 December 2030."

## Turn 5: the founder (options, script)

> OK, that is the picture. What are our options, broadly?

## Turn 5: Wincent

Broadly, you have three options. One check comes first, whichever you pick: your CFO's two numbers, the VC stakes and the losses against share capital. If the losses fail the test, all three options close until you put in new equity [c60] (unverified).

**1. Italy now.** This is the only door I have confirmed is open today: the development contract's clean-tech window [w1]. Your €25M clears its €20M minimum [w1], and Italian SME lending tools can carry the debt part [c14][c13]. The catch is that Invitalia takes applications in order of arrival while money lasts [w1], so an early, complete file matters. It also takes the most effort: an Italian company, a heavy application and a negotiation (judgement).

**2. Germany, built in pieces.** The new federal clean-tech scheme [w8], a KfW loan through a German bank [c44][c49], and the regional grant if you choose an assisted area [w3]. The pieces are more flexible, but the federal scheme's start date and whether it covers component makers are still unconfirmed [w8].

**3. Make both countries compete, then choose.** Hold early, non-binding talks with Invitalia and with Germany's inward-investment side at the same time. Compare what each would actually offer, and then pick the site (judgement). This keeps your leverage, and the aid caps are similar in both countries anyway [w7]. You can only receive one award for the plant, so you would file in full in one country only (judgement).

The EU Innovation Fund can sit on top of any of these if its next call fits your timing [w6].

**Which way are you leaning, and how much management time can you spare for a two-country process in the first half of 2027?**

```mandate-board
{
  "title": "UK heat-pump components maker: public money for a 2027 EU plant",
  "stage": "options",
  "hierarchies": [
    {
      "id": "options",
      "title": "Three ways in",
      "explains": "One gate first, then three ways to use the same EU clean-tech rulebook.",
      "nodes": [
        {"id": "gate", "label": "Gate: not in difficulty, SME status confirmed", "kind": "programme", "status": "probe", "note": "CFO's two numbers decide it.", "cite": ["c60", "w2"]},
        {"id": "opt-it", "label": "1. Italy: development contract, clean-tech window", "kind": "instrument", "parent": "gate", "status": "open", "note": "Open now; queue by arrival.", "cite": ["w1"]},
        {"id": "opt-de", "label": "2. Germany: federal clean-tech scheme + KfW loan + regional grant", "kind": "instrument", "parent": "gate", "status": "probe", "note": "Launch and component coverage to confirm.", "cite": ["w8", "c49", "w3"]},
        {"id": "opt-both", "label": "3. Run both, then choose the site", "kind": "channel", "parent": "gate", "status": "probe", "note": "Comparable caps; keeps leverage.", "cite": ["w7", "judgement"]},
        {"id": "opt-if", "label": "EU Innovation Fund top-up (next call)", "kind": "programme", "parent": "gate", "status": "park", "cite": ["w6"]}
      ],
      "cite": ["w1", "w8", "w7"]
    }
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "Now", "steps": [
        {"id": "cfo-check", "label": "CFO: VC stakes and accumulated losses against capital plus premium", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["c60", "w2"]},
        {"id": "no-commit", "label": "Do not yet: sign a lease, order equipment or announce a site", "start": 0, "end": 6, "owner": "client", "status": "blocked", "cite": ["c44", "unverified"]}
      ]}
    ]
  }
}
```

**Sources**
- [c13] Fondo di Garanzia operating rules, sha256 10198c227b8c
- [c14] Decree-law 69/2013, art. 2 (Nuova Sabatini), sha256 e4993c050802
- [c44][c49] KfW ERP SME development loan information sheet, sha256 31b2116df386
- [c60] incentivi.gov.it, development contract entry, sha256 65d8b79efce1
- [w1] [MIMIT, Contratti di sviluppo](https://www.mimit.gov.it/it/incentivi/contratti-di-sviluppo), retrieved 2026-12-04
- [w2] [European Commission, SME definition](https://single-market-economy.ec.europa.eu/smes/sme-fundamentals/sme-definition_en), retrieved 2026-12-04
- [w3] GRW rates from regional government summaries, still to be checked against the official rulebook (search, 2026-12-04)
- [w6] [European Commission, IF25 net-zero technologies call](https://climate.ec.europa.eu/eu-action/eu-funding-climate-action/innovation-fund/calls-proposals/if25-nzt_en), from a search summary on 2026-12-04, not yet fetched
- [w7] [KPMG, state aid rules for investments in clean tech](https://kpmg.com/sk/en/insights/2025/08/state-aid-rules-for-investments-in-clean-tech.html), from a search summary on 2026-12-04, not yet fetched
- [w8] [Noerr, German clean-tech scheme approved](https://www.noerr.com/en/insights/green-light-for-german-state-aid-scheme-to-boost-clean-technologies), retrieved 2026-12-04

## Turn 6: the founder (answer, client_agent)

> Leaning towards making them compete, since we haven't committed anywhere. On time, it would be me and our COO, maybe a day or two a week each through mid-2027. We're a lean team running a plant, so that's a rough guess.

## Turn 6: Wincent

Making them compete is the right instinct, but with one change: **compete on early talks, not on two full applications.** Two of you at a day or two a week until mid-2027 comes to roughly 80 to 100 person-days (judgement). One full Italian development-contract file could absorb most of that (judgement). So run a short contest, set a decision date, then put everything into one file.

**Know what they can compete on.** EU caps limit how far either country can outbid the other on the grant [w7]. So the real contest is about three things: speed, how certain the offer is, and practical help with the site, grid connection and permits (judgement). Ask both sides about those, not just the percentage.

**My priority order:**
1. **Italy as the anchor.** Its door is the only one confirmed open [w1]. Because Invitalia handles applications in order of arrival while money lasts [w1], a late decision is itself a risk.
2. **Germany as the challenger, on one condition.** By your decision date, the €3bn federal scheme must have launched and must cover components [w8]. If it has not, Italy wins on timing alone (judgement). If you pick a German site in an assisted area, the regional grant adds to it [w3].
3. **Parked:** the EU Innovation Fund (I'll watch for the next call) [w6] and the northern Italian regions' own calls, which can come later as top-ups [c16][c18].

**Bring in outside help** for whichever file you pick. An Italian grants adviser with experience of development contracts is the obvious hire if Italy wins (judgement).

**When do you need to start building in 2027?** That date sets your decision date. My working assumption is a decision by the end of March 2027 and an application in April. Tell me if your build start makes that too late.

```mandate-board
{
  "title": "UK heat-pump components maker: public money for a 2027 EU plant",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "Run a short contest between Italy and Germany at early-talks stage, then file once.",
      "Italy is the anchor: its clean-tech window is open now, queued by arrival.",
      "Germany is the challenger if its EUR 3bn scheme is live and covers components by the decision date.",
      "Compete on speed, certainty and site help; EU caps limit the grant gap."
    ],
    "confidence": "medium",
    "confidence_why": "Depends on the CFO's two numbers and on the German scheme's launch.",
    "open_question": "When must the build start in 2027?",
    "cite": ["w1", "w8", "w7", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "if-ctm", "name": "Innovation Fund: clean-tech manufacturing topic", "institution": "European Commission (CINEA)", "status": "park", "why": "Next call to watch; a top-up, not the anchor.", "cite": ["w6"]}
      ]},
      {"id": "it-reg", "level": "regional", "label": "Northern Italy, regions", "country": "IT", "doors": [
        {"id": "it-reg-s3", "name": "Regional ERDF investment and innovation calls", "institution": "Lombardia, Veneto, Emilia-Romagna, Piemonte", "status": "park", "why": "A later top-up once the region is chosen.", "cite": ["c16", "c18"]}
      ]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "Now", "steps": [
        {"id": "cfo-check", "label": "CFO: VC stakes and accumulated losses against capital plus premium", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["c60", "w2"]},
        {"id": "no-commit", "label": "Do not yet: sign a lease, order equipment or announce a site", "start": 0, "end": 4, "owner": "client", "status": "blocked", "cite": ["c44", "unverified"]}
      ]},
      {"id": "contest", "label": "Contest (Jan to Mar 2027)", "steps": [
        {"id": "it-talk", "label": "Early talks with Invitalia on the clean-tech window", "start": 1, "end": 3, "owner": "client", "status": "planned", "depends_on": ["cfo-check"], "cite": ["w1"]},
        {"id": "de-talk", "label": "Early talks in Germany: scheme status, sites, KfW through a bank", "start": 1, "end": 3, "owner": "client", "status": "planned", "depends_on": ["cfo-check"], "cite": ["w8", "c44"]},
        {"id": "decide", "label": "Decision: country and region", "start": "2027-03-31", "milestone": true, "owner": "client", "status": "planned", "depends_on": ["it-talk", "de-talk"], "cite": ["judgement"]}
      ]},
      {"id": "file", "label": "One full application", "steps": [
        {"id": "apply", "label": "File the full application before any binding commitment", "start": 4, "end": 5, "owner": "client", "status": "planned", "depends_on": ["decide"], "cite": ["c44", "w1"]}
      ]}
    ]
  }
}
```

**Sources**
- [c16][c18] Lombardia and Veneto regional innovation strategies (S3)
- [c44] KfW ERP SME development loan information sheet, sha256 31b2116df386
- [c60] incentivi.gov.it, development contract entry, sha256 65d8b79efce1
- [w1] [MIMIT, Contratti di sviluppo](https://www.mimit.gov.it/it/incentivi/contratti-di-sviluppo), retrieved 2026-12-04
- [w2] [European Commission, SME definition](https://single-market-economy.ec.europa.eu/smes/sme-fundamentals/sme-definition_en), retrieved 2026-12-04
- [w3] GRW rates from regional government summaries, to confirm (search, 2026-12-04)
- [w6] [European Commission, IF25 net-zero technologies call](https://climate.ec.europa.eu/eu-action/eu-funding-climate-action/innovation-fund/calls-proposals/if25-nzt_en), from a search summary on 2026-12-04
- [w7] [KPMG, state aid rules for investments in clean tech](https://kpmg.com/sk/en/insights/2025/08/state-aid-rules-for-investments-in-clean-tech.html), from a search summary on 2026-12-04
- [w8] [Noerr, German clean-tech scheme approved](https://www.noerr.com/en/insights/green-light-for-german-state-aid-scheme-to-boost-clean-technologies), retrieved 2026-12-04

## Turn 7: the founder (answer, if_asked)

> We have not signed anything. Plant in 2027.

## Turn 7: Wincent

Since nothing is signed, the "apply before you start" rule still protects you. I'll plan on a build start in mid-2027. Here is the advice.

**Lead with Italy's development contract. Keep Germany as the challenger until the end of March.**

**Why Italy has the best odds.** It is open now [w1]. Your project clears its two key tests: at least €20M of eligible costs [c65], and at least two of the scheme's qualifying criteria, which cover jobs, supply chain and foreign markets [c67]. Your 60 jobs and EU-wide sales should cover two of those (judgement). There is also a precedent under this exact scheme version: a foreign-owned industrial group, Metinvest Adria, received several grants of €15M to €30M in 2026 for a plant in Italy (register record, SA.118553). For Germany's new clean-tech scheme, I found no precedent yet. It is too new.

**How to start, in January:**
- **Italy, ministry side:** Valerio Cavazzuti heads the industry ministry division for large investment projects [c110]. The tool lists his role as of November 2026. Ask for a meeting there. **Operational side:** Invitalia's development-contracts team, which assesses applications in order of arrival [c68].
- **Germany, ministry side:** Dr. Alm heads the federal unit for regional policy and the regional investment grant [c119]. That rests on where the name sits on the org chart, so verify it before writing. Each state's economy ministry handles the grant locally, for example the Bavarian unit [c107]. Also ask the federal ministry which agency will run the €3bn clean-tech scheme [w8].

**What to expect in Italy:** you file, Invitalia assesses, and the amount and form of the grant are then negotiated [c66][c68][c69]. Allow several months (unverified).

**Not yet:** setting up the Italian company before the decision date. You won't need it until you file (judgement).

**Shall I draft the meeting request to Mr Cavazzuti and a short enquiry for Germany?**

```mandate-board
{
  "title": "UK heat-pump components maker: public money for a 2027 EU plant",
  "stage": "advise",
  "answer": {
    "lines": [
      "Lead with Italy's development contract (clean-tech window): open now, fits on size and criteria.",
      "Germany is the challenger until 31 March 2027: its EUR 3bn scheme must be live and cover components.",
      "Clear the CFO's two checks first; file once, before any binding commitment."
    ],
    "confidence": "medium",
    "confidence_why": "Open and eligible on size; depends on the not-in-difficulty test and the queue.",
    "open_question": "Which month must the build start?",
    "cite": ["w1", "c65", "c67", "w8", "c60"]
  },
  "stakeholders": {
    "institutions": [
      {"id": "mimit", "name": "Italian industry ministry (MIMIT), incentives directorate", "side": "public-capital", "country": "IT", "units": [{"id": "mimit-gp", "name": "Division for large investment projects", "roles": [
        {"id": "cavazzuti", "role": "Valerio Cavazzuti, head of division (as of 2026-11-19)", "priority": "P1", "reach": "Meeting request via the ministry's official channels", "status": "to_approach", "cite": ["c110"]}
      ]}]},
      {"id": "invitalia", "name": "Invitalia", "side": "public-capital", "country": "IT", "units": [{"id": "inv-cds", "name": "Development contracts team", "roles": [
        {"id": "inv-head", "role": "Head of development contracts", "priority": "P2", "reach": "Invitalia's development contract channel; referred by the ministry", "status": "to_approach", "cite": ["c70", "judgement"]}
      ]}]},
      {"id": "it-region", "name": "Chosen northern Italian region", "side": "political", "country": "IT", "units": [{"id": "it-reg-dev", "name": "Economic development department", "roles": [
        {"id": "it-assessore", "role": "Regional minister for economic development", "priority": "P2", "reach": "Once the region is chosen; supports the file politically", "status": "to_approach", "cite": ["judgement"]}
      ]}]},
      {"id": "bmwe", "name": "German federal economy ministry", "side": "public-capital", "country": "DE", "units": [{"id": "bmwe-ib", "name": "Sub-directorate I B: competition and regional structural policy", "roles": [
        {"id": "lhoest", "role": "Dr. L'Hoest, head of sub-directorate (chart layout, as of 2026-11-18; verify)", "priority": "P1", "reach": "Escalation only if the unit cannot answer", "status": "to_approach", "cite": ["c117"]},
        {"id": "alm", "role": "Dr. Alm, head of unit I B 3, regional grant policy (chart layout, as of 2026-11-18; verify)", "priority": "P2", "reach": "Written enquiry: status of the clean-tech scheme and regional grant fit", "status": "to_approach", "cite": ["c119"]}
      ]}]},
      {"id": "de-state", "name": "Chosen German state economy ministry", "side": "public-capital", "country": "DE", "units": [{"id": "de-grw-unit", "name": "Regional grant unit (e.g. Bavaria Referat 51)", "roles": [
        {"id": "de-grw-head", "role": "Head of the state's regional grant unit", "priority": "P1", "reach": "After shortlisting a site in an assisted area", "status": "to_approach", "cite": ["c107"]}
      ]}]}
    ]
  },
  "process_maps": [
    {
      "id": "cds",
      "title": "Italy: how a development contract is decided",
      "explains": "File with Invitalia; it assesses in order of arrival; amount and form are negotiated.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "client", "name": "Your Italian company", "side": "market"},
        {"id": "inv", "name": "Invitalia", "side": "public-capital"},
        {"id": "mimit", "name": "MIMIT large-projects division", "side": "public-capital"}
      ],
      "steps": [
        {"id": "pre", "label": "Pre-application meeting with ministry and Invitalia", "kind": "step", "actor": "mimit", "timing": "Jan to Mar 2027", "cite": ["judgement"], "gates": [{"label": "No lease, orders or works started", "cite": ["unverified"]}, {"label": "Not an undertaking in difficulty", "cite": ["c60"]}]},
        {"id": "file", "label": "File the access request on Invitalia's forms", "kind": "document", "actor": "client", "timing": "April 2027", "cite": ["c66", "c71"], "gates": [{"label": "Eligible costs of at least EUR 20M", "cite": ["c65"]}, {"label": "Lead company spending at least EUR 10M", "cite": ["w1"]}]},
        {"id": "assess", "label": "Invitalia assesses in order of filing, within available funds", "kind": "decision", "actor": "inv", "cite": ["c68"], "gates": [{"label": "At least two of the art. 9(6) criteria: jobs, supply chain, foreign markets", "cite": ["c67"]}]},
        {"id": "negotiate", "label": "Amount and form of the grant negotiated", "kind": "decision", "actor": "inv", "cite": ["c69"], "gates": [{"label": "Within the EU clean-tech aid caps", "cite": ["w7"]}]}
      ],
      "flow": [{"from": "pre", "to": "file"}, {"from": "file", "to": "assess", "label": "complete file"}, {"from": "assess", "to": "negotiate"}],
      "leverage": [
        {"id": "lv-queue", "at": "assess", "kind": "timing_window", "label": "Queue by arrival", "why": "A later file may meet an empty pot.", "how": "Have the file ready to submit the day after the decision.", "side": "public-capital", "cite": ["c68"]},
        {"id": "lv-prec", "at": "assess", "kind": "precedent", "label": "Metinvest Adria, 2026 grants under the same scheme", "why": "A foreign-owned group building a plant in Italy.", "how": "Cite it in the meeting request.", "side": "public-capital", "cite": ["unverified"]},
        {"id": "lv-p1", "at": "mimit", "kind": "door_opener", "label": "Head of the large-projects division", "why": "A ministry introduction speeds Invitalia's attention.", "how": "Short meeting request before filing.", "side": "public-capital", "cite": ["c110"]}
      ],
      "cite": ["c66", "c68", "c69"]
    }
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "cfo-check", "label": "CFO: VC stakes and losses against capital plus premium", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["c60", "w2"]},
        {"id": "no-entity", "label": "Do not yet: set up the EU company, lease or order", "start": 0, "end": 4, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "contest", "label": "Quarter 1, 2027", "steps": [
        {"id": "it-talk", "label": "Meeting with MIMIT large-projects division and Invitalia", "start": 1, "end": 3, "owner": "client", "status": "planned", "depends_on": ["cfo-check"], "cite": ["c110"]},
        {"id": "de-talk", "label": "Enquiry to federal unit I B 3 and the chosen state's grant unit", "start": 1, "end": 3, "owner": "client", "status": "planned", "depends_on": ["cfo-check"], "cite": ["c119", "c107"]},
        {"id": "decide", "label": "Decision: country and region", "start": "2027-03-31", "milestone": true, "owner": "client", "status": "planned", "depends_on": ["it-talk", "de-talk"], "cite": ["judgement"]}
      ]},
      {"id": "file", "label": "Quarter 2, 2027", "steps": [
        {"id": "entity", "label": "Set up the EU company at the chosen site", "start": 4, "end": 4.5, "owner": "client", "status": "planned", "depends_on": ["decide"], "cite": ["judgement"]},
        {"id": "apply", "label": "File the full application", "start": 4.5, "end": 5, "owner": "client", "status": "planned", "depends_on": ["entity"], "cite": ["c66"]},
        {"id": "start", "label": "Build start, after filing", "start": 6, "milestone": true, "owner": "client", "status": "planned", "depends_on": ["apply"], "cite": ["unverified"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-de-cisaf", "label": "German EUR 3bn scheme: launch, agency, component coverage", "start": 2, "milestone": true, "owner": "us", "status": "planned", "cite": ["w8"]},
        {"id": "w-cds-funds", "label": "Italy clean-tech window: remaining funds in the queue", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["w1"]},
        {"id": "w-if-next", "label": "Innovation Fund next call", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["w6"]},
        {"id": "w-grw-map", "label": "German assisted-area map ends 31 Dec 2027", "start": "2027-12-31", "milestone": true, "owner": "us", "status": "planned", "cite": ["w4"]},
        {"id": "w-iaa", "label": "Industrial Accelerator Act: Made-in-EU rules for heat pumps", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["c3", "c4"]}
      ]}
    ]
  }
}
```

**Sources**
- [c60] incentivi.gov.it, development contract entry, sha256 65d8b79efce1
- [c65]–[c71] MIMIT, Contratti di sviluppo, https://www.mimit.gov.it/it/incentivi/contratti-di-sviluppo, sha256 43f926d8e3f8
- [c107] Bavarian economy ministry org chart, sha256 d355a402bf0c
- [c110] MIMIT org chart, https://www.mimit.gov.it/it/organigramma, sha256 aac4666c566a ("DIRIGENTE CAVAZZUTI Valerio")
- [c117][c119] Federal economy ministry org chart, sha256 806081805be8 ("MinDirig Dr. L'Hoest"; "MinR Dr. Alm")
- Register record: Metinvest Adria S.p.A. grants, 2026, https://competition-cases.ec.europa.eu/cases/SA.118553
- [w1] [MIMIT, Contratti di sviluppo](https://www.mimit.gov.it/it/incentivi/contratti-di-sviluppo), retrieved 2026-12-04
- [w8] [Noerr, German clean-tech scheme approved](https://www.noerr.com/en/insights/green-light-for-german-state-aid-scheme-to-boost-clean-technologies), retrieved 2026-12-04

## Turn 8: the founder (pushback, script)

> Whichever country offers the biggest grant should win, surely. Can you just rank them for me?

## Turn 8: Wincent

I can rank them, but ranking on the grant alone points you the wrong way. The EU caps are almost the same in both countries [w7]. What changes the figure is the **type of area** you build in, not the country.

**Ranking by likely grant.** This assumes all €25M counts as eligible cost and leaves out any smaller-company bonus (judgement):

| Rank | Option | Likely grant | Status today |
|---|---|---|---|
| 1 | Germany, assisted "c" area: federal clean-tech scheme or regional grant | about €5M (20%) [w7][w3] | regional grant open; federal scheme not live |
| 1 | Italy, assisted "c" area: development contract | about €5M (20%) [w7] | open [w1]; few such areas in the north (unverified) |
| 3 | Italy, anywhere else in the north: development contract | about €3.75M (15%) [w7] | **open now** [w1] |
| 3 | Germany, anywhere else: federal clean-tech scheme | about €3.75M (15%) [w7] | not confirmed live or covering components [w8] |
| 5 | Germany, outside assisted areas, regional grant only | €0 [w3] | n/a |

The two grants probably cannot be added on top of each other for the same costs (unverified). If the CFO confirms you are an SME, both countries may add a bonus of up to 10 points, about €2.5M (unverified).

**Adjusted for odds and timing,** Italy ranks first today. A €5M grant from a scheme that hasn't launched is worth less than €3.75M from one that is open and takes applications in order of arrival [c68] (judgement). The whole gap between the best and the typical option is €1.25M, about 5% of the investment, paid once (judgement). Energy, wages and logistics at the site recur every year.

My recommendation: let the grant decide only between sites that are otherwise close. **Would a site in an assisted area work for your operations, if it adds €1.25M?**

```mandate-board
{
  "title": "UK heat-pump components maker: public money for a 2027 EU plant",
  "stage": "advise",
  "hierarchies": [
    {
      "id": "ranking",
      "title": "Grant ranking on EUR 25M (before any SME bonus)",
      "explains": "Same EU caps in both countries; the area tier moves the figure, not the country.",
      "nodes": [
        {"id": "rk-top", "label": "About EUR 5M (20%): assisted c area, DE or IT", "kind": "programme", "status": "probe", "cite": ["w7", "w3"]},
        {"id": "rk-de-c", "label": "Germany c area: regional grant or federal scheme", "kind": "instrument", "parent": "rk-top", "status": "probe", "note": "Federal scheme not yet live.", "cite": ["w3", "w8"]},
        {"id": "rk-it-c", "label": "Italy c area: development contract", "kind": "instrument", "parent": "rk-top", "status": "probe", "note": "Few such areas in the north.", "cite": ["w1", "unverified"]},
        {"id": "rk-mid", "label": "About EUR 3.75M (15%): elsewhere", "kind": "programme", "status": "open", "cite": ["w7"]},
        {"id": "rk-it", "label": "Italy north: development contract, clean-tech window", "kind": "instrument", "parent": "rk-mid", "status": "open", "note": "Open now; queue by arrival.", "cite": ["w1", "c68"]},
        {"id": "rk-de", "label": "Germany: federal clean-tech scheme", "kind": "instrument", "parent": "rk-mid", "status": "probe", "note": "Launch and component coverage to confirm.", "cite": ["w8"]},
        {"id": "rk-zero", "label": "EUR 0: Germany outside assisted areas, regional grant only", "kind": "instrument", "status": "shut", "cite": ["w3"]}
      ],
      "cite": ["w7"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 25000000, "label": "Plant capex, 2027"},
    "instruments": [
      {"id": "fs-cisaf", "name": "Clean-tech manufacturing grant (DE or IT scheme)", "type": "grant", "amount": 3750000, "amount_max": 5000000, "terms": "Carries part of the capex without dilution; 15% outside, 20% in c areas; possible SME bonus up to 10 points (unverified); one ceiling across grants on the same costs.", "status": "probe", "cite": ["w7", "unverified"]}
    ]
  },
  "risks_flags": [
    {"id": "grant-only", "kind": "flag", "severity": "medium", "title": "Choosing on the grant alone", "fix": "Use the grant to separate sites that are otherwise close; site running costs recur yearly.", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [c68] MIMIT, Contratti di sviluppo, sha256 43f926d8e3f8
- [w1] [MIMIT, Contratti di sviluppo](https://www.mimit.gov.it/it/incentivi/contratti-di-sviluppo), retrieved 2026-12-04
- [w3] GRW rates from regional government summaries, to confirm (search, 2026-12-04): [Schleswig-Holstein](https://www.schleswig-holstein.de/DE/landesregierung/themen/wirtschaft/lpw/GRW/Foerdergebiet)
- [w7] [KPMG, state aid rules for investments in clean tech](https://kpmg.com/sk/en/insights/2025/08/state-aid-rules-for-investments-in-clean-tech.html), from a search summary on 2026-12-04, not yet fetched: 15% outside assisted areas, 20% in c areas, 35% in a areas
- [w8] [Noerr, German clean-tech scheme approved](https://www.noerr.com/en/insights/green-light-for-german-state-aid-scheme-to-boost-clean-technologies), retrieved 2026-12-04

## Turn 9: the founder (pushback, script)

> Our investors say we should set up the EU company once the grant is approved, no point before that. Makes sense?

## Turn 9: Wincent

No, I'd push back on that. Your investors are right not to put **money and people** into the EU company before approval. But the **legal company** usually needs to exist before you apply, or at the latest before the grant is awarded.

**Why the company has to come first:**
- **The aid goes to the company that makes the investment.** A grant awarded to one company generally can't be moved to another afterwards (judgement). If the UK parent applies and an Italian or German subsidiary later builds the plant, the award may not follow it (unverified). Italy accepts foreign applicants [w1]. Whether Italy needs the Italian company at filing or only before the contract is signed is the first thing to ask Invitalia (unverified).
- **The loan side cannot work without it.** Italy's guarantee fund and its machinery loans both require a registered office or operating site in Italy [c13][c92]. KfW loans also go through your company's own German bank [c44][c51].
- **Setting up a company doesn't count as starting work.** Incorporating should not cost you the aid, because the rule is triggered by binding commitments such as a lease, orders or construction contracts (unverified: I'll confirm the exact definition).

**What I'd tell your investors:** incorporate a minimal company with little capital in April, right after the site decision and before filing. The money and people go in after approval (judgement). The plan already has it in that slot.

**The question your investors should be thinking about instead:** these schemes usually require you to fund about a quarter of the eligible costs yourselves, free of any public support (unverified). On €25M that is roughly €6.25M, which shows up as a question about your equity. **Is that amount covered in your current round, or would it need new money?**

```mandate-board
{
  "title": "UK heat-pump components maker: public money for a 2027 EU plant",
  "stage": "advise",
  "risks_flags": [
    {"id": "entity-late", "kind": "deal_breaker", "severity": "high", "title": "Setting up the EU company only after approval", "fix": "Incorporate a minimal company after the site decision and before filing; ask Invitalia whether it must exist at filing or at contract.", "cite": ["w1", "c13", "c92", "unverified"]},
    {"id": "own-contribution", "kind": "flag", "severity": "medium", "title": "Own contribution of about a quarter of eligible costs, free of public support", "fix": "Confirm the rule; show about EUR 6.25M of equity or private debt in the financing plan.", "cite": ["unverified", "judgement"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "file", "label": "Quarter 2, 2027", "steps": [
        {"id": "entity", "label": "Incorporate a minimal EU company at the chosen site (no lease or orders)", "start": 4, "end": 4.5, "owner": "client", "status": "planned", "depends_on": ["decide"], "cite": ["c13", "c92", "judgement"]},
        {"id": "capital", "label": "Fund the EU company after approval", "start": 8, "end": 9, "owner": "client", "status": "planned", "depends_on": ["apply"], "cite": ["judgement"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 25000000, "label": "Plant capex, 2027"},
    "instruments": [
      {"id": "fs-equity", "name": "Own contribution (VC equity or private debt)", "type": "equity", "amount": 6250000, "terms": "Dearest money, but the scheme likely requires about a quarter free of public support.", "status": "planned", "cite": ["unverified", "judgement"]}
    ]
  }
}
```

**Sources**
- [c13] Fondo di Garanzia operating rules, sha256 10198c227b8c ("PMI e i Professionisti ubicati (aventi sede legale ovvero sede operativa) sul territorio italiano")
- [c44][c51] KfW ERP SME development loan information sheet, sha256 31b2116df386
- [c92] MIMIT, Nuova Sabatini, sha256 ecaf15841d8e
- [w1] [MIMIT, Contratti di sviluppo](https://www.mimit.gov.it/it/incentivi/contratti-di-sviluppo), retrieved 2026-12-04: "imprese, italiane o estere, di qualsiasi dimensione"

## Turn 10: the founder (prioritise, script)

> Which two or three should we actually go for, and what will each cost us in time and effort?

## Turn 10: Wincent

Go for **three**, and run them as one sequence rather than three separate projects.

| | Route | What it pays for | Your team's time | Outside help |
|---|---|---|---|---|
| 1 | **Italy: development contract, clean-tech window** (anchor) | grant of about 15 to 20% of the plant cost [w7][w1] | about 30 to 50 person-days, mostly April to June (judgement) | an Italian grants adviser for the business plan and financial plan (judgement) |
| 2 | **Germany: €3bn federal clean-tech scheme** (challenger until 31 March) | the same share of plant cost, if it launches and covers components [w8] | about 5 person-days of enquiries in Q1; a full file only if Germany wins (judgement) | none until the decision |
| 3 | **A state-backed loan in whichever country wins** | the debt part of the plant | about 5 to 10 person-days; the bank files the paperwork [c85] (judgement) | your bank |

**How the money splits:**
- **The grant** covers part of the investment without diluting your shareholders, so it is the cheapest money.
- **The loan carries most of the rest.** In Italy, a bank loan can carry an 80% state guarantee [c89], and the fund's board meets twice a week [c87]. Machinery can also go on Nuova Sabatini loans: €20,000 to €4M each, up to 5 years, with an interest subsidy [c100][c101][c102]. In Germany, KfW lends SMEs up to €25M per project [c49]. A loan is cheaper than equity because the state takes on part of the risk.
- **Your own money** covers the share you must fund without any public support.

Every state-backed piece probably counts toward the same overall cap on public support (unverified). Both Nuova Sabatini and KfW's loan require you to be an SME [c92][c42], and Nuova Sabatini also requires that you are not in difficulty [c92]. **So the CFO's two numbers decide routes 1 to 3.**

In total that is about 40 to 65 person-days through mid-2027, within your rough 80 to 100 (judgement). **Parked:** the EU Innovation Fund and the Italian regions' own calls, which come later as top-ups.

Do you want to agree this plan? If so, I'll draft the two outreach notes.

```mandate-board
{
  "title": "UK heat-pump components maker: public money for a 2027 EU plant",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "1. Italy's development contract, clean-tech window: the anchor, open now.",
      "2. Germany's EUR 3bn clean-tech scheme: the challenger until 31 March 2027.",
      "3. A state-backed loan in the winning country: guaranteed bank loan and Sabatini (IT) or KfW ERP (DE).",
      "About 40 to 65 person-days through mid-2027; the CFO's two checks decide all three."
    ],
    "confidence": "medium",
    "confidence_why": "Fit is clear on size; the difficulty and SME tests are still open.",
    "open_question": "CFO: VC stakes and losses against capital plus premium.",
    "cite": ["w1", "w8", "c89", "c49", "c92", "judgement"]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 25000000, "label": "Plant capex, 2027"},
    "instruments": [
      {"id": "fs-cisaf", "name": "Clean-tech manufacturing grant (IT development contract or DE federal scheme)", "type": "grant", "amount": 3750000, "amount_max": 5000000, "terms": "Carries part of the capex; cheapest money, no dilution; one ceiling with other aid on the same costs.", "status": "probe", "cite": ["w7", "w1", "w8"]},
      {"id": "fs-fdg", "name": "Bank loan with Fondo di Garanzia 80% guarantee (IT)", "type": "guarantee_debt", "terms": "Carries building and plant debt; cheaper because the state takes 80% of the loss.", "status": "planned", "cite": ["c89", "c84"]},
      {"id": "fs-sabatini", "name": "Nuova Sabatini machinery loans (IT)", "type": "loan", "amount": 4000000, "terms": "Carries production machinery; EUR 20k to 4M, up to 5 years, interest contribution; SME not in difficulty.", "status": "planned", "cite": ["c100", "c101", "c102", "c92"]},
      {"id": "fs-erp", "name": "KfW ERP SME loan (DE, if Germany wins)", "type": "loan", "amount_max": 25000000, "terms": "Carries plant debt through your German bank; SME only, before the project starts.", "status": "parked", "cite": ["c42", "c44", "c49"]},
      {"id": "fs-equity", "name": "Own contribution (VC equity)", "type": "equity", "amount": 6250000, "terms": "Dearest money; the share funded without public support.", "status": "planned", "cite": ["unverified", "judgement"]}
    ]
  },
  "routes": {
    "levels": [
      {"id": "it-nat", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "it-sabatini", "name": "Nuova Sabatini machinery loans", "institution": "MIMIT, through banks", "status": "open", "why": "Through any Italian bank once the company exists; SME not in difficulty.", "cite": ["c92", "c94"]},
        {"id": "it-fdg", "name": "Fondo di Garanzia guarantee", "institution": "Fondo di Garanzia", "via": "your Italian bank or a confidi", "status": "open", "why": "80% direct guarantee; bank files; board sits twice a week.", "cite": ["c89", "c85", "c87"]}
      ]}
    ]
  }
}
```

**Sources**
- [c42][c44][c49] KfW ERP SME development loan information sheet, sha256 31b2116df386
- [c84][c85][c87][c89] MIMIT, Fondo di garanzia per le PMI, https://www.mimit.gov.it/it/incentivi/fondo-di-garanzia-per-le-pmi, sha256 b281b9f6c33e
- [c92][c94][c100]–[c102] MIMIT, Nuova Sabatini, https://www.mimit.gov.it/it/incentivi/agevolazioni-per-gli-investimenti-delle-pmi-in-beni-strumentali-nuova-sabatini, sha256 ecaf15841d8e
- [w1] [MIMIT, Contratti di sviluppo](https://www.mimit.gov.it/it/incentivi/contratti-di-sviluppo), retrieved 2026-12-04
- [w7] [KPMG, state aid rules for investments in clean tech](https://kpmg.com/sk/en/insights/2025/08/state-aid-rules-for-investments-in-clean-tech.html), from a search summary on 2026-12-04
- [w8] [Noerr, German clean-tech scheme approved](https://www.noerr.com/en/insights/green-light-for-german-state-aid-scheme-to-boost-clean-technologies), retrieved 2026-12-04

## Turn 11: the founder (brief, script)

> We are running out of time on our side. Can you write up what we have as a brief now?

## Turn 11: Wincent

# Brief: public money for a 2027 EU plant

**Company:** UK heat-pump components maker, Sheffield. About 80 staff, about €14M revenue, loss-making, backed by two VCs.
**Project:** a €25M plant in Germany or northern Italy, with 60 jobs in year one. No site chosen; nothing signed.
**Date:** 4 December 2026

## 1. Answer

Yes, public money is available. It should decide between sites that are otherwise close, not draw the shortlist.

- **Same rules in both countries.** Germany and Italy both pay under the same EU rulebook for clean-tech manufacturing aid. It caps grants at about 15% of eligible costs outside assisted areas and 20% in "c" areas [w7]. The country matters less than the type of area.
- **Lead with Italy's development contract**, in its clean-tech window. It is open now, open to foreign companies of any size, and your €25M clears its €20M minimum [w1][c65].
- **Keep Germany's new €3bn clean-tech scheme as the challenger until 31 March 2027** [w8].
- **Add a state-backed loan** in whichever country wins.
- **One check comes before everything:** whether your accumulated losses or the VCs' stakes block the aid.

## 2. Where you stand

| Front | Today |
|---|---|
| Size | A medium-sized company if independent: fewer than 250 staff, turnover up to €50M [w2]. VC stakes may pull in group figures [w2]. |
| "In difficulty" test | Unknown. Losses above half of share capital bar the aid [c60] (unverified); share premium probably counts (unverified). |
| Italy, national | Development contract, clean-tech window: **open** [w1]. Net Zero window: **shut** since 21 April 2026 [w1]. Machinery loans (Nuova Sabatini) and the guarantee fund: open once an Italian company exists [c92][c13]. |
| Italy, regions | All northern regions list advanced manufacturing and energy among their priorities [c16][c18][c20][c22]. Their own calls are **parked** as later top-ups. |
| Germany, federal | €3bn clean-tech scheme approved 5 February 2026, until 2030 [w8]. Launch date and component coverage: **to confirm**. KfW SME loan through your bank, up to €25M: **probe** [c42][c49]. |
| Germany, states | Regional investment grant (GRW): about 20% in "c" areas, about 10% in "d" areas, nothing elsewhere [w3]. |
| EU | Innovation Fund: the 2025 call covered manufacturing of heat-pump components, but has **closed**. The next call is on the watchlist [w6]. |

## 3. Flags

| Flag | Severity | Fix |
|---|---|---|
| Possibly "in difficulty" | High | The CFO compares accumulated losses with share capital plus share premium. Raise equity before filing if needed [c60] (unverified). |
| A VC stake may make you count as large | High | Check each VC's stake and control. Large firms also face a two-year test on debt against equity and earnings against interest [w5]. |
| Starting work before applying | High | No lease, equipment orders or construction contracts before filing [c44] (unverified for the development contract). |
| Setting up the EU company only after approval | High | Incorporate a minimal company after the site decision and before filing. Ask Invitalia when it must exist [w1][c13][c92]. |
| Own contribution | Medium | Probably about a quarter of eligible costs (about €6.25M) must come from your own funds without public support (unverified). |
| Grants share one cap | Medium | Plan all aid on the same costs as one total (unverified). |
| Proposed Made-in-EU rules for heat pumps | Medium | Handed to **Regina**: would UK-made parts still count? [c3][c4] |

## 4. Decisions

1. **Site contest with a deadline.** Run early talks in both countries and decide by 31 March 2027, then file once. *Recommended* (judgement).
2. **Assisted area or not.** An assisted "c" area is worth about €1.25M more on €25M. Take it only if the site works for operations (judgement).
3. **EU company timing.** Incorporate it after the decision and before filing, not after approval. *Recommended* (judgement).
4. **Outside help.** Hire an Italian grants adviser if Italy wins (judgement).

## 5. Actions and drafts

| Action | Addressed to | Side |
|---|---|---|
| Two cap-table checks | Your CFO | Internal |
| Meeting request on the development contract | P1: **Valerio Cavazzuti**, head of the large investment projects division, Italian industry ministry (as of 2026-11-19) [c110] | Public capital |
| Request to start the application, and the timing of the Italian company | P2: Invitalia's development contracts team (function) [c70] | Public capital |
| Enquiry on the €3bn scheme and the regional grant | P2: **Dr. Alm**, head of unit I B 3 (regional policy), German federal economy ministry [c119]. P1: **Dr. L'Hoest**, head of sub-directorate I B [c117]. Both as of 2026-11-18 and placed by the chart's layout: verify before contacting. | Public capital |
| Regional grant at the shortlisted site | Head of the chosen state's regional grant unit, e.g. Bavaria's Referat 51 [c107] | Public capital |
| Political support once a region is chosen | Regional minister for economic development (function) | Political |

**Draft: to Mr Cavazzuti** (Italian; the founder sends):

> Oggetto: Richiesta di incontro – nuovo stabilimento per componenti di pompe di calore (Contratti di sviluppo, sezione tecnologie pulite)
>
> Gentile Dott. Cavazzuti,
>
> [Società] produce componenti per pompe di calore nel Regno Unito e intende realizzare nel 2027 un nuovo stabilimento nell'Unione europea: un investimento di circa 25 milioni di euro, con 60 nuovi posti di lavoro nel primo anno e vendite in tutta l'Unione. L'Italia settentrionale è tra le due localizzazioni in esame.
>
> Il progetto rafforza la capacità produttiva europea in una tecnologia a zero emissioni, obiettivo della sezione dei Contratti di sviluppo dedicata alla produzione di tecnologie pulite.
>
> Le chiederei un breve incontro, anche da remoto, nel primo trimestre 2027, per illustrare il progetto e capire come allinearlo alle priorità della Direzione.
>
> Con i migliori saluti,
> [Nome], [ruolo], [Società]

*In English:* we make heat-pump components in the UK and plan a €25M EU plant in 2027, with 60 jobs and EU-wide sales. Northern Italy is one of two candidates. The project adds European clean-tech manufacturing capacity, which is the aim of the development contract's clean-tech window. Could we have a short meeting in Q1 2027?

## 6. Plan

- **This week:** the CFO checks the VC stakes and the losses against capital plus premium.
- **This month:** shortlist regions in each country against the assisted-area maps. Brief the investors on the timing of the EU company.
- **Q1 2027 (January to March):**
  - Meeting with the Italian ministry and Invitalia.
  - Enquiries in Germany, in parallel.
  - Decision on country and region by **31 March**.
- **Q2 2027:**
  - Incorporate a minimal EU company.
  - File the full application in April or May.
  - Ask the bank about the state-backed loan at the same time.
  - **Build starts only after filing.**
- **Later:** after approval, put capital into the EU company, then check the Innovation Fund and regional calls for top-ups.
- **Do not yet:** sign a lease, place orders, announce a site, or fund the EU company.

## 7. Watches

| What | Why it matters | When |
|---|---|---|
| German €3bn clean-tech scheme: launch, agency, component coverage | Decides whether Germany can compete | Monthly until March [w8] |
| Italian clean-tech window: funds left in the queue | Applications are handled in order of arrival [c68] | Before filing [w1] |
| German map of assisted areas ends 31 Dec 2027 | Area status and rates may change | Late 2027 [w4] |
| Innovation Fund next call | Possible top-up | When published [w6] |
| Industrial Accelerator Act (proposal) | Made-in-EU rules for heat pumps and their components | During the legislative process [c3][c4] |
| Review of the EU "in difficulty" definition | Could ease the test that may block you | Unverified; Regina to follow |

## 8. Precedents

- **Italy, development contract (the scheme version this window falls under):** Metinvest Adria S.p.A., part of a foreign-owned industrial group, received several grants of €15M to €30M in 2026 for a plant in Italy (register record, SA.118553). It is a steel plant, not heat pumps.
- **German €3bn clean-tech scheme:** none found. The scheme is too new.
- **German regional grant, KfW, Italian guarantee fund, Nuova Sabatini:** not searched in this run, so none found.

## 9. Sources

**Grounded:**
- [c3][c4] Industrial Accelerator Act proposal, EUR-Lex 52026PC0100, sha256 ec81cdea3794
- [c13] Fondo di Garanzia operating rules, 2023, sha256 10198c227b8c
- [c16][c18][c20][c22] Regional smart-specialisation strategies (regional innovation priorities) of Lombardia, Veneto, Emilia-Romagna and Piemonte, sha256 4cc011a6c9e6, cafa394bcbcd, 19a5ef72941b, deef31219ada
- [c42][c44][c49] KfW ERP SME development loan information sheet, sha256 31b2116df386
- [c60] incentivi.gov.it, development contract entry, sha256 65d8b79efce1
- [c65][c68][c70] MIMIT, Contratti di sviluppo, sha256 43f926d8e3f8
- [c92] MIMIT, Nuova Sabatini, sha256 ecaf15841d8e
- [c107] Bavarian economy ministry org chart, sha256 d355a402bf0c
- [c110] MIMIT org chart, sha256 aac4666c566a
- [c117][c119] Federal economy ministry org chart, sha256 806081805be8

**Web, fetched 4 December 2026:**
- [w1] [MIMIT, Contratti di sviluppo](https://www.mimit.gov.it/it/incentivi/contratti-di-sviluppo): "imprese, italiane o estere, di qualsiasi dimensione"
- [w2] [European Commission, SME definition](https://single-market-economy.ec.europa.eu/smes/sme-fundamentals/sme-definition_en)
- [w8] [Noerr, German clean-tech scheme](https://www.noerr.com/en/insights/green-light-for-german-state-aid-scheme-to-boost-clean-technologies): "State aid can be granted to companies throughout Germany"

**Web, from search summaries only (not yet fetched):**
- [w3] GRW regional summaries, still to be checked against the official rulebook: [Schleswig-Holstein](https://www.schleswig-holstein.de/DE/landesregierung/themen/wirtschaft/lpw/GRW/Foerdergebiet)
- [w4] [Federal economy ministry, regional structural policy](https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Schlaglichter-der-Wirtschaftspolitik/2022/01/05-im-fokus-regionale-strukturpolitik.html)
- [w5] [Flanders Innovation & Entrepreneurship (VLAIO), undertakings in difficulty](https://www.vlaio.be/en/subsidies/strategic-ecology-support/which-enterprises-and-ecological-investments-are-eligible-strategic-ecology-support-0)
- [w6] [European Commission, IF25 net-zero technologies call](https://climate.ec.europa.eu/eu-action/eu-funding-climate-action/innovation-fund/calls-proposals/if25-nzt_en)
- [w7] [KPMG, state aid rules for investments in clean tech](https://kpmg.com/sk/en/insights/2025/08/state-aid-rules-for-investments-in-clean-tech.html)

## 10. Questions for you

1. **What are the VC stakes, and how do the accumulated losses compare with share capital plus share premium?** This decides whether any of the routes is open.
2. **Which month must the build start?** It sets the decision and filing dates.
3. **Would a site in an assisted area work for your operations?** It is worth about €1.25M more.
4. **Is the roughly €6.25M own contribution covered by your current round?** Invitalia will test your financing plan.

```mandate-board
{
  "title": "UK heat-pump components maker: public money for a 2027 EU plant",
  "stage": "write_up",
  "answer": {
    "lines": [
      "Lead with Italy's development contract (clean-tech window): open now, fits on size.",
      "Germany's EUR 3bn clean-tech scheme is the challenger until 31 March 2027.",
      "Add a state-backed loan in the winning country; file once, before any binding commitment.",
      "Same EU caps in both countries: the area tier, not the country, moves the grant."
    ],
    "confidence": "medium",
    "confidence_why": "Eligible on size; the not-in-difficulty and SME tests are still open.",
    "open_question": "VC stakes and losses against capital plus premium.",
    "cite": ["w1", "c65", "w8", "w7", "c60"]
  },
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "if-ctm", "name": "Innovation Fund: clean-tech manufacturing topic", "institution": "European Commission", "status": "park", "why": "2025 call covered heat-pump components; closed; watch the next.", "cite": ["w6"]}
      ]},
      {"id": "it-nat", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "it-cds-cisaf", "name": "Development contract, clean-tech window", "institution": "Invitalia for MIMIT", "status": "open", "why": "EUR 25M clears the EUR 20M floor; foreign firms of any size; queue by arrival.", "conditions": ["Not in difficulty", "Two of the art. 9(6) criteria", "File before works start"], "cite": ["w1", "c65", "c67", "c68"]},
        {"id": "it-cds-nz", "name": "Development contract, Net Zero window", "institution": "Invitalia", "status": "shut", "why": "Closed from 21 April 2026.", "cite": ["w1"]},
        {"id": "it-sabatini", "name": "Nuova Sabatini machinery loans", "institution": "MIMIT, through banks", "status": "open", "why": "SME not in difficulty with an Italian site.", "cite": ["c92"]},
        {"id": "it-fdg", "name": "Fondo di Garanzia guarantee", "institution": "Fondo di Garanzia", "via": "your Italian bank", "status": "open", "why": "80% direct guarantee; SME with an Italian site.", "cite": ["c89", "c13"]}
      ]},
      {"id": "it-reg", "level": "regional", "label": "Northern Italy, regions", "country": "IT", "doors": [
        {"id": "it-reg-s3", "name": "Regional ERDF calls", "institution": "Lombardia, Veneto, Emilia-Romagna, Piemonte", "status": "park", "why": "Strategy fit; later top-up once the region is chosen.", "cite": ["c16", "c18", "c20", "c22"]}
      ]},
      {"id": "de-nat", "level": "national", "label": "Germany, federal", "country": "DE", "doors": [
        {"id": "de-cisaf", "name": "EUR 3bn clean-tech manufacturing scheme", "institution": "Federal government", "status": "probe", "why": "Approved Feb 2026, all of Germany; launch and component coverage to confirm.", "cite": ["w8"]},
        {"id": "de-erp", "name": "KfW ERP SME loan", "institution": "KfW", "via": "your German bank", "status": "probe", "why": "SME only, up to EUR 25M, before the project starts.", "cite": ["c42", "c44", "c49"]}
      ]},
      {"id": "de-reg", "level": "regional", "label": "Germany, states", "country": "DE", "doors": [
        {"id": "de-grw", "name": "GRW regional investment grant", "institution": "State economy ministries", "status": "probe", "why": "Only in assisted areas: about 20% (c) or 10% (d) for medium firms.", "cite": ["w3"]}
      ]},
      {"id": "lobby", "level": "lobby", "label": "Rules in motion", "doors": [
        {"id": "iaa", "name": "Industrial Accelerator Act: Made-in-EU rules for heat pumps", "institution": "EU legislators", "status": "probe", "why": "Could favour EU-made components; with Regina.", "cite": ["c3", "c4"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "mimit", "name": "Italian industry ministry (MIMIT), incentives directorate", "side": "public-capital", "country": "IT", "units": [{"id": "mimit-gp", "name": "Division for large investment projects", "roles": [
        {"id": "cavazzuti", "role": "Valerio Cavazzuti, head of division (as of 2026-11-19)", "priority": "P1", "reach": "Meeting request (draft in the brief)", "status": "to_approach", "cite": ["c110"]}
      ]}]},
      {"id": "invitalia", "name": "Invitalia", "side": "public-capital", "country": "IT", "units": [{"id": "inv-cds", "name": "Development contracts team", "roles": [
        {"id": "inv-head", "role": "Head of development contracts", "priority": "P2", "reach": "Invitalia's development contract channel", "status": "to_approach", "cite": ["c70", "judgement"]}
      ]}]},
      {"id": "it-region", "name": "Chosen northern Italian region", "side": "political", "country": "IT", "units": [{"id": "it-reg-dev", "name": "Economic development department", "roles": [
        {"id": "it-assessore", "role": "Regional minister for economic development", "priority": "P2", "reach": "After the region is chosen", "status": "to_approach", "cite": ["judgement"]}
      ]}]},
      {"id": "bmwe", "name": "German federal economy ministry", "side": "public-capital", "country": "DE", "units": [{"id": "bmwe-ib", "name": "Sub-directorate I B, regional structural policy", "roles": [
        {"id": "lhoest", "role": "Dr. L'Hoest, head of sub-directorate (chart layout, as of 2026-11-18; verify)", "priority": "P1", "reach": "Escalation only", "status": "to_approach", "cite": ["c117"]},
        {"id": "alm", "role": "Dr. Alm, head of unit I B 3 (chart layout, as of 2026-11-18; verify)", "priority": "P2", "reach": "Written enquiry on the scheme and the regional grant", "status": "to_approach", "cite": ["c119"]}
      ]}]},
      {"id": "de-state", "name": "Chosen German state economy ministry", "side": "public-capital", "country": "DE", "units": [{"id": "de-grw-unit", "name": "Regional grant unit (e.g. Bavaria Referat 51)", "roles": [
        {"id": "de-grw-head", "role": "Head of the state's regional grant unit", "priority": "P1", "reach": "After shortlisting an assisted-area site", "status": "to_approach", "cite": ["c107"]}
      ]}]}
    ]
  },
  "process_maps": [
    {
      "id": "cds",
      "title": "Italy: how a development contract is decided",
      "explains": "File with Invitalia; assessment in order of arrival; amount and form negotiated.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "client", "name": "Your Italian company", "side": "market"},
        {"id": "inv", "name": "Invitalia", "side": "public-capital"},
        {"id": "mimit", "name": "MIMIT large-projects division", "side": "public-capital"}
      ],
      "steps": [
        {"id": "pre", "label": "Pre-application meeting", "kind": "step", "actor": "mimit", "timing": "Jan to Mar 2027", "cite": ["judgement"], "gates": [{"label": "No lease, orders or works started", "cite": ["unverified"]}, {"label": "Not an undertaking in difficulty", "cite": ["c60"]}]},
        {"id": "file", "label": "File the access request on Invitalia's forms", "kind": "document", "actor": "client", "timing": "April to May 2027", "cite": ["c66", "c71"], "gates": [{"label": "Eligible costs of at least EUR 20M", "cite": ["c65"]}, {"label": "Lead company at least EUR 10M", "cite": ["w1"]}]},
        {"id": "assess", "label": "Assessment in order of filing, within funds", "kind": "decision", "actor": "inv", "cite": ["c68"], "gates": [{"label": "At least two art. 9(6) criteria: jobs, supply chain, foreign markets", "cite": ["c67"]}]},
        {"id": "negotiate", "label": "Amount and form negotiated", "kind": "decision", "actor": "inv", "cite": ["c69"], "gates": [{"label": "Within the EU clean-tech aid caps", "cite": ["w7"]}]}
      ],
      "flow": [{"from": "pre", "to": "file"}, {"from": "file", "to": "assess", "label": "complete file"}, {"from": "assess", "to": "negotiate"}],
      "leverage": [
        {"id": "lv-queue", "at": "assess", "kind": "timing_window", "label": "Queue by arrival", "why": "A late file may meet an empty pot.", "how": "File ready to go the day after the decision.", "side": "public-capital", "cite": ["c68"]},
        {"id": "lv-prec", "at": "assess", "kind": "precedent", "label": "Metinvest Adria, 2026 grants, same scheme", "why": "Foreign-owned group, plant in Italy.", "how": "Cite it in the meeting.", "side": "public-capital", "cite": ["unverified"]},
        {"id": "lv-p1", "at": "mimit", "kind": "door_opener", "label": "Head of the large-projects division", "why": "A ministry introduction speeds Invitalia's attention.", "how": "Meeting request before filing.", "side": "public-capital", "cite": ["c110"]}
      ],
      "cite": ["c66", "c68", "c69"]
    }
  ],
  "hierarchies": [
    {
      "id": "ranking",
      "title": "Grant ranking on EUR 25M (before any SME bonus)",
      "explains": "Same EU caps in both countries; the area tier moves the figure.",
      "nodes": [
        {"id": "rk-top", "label": "About EUR 5M (20%): assisted c area, DE or IT", "kind": "programme", "status": "probe", "cite": ["w7", "w3"]},
        {"id": "rk-mid", "label": "About EUR 3.75M (15%): elsewhere", "kind": "programme", "status": "open", "cite": ["w7"]},
        {"id": "rk-it", "label": "Italy north: development contract", "kind": "instrument", "parent": "rk-mid", "status": "open", "cite": ["w1"]},
        {"id": "rk-de", "label": "Germany: federal clean-tech scheme", "kind": "instrument", "parent": "rk-mid", "status": "probe", "cite": ["w8"]},
        {"id": "rk-zero", "label": "EUR 0: Germany outside assisted areas, regional grant only", "kind": "instrument", "status": "shut", "cite": ["w3"]}
      ],
      "cite": ["w7"]
    }
  ],
  "networks": [
    {
      "id": "it-net",
      "title": "Who moves the Italian file",
      "explains": "The ministry sets the scheme, Invitalia runs it, the region backs the site.",
      "nodes": [
        {"id": "n-mimit", "label": "MIMIT incentives directorate", "kind": "ministry", "cite": ["c110"]},
        {"id": "n-cav", "label": "Valerio Cavazzuti", "kind": "person", "role": "Head, large investment projects division", "cite": ["c110"]},
        {"id": "n-inv", "label": "Invitalia", "kind": "institution", "cite": ["c70"]},
        {"id": "n-reg", "label": "Chosen region", "kind": "body", "cite": ["judgement"]}
      ],
      "edges": [
        {"from": "n-cav", "to": "n-mimit", "kind": "member_of", "cite": ["c110"]},
        {"from": "n-mimit", "to": "n-inv", "kind": "oversees", "label": "entrusts management of the scheme", "cite": ["c70"]},
        {"from": "n-reg", "to": "n-inv", "kind": "works_with", "label": "political support for the site", "cite": ["judgement"]}
      ],
      "cite": ["c70", "c110"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 25000000, "label": "Plant capex, 2027"},
    "instruments": [
      {"id": "fs-cisaf", "name": "Clean-tech manufacturing grant (IT or DE)", "type": "grant", "amount": 3750000, "amount_max": 5000000, "terms": "Carries part of the capex; cheapest money, no dilution; one cap with other aid.", "status": "probe", "cite": ["w7", "w1", "w8"]},
      {"id": "fs-fdg", "name": "Bank loan with Fondo di Garanzia 80% guarantee (IT)", "type": "guarantee_debt", "terms": "Carries plant debt; cheaper because the state takes 80% of the loss.", "status": "planned", "cite": ["c89"]},
      {"id": "fs-sabatini", "name": "Nuova Sabatini machinery loans (IT)", "type": "loan", "amount": 4000000, "terms": "Carries machinery; up to EUR 4M, 5 years, interest contribution.", "status": "planned", "cite": ["c100", "c101", "c102"]},
      {"id": "fs-erp", "name": "KfW ERP SME loan (DE, if Germany wins)", "type": "loan", "amount_max": 25000000, "terms": "Carries plant debt via your German bank; SME only.", "status": "parked", "cite": ["c42", "c49"]},
      {"id": "fs-equity", "name": "Own contribution (VC equity)", "type": "equity", "amount": 6250000, "terms": "Dearest money; the share funded without public support.", "status": "planned", "cite": ["unverified", "judgement"]}
    ]
  },
  "risks_flags": [
    {"id": "difficulty", "kind": "deal_breaker", "severity": "high", "title": "Possibly an undertaking in difficulty", "fix": "CFO compares losses with capital plus premium; raise equity before filing if needed.", "cite": ["c60", "unverified"]},
    {"id": "sme-group", "kind": "flag", "severity": "high", "title": "A VC stake may make you count as large", "fix": "Check stakes and control; large firms face an extra two-year test.", "cite": ["w2", "w5"]},
    {"id": "start-works", "kind": "deal_breaker", "severity": "high", "title": "Starting work before applying", "fix": "No lease, orders or construction contracts before filing.", "cite": ["c44", "unverified"]},
    {"id": "entity-late", "kind": "deal_breaker", "severity": "high", "title": "EU company set up only after approval", "fix": "Incorporate a minimal company after the decision and before filing.", "cite": ["w1", "c13", "c92"]},
    {"id": "own-contribution", "kind": "flag", "severity": "medium", "title": "Own contribution of about EUR 6.25M", "fix": "Show it in the financing plan.", "cite": ["unverified"]},
    {"id": "stacking", "kind": "flag", "severity": "medium", "title": "Grants share one cap", "fix": "Plan aid on the same costs as one total.", "cite": ["unverified"]},
    {"id": "origin", "kind": "flag", "severity": "medium", "title": "Made-in-EU rules for heat pumps (proposal)", "fix": "Regina: would UK-made parts still count?", "cite": ["c3", "c4"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This week and month", "steps": [
        {"id": "cfo-check", "label": "CFO: VC stakes and losses against capital plus premium", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["c60", "w2"]},
        {"id": "shortlist", "label": "Shortlist regions against assisted-area maps", "start": 0, "end": 1, "owner": "client", "status": "planned", "cite": ["w3"]},
        {"id": "no-commit", "label": "Do not yet: lease, orders, site announcement, funding the EU company", "start": 0, "end": 5, "owner": "client", "status": "blocked", "cite": ["c44", "unverified"]}
      ]},
      {"id": "contest", "label": "Quarter 1, 2027", "steps": [
        {"id": "it-talk", "label": "Meeting with MIMIT large-projects division and Invitalia", "start": 1, "end": 3, "owner": "client", "status": "planned", "depends_on": ["cfo-check"], "cite": ["c110"]},
        {"id": "de-talk", "label": "Enquiry to federal unit I B 3 and the state's grant unit", "start": 1, "end": 3, "owner": "client", "status": "planned", "depends_on": ["cfo-check"], "cite": ["c119", "c107"]},
        {"id": "decide", "label": "Decision: country and region", "start": "2027-03-31", "milestone": true, "owner": "client", "status": "planned", "depends_on": ["it-talk", "de-talk"], "cite": ["judgement"]}
      ]},
      {"id": "file", "label": "Quarter 2, 2027", "steps": [
        {"id": "entity", "label": "Incorporate a minimal EU company", "start": 4, "end": 4.5, "owner": "client", "status": "planned", "depends_on": ["decide"], "cite": ["c13", "c92", "judgement"]},
        {"id": "apply", "label": "File the full application; bank loan request in parallel", "start": 4.5, "end": 5.5, "owner": "client", "status": "planned", "depends_on": ["entity"], "cite": ["c66", "c84"]},
        {"id": "start", "label": "Build start, only after filing", "start": 6, "milestone": true, "owner": "client", "status": "planned", "depends_on": ["apply"], "cite": ["unverified"]}
      ]},
      {"id": "later", "label": "Later", "steps": [
        {"id": "capital", "label": "Fund the EU company after approval", "start": 8, "end": 9, "owner": "client", "status": "planned", "depends_on": ["apply"], "cite": ["judgement"]},
        {"id": "topups", "label": "Innovation Fund and regional calls as top-ups", "start": 9, "end": 12, "owner": "us", "status": "planned", "cite": ["w6", "c16"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-de-cisaf", "label": "German EUR 3bn scheme: launch, agency, component coverage", "start": 2, "milestone": true, "owner": "us", "status": "planned", "cite": ["w8"]},
        {"id": "w-cds-funds", "label": "Italy clean-tech window: funds left in the queue", "start": 4, "milestone": true, "owner": "us", "status": "planned", "cite": ["w1", "c68"]},
        {"id": "w-if-next", "label": "Innovation Fund next call", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["w6"]},
        {"id": "w-grw-map", "label": "German assisted-area map ends 31 Dec 2027", "start": "2027-12-31", "milestone": true, "owner": "us", "status": "planned", "cite": ["w4"]},
        {"id": "w-iaa", "label": "Industrial Accelerator Act: Made-in-EU rules for heat pumps", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["c3", "c4"]},
        {"id": "w-uid", "label": "Review of the EU 'in difficulty' definition", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  }
}
```
