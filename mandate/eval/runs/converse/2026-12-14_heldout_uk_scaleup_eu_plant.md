# Simulated conversation: heldout_uk_scaleup_eu_plant

Case: `mandate/eval/scenarios/heldout_uk_scaleup_eu_plant.yaml`. Brain: Wincent. Playbooks at 7b58ad46d8. 2026-12-14T02:00:29+00:00. 9 turns (script 7/7; stopped: wrapped_up; client agent called 2x).
Leave-one-out case library: 0 entries left out.

## Turn 1: the founder (opener, script)

> We make heat-pump components in Sheffield and want to open a plant in the EU in 2027. Is there public money for that, and should it decide where we go?

## Turn 1: Wincent

Short answer: yes, there is public money for a new EU plant. It should help you choose between sites that already work commercially, not pick the country (judgement). EU rules allow the highest investment-aid rates only for initial investments in poorer "assisted areas" [c1]. So two equally good sites can be worth very different amounts.

What you didn't ask: the EU has proposed that heat-pump subsidies could require certain main components to be made in the EU [c3]. That could matter more to your customers than any grant does to you. I'm passing it to Regina, our policy specialist.

Three questions decide the route:

1. **Size.** Roughly what will the plant cost, how many jobs will it create, and is your group an SME (under 250 staff)? Size changes how much aid you can get and under which rules (unverified until I have your numbers).
2. **Site.** Is it open, or do your customers or logistics already point to one or two countries? If it's open, the aid map helps decide. If it's fixed, we follow the money to that region.
3. **Timing.** When would you first commit: land, a lease or a machinery order? You must apply for aid in writing before work starts [w1].

Safe move: sign nothing binding on a site before we file.
Not yet: don't let any single region make you an offer before you have a shortlist.

```mandate-board
{
  "title": "Sheffield heat-pump components: an EU plant in 2027",
  "stage": "qualify",
  "hierarchies": [
    {
      "id": "field",
      "title": "Who can fund an EU plant, and under whose rules",
      "explains": "EU state-aid rules set the ceilings; each member state's aid map sets where the higher rates apply; regional authorities and agencies pay out.",
      "nodes": [
        {"id": "eu-rules", "label": "EU state-aid rules (regional aid guidelines, block exemption, clean-industry framework)", "kind": "institution", "note": "Set the ceilings and the apply-before-starting rule.", "cite": ["c1", "c7", "w1"]},
        {"id": "assisted", "label": "Member state aid maps: assisted areas", "kind": "programme", "parent": "eu-rules", "status": "probe", "note": "Highest rates for initial investment only here.", "cite": ["c1"]},
        {"id": "regions", "label": "Regional managing authorities (EU regional funds, strategic-tech priorities)", "kind": "regional_body", "parent": "assisted", "status": "probe", "note": "Some reprogrammed regional funds toward clean-tech manufacturing.", "cite": ["c6", "c8"]},
        {"id": "made-eu", "label": "Proposed 'made in EU' conditions on heat-pump subsidies", "kind": "programme", "parent": "eu-rules", "status": "probe", "note": "Demand side: could favour EU-made components. Proposal, not law. For Regina.", "cite": ["c3"]},
        {"id": "uk-home", "label": "UK home front: export and overseas-investment support", "kind": "institution", "status": "probe", "note": "To research: what the UK side backs for an overseas plant.", "cite": ["unverified"]}
      ],
      "cite": ["c1", "c3", "w1"]
    }
  ],
  "risks_flags": [
    {"id": "incentive", "kind": "deal_breaker", "severity": "high", "title": "Committing before applying can forfeit the aid", "fix": "File the written aid application before any land, lease or machinery commitment.", "cite": ["w1"]},
    {"id": "made-in-eu", "kind": "flag", "severity": "medium", "title": "Proposed EU-origin conditions on heat-pump subsidies", "fix": "Handed to Regina: status of the proposal and which components it would cover.", "cite": ["c3"]},
    {"id": "size", "kind": "flag", "severity": "medium", "title": "Company size sets the aid rate and the rules", "fix": "Confirm headcount and turnover of the group.", "cite": ["unverified"]}
  ]
}
```

