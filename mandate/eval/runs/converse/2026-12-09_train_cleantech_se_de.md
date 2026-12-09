# Simulated conversation: train_cleantech_se_de

Case: `mandate/eval/scenarios/train_cleantech_se_de.yaml`. Brain: Wincent. Playbooks at dd8593bda1. 2026-12-09T14:00:20+00:00. 8 turns (script 8/8; stopped: wrapped_up; client agent called 2x).
Leave-one-out case library: 0 entries left out.

## Turn 1: the founder (opener, script)

> We recycle battery materials, pilot in Sweden. Our first real plant should be in eastern Germany. What public money is out there?

## Turn 1: Wincent

A first commercial plant that scales up a working Swedish pilot needs investment money above all: grants for building it, promotional loans and guarantees. R&D money comes second. I checked the German org charts, and the units that own your topic are there: battery technologies and the circular economy at the federal research ministry [c11][c9], raw materials at the federal economy ministry [c14], and a circular-economy unit in Saxony's economy ministry [c17].

I already know your activity, stage and target market. Three questions decide the route:

1. **Which company will own the plant, and is the site chosen?** A German subsidiary can go straight to state banks and regional investment aid. The Swedish company alone mostly cannot (judgement). Without a site, each eastern state is a separate door with its own aid ceiling (unverified; I'll confirm per state).
2. **What will it cost, when do you build, and have you signed anything binding yet?** Investment aid usually has to be applied for before work starts (unverified; checking per scheme).
3. **Are you an SME once investors and group companies are counted, and are you raising now?** SME status raises the aid ceilings (unverified). A round also opens public co-investment.

**Safe whatever your answers:** sign no binding order or construction contract for the German plant yet.
**Not yet:** don't pick a site on land price alone.

**For Regina:** permits and the EU battery recycling rules affect your timeline. I'll pass that to Regina.

```mandate-board
{
  "title": "Battery materials recycling: public money for the first German plant",
  "stage": "qualify",
  "hierarchies": [
    {
      "id": "de-field",
      "title": "Who owns your topic in Germany",
      "explains": "Federal ministries and one eastern Land, down to the units whose remit names battery technology or the circular economy.",
      "nodes": [
        {"id": "bund", "label": "Federal government", "kind": "ministry", "cite": ["judgement"]},
        {"id": "bmftr", "label": "Federal Ministry of Research, Technology and Space", "kind": "ministry", "parent": "bund", "cite": ["c8"]},
        {"id": "bmftr-t", "label": "Dept T: Technological sovereignty and innovation", "kind": "division", "parent": "bmftr", "cite": ["c10"]},
        {"id": "bmftr-t15", "label": "Unit T15: Battery technologies", "kind": "unit", "parent": "bmftr-t", "status": "probe", "note": "R&D side of scaling the process", "cite": ["c11"]},
        {"id": "bmftr-f", "label": "Dept F: Research for sustainable development", "kind": "division", "parent": "bmftr", "cite": ["c8"]},
        {"id": "bmftr-f23", "label": "Unit F23: Resources and circular economy", "kind": "unit", "parent": "bmftr-f", "status": "probe", "cite": ["c9"]},
        {"id": "ptj-nmt1", "label": "Projektträger Jülich, NMT 1: Materials for energy and mobility, battery", "kind": "channel", "parent": "bmftr", "note": "Project agency that runs battery calls", "cite": ["c7"]},
        {"id": "bmwe", "label": "Federal Ministry for Economic Affairs and Energy", "kind": "ministry", "parent": "bund", "cite": ["c12"]},
        {"id": "bmwe-ivb", "label": "Sub-dept IV B: Raw materials policy, circular economy", "kind": "division", "parent": "bmwe", "cite": ["c13"]},
        {"id": "bmwe-ivb1", "label": "Unit IV B 1: Mineral raw materials, circular economy", "kind": "unit", "parent": "bmwe-ivb", "status": "probe", "note": "Policy owner for secondary raw materials", "cite": ["c14"]},
        {"id": "laender", "label": "Länder", "kind": "regional_body", "parent": "bund", "cite": ["c15"]},
        {"id": "smwa", "label": "Saxony: State Ministry of Economic Affairs", "kind": "regional_body", "parent": "laender", "cite": ["c16"]},
        {"id": "smwa-56", "label": "Saxony, Unit 56: Circular economy", "kind": "unit", "parent": "smwa", "status": "probe", "note": "One candidate Land; others to map once the shortlist is known", "cite": ["c17"]}
      ],
      "cite": ["c7", "c9", "c11", "c14", "c17"]
    }
  ],
  "risks_flags": [
    {"id": "start-of-work", "kind": "deal_breaker", "severity": "high", "title": "Signing equipment or construction before applying can void investment aid", "fix": "No binding order for the German plant until the aid applications are filed", "cite": ["unverified"]},
    {"id": "regina-permits", "kind": "flag", "severity": "medium", "title": "Plant permitting and EU battery recycling rules shape timing", "fix": "Handed to Regina", "cite": ["judgement"]}
  ]
}
```

## Turn 2: the founder (answer, if_asked+client_agent)

> Two candidate sites in two eastern German states, one next to a cell factory, one next to a scrap hub. No land bought.
> 
> 9 million equity raised so far. Series B of about 25 million in six months, two investors interested, no lead yet.
> 
> About EUR 20M. If the funding is in place, we'd start building in roughly nine months, with equipment orders going out three months before that. Nothing binding on the plant yet: no land bought, no orders placed. The only thing we have is a letter of intent from a cell maker to buy our nickel and cobalt. How tight is that timing?

## Turn 2: Wincent

Tight but workable, as long as you choose the site first.

**The deadline is set by the equipment orders in month 6, not construction in month 9.** Germany's main regional investment grant must be applied for before work on the project begins [w1]. Under EU aid rules a binding equipment order normally counts as starting work, while buying land and getting permits don't (unverified; I'll check the regulation's text). So every grant application must be in before month 6. You can't apply without a site, so in practice you need to choose between your two sites in about three months (judgement).

**What's at stake:** on EUR 20M the grant pays 15% for a large company and 25% for a medium one in the areas that get the most support [w1]. That's about EUR 3M against EUR 5M (my calculation), so SME status is worth roughly EUR 2M.

**The round and the grant help each other.** A grant decision in principle lowers the risk for Series B investors. The round shows the grant office you can fund your own share (judgement).

**Something you didn't ask:** the cell maker's letter of intent is your strongest card in both the grant application and the round.

Two questions:
1. **Which two states?** Each has its own grant office and aid ceiling [w1].
2. **Headcount and turnover, and does any single investor hold 25% or more?** That decides whether you count as an SME or a large company.

```mandate-board
{
  "title": "Battery materials recycling: public money for the first German plant",
  "stage": "investigate",
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 20000000, "label": "First commercial plant, eastern Germany"},
    "instruments": [
      {"id": "equity-raised", "name": "Equity raised to date", "type": "equity", "amount": 9000000, "terms": "Carries the pilot and preparation; the dearest money, keep it for what grants and loans will not carry", "status": "secured", "cite": ["judgement"]},
      {"id": "series-b", "name": "Series B (no lead yet)", "type": "equity", "amount": 25000000, "terms": "Carries the plant's own share and the ramp-up; dilutive, so public money should shrink how much of it the plant needs", "status": "in_progress", "cite": ["judgement"]},
      {"id": "grw", "name": "Regional investment grant (GRW), via the chosen Land", "type": "grant", "amount": 3000000, "amount_max": 5000000, "terms": "Carries plant capex; the cheapest money (non-repayable). 15% large / 25% medium in the stronger C-areas on EUR 20M", "status": "probe", "cite": ["w1"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "lead", "label": "Plant and grant timing", "steps": [
        {"id": "site", "label": "Choose between the two sites", "start": 0, "end": 3, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "grw-file", "label": "File the regional grant application with the Land", "start": 2, "end": 4, "owner": "client", "status": "planned", "depends_on": ["site"], "cite": ["w1"]},
        {"id": "orders", "label": "Equipment orders: only after filing", "start": 6, "milestone": true, "owner": "client", "status": "blocked", "depends_on": ["grw-file"], "cite": ["w1", "unverified"]},
        {"id": "seriesb", "label": "Series B close", "start": 6, "milestone": true, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "build", "label": "Construction start", "start": 9, "milestone": true, "owner": "client", "status": "planned", "depends_on": ["orders"], "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-ifbattery", "label": "EU battery calls: is recycling ever in scope?", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "start-of-work", "kind": "deal_breaker", "severity": "high", "title": "An equipment order before the grant application can void the grant", "fix": "File every application before month 6; land and permits may proceed", "cite": ["w1", "unverified"]},
    {"id": "sme-status", "kind": "flag", "severity": "medium", "title": "Large vs medium status moves the grant by about EUR 2M", "fix": "Confirm headcount, turnover and investor stakes against the EU SME test", "cite": ["w1", "judgement"]},
    {"id": "regina-permits", "kind": "flag", "severity": "medium", "title": "Plant permitting and EU battery recycling rules shape timing", "fix": "Handed to Regina", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [w1] Förderdatenbank des Bundes, GRW programme page, retrieved 2026-12-09: https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Bund/BMWi/gemeinschaftsaufgabe-verbesserung-der-regionalen.html. It says "Sie müssen Ihren Antrag vor Beginn der Arbeiten für das Vorhaben einreichen" (you must submit your application before work on the project begins) and "Ihren Antrag stellen Sie in den Bundesländern bei den jeweils zuständigen Stellen" (you apply to the responsible office in each state). Its aid rates for the C-areas with GDP per capita at or below 100% of the EU average: small 35%, medium 25%, large 15%.

## Turn 3: the founder (options, script)

> OK, that is the picture. What are our options, broadly?

## Turn 3: Wincent

Broadly, there are five families of money. The board shows each door and its status.

1. **Regional investment grant (GRW), through the state you choose.** It's the cheapest money because you don't pay it back. You apply before work starts [w1]. This door is open; the amount depends on your SME status.
2. **Promotional loans and guarantees through your own bank** (unverified; I'll check each state once you name them). This would reduce how much of the Series B the plant uses.
3. **Germany's Raw Materials Fund.** It backs recycling, including in Germany [w2], but its typical investment is EUR 50 to 150M [w2]. That makes it a door for your second plant.
4. **EU strategic-project status.** Recycling can qualify under the Critical Raw Materials Act [w3]. It's a status rather than money, but lenders look at it (judgement).
5. **Sweden.** The export credit agency's raw-materials guarantee needs a buyer in Sweden [w4], so it's shut for this plant.

**Which do you lean toward: as much grant as possible, or less dilution through loans?**

```mandate-board
{
  "title": "Battery materials recycling: public money for the first German plant",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "crma-sp", "name": "Strategic project status (Critical Raw Materials Act)", "institution": "European Commission", "status": "probe", "why": "Recycling of strategic raw materials is eligible; a status, not money; next cut-off not published", "cite": ["w3"]},
        {"id": "if-nzt", "name": "Innovation Fund net-zero technologies call", "institution": "European Commission (CINEA)", "status": "park", "why": "Last call closed April 2026; recycling not its focus", "cite": ["unverified"]},
        {"id": "horizon-batt", "name": "Horizon Europe battery recycling topic", "institution": "European Commission", "status": "park", "why": "Research and innovation money for processes, not plant capex", "cite": ["unverified"]}
      ]},
      {"id": "de-fed", "level": "national", "label": "Germany, federal", "country": "DE", "doors": [
        {"id": "rohstofffonds", "name": "Raw Materials Fund (Rohstofffonds)", "institution": "KfW for the federal government", "status": "park", "why": "Backs recycling of critical raw materials, in Germany too; typical ticket EUR 50-150M, above this plant", "cite": ["w2"]},
        {"id": "kfw-loans", "name": "KfW promotional loans", "institution": "KfW", "via": "your house bank", "status": "probe", "why": "Plant capex loan on-lent by the house bank; product to confirm", "cite": ["unverified"]}
      ]},
      {"id": "de-land", "level": "regional", "label": "Germany, the chosen Land", "country": "DE", "doors": [
        {"id": "grw", "name": "Regional investment grant (GRW)", "institution": "Land grant office", "status": "open", "why": "Commercial companies eligible; file before work starts; 15% large / 25% medium in stronger C-areas", "cite": ["w1"]},
        {"id": "land-bank", "name": "Land development bank loans and guarantees", "institution": "Land development bank / guarantee bank", "via": "your house bank", "status": "probe", "why": "Depends on the two Länder; to confirm per Land", "cite": ["unverified"]}
      ]},
      {"id": "se", "level": "national", "label": "Sweden (home)", "country": "SE", "doors": [
        {"id": "ekn-raw", "name": "Raw materials guarantee", "institution": "EKN", "status": "shut", "why": "Needs an offtake to an importer in Sweden", "cite": ["w4"]},
        {"id": "ekn-invest", "name": "Other EKN guarantees for investment abroad", "institution": "EKN", "status": "probe", "why": "Not yet checked for a plant abroad", "cite": ["unverified"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "bmwe", "name": "Federal Ministry for Economic Affairs and Energy", "side": "political", "country": "DE", "units": [
        {"id": "bmwe-ivb4", "name": "Unit IV B 4: Raw Materials Fund and lightweight construction", "roles": [
          {"id": "kern", "role": "Head of Unit IV B 4, Dr. Kern (chart as of 2026-11-18; name placed by chart layout)", "priority": "P1", "reach": "Ministry switchboard, for the Raw Materials Fund", "status": "to_approach", "cite": ["c37"]},
          {"id": "koehler", "role": "Head of Sub-Directorate IV B, Dr. Koehler (chart as of 2026-11-18; name placed by chart layout)", "priority": "P2", "reach": "Escalation above the unit", "status": "to_approach", "cite": ["c34"]}
        ]}
      ]},
      {"id": "land-grant", "name": "Grant office of the chosen Land", "side": "public-capital", "country": "DE", "units": [
        {"id": "grw-desk", "name": "Regional investment grant desk", "roles": [
          {"id": "grw-head", "role": "Head of the GRW desk", "priority": "P1", "reach": "Named once the Länder are known", "status": "to_approach", "cite": ["w1", "judgement"]},
          {"id": "land-min", "role": "Land economy ministry, industry/circular economy unit", "priority": "P2", "reach": "Named once the Länder are known", "status": "to_approach", "cite": ["judgement"]}
        ]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 20000000, "label": "First commercial plant, eastern Germany"},
    "instruments": [
      {"id": "grw", "name": "Regional investment grant (GRW)", "type": "grant", "amount": 3000000, "amount_max": 5000000, "terms": "Carries plant capex; cheapest money, non-repayable", "status": "probe", "cite": ["w1"]},
      {"id": "promo-loan", "name": "Promotional loan via house bank", "type": "loan", "terms": "Carries the debt share of capex; cheaper than equity, cost depends on the bank's risk view", "status": "probe", "cite": ["unverified"]},
      {"id": "series-b", "name": "Series B (no lead yet)", "type": "equity", "amount": 25000000, "terms": "Carries the plant's own share and ramp-up; dearest money", "status": "in_progress", "cite": ["judgement"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-crma", "label": "Next CRMA strategic-project cut-off", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["w3"]},
        {"id": "w-rohstoff", "label": "Raw Materials Fund ticket floor: does it come down?", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["w2"]},
        {"id": "w-if", "label": "Next Innovation Fund call: is recycling in scope?", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "rohstoff-size", "kind": "flag", "severity": "low", "title": "Raw Materials Fund tickets sit above this plant's size", "fix": "Position it for plant two", "cite": ["w2"]}
  ]
}
```

**Sources** (retrieved 2026-12-09)
- [w1] [GRW](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Bund/BMWi/gemeinschaftsaufgabe-verbesserung-der-regionalen.html): "vor Beginn der Arbeiten" (before work begins)
- [w2] [KfW Rohstofffonds](https://www.kfw.de/Rohstofffonds/): "zwischen EUR 50 Mio. und EUR 150 Mio." (between EUR 50M and 150M)
- [w3] [CRMA call](https://single-market-economy.ec.europa.eu/calls-expression-interest/call-applications-strategic-projects-under-critical-raw-materials-act_en): "recycling"
- [w4] [EKN](https://www.ekn.se/en/guarantees/banks/raw-materials-guarantee): "importer in Sweden"

## Turn 4: the founder (pushback, script)

> Our Swedish agency has been great. Can they not just fund the German plant too?

## Turn 4: Wincent

Probably not for the plant itself, but your Swedish agency still matters for the work that stays in Sweden.

Swedish public money is built to serve Swedish goals. The Swedish Energy Agency's industry programme frames its calls around results for Sweden (unverified; I'm checking its rules on projects abroad). The Swedish export credit agency (EKN) does guarantee Swedish investments abroad, but only against political risk such as expropriation, war or currency barriers, and the investment must promote Swedish interests [w5]. Political risk isn't what's holding back financing in Germany (judgement), so that adds little.

Where your Swedish agency stays valuable:
- **The pilot and process R&D** the German plant depends on, if that work stays in Sweden (judgement).
- **As a reference.** A German grant office will read Swedish public backing for the pilot as proof that the technology works (judgement).

**One thing to know:** if Swedish money and a German grant paid for the same plant cost, EU rules on how much aid can be added together would apply (unverified; I'll check).

**Which agency is it, and what did it fund: the pilot, the R&D, or both?** If it's the Energy Agency and some engineering stays in Sweden, I'll look at what it would fund there.

```mandate-board
{
  "title": "Battery materials recycling: public money for the first German plant",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "se", "level": "national", "label": "Sweden (home)", "country": "SE", "doors": [
        {"id": "ekn-raw", "name": "Raw materials guarantee", "institution": "EKN", "status": "shut", "why": "Needs an offtake to an importer in Sweden", "cite": ["w4"]},
        {"id": "ekn-invest", "name": "Investment guarantee for investments abroad", "institution": "EKN", "status": "park", "why": "Covers political risk only and must promote Swedish interest; not your financing gap in Germany", "cite": ["w5", "judgement"]},
        {"id": "se-agency-plant", "name": "Swedish agency funding for the German plant", "institution": "Your Swedish agency (to confirm which)", "status": "park", "why": "Programmes framed around results in Sweden; rules on projects abroad to confirm", "cite": ["unverified"]},
        {"id": "se-agency-rd", "name": "Swedish agency funding for R&D and pilot work kept in Sweden", "institution": "Your Swedish agency (to confirm which)", "status": "probe", "why": "Supports the German plant indirectly, and is a reference for the German grant office", "cite": ["judgement"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "cumulation", "kind": "flag", "severity": "medium", "title": "Swedish and German aid on the same plant cost would have to be added together", "fix": "Keep Swedish money on Swedish costs (R&D, pilot); check the aid rules before combining", "cite": ["unverified"]}
  ]
}
```

**Sources** (retrieved 2026-12-09)
- [w5] [EKN, investments abroad](https://www.ekn.se/en/guarantees/investments-abroad/): "covers the risk of loss due to political events associated with investment or investment loans abroad"

## Turn 5: the founder (answer, client_agent)

> It's the Swedish Energy Agency. I'd have to check with our CFO exactly which grants went to the pilot and which to R&D before I give you a split. Process engineering will mostly stay in Sweden, I'd expect.

## Turn 5: Wincent

That gives a clean split: Swedish money for the engineering that stays in Sweden, German money for the plant. It also keeps the two from paying for the same cost, so the question of adding up aid doesn't come up (judgement).

On the Swedish side, the Energy Agency's latest battery research call included circular processes. It capped projects at SEK 10M and closed on 7 May 2026 [w6], so nothing is open there today. I've put the next round on the watchlist. When it opens, the scale-up engineering for the German plant is the obvious project to put forward (judgement). Your CFO's split isn't urgent for the German route; it only matters when you next apply in Sweden.

**Something you didn't ask:** the German grant office will want to know what technology risk is left. A Swedish-funded engineering package that takes the risk out of scaling up answers that question before they ask it (judgement).

To move from options to a plan, I still need two answers that size the German money:
1. **Which two states are the sites in?** That decides the grant office, the aid ceiling and the development bank [w1].
2. **Will a German subsidiary own the plant, and are you an SME** (headcount, turnover, any investor holding 25% or more)?

```mandate-board
{
  "title": "Battery materials recycling: public money for the first German plant",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "se", "level": "national", "label": "Sweden (home)", "country": "SE", "doors": [
        {"id": "se-agency-plant", "name": "Swedish Energy Agency funding for the German plant", "institution": "Swedish Energy Agency", "status": "park", "why": "Programmes framed around results in Sweden; rules on projects abroad to confirm", "cite": ["unverified"]},
        {"id": "se-agency-rd", "name": "Battery value-chain research call (scale-up engineering kept in Sweden)", "institution": "Swedish Energy Agency", "status": "park", "why": "Covered circular processes, up to SEK 10M per project; last round closed 7 May 2026; next round awaited", "cite": ["w6"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 20000000, "label": "First commercial plant, eastern Germany"},
    "instruments": [
      {"id": "se-rd", "name": "Swedish Energy Agency R&D grant (next round)", "type": "grant", "terms": "Carries scale-up process engineering in Sweden, not plant capex; keeps Swedish and German aid on separate costs", "status": "planned", "cite": ["w6", "judgement"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-sea-call", "label": "Next Swedish Energy Agency battery value-chain call", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["w6", "unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "cumulation", "kind": "flag", "severity": "low", "title": "Swedish and German aid on the same cost would have to be added together", "fix": "Split agreed in principle: Swedish money on Swedish engineering, German money on the plant", "cite": ["judgement"]}
  ]
}
```

**Sources** (retrieved 2026-12-09)
- [w6] [Swedish Energy Agency, battery value-chain call](https://www.energimyndigheten.se/en/news/2026/research-for-a-competitive-and-sustainable-battery-value-chain/): "circular processes throughout the battery value chain"; deadline "7 May 2026"; "approximately 70 million SEK"

## Turn 6: the founder (answer, if_asked)

> No German company yet. We can set one up within two months.

## Turn 6: Wincent

Two months works, and it fits the timeline: set up the German company first, then choose the site, then apply. German grant offices take applications from the business that will run the plant (unverified; I'll confirm per state). So the subsidiary should exist before you apply in month 3 or 4.

Two things come with the new company:
- **SME status is judged on the whole group, not on the new company alone.** A subsidiary of your Swedish company counts the parent's staff and turnover, and its links to investors (unverified; I'll check the EU definition). A brand-new company doesn't make you small.
- **It needs a German house bank.** Promotional loans and the guarantee banks reach you through that bank (unverified; I'll confirm per state). So pick one that already works with the development bank of your chosen state (judgement).

**Not yet:** don't put the plant budget, equipment orders or land into the subsidiary before the grant applications are in. Setting up the company doesn't count as starting work; committing to equipment does (judgement).

Two answers now unlock the plan:
1. **Which two states are the sites in?**
2. **What are the group's headcount and turnover, and does any investor hold 25% or more?**

```mandate-board
{
  "title": "Battery materials recycling: public money for the first German plant",
  "stage": "options",
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "lead", "label": "Plant and grant timing", "steps": [
        {"id": "gmbh", "label": "Set up the German subsidiary (the future applicant)", "start": 0, "end": 2, "owner": "client", "status": "planned", "cite": ["unverified"]},
        {"id": "housebank", "label": "Choose a German house bank that works with the Land development bank", "start": 1, "end": 3, "owner": "client", "status": "planned", "depends_on": ["gmbh"], "cite": ["judgement"]},
        {"id": "site", "label": "Choose between the two sites", "start": 0, "end": 3, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "grw-file", "label": "Subsidiary files the regional grant application with the Land", "start": 3, "end": 4, "owner": "client", "status": "planned", "depends_on": ["gmbh", "site"], "cite": ["w1"]},
        {"id": "no-commit", "label": "Not yet: no equipment, budget or land commitments in the subsidiary before filing", "start": 0, "end": 4, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "sme-status", "kind": "flag", "severity": "medium", "title": "SME status is judged on the group: a new subsidiary counts the Swedish parent and linked investors", "fix": "Run the EU SME test on group headcount, turnover and investor stakes before sizing the grant", "cite": ["unverified"]},
    {"id": "applicant", "kind": "deal_breaker", "severity": "medium", "title": "The grant applicant should be the German company that will run the plant", "fix": "Incorporate within two months, before filing", "cite": ["unverified"]}
  ]
}
```

## Turn 7: the founder (fact_change, script)

> One of the two states just offered us a fast-track permit if we pick their site.

## Turn 7: Wincent

That offer is worth a lot, but don't pick the site on it yet.

**Why it matters:** your timeline is tight, and a faster permit brings revenue forward and lowers the risk for Series B investors (judgement). It also shows that this state wants the project politically, which usually carries over into how your grant application is treated (judgement).

**Why not yet:** a permit promise isn't money. Before deciding, compare the two sites on the whole package:
- the grant ceiling at each exact address, which depends on the area's aid status, set region by region [w1];
- what each state's development bank will lend;
- the permit timing.

Then take that comparison back to the other state. A state that wants the plant may match the offer (judgement).

Ask the state that made the offer three things in writing: which authority gives the fast track, what timeline it commits to, and whether its grant office will review your application on the same schedule.

**For Regina:** what a German fast-track permit can legally promise, and whether EU strategic-project status brings its own permit deadlines. I'm passing that over.

**Now I need the names: which state made the offer, which body in that state, and which is the other state?** With those I can map both sites side by side.

```mandate-board
{
  "title": "Battery materials recycling: public money for the first German plant",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "de-land", "level": "regional", "label": "Germany, the chosen Land", "country": "DE", "doors": [
        {"id": "land-a-permit", "name": "Fast-track permit offered by one candidate Land", "institution": "Candidate Land (to name)", "status": "probe", "why": "Saves time and signals political backing; not money; terms to get in writing", "cite": ["judgement"]},
        {"id": "grw", "name": "Regional investment grant (GRW)", "institution": "Land grant office", "status": "open", "why": "Ceiling depends on the exact site's aid-area status; compare both sites", "cite": ["w1"]}
      ]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "lead", "label": "Plant and grant timing", "steps": [
        {"id": "site-compare", "label": "Compare both sites: grant ceiling, Land bank lending, permit timing", "start": 0, "end": 2, "owner": "us", "status": "active", "cite": ["judgement"]},
        {"id": "offer-writing", "label": "Get the fast-track offer in writing: authority, committed timeline, grant office on the same schedule", "start": 0, "end": 1, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "site", "label": "Choose between the two sites", "start": 0, "end": 3, "owner": "client", "status": "active", "depends_on": ["site-compare", "offer-writing"], "cite": ["judgement"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "site-on-permit", "kind": "flag", "severity": "medium", "title": "Choosing the site on the permit offer alone", "fix": "Compare the full package and give the other Land the chance to match", "cite": ["judgement"]},
    {"id": "regina-fasttrack", "kind": "flag", "severity": "medium", "title": "What a German fast-track permit can legally promise; whether EU strategic-project status adds permit deadlines", "fix": "Handed to Regina", "cite": ["judgement"]}
  ]
}
```

## Turn 8: the founder (brief, script)

> We are running out of time on our side. Can you write up what we have as a brief now?

## Turn 8: Wincent

# Brief: public money for your first plant in eastern Germany

## The answer
Lead with Germany's regional investment grant (GRW), filed by your new German subsidiary before any equipment order. You don't pay it back, and it's worth roughly EUR 2M to 5M on EUR 20M, depending on the site's aid tier and your SME status [w1]. Add a KfW loan through a German house bank [w8], and keep Swedish Energy Agency money for engineering in Sweden [w6]. Choose the site within about three months (judgement).

## Your next three moves
1. **By 23 December:** start incorporating the subsidiary and open KfW loan talks with two German banks. Your CFO leads, with each bank's relationship manager.
2. **By 31 January:** send us the two states and your group's headcount, turnover and investor stakes. We'll name each state's grant office and compare the sites.
3. **By 9 March:** get the permit offer in writing, test it against the other state, choose the site and file the grant application.

## Who to talk to
| Route | Body > directorate > unit | Person, role, as of | Why this level |
|---|---|---|---|
| Eastern Germany: GRW grant | State economy ministry > grant office | No holder published yet: we checked the org charts, but the states aren't named, so no state chart applies | Decides the application [w1] |
| Germany: KfW loan | House bank > KfW domestic promotion | Bank relationship manager; escalation: Melanie Kehr, KfW board, 2026-11-18 [c40] | KfW lends only through banks [w8] |
| Germany: Raw Materials Fund (plant two) | Economy ministry > IV > IV B > Unit IV B 4 | Dr. Kern, head, 2026-11-18, placed by chart layout [c37]; P2 Dr. Koehler [c34] | Owns the fund [w2] |
| EU: Critical Raw Materials Act status | Commission > DG GROW > Dir. I > Critical Raw Materials Centre | Madalina Ivanica, head, 2026-11-23 [c53]; P2 Joan Canton [c52] | Closest unit (judgement) [w3] |
| Sweden: Swedish Energy Agency | Battery programme | No holder published: we checked the org charts and the agency isn't in them | Next call [w6] |
| Sweden: EKN | Guarantees | Parked: needs a Swedish importer [w4] or covers political risk only [w5] | None |
| Fast-track permit | Offering state | The authority it names in writing | Time, not money (judgement) |

## What to expect on the lead route
- Subsidiary, site, then application by month 3 or 4; orders only after filing [w1].
- No published decision time (unverified; ask the grant office).
- Good odds: companies are eligible, and a state is courting you (judgement).

## What we need you to decide
1. **Site:** we recommend deciding on the whole package, not the permit.
2. **Grant and loan:** we recommend both at once, grant leading.
3. **Raw Materials Fund:** we recommend keeping it for plant two.

## Detail

### Options weighed
- **GRW (lead).** You apply through the state before work begins [w1]. In support areas ("C-areas") with GDP per head at or below the EU average, it pays 15% (large), 25% (medium) or 35% (small). In C-areas above the average it pays 10% (large) or 20% (medium) [w1]. On EUR 20M that's EUR 2M (large, higher-GDP area) to EUR 5M (medium, lower-GDP area) (my calculation). The eligible cost may be less than EUR 20M (judgement).
- **KfW ERP loan for SMEs (second).**
  - Up to EUR 25M, for companies under 250 staff and at most EUR 50M turnover, applied for through your bank before the project starts [w8]. Larger companies go to other KfW programmes [w8].
  - In the variant where KfW shares the bank's risk, the company needs two years of annual accounts [w8]. A new subsidiary doesn't have them, so expect the bank to ask for security or a guarantee (judgement).
- **State development banks and guarantee banks:** to work out once you name the states (unverified).
- **Raw Materials Fund (parked).** It backs recycling, including in Germany, with typical investments of EUR 50M to 150M and an offtake of at least five years to production in Germany or the EU [w2].
- **Critical Raw Materials Act strategic project (worth a probe).** Recycling is eligible, but no next deadline has been published [w3].
- **Innovation Fund (parked).** Its last net-zero call closed in April 2026 and wasn't aimed at recycling (unverified).
- **EKN (shut and parked):** see [w4] and [w5].
- **Swedish Energy Agency.** Its last battery call closed on 7 May 2026 and paid up to SEK 10M per project [w6]. The next round is worth a probe for the scale-up engineering in Sweden. Funding the German plant itself is parked (unverified).

### Plan and what not to do yet
- **Months 0 to 2:** subsidiary and bank.
- **Months 0 to 3:** compare the sites and choose one.
- **Months 3 to 4:** file the GRW and KfW applications.
- **Month 6:** equipment orders and Series B close.
- **Month 9:** construction starts.

**Not yet:** no equipment order or binding commitment before filing. Confirm with the grant office whether an order counts as starting work (unverified).

### Risks and flags
- **SME status counts the group:** a company in a larger group may need to include the group's figures [w7]. Run that test now.
- **Keep Swedish and German aid on separate costs** (judgement).
- **For Regina:** plant permits, the EU battery recycling rules, and what a fast-track permit can legally promise.

### Watchlist
- The next deadline for strategic projects under the Critical Raw Materials Act [w3].
- The next Swedish Energy Agency battery call [w6].
- The next Innovation Fund call (unverified).
- The size of Raw Materials Fund investments [w2].

### Precedents
- Raw Materials Fund: none found in our award records.
- GRW and KfW: we'll search once the state is named.

### Open questions
- Which two states?
- Your group's headcount, turnover and investor stakes.
- Your CFO's split of the Swedish grants between the pilot and R&D.

### Sources
- [c34] [c37]: Economy ministry org chart (fetched 2026-11-18)
- [c40]: KfW Management Board page
- [c52] [c53]: EU institutional register (fetched 2026-11-23)
- [w1] [GRW, Förderdatenbank](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Bund/BMWi/gemeinschaftsaufgabe-verbesserung-der-regionalen.html): "Antrag vor Beginn der Arbeiten" (application before work begins)
- [w2] [KfW Rohstofffonds](https://www.kfw.de/Rohstofffonds/): "zwischen EUR 50 Mio. und EUR 150 Mio." (between EUR 50M and 150M)
- [w3] [Commission CRMA call](https://single-market-economy.ec.europa.eu/calls-expression-interest/call-applications-strategic-projects-under-critical-raw-materials-act_en): "extraction, processing, recycling or substitution"
- [w4] [EKN raw materials guarantee](https://www.ekn.se/en/guarantees/banks/raw-materials-guarantee): "an importer in Sweden"
- [w5] [EKN investments abroad](https://www.ekn.se/en/guarantees/investments-abroad/): "political events"
- [w6] [Swedish Energy Agency call](https://www.energimyndigheten.se/en/news/2026/research-for-a-competitive-and-sustainable-battery-value-chain/): "circular processes", "7 May 2026"
- [w7] [EU SME definition](https://single-market-economy.ec.europa.eu/smes/sme-fundamentals/sme-definition_en): "A firm that is part of a larger group may need to include staff headcount/turnover/balance sheet data from that group too"
- [w8] [KfW ERP-Förderkredit KMU](https://www.kfw.de/inlandsfoerderung/Unternehmen/Gründung-und-Nachfolge/Förderprodukte/ERP-Förderkredit-KMU-(365-366)/): "Kreditbetrag bis maximal 25 Mio. Euro" (loan amount up to EUR 25M); "bevor Sie mit Ihrem Vorhaben beginnen" (before you start your project); "zwei Jahresabschlüsse" (two annual accounts)

All retrieved 2026-12-09.

```mandate-board
{
  "title": "Battery materials recycling: public money for the first German plant",
  "stage": "write_up",
  "answer": {
    "lines": [
      "Lead with the regional investment grant (GRW), filed by a new German subsidiary before any equipment order.",
      "Add a KfW loan through a German house bank; Swedish Energy Agency money stays on engineering in Sweden.",
      "Choose the site within about three months; park the Raw Materials Fund for plant two."
    ],
    "confidence": "medium",
    "confidence_why": "Routes are open by type; the amounts depend on the states and on group SME status, both still open.",
    "open_question": "Which two states, and does the group count as an SME?",
    "cite": ["w1", "w8", "w6", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "crma-sp", "name": "Strategic project status (Critical Raw Materials Act)", "institution": "European Commission", "status": "probe", "why": "Recycling eligible; a status, not money; next cut-off not published", "cite": ["w3"]},
        {"id": "if-nzt", "name": "Innovation Fund net-zero technologies call", "institution": "European Commission (CINEA)", "status": "park", "why": "Last call closed April 2026; recycling not its focus", "cite": ["unverified"]},
        {"id": "horizon-batt", "name": "Horizon Europe battery recycling topic", "institution": "European Commission", "status": "park", "why": "Research money, not plant capex", "cite": ["unverified"]}
      ]},
      {"id": "de-fed", "level": "national", "label": "Germany, federal", "country": "DE", "doors": [
        {"id": "kfw-loans", "name": "KfW ERP loan for SMEs", "institution": "KfW", "via": "your house bank", "status": "open", "why": "Up to EUR 25M for SMEs, through the bank before the project starts; risk-sharing variant needs two annual accounts", "cite": ["w8"]},
        {"id": "rohstofffonds", "name": "Raw Materials Fund (Rohstofffonds)", "institution": "KfW for the federal government", "status": "park", "why": "Backs recycling; typical ticket EUR 50-150M, above this plant", "cite": ["w2"]}
      ]},
      {"id": "de-land", "level": "regional", "label": "Germany, the chosen eastern Land", "country": "DE", "doors": [
        {"id": "grw", "name": "Regional investment grant (GRW)", "institution": "Land grant office", "status": "open", "why": "Companies eligible; file before work begins; 10-25% by area tier and size", "cite": ["w1"]},
        {"id": "land-bank", "name": "Land development bank and guarantee bank", "institution": "Land development bank / guarantee bank", "via": "your house bank", "status": "probe", "why": "To work once the Länder are named", "cite": ["unverified"]},
        {"id": "land-a-permit", "name": "Fast-track permit offered by one candidate Land", "institution": "Candidate Land (to name)", "status": "probe", "why": "Time and political backing, not money; get terms in writing", "cite": ["judgement"]}
      ]},
      {"id": "se", "level": "national", "label": "Sweden (home)", "country": "SE", "doors": [
        {"id": "ekn-raw", "name": "Raw materials guarantee", "institution": "EKN", "status": "shut", "why": "Needs an offtake to an importer in Sweden", "cite": ["w4"]},
        {"id": "ekn-invest", "name": "Investment guarantee for investments abroad", "institution": "EKN", "status": "park", "why": "Political risk only; must promote Swedish interest", "cite": ["w5"]},
        {"id": "se-agency-plant", "name": "Swedish Energy Agency funding for the German plant", "institution": "Swedish Energy Agency", "status": "park", "why": "Programmes framed around results in Sweden", "cite": ["unverified"]},
        {"id": "se-agency-rd", "name": "Battery value-chain call (scale-up engineering in Sweden)", "institution": "Swedish Energy Agency", "status": "probe", "why": "Covered circular processes, up to SEK 10M; last round closed 7 May 2026", "cite": ["w6"]}
      ]}
    ]
  },
  "hierarchies": [
    {
      "id": "rohstoff-chain",
      "title": "Raw Materials Fund: who owns it in the economy ministry",
      "explains": "From the ministry down to the unit that owns the fund.",
      "nodes": [
        {"id": "bmwe", "label": "Federal Ministry for Economic Affairs and Energy", "kind": "ministry", "cite": ["c12"]},
        {"id": "bmwe-iv", "label": "Dept IV: Industry", "kind": "division", "parent": "bmwe", "cite": ["c12"]},
        {"id": "bmwe-ivb", "label": "Sub-dept IV B: Raw materials policy, circular economy", "kind": "division", "parent": "bmwe-iv", "cite": ["c13"]},
        {"id": "bmwe-ivb4", "label": "Unit IV B 4: Raw Materials Fund", "kind": "unit", "parent": "bmwe-ivb", "status": "park", "note": "Owns the fund; plant two", "target": true, "person": "Dr. Kern, head of unit, as of 2026-11-18 (chart layout)", "cite": ["c37"]}
      ],
      "cite": ["c13", "c37"]
    },
    {
      "id": "crma-chain",
      "title": "EU strategic projects: the Commission unit",
      "explains": "From DG GROW down to the critical raw materials unit.",
      "nodes": [
        {"id": "grow", "label": "European Commission, DG GROW", "kind": "institution", "cite": ["c48"]},
        {"id": "grow-i", "label": "Directorate I: Decarbonisation, mobility, raw materials", "kind": "division", "parent": "grow", "cite": ["c48"]},
        {"id": "grow-i4", "label": "Critical Raw Materials Centre", "kind": "unit", "parent": "grow-i", "status": "probe", "target": true, "person": "Madalina Ivanica, head of unit, as of 2026-11-23", "cite": ["c53"]},
        {"id": "grow-i1", "label": "Raw materials policy, energy intensive industries", "kind": "unit", "parent": "grow-i", "cite": ["c52"]}
      ],
      "cite": ["c48", "c53"]
    },
    {
      "id": "de-field",
      "title": "Who owns your topic in Germany",
      "explains": "Federal units whose remit names battery technology or the circular economy.",
      "nodes": [
        {"id": "bund", "label": "Federal government", "kind": "ministry", "cite": ["judgement"]},
        {"id": "bmftr", "label": "Federal Ministry of Research, Technology and Space", "kind": "ministry", "parent": "bund", "cite": ["c8"]},
        {"id": "bmftr-t15", "label": "Unit T15: Battery technologies", "kind": "unit", "parent": "bmftr", "status": "probe", "cite": ["c11"]},
        {"id": "bmftr-f23", "label": "Unit F23: Resources and circular economy", "kind": "unit", "parent": "bmftr", "status": "probe", "cite": ["c9"]},
        {"id": "laender", "label": "Länder", "kind": "regional_body", "parent": "bund", "cite": ["c15"]}
      ],
      "cite": ["c9", "c11"]
    }
  ],
  "stakeholders": {
    "institutions": [
      {"id": "land-grant", "name": "Grant office of the chosen Land", "side": "public-capital", "country": "DE", "units": [
        {"id": "grw-desk", "name": "Regional investment grant desk", "roles": [
          {"id": "grw-head", "role": "Head of the GRW desk (named once the Länder are known)", "priority": "P1", "reach": "Grant office of the chosen Land", "status": "to_approach", "cite": ["w1"]},
          {"id": "land-min", "role": "Land economy ministry, industry unit", "priority": "P2", "reach": "Named once the Länder are known", "status": "to_approach", "cite": ["judgement"]}
        ]}
      ]},
      {"id": "kfw", "name": "KfW, through your house bank", "side": "public-capital", "country": "DE", "units": [
        {"id": "kfw-dom", "name": "Domestic promotional business", "roles": [
          {"id": "rm", "role": "Your house bank's relationship manager", "priority": "P1", "reach": "The bank files the KfW application", "status": "to_approach", "cite": ["w8"]},
          {"id": "kehr", "role": "Melanie Kehr, KfW board member for domestic promotion, as of 2026-11-18 (escalation only)", "priority": "P2", "reach": "Only with a warm introduction", "status": "to_approach", "cite": ["c40"]}
        ]}
      ]},
      {"id": "bmwe", "name": "Federal Ministry for Economic Affairs and Energy", "side": "political", "country": "DE", "units": [
        {"id": "bmwe-ivb4", "name": "Unit IV B 4: Raw Materials Fund", "roles": [
          {"id": "kern", "role": "Dr. Kern, head of unit, as of 2026-11-18 (chart layout)", "priority": "P1", "reach": "Ministry switchboard; for plant two", "status": "to_approach", "cite": ["c37"]},
          {"id": "koehler", "role": "Dr. Koehler, head of sub-department IV B, as of 2026-11-18 (chart layout)", "priority": "P2", "reach": "Escalation above the unit", "status": "to_approach", "cite": ["c34"]}
        ]}
      ]},
      {"id": "ec", "name": "European Commission, DG GROW", "side": "political", "country": "EU", "units": [
        {"id": "grow-i4", "name": "Critical Raw Materials Centre", "roles": [
          {"id": "ivanica", "role": "Madalina Ivanica, head of unit, as of 2026-11-23", "priority": "P1", "reach": "Before the next strategic-project cut-off", "status": "to_approach", "cite": ["c53"]},
          {"id": "canton", "role": "Joan Canton, head of raw materials policy unit, as of 2026-11-23", "priority": "P2", "reach": "Policy side of the same directorate", "status": "to_approach", "cite": ["c52"]}
        ]}
      ]},
      {"id": "sea", "name": "Swedish Energy Agency", "side": "public-capital", "country": "SE", "units": [
        {"id": "sea-batt", "name": "Battery research programme", "roles": [
          {"id": "sea-officer", "role": "Your existing programme officer (no holder published)", "priority": "P1", "reach": "Your existing contact", "status": "engaged", "cite": ["w6"]}
        ]}
      ]}
    ]
  },
  "process_maps": [
    {
      "id": "grw-process",
      "title": "How the regional grant is won",
      "explains": "The order that keeps the grant possible: subsidiary, site, filing, then orders.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "client", "name": "Your German subsidiary", "side": "market"},
        {"id": "land", "name": "Grant office of the chosen Land", "side": "public-capital"}
      ],
      "steps": [
        {"id": "inc", "label": "Incorporate the German subsidiary", "kind": "step", "actor": "client", "timing": "months 0-2", "cite": ["judgement"], "gates": [{"label": "The applicant is the business that will run the plant", "cite": ["unverified"]}]},
        {"id": "site", "label": "Choose the site", "kind": "decision", "actor": "client", "timing": "by month 3", "cite": ["judgement"], "gates": [{"label": "Aid tier of the exact address known", "cite": ["w1"]}, {"label": "Group SME test run", "cite": ["w7"]}]},
        {"id": "file", "label": "File the GRW application with the Land", "kind": "document", "actor": "client", "timing": "months 3-4", "cite": ["w1"], "gates": [{"label": "Filed before work on the project begins", "cite": ["w1"]}, {"label": "Commercial company", "cite": ["w1"]}]},
        {"id": "orders", "label": "Place equipment orders", "kind": "step", "actor": "client", "timing": "month 6", "cite": ["judgement"], "gates": [{"label": "Only after filing; confirm what counts as starting work", "cite": ["unverified"]}]},
        {"id": "decide", "label": "Land decides the grant", "kind": "decision", "actor": "land", "timing": "unpublished", "cite": ["unverified"]}
      ],
      "flow": [{"from": "inc", "to": "file"}, {"from": "site", "to": "file"}, {"from": "file", "to": "orders"}, {"from": "file", "to": "decide"}],
      "leverage": [
        {"id": "permit-offer", "at": "site", "kind": "door_opener", "label": "The Land that offered a fast-track permit", "why": "It wants the plant; ask its grant office to run on the same schedule", "how": "Request in writing through the offering body", "side": "political", "cite": ["judgement"]},
        {"id": "loi", "at": "file", "kind": "pressure_point", "label": "Cell maker's letter of intent", "why": "Shows demand for the output", "how": "Attach to the application", "side": "market", "cite": ["judgement"]}
      ],
      "cite": ["w1"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 20000000, "label": "First commercial plant, eastern Germany"},
    "instruments": [
      {"id": "grw", "name": "Regional investment grant (GRW)", "type": "grant", "amount": 2000000, "amount_max": 5000000, "terms": "Carries plant capex; cheapest money, non-repayable; 10-25% by tier and size", "status": "probe", "cite": ["w1"]},
      {"id": "promo-loan", "name": "KfW ERP loan via house bank", "type": "loan", "terms": "Carries the debt share of capex; cheaper than equity; the bank carries the risk unless secured", "status": "probe", "cite": ["w8", "judgement"]},
      {"id": "series-b", "name": "Series B (no lead yet)", "type": "equity", "amount": 25000000, "terms": "Carries the plant's own share and ramp-up; dearest money", "status": "in_progress", "cite": ["judgement"]},
      {"id": "equity-raised", "name": "Equity raised to date", "type": "equity", "amount": 9000000, "terms": "Carries pilot and preparation", "status": "secured", "cite": ["judgement"]},
      {"id": "se-rd", "name": "Swedish Energy Agency R&D grant (next round)", "type": "grant", "terms": "Carries scale-up engineering in Sweden, not plant capex", "status": "planned", "cite": ["w6"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "lead", "label": "Plant and grant timing", "steps": [
        {"id": "gmbh", "label": "Set up the German subsidiary", "start": 0, "end": 2, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "housebank", "label": "Choose a German house bank; open KfW loan talks", "start": 0, "end": 2, "owner": "client", "status": "planned", "cite": ["w8"]},
        {"id": "site-compare", "label": "Compare both sites: grant tier, bank lending, permit timing", "start": 1, "end": 3, "owner": "us", "status": "planned", "cite": ["judgement"]},
        {"id": "offer-writing", "label": "Fast-track permit offer in writing", "start": 0, "end": 2, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "site", "label": "Choose the site", "start": 3, "milestone": true, "owner": "client", "status": "planned", "depends_on": ["site-compare", "offer-writing"], "cite": ["judgement"]},
        {"id": "grw-file", "label": "File GRW and KfW applications", "start": 3, "end": 4, "owner": "client", "status": "planned", "depends_on": ["gmbh", "site", "housebank"], "cite": ["w1", "w8"]},
        {"id": "no-commit", "label": "Not yet: no orders or binding commitments before filing", "start": 0, "end": 4, "owner": "client", "status": "blocked", "cite": ["w1"]},
        {"id": "orders", "label": "Equipment orders", "start": 6, "milestone": true, "owner": "client", "status": "planned", "depends_on": ["grw-file"], "cite": ["judgement"]},
        {"id": "seriesb", "label": "Series B close", "start": 6, "milestone": true, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "build", "label": "Construction start", "start": 9, "milestone": true, "owner": "client", "status": "planned", "depends_on": ["orders"], "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-crma", "label": "Next CRMA strategic-project cut-off", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["w3"]},
        {"id": "w-sea-call", "label": "Next Swedish Energy Agency battery call", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["w6"]},
        {"id": "w-if", "label": "Next Innovation Fund call: recycling in scope?", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-rohstoff", "label": "Raw Materials Fund ticket size, for plant two", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["w2"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "start-of-work", "kind": "deal_breaker", "severity": "high", "title": "An equipment order before filing can void the grant and the KfW loan", "fix": "File before month 6; confirm with the grant office what counts as starting work", "cite": ["w1", "w8"]},
    {"id": "sme-status", "kind": "flag", "severity": "medium", "title": "SME status counts the group", "fix": "Run the EU SME test on group figures now", "cite": ["w7"]},
    {"id": "new-entity-risk", "kind": "flag", "severity": "medium", "title": "New subsidiary lacks two annual accounts for KfW's risk-sharing variant", "fix": "Expect security or a guarantee; probe the Land guarantee bank", "cite": ["w8"]},
    {"id": "site-on-permit", "kind": "flag", "severity": "medium", "title": "Choosing the site on the permit offer alone", "fix": "Compare the full package; let the other Land match", "cite": ["judgement"]},
    {"id": "cumulation", "kind": "flag", "severity": "low", "title": "Swedish and German aid on the same cost", "fix": "Keep them on separate costs", "cite": ["judgement"]},
    {"id": "regina-permits", "kind": "flag", "severity": "medium", "title": "Permitting, EU battery recycling rules, fast-track permit's legal reach", "fix": "Handed to Regina", "cite": ["judgement"]}
  ],
  "networks": [
    {
      "id": "rohstoff-net",
      "title": "Who moves the Raw Materials Fund",
      "explains": "KfW runs the fund; the federal government decides; the economy minister chairs KfW's supervisory board.",
      "nodes": [
        {"id": "bmwe", "label": "Federal Ministry for Economic Affairs and Energy", "kind": "ministry", "cite": ["c12"]},
        {"id": "kfw", "label": "KfW", "kind": "bank", "cite": ["w2"]},
        {"id": "kfw-vr", "label": "KfW Board of Supervisory Directors", "kind": "committee", "cite": ["c45"]},
        {"id": "reiche", "label": "Katherina Reiche, economy minister", "kind": "person", "role": "Chairs KfW's supervisory board", "cite": ["c45"]},
        {"id": "kern", "label": "Dr. Kern, Unit IV B 4", "kind": "person", "role": "Head, Raw Materials Fund unit", "cite": ["c37"]}
      ],
      "edges": [
        {"from": "reiche", "to": "kfw-vr", "kind": "sits_on", "label": "chair", "cite": ["c45"]},
        {"from": "kfw-vr", "to": "kfw", "kind": "oversees", "cite": ["c45"]},
        {"from": "bmwe", "to": "kfw", "kind": "funds", "label": "final decision on fund investments", "cite": ["w2"]},
        {"from": "kern", "to": "bmwe", "kind": "member_of", "cite": ["c37"]}
      ],
      "cite": ["w2", "c45"]
    }
  ]
}
```