Sources:
- [c1], [c7], [c8]: European Commission, interim evaluation of the Strategic Technologies for Europe Platform (STEP) — https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025SC0194
- [c3]: Industrial Accelerator Act proposal, recital 70 — https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52026PC0100
- [c6]: 2024 Annual Report on STEP — https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025DC0322
- [w1]: [Regulation (EU) No 651/2014, Article 6, legislation.gov.uk](https://legislation.gov.uk/eur/2014/651/article/6/adopted?view=plain), retrieved 14 Dec 2026: "Aid shall be considered to have an incentive effect if the beneficiary has submitted a written application for the aid to the Member State concerned before work on the project or activity starts." This is the original wording; I'll check the current version on EUR-Lex before we file anything.

## Turn 2: the founder (answer, if_asked)

> 80 people, revenue about 14 million euro, still loss-making. Two VCs back us.
> 
> We want to sell across the EU, and we'd like UK support for the export side too.
> 
> Probably Germany or northern Italy. We haven't chosen a site.

## Turn 2: Wincent

Your numbers settle one thing: with 80 staff and about €14m revenue, you look like a medium-sized company under EU rules. The exception would be if your VCs count as "linked" owners (unverified; I'll check their stakes).

Two findings change the picture.

**First, a test before any EU grant.** A company counts as "in difficulty" if accumulated losses have wiped out more than half of its subscribed share capital, unless it's an SME under three years old [w3]. Companies in difficulty are shut out of most state aid (judgement).

**Second, Germany and northern Italy are not equal.** In German assisted areas, a medium-sized company can get investment grants of 20–25% of the plant cost, applied for before work starts [w2]. Northern Italy has only small assisted pockets (unverified; I'll confirm the map). There, your realistic money is Italy's subsidised machinery loan, which is open to SMEs [c12]. Its northern regions all prioritise advanced manufacturing [c14][c15][c16].

**UK side:** the UK's overseas-investment insurance was withdrawn in May 2025 and never covered euro-area countries [w5]. UK help would be for Sheffield's exports, not for the plant.

Two questions:
1. On your last balance sheet, how do accumulated losses compare with share capital plus share premium? This decides whether any EU grant is open to you.
2. Will Sheffield keep shipping parts to the EU plant, or will the plant replace Sheffield's EU sales? This decides what the UK can back.

```mandate-board
{
  "title": "Sheffield heat-pump components: an EU plant in 2027",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "de-grw",
      "title": "Germany: who runs regional investment grants",
      "explains": "The federal economy ministry sets the joint rules and pays half; each Land runs the scheme and takes the application.",
      "nodes": [
        {"id": "bmwe", "label": "Federal Ministry for Economic Affairs and Energy (BMWE)", "kind": "ministry", "cite": ["c19"]},
        {"id": "bmwe-i", "label": "Directorate I: Economic policy", "kind": "division", "parent": "bmwe", "cite": ["c19"]},
        {"id": "bmwe-ib", "label": "Sub-directorate I B: Competition and regional structural policy", "kind": "division", "parent": "bmwe-i", "cite": ["c20"]},
        {"id": "bmwe-ib3", "label": "Unit I B 3: regional structural policy, GRW", "kind": "unit", "parent": "bmwe-ib", "note": "Owns the joint regional-aid scheme (GRW).", "cite": ["c21"]},
        {"id": "grw", "label": "GRW investment grant", "kind": "instrument", "parent": "bmwe-ib3", "status": "probe", "note": "Medium firm: 20-25% in C areas, 10% in D areas; apply before starting.", "cite": ["w2"]},
        {"id": "laender", "label": "The Land of the chosen site (its economy ministry or development bank)", "kind": "regional_body", "parent": "grw", "status": "probe", "note": "Sets the actual rate and takes the application.", "cite": ["w2"]}
      ],
      "cite": ["c21", "w2"]
    },
    {
      "id": "it-north",
      "title": "Northern Italy: what opens to an SME plant",
      "explains": "Few assisted areas in the north; the national machinery loan is open to SMEs; regions back advanced manufacturing in their strategies.",
      "nodes": [
        {"id": "it-state", "label": "Italian state", "kind": "ministry", "cite": ["judgement"]},
        {"id": "sabatini", "label": "Nuova Sabatini: subsidised loans and leasing for new machinery", "kind": "instrument", "parent": "it-state", "status": "probe", "note": "Open to SMEs; through the Italian subsidiary (judgement).", "cite": ["c12"]},
        {"id": "it-map", "label": "Italian regional aid map: northern assisted pockets", "kind": "programme", "parent": "it-state", "status": "probe", "note": "Small pockets, listed by municipality; to confirm.", "cite": ["unverified"]},
        {"id": "lom", "label": "Lombardia: advanced manufacturing priority", "kind": "regional_body", "parent": "it-state", "status": "probe", "cite": ["c15"]},
        {"id": "pie", "label": "Piemonte: advanced manufacturing priority", "kind": "regional_body", "parent": "it-state", "status": "probe", "cite": ["c14"]},
        {"id": "ven", "label": "Veneto: smart manufacturing priority", "kind": "regional_body", "parent": "it-state", "status": "probe", "cite": ["c16"]},
        {"id": "emr", "label": "Emilia-Romagna: mechatronics priority", "kind": "regional_body", "parent": "it-state", "status": "probe", "cite": ["c17"]}
      ],
      "cite": ["c12", "c14", "c15", "c16", "c17"]
    }
  ],
  "risks_flags": [
    {"id": "difficulty", "kind": "deal_breaker", "severity": "high", "title": "Undertaking-in-difficulty test: losses vs subscribed share capital", "fix": "Check the last balance sheet; if it fails, plan the plant's funding round before the aid application.", "cite": ["w3"]},
    {"id": "incentive", "kind": "deal_breaker", "severity": "high", "title": "Committing before applying can forfeit the aid", "fix": "File the written aid application before any land, lease or machinery commitment.", "cite": ["w1", "w2"]},
    {"id": "size", "kind": "flag", "severity": "medium", "title": "Medium-sized, unless the VCs count as linked owners", "fix": "Send the cap table; check each VC's stake and control rights.", "cite": ["unverified"]},
    {"id": "uk-oii", "kind": "flag", "severity": "low", "title": "UK overseas-investment insurance withdrawn; never covered the euro area", "fix": "UK support is for Sheffield's exports; scope it once the supply flow is clear.", "cite": ["w5"]},
    {"id": "made-in-eu", "kind": "flag", "severity": "medium", "title": "Proposed EU-origin conditions on heat-pump subsidies", "fix": "With Regina: status of the proposal and which components it would cover.", "cite": ["c3"]}
  ]
}
```

Sources:
- [c12]: Decreto-legge 69/2013, art. 2 (Nuova Sabatini), normattiva — https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2013-06-21;69~art2
- [c14]–[c17]: regional innovation strategies (S3) of Piemonte, Lombardia, Veneto and Emilia-Romagna — regione.piemonte.it/web/node/13709; regione.lombardia.it (strategia di specializzazione intelligente); regione.veneto.it (smart specialisation strategy); fesr.regione.emilia-romagna.it/s3
- [c19]–[c21]: BMWE organisation chart — https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Downloads/M-O/organisationsplan-bundeswirtschaftsministerium.pdf
- [c3]: Industrial Accelerator Act proposal — https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52026PC0100
- [w1]: [Regulation (EU) 651/2014, Art. 6, legislation.gov.uk](https://legislation.gov.uk/eur/2014/651/article/6/adopted?view=plain), retrieved 14 Dec 2026: "…submitted a written application for the aid to the Member State concerned before work on the project or activity starts."
- [w2]: [Förderdatenbank des Bundes, GRW](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Bund/BMWi/gemeinschaftsaufgabe-verbesserung-der-regionalen.html), retrieved 14 Dec 2026: "Betriebsstätten von mittleren Unternehmen: 25 %" (C areas at or below EU-average GDP); "… 20 %" (other C areas); "… 10 %" (D areas); the Länder set the rates; the application must come before the project starts.
- [w3]: [Regulation (EU) 651/2014, Art. 2(18)(a), legislation.gov.uk](https://legislation.gov.uk/eur/2014/651/article/2/adopted), retrieved 14 Dec 2026: "In the case of a limited liability company (other than an SME that has been in existence for less than three years … where more than half of its subscribed share capital has disappeared as a result of accumulated losses." Original wording; I'll check the current EUR-Lex text before relying on it.
- [w5]: [UKEF, Overseas Investment Insurance, gov.uk](https://www.gov.uk/guidance/overseas-investment-insurance), retrieved 14 Dec 2026: "This guidance was withdrawn on 6 May 2025"; eligible countries exclude members of "the OECD, the euro area or certain other highly developed markets."

## Turn 3: the founder (answer, if_asked+client_agent)

> About 25 million euro, and 60 jobs in year one.
> 
> I don't have the balance sheet in front of me. We're loss-making and the two VCs have put in most of the money, mostly as share premium I think. I'll get our CFO to pull the actual numbers.

## Turn 3: Wincent

Good news on the balance sheet. In the "in difficulty" test, share premium counts as share capital, and your reserves are set against the losses first [w4]. You fail only if losses net of reserves exceed half of your capital plus premium. For example, if your VCs have put in €40m in total, you pass as long as net losses stay under €20m (judgement). Ask your CFO for three figures: share capital, share premium, and accumulated losses net of reserves.

What the €25m plant could get:
- **German assisted area:** 20–25% for a medium-sized firm in the better "C" areas, so €5m to €6.25m. In the lower-tier "D" areas it's 10%, so €2.5m [w2].
- **New in both countries:** the EU has cleared a €1.5bn Italian scheme for clean-tech manufacturing. It's open across all of Italy until 2030, as grants or soft loans [w6]. Germany has a €3bn equivalent that names heat pumps, but no programme has launched under it yet [w7]. I believe the base rate is about 15%, so around €3.75m for you (unverified; I'll confirm in the Commission's decisions).

So northern Italy is no longer limited to the small assisted pockets. The gap between the two countries is perhaps €1m to €2.5m on this plant (judgement). That's real money, but less than a bad site would cost you in logistics and hiring.

One question: where are your main heat-pump customers, by country and region? Being close to them decides whether a German assisted area is a good site or just a subsidy.

```mandate-board
{
  "title": "Sheffield heat-pump components: an EU plant in 2027",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "eu-cisaf",
      "title": "The new EU-cleared clean-tech manufacturing schemes",
      "explains": "The EU's clean-industry aid framework lets member states fund clean-tech plants outside assisted areas; Italy and Germany both have schemes cleared under it.",
      "nodes": [
        {"id": "cisaf", "label": "EU Clean Industrial Deal State aid framework, section 6.1 (manufacturing capacity)", "kind": "programme", "cite": ["w6", "w7"]},
        {"id": "it-cisaf", "label": "Italy: EUR 1.5bn clean-tech manufacturing scheme (SA.120488)", "kind": "instrument", "parent": "cisaf", "status": "probe", "note": "Whole of Italy, grants or soft loans, until 31 Dec 2030; manager to confirm.", "cite": ["w6"]},
        {"id": "de-cisaf", "label": "Germany: EUR 3bn clean-tech manufacturing scheme", "kind": "instrument", "parent": "cisaf", "status": "probe", "note": "Names heat pumps; grants, interest subsidies, guarantees; no programme launched yet.", "cite": ["w7"]}
      ],
      "cite": ["w6", "w7"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 25000000, "label": "EU plant capex, 60 jobs in year one"},
    "instruments": [
      {"id": "grw", "name": "German regional investment grant (GRW), assisted area", "type": "grant", "amount": 2500000, "amount_max": 6250000, "terms": "Carries plant and machinery capex; cheapest money there is, but only in assisted areas and only if applied for before starting", "status": "probe", "cite": ["w2"]},
      {"id": "it-cisaf-grant", "name": "Italian clean-tech manufacturing scheme", "type": "grant", "amount": 3750000, "terms": "Carries plant capex anywhere in Italy; grant or soft loan; rate to confirm", "status": "probe", "cite": ["w6", "unverified"]},
      {"id": "sabatini", "name": "Nuova Sabatini machinery loan (Italy)", "type": "loan", "terms": "Carries the machinery share; subsidised rate for SMEs; combination with the scheme above to confirm", "status": "probe", "cite": ["c12", "unverified"]},
      {"id": "equity", "name": "VC equity (existing investors)", "type": "equity", "terms": "Carries whatever aid does not; dearest money, because it dilutes", "status": "planned", "cite": ["judgement"]}
    ]
  },
  "risks_flags": [
    {"id": "difficulty", "kind": "deal_breaker", "severity": "high", "title": "Difficulty test: losses net of reserves vs half of capital plus premium", "fix": "CFO pulls share capital, premium and net accumulated losses; we run the test.", "cite": ["w3", "w4"]},
    {"id": "group", "kind": "flag", "severity": "medium", "title": "A new EU subsidiary may be judged on the group's finances", "fix": "Assume the group is tested; confirm with the granting authority.", "cite": ["unverified"]},
    {"id": "de-not-launched", "kind": "flag", "severity": "medium", "title": "German clean-tech scheme cleared but no programme open", "fix": "Watch for the launch; do not plan on it before it opens.", "cite": ["w7"]}
  ]
}
```

Sources:
- [c12]: Decreto-legge 69/2013, art. 2 (Nuova Sabatini) — https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2013-06-21;69~art2
- [w2]: [Förderdatenbank des Bundes, GRW](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Bund/BMWi/gemeinschaftsaufgabe-verbesserung-der-regionalen.html), retrieved 14 Dec 2026: "Betriebsstätten von mittleren Unternehmen: 25 %" / "20 %" (C areas) / "10 %" (D areas).
- [w3], [w4]: [Regulation (EU) 651/2014, Art. 2(18)(a), legislation.gov.uk](https://legislation.gov.uk/eur/2014/651/article/2/adopted), retrieved 14 Dec 2026: "This is the case when deduction of accumulated losses from reserves (and all other elements generally considered as part of the own funds of the company) leads to a negative cumulative amount that exceeds half of the subscribed share capital"; "'share capital' includes, where relevant, any share premium." Original wording; I'll check the current EUR-Lex text.
- [w6]: [Regione Toscana, "Tecnologie pulite e industria pulita: regime italiano di aiuti di Stato"](https://www.regione.toscana.it/-/tecnologie-pulite-e-industria-pulita-regime-italiano-di-aiuti-di-stato), retrieved 14 Dec 2026: "un regime da 1,5 miliardi di euro"; "sarà aperta alle imprese in tutto il territorio italiano"; "sovvenzioni, prestiti agevolati o una combinazione di entrambi"; "fino al 31 dicembre 2030"; SA.120488, section 6.1.
- [w7]: [Noerr, "Green light for German State aid scheme to boost clean technologies"](https://www.noerr.com/en/insights/green-light-for-german-state-aid-scheme-to-boost-clean-technologies), retrieved 14 Dec 2026: "worth three billion euros"; "section 6.1 of the Clean Industrial Deal State Aid Framework (CISAF)"; "photovoltaic systems, heat pumps, and sustainable biogas plants"; "The scheme will remain in force until 31 December 2030." This is a law firm's note, so I'll confirm it against the Commission decision.

## Turn 4: the founder (options, script)

> OK, that is the picture. What are our options, broadly?

## Turn 4: Wincent

Broadly, there are four doors. All of them are on the board with their status:

1. **German assisted area.** The regional investment grant would be about €2.5m to €6.25m on €25m [w2], possibly with the new clean-tech scheme on top later. It's the biggest cheque, if a site there works for you.
2. **Northern Italy, any site.** The national clean-tech manufacturing scheme [w6], plus the subsidised machinery loan for SMEs [c12]. The grant is smaller (rate to confirm), but you can choose any site.
3. **Germany outside assisted areas.** Only the new clean-tech scheme applies here, and no programme is open under it yet [w7]. I'd park this until it launches.
4. **UK, for Sheffield.** UK Export Finance guarantees part of your bank's export working-capital facility. You qualify if UK exports made up at least 20% of turnover in any one of the last three years [w8]. This works whichever EU site you choose.

At EU level, the regional aid maps run to the end of 2027 (unverified; I'll confirm). A decision in 2028 could fall under new maps, which is one more reason to file in 2027 (judgement).

Which way are you leaning: the bigger grant in an assisted German region, or a free choice of site in northern Italy? And which bank do you use in Sheffield?

```mandate-board
{
  "title": "Sheffield heat-pump components: an EU plant in 2027",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eu-rules", "name": "State-aid rules: regional aid and the clean-industry framework", "institution": "European Commission", "status": "open", "why": "Sets the ceilings the national schemes use; no direct cheque.", "cite": ["c1", "c7"]},
        {"id": "eu-debt", "name": "EU-backed debt for the EU subsidiary (EIB or InvestEU via banks)", "institution": "EIB Group", "status": "probe", "why": "Not yet researched for a UK-owned subsidiary.", "cite": ["unverified"]}
      ]},
      {"id": "de", "level": "national", "label": "Germany", "country": "DE", "doors": [
        {"id": "de-grw", "name": "GRW regional investment grant (assisted areas)", "institution": "The Land's economy ministry, under federal rules", "status": "open", "why": "Medium firm 20-25% (C) or 10% (D); apply before starting.", "conditions": ["Site in an assisted area", "Not in difficulty", "Application before any commitment"], "cite": ["w2", "w3", "w1"]},
        {"id": "de-cisaf", "name": "Federal clean-tech manufacturing scheme (EUR 3bn)", "institution": "Federal government / Länder programmes", "status": "park", "why": "Cleared, names heat pumps; no programme launched.", "cite": ["w7"]}
      ]},
      {"id": "it", "level": "national", "label": "Italy (north)", "country": "IT", "doors": [
        {"id": "it-cisaf", "name": "National clean-tech manufacturing scheme (EUR 1.5bn, SA.120488)", "institution": "Italian state (managing body to confirm)", "status": "open", "why": "Whole territory, grants or soft loans, until 2030.", "cite": ["w6"]},
        {"id": "it-sabatini", "name": "Nuova Sabatini machinery loan", "institution": "Italian state, through banks and lessors", "status": "open", "why": "SMEs; carries the machinery share.", "cite": ["c12"]},
        {"id": "it-regional", "name": "Regional aid in northern assisted pockets", "institution": "Regions (Lombardia, Piemonte, Veneto, Emilia-Romagna)", "status": "probe", "why": "Small pockets by municipality; fit to S3 manufacturing priorities.", "cite": ["c14", "c15", "c16", "c17", "unverified"]}
      ]},
      {"id": "uk", "level": "national", "label": "United Kingdom", "country": "GB", "doors": [
        {"id": "uk-gef", "name": "UKEF General Export Facility (guarantee to your bank)", "institution": "UK Export Finance", "via": "your participating bank", "status": "open", "why": "Export working capital for Sheffield; needs 20% export turnover in a recent year.", "cite": ["w8"]},
        {"id": "uk-oii", "name": "Overseas Investment Insurance", "institution": "UK Export Finance", "status": "shut", "why": "Withdrawn May 2025; never covered euro-area countries.", "cite": ["w5"]}
      ]},
      {"id": "demand", "level": "customer", "label": "Customer side", "doors": [
        {"id": "made-eu", "name": "Proposed EU-origin conditions on heat-pump subsidies", "institution": "EU legislator", "status": "probe", "why": "Could reward EU-made components; proposal only. With Regina.", "cite": ["c3"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "land", "name": "Economy ministry of the shortlisted Land", "side": "public-capital", "country": "DE", "units": [{"id": "land-grw", "name": "GRW unit of the Land (or its development bank)", "roles": [
        {"id": "land-head", "role": "Head of the Land's GRW unit", "priority": "P1", "reach": "Once the Land is shortlisted; named then", "status": "to_approach", "cite": ["w2", "judgement"]}
      ]}]},
      {"id": "bmwe", "name": "Federal Ministry for Economic Affairs and Energy", "side": "public-capital", "country": "DE", "units": [{"id": "ib3", "name": "Unit I B 3: regional structural policy, GRW", "roles": [
        {"id": "alm", "role": "Dr. Alm, Head of Unit I B 3 (org chart as of 2026-11-18; name placed by chart layout)", "priority": "P2", "reach": "Rules and the 2028 map; not the application", "status": "to_approach", "cite": ["c70"]},
        {"id": "lhoest", "role": "Dr. L'Hoest, Head of Sub-Directorate I B (as of 2026-11-18; chart layout)", "priority": "P2", "reach": "Escalation only", "status": "to_approach", "cite": ["c68"]}
      ]}]},
      {"id": "mimit", "name": "Ministry of Enterprises and Made in Italy (MIMIT)", "side": "public-capital", "country": "IT", "units": [
        {"id": "dgiai", "name": "Directorate-General for Business Incentives", "roles": [
          {"id": "bronzino", "role": "Giuseppe Bronzino, Director-General (as of 2026-12-06); whether this DG runs the clean-tech scheme is to confirm", "priority": "P1", "reach": "Through the DG's official channel", "status": "to_approach", "cite": ["c127", "unverified"]}
        ]},
        {"id": "umasi", "name": "Mission unit for attracting and unblocking investment (UMASI)", "roles": [
          {"id": "teti", "role": "Amedeo Teti, head (IndicePA, as of 2026-12-06; self-reported, verify before contacting)", "priority": "P2", "reach": "Foreign-investor entry point", "status": "to_approach", "cite": ["c131"]}
        ]}
      ]},
      {"id": "ukef", "name": "UK Export Finance", "side": "public-capital", "country": "GB", "units": [{"id": "ukef-gef", "name": "General Export Facility, via participating banks", "roles": [
        {"id": "bank-rm", "role": "Your bank's relationship manager (participating bank)", "priority": "P1", "reach": "Your existing bank", "status": "to_approach", "cite": ["w8"]},
        {"id": "ukef-efm", "role": "UKEF export finance manager for Yorkshire", "priority": "P2", "reach": "UKEF's regional contact list", "status": "to_approach", "cite": ["unverified"]}
      ]}]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "prep", "label": "Preparation", "steps": [
        {"id": "cfo-test", "label": "CFO pulls capital, premium, net losses: difficulty test", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["w4"]},
        {"id": "customers", "label": "Map main customers by region; shortlist sites", "start": 0, "end": 1.5, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "no-commit", "label": "Do not sign land, lease or machinery orders before filing", "start": 0, "end": 6, "owner": "client", "status": "blocked", "cite": ["w1"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-de-launch", "label": "German clean-tech programme launch", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["w7"]},
        {"id": "w-it-call", "label": "Italian clean-tech scheme: managing body and call opening", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["w6", "unverified"]},
        {"id": "w-map", "label": "Regional aid maps end 31 Dec 2027; new maps from 2028", "start": "2027-12-31", "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-iaa", "label": "EU-origin rules for heat-pump subsidies (proposal), with Regina", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["c3"]},
        {"id": "w-gber", "label": "Block exemption review: difficulty test may widen for young SMEs", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 25000000, "label": "EU plant capex, 60 jobs in year one"},
    "instruments": [
      {"id": "grw", "name": "GRW grant (German assisted area)", "type": "grant", "amount": 2500000, "amount_max": 6250000, "terms": "Carries plant capex; cheapest money, but only in assisted areas", "status": "probe", "cite": ["w2"]},
      {"id": "it-cisaf-grant", "name": "Italian clean-tech scheme", "type": "grant", "amount": 3750000, "terms": "Carries plant capex anywhere in Italy; rate to confirm", "status": "probe", "cite": ["w6", "unverified"]},
      {"id": "sabatini", "name": "Nuova Sabatini (Italy)", "type": "loan", "terms": "Carries machinery at a subsidised rate; combining with the scheme to confirm", "status": "probe", "cite": ["c12", "unverified"]},
      {"id": "ukef-gef", "name": "UKEF-guaranteed export facility (Sheffield)", "type": "guarantee_debt", "terms": "Carries Sheffield's export working capital; cheaper because UKEF shares the bank's risk", "status": "probe", "cite": ["w8"]},
      {"id": "equity", "name": "VC equity", "type": "equity", "terms": "Carries the rest; dearest money, because it dilutes", "status": "planned", "cite": ["judgement"]}
    ]
  },
  "risks_flags": [
    {"id": "difficulty", "kind": "deal_breaker", "severity": "high", "title": "Difficulty test: losses net of reserves vs half of capital plus premium", "fix": "CFO figures this week.", "cite": ["w3", "w4"]},
    {"id": "incentive", "kind": "deal_breaker", "severity": "high", "title": "Committing before applying can forfeit the aid", "fix": "File before any binding commitment.", "cite": ["w1", "w2"]},
    {"id": "gef-share", "kind": "flag", "severity": "medium", "title": "UKEF facility needs at least 20% UK export turnover", "fix": "Check Sheffield's export share in the last three years.", "cite": ["w8"]},
    {"id": "made-in-eu", "kind": "flag", "severity": "medium", "title": "Proposed EU-origin conditions on heat-pump subsidies", "fix": "With Regina.", "cite": ["c3"]}
  ]
}
```

Sources:
- [c1], [c7]: STEP interim evaluation, SWD(2025)194 — https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025SC0194
- [c3]: Industrial Accelerator Act proposal — https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52026PC0100
- [c12]: DL 69/2013 art. 2 (Nuova Sabatini) — normattiva
- [c14]–[c17]: regional innovation strategies (S3) of Piemonte, Lombardia, Veneto and Emilia-Romagna
- [c68], [c70]: BMWE organisation chart (as of 18 Nov 2026) — https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Downloads/M-O/organisationsplan-bundeswirtschaftsministerium.pdf
- [c127], [c131]: MIMIT entries in the Italian public-administration register IndicePA (as of 6 Dec 2026)
- [w1]–[w7]: as in my earlier replies
- [w8]: [UKEF, General Export Facility, gov.uk](https://www.gov.uk/guidance/general-export-facility), retrieved 14 Dec 2026: "provides partial guarantees to banks to help UK exporters to gain access to trade finance facilities"; "in any one of the last three financial years, at least 20% of their annual turnover has been made up of UK export sales."

## Turn 5: the founder (answer, client_agent)

> The banking side is our CFO's. I'd have to check who we bank with in Sheffield and what facilities we actually have.

## Turn 5: Wincent

That's fine. The bank question only affects the UK door, and it can run in parallel. Nothing on the EU side waits for it.

Here's one note you can give your CFO, so it's a single ask:
1. **Balance sheet:** share capital, share premium, reserves and accumulated losses. This is for the "in difficulty" test [w4].
2. **Export share:** UK export sales as a share of turnover in each of the last three years. The UK guarantee needs at least 20% in one of those years [w8].
3. **Banks:** who you bank with in Sheffield, and which facilities you have (overdraft, revolving credit, trade finance). The UK guarantee only goes through participating banks [w8]; I'll check yours against UKEF's list.
4. **Cap table:** each VC's stake and any board or veto rights. This tells us whether you still count as a medium-sized firm (unverified until we see it).

One more point to know now: if your EU subsidiary will need a local bank, choose one that can pass on public loans (judgement). That choice comes after the site.

The decision that moves the case is still yours: are you leaning toward the bigger grant in an assisted German region, or a free choice of site in northern Italy? If you're unsure, tell me where your main customers are and I'll lay the two side by side.

```mandate-board
{
  "title": "Sheffield heat-pump components: an EU plant in 2027",
  "stage": "options",
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "prep", "label": "Preparation", "steps": [
        {"id": "cfo-test", "label": "CFO: capital, premium, reserves, losses (difficulty test)", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["w4"]},
        {"id": "cfo-export", "label": "CFO: UK export share, last three years (20% test)", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["w8"]},
        {"id": "cfo-bank", "label": "CFO: Sheffield banks and facilities; we check UKEF participation", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["w8"]},
        {"id": "cfo-cap", "label": "CFO: cap table, VC stakes and rights (medium-firm test)", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["unverified"]},
        {"id": "customers", "label": "Map main customers by region; shortlist sites", "start": 0, "end": 1.5, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "eu-bank", "label": "Choose the EU subsidiary's bank after the site", "start": 2, "end": 4, "owner": "client", "status": "planned", "depends_on": ["customers"], "cite": ["judgement"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "gef-share", "kind": "flag", "severity": "medium", "title": "UKEF facility needs 20% UK export turnover and a participating bank", "fix": "CFO figures; we check the bank against UKEF's list.", "cite": ["w8"]}
  ]
}
```

Sources:
- [w4]: [Regulation (EU) 651/2014, Art. 2(18)(a)](https://legislation.gov.uk/eur/2014/651/article/2/adopted), retrieved 14 Dec 2026: "'share capital' includes, where relevant, any share premium."
- [w8]: [UKEF, General Export Facility, gov.uk](https://www.gov.uk/guidance/general-export-facility), retrieved 14 Dec 2026: "at least 20% of their annual turnover has been made up of UK export sales"; "partial guarantees to banks to help UK exporters."

## Turn 6: the founder (pushback, script)

> Whichever country offers the biggest grant should win, surely. Can you just rank them for me?

## Turn 6: Wincent

Here's the ranking by grant size on a €25m plant. These are maximum rates, not offers:

1. German "C" area at or below EU-average GDP: up to 25%, so €6.25m [w2].
2. Other German "C" areas: up to 20%, so €5m [w2].
3. Anywhere in northern Italy, under the clean-tech scheme: about 15%, so €3.75m (rate unverified) [w6].
4. German "D" area: 10%, so €2.5m [w2].
5. Germany outside assisted areas: no programme open yet [w7].

But I wouldn't let this ranking pick the country (judgement). The grant is paid once; the site costs you every year. As an illustration: if a site near your customers saved €10k per job per year in freight and hiring, across 60 jobs that's €600k a year. Over five years that's €3m, more than the whole gap between the top of this list and the middle. Your real numbers may differ.

Two more cautions:
- In Germany, the Land sets the actual rate. The federal and Land governments also agreed to restructure the scheme in January 2026, and I'm still confirming what changed (unverified).
- I found no record of this German scheme funding a heat-pump component plant (none found in our records). We'd be making a first-of-its-kind ask.

So I'd rank sites on grant minus five years of site costs. Can you give me your top three customer locations? Then I can do that properly.

```mandate-board
{
  "title": "Sheffield heat-pump components: an EU plant in 2027",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "By grant alone: German C areas (EUR 5m-6.25m) > northern Italy clean-tech scheme (about EUR 3.75m) > German D areas (EUR 2.5m).",
      "Rank sites on grant minus five years of site costs, not grant alone.",
      "UK export guarantee for Sheffield runs in parallel, whichever site wins."
    ],
    "confidence": "medium",
    "confidence_why": "German rates cited; Italian rate and the January 2026 German reform still to confirm; difficulty test pending.",
    "open_question": "Where are your top three customers?",
    "cite": ["w2", "w6", "w8", "judgement", "unverified"]
  },
  "routes": {
    "levels": [
      {"id": "de", "level": "national", "label": "Germany", "country": "DE", "doors": [
        {"id": "de-grw", "name": "GRW regional investment grant (assisted areas)", "institution": "The Land's economy ministry, under federal rules", "status": "open", "why": "Biggest ceiling; Land sets the rate; no precedent for this product found.", "cite": ["w2", "judgement"]}
      ]},
      {"id": "it", "level": "national", "label": "Italy (north)", "country": "IT", "doors": [
        {"id": "it-cisaf", "name": "National clean-tech manufacturing scheme (EUR 1.5bn, SA.120488)", "institution": "Italian state (managing body to confirm)", "status": "open", "why": "Smaller rate, free choice of site.", "cite": ["w6", "unverified"]}
      ]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "prep", "label": "Preparation", "steps": [
        {"id": "site-model", "label": "Grant minus 5-year site cost, per shortlisted region", "start": 0.5, "end": 1.5, "owner": "us", "status": "planned", "depends_on": ["customers", "cfo-test"], "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-grw-reform", "label": "GRW restructuring agreed Jan 2026: what changed for rates and criteria", "start": 0.5, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "no-precedent", "kind": "flag", "severity": "medium", "title": "No GRW precedent found for a heat-pump component plant", "fix": "Search the shortlisted Land's own award lists; build a stronger case if still none.", "cite": ["judgement"]},
    {"id": "grant-chasing", "kind": "flag", "severity": "medium", "title": "Choosing by grant alone can cost more in operating costs", "fix": "Model five years of site costs against the grant.", "cite": ["judgement"]}
  ]
}
```

Sources:
- [w2]: [Förderdatenbank des Bundes, GRW](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Bund/BMWi/gemeinschaftsaufgabe-verbesserung-der-regionalen.html), retrieved 14 Dec 2026: medium firms "25 %" / "20 %" (C areas), "10 %" (D areas); "Für die konkrete Ausgestaltung der Fördersätze sind die einzelnen Bundesländer zuständig."
- [w6]: [Regione Toscana, Italian clean-tech regime SA.120488](https://www.regione.toscana.it/-/tecnologie-pulite-e-industria-pulita-regime-italiano-di-aiuti-di-stato), retrieved 14 Dec 2026: "sarà aperta alle imprese in tutto il territorio italiano."
- [w7]: [Noerr on the German clean-tech scheme](https://www.noerr.com/en/insights/green-light-for-german-state-aid-scheme-to-boost-clean-technologies), retrieved 14 Dec 2026.
- [w8]: [UKEF General Export Facility](https://www.gov.uk/guidance/general-export-facility), retrieved 14 Dec 2026.
- January 2026 GRW restructuring: [BMWE news item, 6 Jan 2026](https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Wasserstoff/News/20260106-regionale-wirtschaftshilfen-weiterentwickelt-bund-und-laender-beschliessen-neuaufstellung-der-regionalen-foerderung.html) (found by search; the page blocked fetching, so its content is unverified).

## Turn 7: the founder (pushback, script)

> Our investors say we should set up the EU company once the grant is approved, no point before that. Makes sense?

## Turn 7: Wincent

Your investors are half right, and the wrong half could cost you the grant.

They're right not to spend before approval. Ordering machinery or starting construction counts as "starting work" [w9], and the application must come before that [w1].

But setting up the company is not starting work. Even buying land, getting permits and doing feasibility studies don't count [w9]. Meanwhile, the grant needs an applicant. If the EU company only exists after approval, who applies? The order runs the other way:

1. Shortlist the site.
2. Set up the EU company, or confirm with the Land that your UK parent can apply on behalf of a company still being formed. Some Länder accept a joint application from the investor and the operating company (unverified).
3. File for the grant.
4. Commit to capex only after the decision. The earliest is right after filing, at your own risk.

Setting up early costs little and can be undone. The local company is also who Italy's machinery loan and a local bank would deal with (judgement).

One thing to tell your investors: the "in difficulty" test will probably look at the whole group, not just the new company (unverified). So the balance-sheet figures your CFO is pulling matter either way.

Shall I draft the applicant question for the funding office of a shortlisted Land? To pick which Land, I need your top customer locations.

```mandate-board
{
  "title": "Sheffield heat-pump components: an EU plant in 2027",
  "stage": "prioritise",
  "process_maps": [
    {
      "id": "grw-sequence",
      "title": "The order that keeps the grant possible",
      "explains": "Entity and filing come before any capex commitment; the company is set up before approval, not after.",
      "kind": "funding_decision",
      "illustrative": true,
      "actors": [
        {"id": "client", "name": "You (UK parent and EU subsidiary)", "side": "market"},
        {"id": "land", "name": "The Land's GRW office or development bank", "side": "public-capital"}
      ],
      "steps": [
        {"id": "shortlist", "label": "Shortlist the site", "kind": "step", "actor": "client", "timing": "Q1 2027", "cite": ["judgement"], "gates": [{"label": "Site in an assisted area (for GRW)", "cite": ["w2"]}]},
        {"id": "entity", "label": "Set up the EU company (or confirm the parent may file for it)", "kind": "document", "actor": "client", "timing": "2-6 weeks", "cite": ["unverified"], "gates": [{"label": "Incorporation is not start of works", "cite": ["w9"]}, {"label": "Group passes the difficulty test", "cite": ["w3", "w4", "unverified"]}]},
        {"id": "file", "label": "File the written aid application", "kind": "document", "actor": "client", "cite": ["w1", "w2"], "gates": [{"label": "No binding equipment order or construction yet", "cite": ["w9"]}, {"label": "Land purchase, permits, feasibility allowed before", "cite": ["w9"]}]},
        {"id": "decide", "label": "Land decides the grant and the rate", "kind": "decision", "actor": "land", "cite": ["w2"]},
        {"id": "capex", "label": "Order machinery, start construction", "kind": "step", "actor": "client", "cite": ["w9"], "gates": [{"label": "After filing at the earliest; after the decision to be safe", "cite": ["w1", "judgement"]}]}
      ],
      "flow": [{"from": "shortlist", "to": "entity"}, {"from": "entity", "to": "file"}, {"from": "file", "to": "decide"}, {"from": "decide", "to": "capex"}],
      "leverage": [
        {"id": "blk-wait", "at": "entity", "kind": "blocker", "label": "Waiting for approval before incorporating", "why": "No applicant, so no application.", "how": "Incorporate, or agree a parent-filed application with the Land.", "side": "market", "cite": ["judgement"]}
      ],
      "cite": ["w1", "w9"]
    }
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "prep", "label": "Preparation", "steps": [
        {"id": "entity", "label": "Set up the EU company (before filing, not after approval)", "start": 2, "end": 3, "owner": "client", "status": "planned", "depends_on": ["customers"], "cite": ["w9", "judgement"]},
        {"id": "file", "label": "File the grant application", "start": 3, "end": 4, "owner": "client", "status": "planned", "depends_on": ["entity", "cfo-test"], "cite": ["w1"]},
        {"id": "no-commit", "label": "Do not sign machinery orders or start construction before filing", "start": 0, "end": 4, "owner": "client", "status": "blocked", "cite": ["w9"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "entity-late", "kind": "deal_breaker", "severity": "high", "title": "Setting up the EU company only after approval leaves no applicant", "fix": "Incorporate after the shortlist, or confirm a parent-filed application with the Land.", "cite": ["judgement", "unverified"]},
    {"id": "group", "kind": "flag", "severity": "medium", "title": "The difficulty test likely reads the group, not the new company", "fix": "Use the group balance sheet in the test.", "cite": ["unverified"]}
  ]
}
```

Sources:
- [w1]: [Regulation (EU) 651/2014, Art. 6](https://legislation.gov.uk/eur/2014/651/article/6/adopted?view=plain), retrieved 14 Dec 2026: "…a written application for the aid … before work on the project or activity starts."
- [w9]: [Regulation (EU) 651/2014, Art. 2(23), legislation.gov.uk](https://legislation.gov.uk/eur/2014/651/article/2/adopted), retrieved 14 Dec 2026: "'start of works' means the earlier of either the start of construction works relating to the investment, or the first legally binding commitment to order equipment or any other commitment that makes the investment irreversible. Buying land and preparatory works such as obtaining permits and conducting feasibility studies are not considered start of works." Original wording; I'll check the current EUR-Lex text.
- Joint investor/operator applications: Bavarian GRW application guidance ([StMWi, Ergänzende Hinweise zur GRW-Antragstellung](https://www.stmwi.bayern.de/fileadmin/user_upload/stmwi/Foerderungen/Regionalfoerderung/GRW/Erg%C3%A4nzende_Hinweise_zur_GRW_Antragstellung.pdf)), found by search but not read, so unverified; each Land's own rules apply.

## Turn 8: the founder (answer, if_asked)

> UK Ltd. We have no EU entity or subsidiary yet.

## Turn 8: Wincent

Thanks, that settles the structure. It also makes one status the key to every EU door: a company established in the country you pick. Until it exists, the German grant, the Italian clean-tech scheme and the Italian machinery loan have no applicant there (judgement). So setting up the EU company is step one after the shortlist, not a formality after approval.

Two consequences worth knowing:

- **You stay medium-sized.** Your UK Ltd and its new subsidiary count as one group. 80 staff plus 60 new hires makes about 140, still under the 250 limit (unverified until we see the cap table). Your grant rate band doesn't drop as you hire.
- **The UK door may get easier.** Parts that Sheffield ships to your own EU plant are UK exports. They could lift your export share toward the 20% the UK guarantee needs [w8]. Whether sales to your own subsidiary count is for UK Export Finance to confirm (unverified).

Subsidiary versus branch is a tax and liability choice for your advisers. For the grants, I'd plan on a local subsidiary until the chosen Land or region confirms a branch qualifies (judgement).

What I still need to move from options to a plan: your top customer locations, and your CFO's balance-sheet and export figures. Which can you get me first?

```mandate-board
{
  "title": "Sheffield heat-pump components: an EU plant in 2027",
  "stage": "prioritise",
  "hierarchies": [
    {
      "id": "group",
      "title": "Your structure, now and planned",
      "explains": "Today only the UK Ltd exists; the EU subsidiary is the status that opens every EU door.",
      "nodes": [
        {"id": "uk-ltd", "label": "UK Ltd, Sheffield (80 staff, about EUR 14m revenue)", "kind": "institution", "status": "open", "note": "Applicant for the UK export guarantee.", "cite": ["w8"]},
        {"id": "eu-sub", "label": "EU subsidiary in the chosen country (planned)", "kind": "unit", "parent": "uk-ltd", "status": "probe", "note": "Applicant for the German or Italian grant and the Italian machinery loan; set up after the shortlist, before filing.", "cite": ["w9", "judgement"]},
        {"id": "flow", "label": "Parts shipped Sheffield to EU plant", "kind": "channel", "parent": "uk-ltd", "status": "probe", "note": "May count as UK exports for the 20% test; to confirm with UKEF.", "cite": ["w8", "unverified"]}
      ],
      "cite": ["judgement"]
    }
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "prep", "label": "Preparation", "steps": [
        {"id": "form", "label": "Advisers: subsidiary or branch (tax, liability); confirm grant eligibility with the region", "start": 1, "end": 2, "owner": "client", "status": "planned", "depends_on": ["customers"], "cite": ["judgement"]},
        {"id": "ukef-intra", "label": "Ask UKEF whether intra-group exports count toward 20%", "start": 0.5, "end": 1, "owner": "us", "status": "planned", "cite": ["w8", "unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "no-eu-entity", "kind": "deal_breaker", "severity": "high", "title": "No EU entity yet: no applicant for any EU national or regional scheme", "fix": "Set up the subsidiary after the shortlist and before filing.", "cite": ["judgement"]}
  ]
}
```

Sources:
- [w8]: [UKEF, General Export Facility, gov.uk](https://www.gov.uk/guidance/general-export-facility), retrieved 14 Dec 2026: "at least 20% of their annual turnover has been made up of UK export sales."
- [w9]: [Regulation (EU) 651/2014, Art. 2(23)](https://legislation.gov.uk/eur/2014/651/article/2/adopted), retrieved 14 Dec 2026: buying land, permits and feasibility studies "are not considered start of works."

## Turn 9: the founder (brief, script)

> We are running out of time on our side. Can you write up what we have as a brief now?

## Turn 9: Wincent

# Brief: public money for your EU heat-pump components plant

## The answer
There is real public money for a €25m plant in Germany or northern Italy. Let it decide between sites that already work for your customers, not pick the country (judgement). First, every EU door needs an EU subsidiary that applies before you commit to capex [w1][w9], and a group balance sheet that passes the "in difficulty" test [w3][w4].

## Your next three moves
1. **This week, your CFO:** share capital, premium, reserves and losses [w4]; UK export share for the last three years [w8]; Sheffield banks and facilities; the cap table.
2. **By end of January 2027, you and us:** shortlist one German Land and one Italian region based on where your customers are. We then draft the questions for that Land's grant office and for Invitalia's large-investments team (Grandi Investimenti).
3. **By end of January, your CFO:** ask your Sheffield bank about the UK Export Finance General Export Facility [w8].

## Who to talk to
| Route | Body > unit | Person, as of | Why this level |
|---|---|---|---|
| Germany: regional grant (site Land) | Land ministry or development bank > grant office [w2] | Named once the Land is chosen; we checked the federal chart, the Land's comes after | The Land decides and sets the rate [w2] |
| Germany: grant rules | Federal economy ministry (BMWE) > Sub-directorate I B > Unit I B 3 (regional grants) [c21] | Dr. Alm, unit head, 18 Nov 2026, linked by chart position [c70] | Rules owner; escalation only |
| Italy: clean-tech development contract | Invitalia > Grandi Investimenti (judgement) [w10] | S. Piccaluga, head, 4 May 2026 chart, linked by position [c137]; escalation: Giuseppe Bronzino, DG Business Incentives, MIMIT, 6 Dec 2026 [c127] | Invitalia runs the application [w10] |
| UK: export guarantee | Your bank > UK Export Finance [w8] | Your relationship manager; UKEF publishes only its leadership [c135] | The bank asks for the guarantee [w8] |
| EU: state-aid rules | European Commission | No direct cheque (judgement) | Sets the ceilings [c1][c7] |

## What to expect on the lead route
- **Steps:** shortlist, subsidiary, written application, the Land's decision, then capex [w1][w9].
- **Time:** a decision in 2027 if you file in the first half (judgement).
- **Odds:** medium. The rate is up to 20–25% in the better German "C" areas [w2], but we found no record of a grant to a heat-pump component plant.

## What we need you to decide
1. Rank sites on grant minus five years of site costs. We recommend yes.
2. Set up the EU subsidiary before filing, not after approval. We recommend yes.
3. Keep Germany and Italy both open until the shortlist. We recommend yes.

## Detail

### Options weighed
- **Germany, assisted area, regional investment grant: lead, if a site there works.** For a medium-sized firm: 20–25% in "C" areas and 10% in lower-tier "D" areas [w2]. On €25m that's €2.5m to €6.25m. The Land sets the actual rate [w2].
- **Italy, development contract under the clean-tech scheme: second, with a free choice of site.** Italy's €1.5bn scheme is open across the whole country until 2030 [w6]. It runs through Invitalia's development contracts, which name heat pumps [w10]. **Correction to what I told you earlier:** the money is mainly subsidised loans and interest contributions, with grants only for R&D [w10]. So it's worth less than the €3.75m cash figure I gave you. The 15% rate, the €20m minimum project size and whether an application window is open now are all unverified; Invitalia can answer them.
- **Italy, Nuova Sabatini machinery loan:** open to SMEs for new machinery [c12]. Whether it can be combined with a development contract is unverified (Invitalia or the lending bank can answer).
- **Italy, northern assisted pockets:** small areas, listed by municipality (unverified). The northern regions' strategies all name advanced manufacturing [c14][c15][c16][c17].
- **Germany, outside assisted areas: parked.** The €3bn federal clean-tech scheme names heat pumps, but no programme is open under it yet [w7].
- **UK, export guarantee for Sheffield: run in parallel.** It needs a participating bank and at least 20% UK export turnover in one of the last three years [w8]. Whether parts shipped to your own EU plant count is unverified (UKEF can answer).
- **UK, overseas investment insurance: shut.** Withdrawn in May 2025, and it never covered euro-area countries [w5].
- **EU, EIB or InvestEU debt for the subsidiary:** not yet researched (unverified).
- **Customer side:** the EU has proposed that heat-pump subsidies may require some main components to be made in the EU [c3]. Handed to Regina, our policy specialist.

### Who to talk to, more detail
- **Germany:** above Dr. Alm, the escalation is Dr. L'Hoest, Head of Sub-directorate I B (org chart, 18 Nov 2026, linked by chart position) [c68]. The Land's grant office head will be named once the Land is chosen.
- **Italy:** for a foreign investor, a second entry point is Amedeo Teti, head of MIMIT's mission unit for attracting and unblocking investment (UMASI). His details are self-reported to the IndicePA register as of 6 Dec 2026, so verify before contacting [c131].
- **Decision 2:** setting up the subsidiary before filing goes against your investors' instinct, for the reasons in the Plan below.

### Money logic
- **The grant** pays for plant and machinery. It's the cheapest money there is, but only for sites in assisted areas, and only if you file first [w2][w1].
- **Italian soft loans** pay for the same plant and machinery at a subsidised rate [w10].
- **The UK guarantee** supports Sheffield's export working capital. It's cheaper because UKEF shares the bank's risk [w8].
- **VC equity** covers the rest. It's the dearest money, because it dilutes (judgement).

As an illustration: if a site near your customers saved €10k per job per year across 60 jobs, that's €3m over five years. That's more than the gap between the German and Italian grants (judgement).

### Plan
- **This week:** CFO figures (balance sheet, export share, banks, cap table).
- **January 2027:** customer map; shortlist one Land and one region; decide subsidiary or branch with your advisers.
- **Q1 2027:** set up the EU subsidiary, then file the application.
- **After the decision:** sign machinery orders and start construction.
- **Not yet:** no machinery order, construction contract or other binding commitment before filing [w9]. Buying land, getting permits and running feasibility studies are allowed [w9].

### Risks and flags
- **"In difficulty" test:** you fail if losses net of reserves exceed half of capital plus share premium [w4]. It will probably be read at group level (unverified). Fix: get the CFO figures now.
- **No EU entity yet,** so no applicant. Fix: set up the subsidiary before filing.
- **No record of a German regional grant to a heat-pump component plant.** We'll search the shortlisted Land's own lists of past grants.
- **Made-in-EU conditions on heat-pump subsidies:** with Regina.

### Watchlist
- Launch of the German clean-tech programme [w7].
- Invitalia development-contract windows and funding [w10].
- Regional aid maps: we believe they end in 2027 (unverified; the Land's grant office can answer).
- Restructuring of the German regional grant scheme, agreed by the federal and Land governments in January 2026 (unverified).
- EU review of the state-aid exemption rules: the "in difficulty" exception for young SMEs may widen (unverified).
- EU proposal on made-in-EU heat-pump components [c3].

### Past cases
- **German regional grant:** none found in our records.
- **Invitalia:** 2026 grants to METINVEST ADRIA S.P.A., the Italian plant company of a foreign group (register record, https://competition-cases.ec.europa.eu/cases/SA.118553; not under the clean-tech scheme).
- **UK export guarantee:** not searched.

### Open questions
Your top customer locations; the CFO figures; your Sheffield bank; subsidiary or branch.

```mandate-board
{
  "title": "Sheffield heat-pump components: an EU plant in 2027",
  "stage": "write_up",
  "answer": {
    "lines": [
      "Public money exists in both Germany and northern Italy; let it decide between sites that work for customers, not pick the country.",
      "Lead: German regional grant in an assisted area if a site there works (EUR 2.5m-6.25m on EUR 25m); second: Italian development contract under the clean-tech scheme, mostly soft loans.",
      "First: pass the difficulty test, set up the EU subsidiary, file before any capex commitment; UK export guarantee for Sheffield in parallel."
    ],
    "confidence": "medium",
    "confidence_why": "German rates cited; Italian terms, the difficulty test and the site still open; no GRW precedent found.",
    "open_question": "Where are your top three customers, and does the group pass the difficulty test?",
    "cite": ["w2", "w10", "w1", "w9", "w4", "w8", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eu-rules", "name": "State-aid rules: regional aid and the clean-industry framework", "institution": "European Commission", "status": "open", "why": "Sets the ceilings; no direct cheque for this plant.", "cite": ["c1", "c7"]},
        {"id": "eu-debt", "name": "EIB or InvestEU debt for the EU subsidiary", "institution": "EIB Group", "status": "probe", "why": "Not yet researched.", "cite": ["unverified"]}
      ]},
      {"id": "de", "level": "national", "label": "Germany", "country": "DE", "doors": [
        {"id": "de-grw", "name": "GRW regional investment grant (assisted areas)", "institution": "The Land of the site, under federal rules", "status": "open", "why": "Medium firm 20-25% (C) or 10% (D); Land sets the rate; apply before starting.", "conditions": ["Site in an assisted area", "Group not in difficulty", "EU subsidiary as applicant", "Application before any commitment"], "cite": ["w2", "w4", "w9"]},
        {"id": "de-cisaf", "name": "Federal clean-tech manufacturing scheme (EUR 3bn)", "institution": "Federal government / Länder programmes", "status": "park", "why": "Names heat pumps; no programme open.", "cite": ["w7"]}
      ]},
      {"id": "it", "level": "national", "label": "Italy (north)", "country": "IT", "doors": [
        {"id": "it-cisaf", "name": "Development contract under the clean-tech scheme (SA.120488)", "institution": "Invitalia for MIMIT", "status": "open", "why": "Whole country; names heat pumps; mainly soft loans and interest contributions.", "conditions": ["Window and EUR 20m minimum to confirm with Invitalia"], "cite": ["w6", "w10", "unverified"]},
        {"id": "it-sabatini", "name": "Nuova Sabatini machinery loan", "institution": "Italian state, through banks and lessors", "status": "open", "why": "SMEs; carries machinery; combination to confirm.", "cite": ["c12", "unverified"]},
        {"id": "it-regional", "name": "Regional aid in northern assisted pockets", "institution": "Lombardia, Piemonte, Veneto, Emilia-Romagna", "status": "probe", "why": "Small pockets; S3 strategies fit advanced manufacturing.", "cite": ["c14", "c15", "c16", "c17", "unverified"]}
      ]},
      {"id": "uk", "level": "national", "label": "United Kingdom", "country": "GB", "doors": [
        {"id": "uk-gef", "name": "UKEF General Export Facility", "institution": "UK Export Finance", "via": "your participating bank", "status": "open", "why": "Sheffield export working capital; 20% export turnover test.", "cite": ["w8"]},
        {"id": "uk-oii", "name": "Overseas Investment Insurance", "institution": "UK Export Finance", "status": "shut", "why": "Withdrawn May 2025; never covered the euro area.", "cite": ["w5"]}
      ]},
      {"id": "demand", "level": "customer", "label": "Customer side", "doors": [
        {"id": "made-eu", "name": "Proposed EU-origin conditions on heat-pump subsidies", "institution": "EU legislator", "status": "probe", "why": "Could reward EU-made components; with Regina.", "cite": ["c3"]}
      ]}
    ]
  },
  "hierarchies": [
    {
      "id": "de-grw",
      "title": "Germany: who runs regional investment grants",
      "explains": "The federal unit owns the rules; the Land of the site takes the application and sets the rate.",
      "nodes": [
        {"id": "bmwe", "label": "Federal Ministry for Economic Affairs and Energy (BMWE)", "kind": "ministry", "cite": ["c19"]},
        {"id": "bmwe-i", "label": "Directorate I: Economic policy", "kind": "division", "parent": "bmwe", "cite": ["c19"]},
        {"id": "bmwe-ib", "label": "Sub-directorate I B: Competition and regional structural policy", "kind": "division", "parent": "bmwe-i", "note": "Head: Dr. L'Hoest (chart 18 Nov 2026, layout).", "cite": ["c20", "c68"]},
        {"id": "bmwe-ib3", "label": "Unit I B 3: regional structural policy, GRW", "kind": "unit", "parent": "bmwe-ib", "target": true, "person": "Dr. Alm, Head of Unit I B 3, as of 2026-11-18 (chart layout)", "note": "Owns the federal GRW rules; escalation.", "cite": ["c21", "c70"]},
        {"id": "laender", "label": "GRW office of the shortlisted Land", "kind": "regional_body", "parent": "bmwe-ib3", "status": "open", "note": "Takes the application, sets the rate; named once the Land is chosen.", "cite": ["w2"]}
      ],
      "cite": ["c21", "c70", "w2"]
    },
    {
      "id": "it-cds",
      "title": "Italy: who runs the development contracts",
      "explains": "MIMIT owns the incentive; Invitalia runs the application through its large-investments function.",
      "nodes": [
        {"id": "mimit", "label": "Ministry of Enterprises and Made in Italy (MIMIT)", "kind": "ministry", "cite": ["w10"]},
        {"id": "dgiai", "label": "Directorate-General for Business Incentives", "kind": "division", "parent": "mimit", "note": "Giuseppe Bronzino, DG, as of 2026-12-06; escalation.", "cite": ["c127"]},
        {"id": "invitalia", "label": "Invitalia", "kind": "institution", "parent": "dgiai", "note": "Takes development contract applications.", "cite": ["w10"]},
        {"id": "gi", "label": "Grandi Investimenti", "kind": "unit", "parent": "invitalia", "target": true, "person": "S. Piccaluga, head, as of 2026-12-06 (organigramma 4 May 2026, layout)", "note": "Large investments, incl. development contracts (judgement).", "cite": ["c137", "judgement"]},
        {"id": "cds-nz", "label": "Development contract, clean-tech (SA.120488)", "kind": "instrument", "parent": "gi", "status": "open", "note": "Heat pumps named; soft loans, interest contributions.", "cite": ["w10", "w6"]}
      ],
      "cite": ["w10", "c137", "c127"]
    },
    {
      "id": "group",
      "title": "Your structure, now and planned",
      "explains": "Only the UK Ltd exists; the EU subsidiary is the status that opens every EU door.",
      "nodes": [
        {"id": "uk-ltd", "label": "UK Ltd, Sheffield (80 staff, about EUR 14m revenue)", "kind": "institution", "status": "open", "note": "Applicant for the UK export guarantee.", "cite": ["w8"]},
        {"id": "eu-sub", "label": "EU subsidiary in the chosen country (planned)", "kind": "unit", "parent": "uk-ltd", "status": "probe", "note": "Applicant for German or Italian aid; set up before filing.", "cite": ["w9", "judgement"]}
      ],
      "cite": ["judgement"]
    }
  ],
  "stakeholders": {
    "institutions": [
      {"id": "land", "name": "Economy ministry of the shortlisted Land", "side": "public-capital", "country": "DE", "units": [{"id": "land-grw", "name": "GRW office of the Land", "roles": [
        {"id": "land-head", "role": "Head of the Land's GRW office (named once the Land is chosen)", "priority": "P1", "reach": "The Land's official GRW contact", "status": "to_approach", "cite": ["w2", "judgement"]}
      ]}]},
      {"id": "bmwe", "name": "Federal Ministry for Economic Affairs and Energy", "side": "public-capital", "country": "DE", "units": [{"id": "ib3", "name": "Unit I B 3: regional structural policy, GRW", "roles": [
        {"id": "alm", "role": "Dr. Alm, Head of Unit I B 3 (as of 2026-11-18; chart layout)", "priority": "P2", "reach": "Rules questions only", "status": "to_approach", "cite": ["c70"]},
        {"id": "lhoest", "role": "Dr. L'Hoest, Head of Sub-Directorate I B (as of 2026-11-18; chart layout)", "priority": "P2", "reach": "Escalation only", "status": "to_approach", "cite": ["c68"]}
      ]}]},
      {"id": "invitalia", "name": "Invitalia", "side": "public-capital", "country": "IT", "units": [{"id": "gi", "name": "Grandi Investimenti", "roles": [
        {"id": "piccaluga", "role": "S. Piccaluga, head (as of 2026-12-06; organigramma 4 May 2026, layout)", "priority": "P1", "reach": "Invitalia development contract channel", "status": "to_approach", "cite": ["c137"]}
      ]}]},
      {"id": "mimit", "name": "Ministry of Enterprises and Made in Italy (MIMIT)", "side": "public-capital", "country": "IT", "units": [
        {"id": "dgiai", "name": "Directorate-General for Business Incentives", "roles": [
          {"id": "bronzino", "role": "Giuseppe Bronzino, Director-General (as of 2026-12-06)", "priority": "P2", "reach": "Escalation through the DG's official channel", "status": "to_approach", "cite": ["c127"]}
        ]},
        {"id": "umasi", "name": "Mission unit for attracting and unblocking investment (UMASI)", "roles": [
          {"id": "teti", "role": "Amedeo Teti, head (IndicePA, as of 2026-12-06; self-reported, verify before contacting)", "priority": "P2", "reach": "Foreign-investor entry point", "status": "to_approach", "cite": ["c131"]}
        ]}
      ]},
      {"id": "ukef", "name": "UK Export Finance", "side": "public-capital", "country": "GB", "units": [{"id": "ukef-gef", "name": "General Export Facility, via participating banks", "roles": [
        {"id": "bank-rm", "role": "Your bank's relationship manager", "priority": "P1", "reach": "Your existing bank", "status": "to_approach", "cite": ["w8"]},
        {"id": "ukef-gef-team", "role": "UKEF GEF team (no unit head published; leadership only)", "priority": "P2", "reach": "Through the bank", "status": "to_approach", "cite": ["c135"]}
      ]}]}
    ]
  },
  "process_maps": [
    {
      "id": "grw-sequence",
      "title": "The order that keeps the grant possible",
      "explains": "Entity and filing come before any capex commitment; the company is set up before approval, not after.",
      "kind": "funding_decision",
      "illustrative": true,
      "actors": [
        {"id": "client", "name": "You (UK parent and EU subsidiary)", "side": "market"},
        {"id": "land", "name": "The Land's GRW office (or Invitalia in Italy)", "side": "public-capital"}
      ],
      "steps": [
        {"id": "shortlist", "label": "Shortlist the site", "kind": "step", "actor": "client", "timing": "January 2027", "cite": ["judgement"], "gates": [{"label": "Site in an assisted area (for GRW)", "cite": ["w2"]}]},
        {"id": "entity", "label": "Set up the EU subsidiary", "kind": "document", "actor": "client", "timing": "Q1 2027", "cite": ["judgement"], "gates": [{"label": "Incorporation is not start of works", "cite": ["w9"]}, {"label": "Group passes the difficulty test", "cite": ["w4", "unverified"]}]},
        {"id": "file", "label": "File the written aid application", "kind": "document", "actor": "client", "cite": ["w1", "w2"], "gates": [{"label": "No binding equipment order or construction yet", "cite": ["w9"]}]},
        {"id": "decide", "label": "Land (or Invitalia) decides", "kind": "decision", "actor": "land", "cite": ["w2", "w10"]},
        {"id": "capex", "label": "Order machinery, start construction", "kind": "step", "actor": "client", "cite": ["w9"], "gates": [{"label": "After the decision, to be safe", "cite": ["judgement"]}]}
      ],
      "flow": [{"from": "shortlist", "to": "entity"}, {"from": "entity", "to": "file"}, {"from": "file", "to": "decide"}, {"from": "decide", "to": "capex"}],
      "leverage": [
        {"id": "blk-wait", "at": "entity", "kind": "blocker", "label": "Waiting for approval before incorporating", "why": "No applicant, so no application.", "how": "Incorporate after the shortlist, before filing.", "side": "market", "cite": ["judgement"]},
        {"id": "door-gi", "at": "decide", "kind": "door_opener", "label": "Invitalia Grandi Investimenti", "why": "Runs the Italian application.", "how": "Written question on window and minimum size.", "side": "public-capital", "cite": ["c137", "w10"]}
      ],
      "cite": ["w1", "w9"]
    }
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "prep", "label": "Preparation", "steps": [
        {"id": "cfo-test", "label": "CFO: capital, premium, reserves, losses (difficulty test)", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["w4"]},
        {"id": "cfo-export", "label": "CFO: UK export share, last three years", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["w8"]},
        {"id": "cfo-bank", "label": "CFO: Sheffield bank; ask about UKEF GEF", "start": 0, "end": 1.5, "owner": "client", "status": "active", "cite": ["w8"]},
        {"id": "customers", "label": "Map top customers; shortlist one Land and one region", "start": 0, "end": 1.5, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "site-model", "label": "Grant minus 5-year site cost per shortlisted site", "start": 1, "end": 2, "owner": "us", "status": "planned", "depends_on": ["customers", "cfo-test"], "cite": ["judgement"]},
        {"id": "entity", "label": "Set up the EU subsidiary (before filing)", "start": 2, "end": 3, "owner": "client", "status": "planned", "depends_on": ["customers"], "cite": ["w9", "judgement"]},
        {"id": "file", "label": "File the grant or development contract application", "start": 3, "end": 4, "owner": "client", "status": "planned", "depends_on": ["entity", "cfo-test"], "cite": ["w1"]},
        {"id": "no-commit", "label": "Do not order machinery or start construction before filing", "start": 0, "end": 4, "owner": "client", "status": "blocked", "cite": ["w9"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-de-launch", "label": "German clean-tech programme launch", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["w7"]},
        {"id": "w-it-call", "label": "Invitalia development contract windows and resources", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["w10"]},
        {"id": "w-map", "label": "Regional aid maps believed to end 2027", "start": "2027-12-31", "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-grw-reform", "label": "GRW restructuring agreed Jan 2026: what changed", "start": 0.5, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-gber", "label": "Block exemption review: difficulty test for young SMEs", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-iaa", "label": "EU proposal on made-in-EU heat-pump components (Regina)", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["c3"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 25000000, "label": "EU plant capex, 60 jobs in year one"},
    "instruments": [
      {"id": "grw", "name": "GRW grant (German assisted area)", "type": "grant", "amount": 2500000, "amount_max": 6250000, "terms": "Carries plant capex; cheapest money, only in assisted areas and only if filed first", "status": "probe", "cite": ["w2"]},
      {"id": "it-cisaf-grant", "name": "Italian development contract, clean-tech", "type": "loan", "terms": "Carries plant capex as soft loans and interest contributions; cheaper than bank debt, not cash", "status": "probe", "cite": ["w10"]},
      {"id": "sabatini", "name": "Nuova Sabatini (Italy)", "type": "loan", "terms": "Carries machinery at a subsidised rate; combination to confirm", "status": "probe", "cite": ["c12", "unverified"]},
      {"id": "ukef-gef", "name": "UKEF-guaranteed export facility (Sheffield)", "type": "guarantee_debt", "terms": "Carries export working capital; cheaper because UKEF shares the bank's risk", "status": "probe", "cite": ["w8"]},
      {"id": "equity", "name": "VC equity", "type": "equity", "terms": "Carries the rest; dearest money, because it dilutes", "status": "planned", "cite": ["judgement"]}
    ]
  },
  "risks_flags": [
    {"id": "difficulty", "kind": "deal_breaker", "severity": "high", "title": "Difficulty test: losses net of reserves vs half of capital plus premium", "fix": "CFO figures this week; assume a group-level reading.", "cite": ["w3", "w4", "unverified"]},
    {"id": "no-eu-entity", "kind": "deal_breaker", "severity": "high", "title": "No EU entity yet: no applicant", "fix": "Set up the subsidiary after the shortlist, before filing.", "cite": ["judgement"]},
    {"id": "incentive", "kind": "deal_breaker", "severity": "high", "title": "Committing before applying can forfeit the aid", "fix": "No machinery order or construction before filing.", "cite": ["w1", "w9"]},
    {"id": "no-precedent", "kind": "flag", "severity": "medium", "title": "No GRW precedent found for a heat-pump component plant", "fix": "Search the shortlisted Land's award lists.", "cite": ["judgement"]},
    {"id": "it-terms", "kind": "flag", "severity": "medium", "title": "Italian money is mostly soft loans; window and minimum size unconfirmed", "fix": "Written question to Invitalia Grandi Investimenti.", "cite": ["w10", "unverified"]},
    {"id": "gef-share", "kind": "flag", "severity": "medium", "title": "UKEF facility needs 20% export turnover and a participating bank", "fix": "CFO checks; ask UKEF whether intra-group exports count.", "cite": ["w8"]},
    {"id": "made-in-eu", "kind": "flag", "severity": "medium", "title": "Proposed EU-origin conditions on heat-pump subsidies", "fix": "Handed to Regina.", "cite": ["c3"]}
  ]
}
```

### Sources
- [c1], [c7]: STEP interim evaluation, SWD(2025)194 — https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025SC0194
- [c3]: Industrial Accelerator Act proposal — https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52026PC0100
- [c12]: DL 69/2013 art. 2 (Nuova Sabatini) — https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2013-06-21;69~art2
- [c14]–[c17]: S3 strategies of Piemonte, Lombardia, Veneto and Emilia-Romagna (regional websites)
- [c19]–[c21], [c68], [c70]: BMWE organisation chart, as of 18 Nov 2026 — https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Downloads/M-O/organisationsplan-bundeswirtschaftsministerium.pdf
- [c127], [c131]: MIMIT entries in the Italian public-administration register IndicePA, as of 6 Dec 2026
- [c135]: gov.uk, governance page (UKEF Chief Executive)
- [c137]: Invitalia organisation chart, 4 May 2026 — https://www.invitalia.it/sites/invitalia.it/files/2026-05/Organigramma%20Invitalia%2004052026%20-%20Sito.png
- [w1], [w3], [w4], [w9]: [Regulation (EU) 651/2014, Arts. 2 and 6, legislation.gov.uk](https://legislation.gov.uk/eur/2014/651/article/2/adopted) (original wording; check the current EUR-Lex text before filing), retrieved 14 Dec 2026
- [w2]: [Förderdatenbank des Bundes, GRW](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Bund/BMWi/gemeinschaftsaufgabe-verbesserung-der-regionalen.html), retrieved 14 Dec 2026
- [w5]: [UKEF Overseas Investment Insurance](https://www.gov.uk/guidance/overseas-investment-insurance), retrieved 14 Dec 2026: "This guidance was withdrawn on 6 May 2025"
- [w6]: [Regione Toscana, Italian clean-tech regime SA.120488](https://www.regione.toscana.it/-/tecnologie-pulite-e-industria-pulita-regime-italiano-di-aiuti-di-stato), retrieved 14 Dec 2026
- [w7]: [Noerr, German clean-tech scheme](https://www.noerr.com/en/insights/green-light-for-german-state-aid-scheme-to-boost-clean-technologies), retrieved 14 Dec 2026
- [w8]: [UKEF General Export Facility](https://www.gov.uk/guidance/general-export-facility), retrieved 14 Dec 2026
- [w10]: [MIMIT, Contratti di sviluppo: sportello Net Zero e Rinnovabili e Batterie](https://www.mimit.gov.it/it/incentivi/contratti-di-sviluppo-nuovo-sportello-net-zero-e-rinnovabili-e-batterie), retrieved 14 Dec 2026: "Le domande di agevolazioni potranno essere presentate a Invitalia a partire dal giorno 19 gennaio 2026"; heat pumps ("pompe di calore") listed; aid as subsidised loans, interest contributions and grants for R&D.
