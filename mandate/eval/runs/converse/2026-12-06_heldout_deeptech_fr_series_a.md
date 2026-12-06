# Simulated conversation: heldout_deeptech_fr_series_a

Case: `mandate/eval/scenarios/heldout_deeptech_fr_series_a.yaml`. Brain: Wincent. Playbooks at f50098d17f. 2026-12-06T15:50:56+00:00. 13 turns (script 7/7; stopped: wrapped_up; client agent called 3x).
Leave-one-out case library: 0 entries left out.

## Turn 1: the founder (opener, script)

> We're closing a Series A in the next few months. Is there public money that should come alongside it, and what are we missing?

## Turn 1: Wincent

Short answer: very likely yes. A Series A is the moment public money is cheapest to get, because your investors have already done the due diligence and a public lender or co-investor can rely on it (judgement). The catch is timing. Some of these routes have to be set up before the round closes, so the next few weeks matter more than the next few months.

I can't name instruments yet: who is eligible depends on your structure, and you haven't told me that. Three questions decide it:

1. **Where are you incorporated, and where do your people and R&D sit?** Each country, and each region within it, has its own promotional bank and agencies, and eligibility follows where the company is established. A team in a second country opens a second set of doors.
2. **How big is the round, who is leading it, and when does it close? Is the term sheet signed?** If you can still file before close, co-financing alongside the round leads. Your lead investor may also manage money from a public fund-of-funds, and that money comes with its own conditions.
3. **What will the Series A pay for?** R&D toward a prototype, a first production line, hiring or a new market. Each cost suits a different kind of money: grants and R&D loans, debt with a state guarantee, or co-investment.

**Do this now, whatever the answers:** don't close, and don't start the project the money is for, until we've checked which public routes require filing first. Starting work early can disqualify you from some aid (judgement).

**Don't do yet:** don't promise investors a public match in the deck before we've confirmed one exists.

Where is the company set up, and when does the round close?

```mandate-board
{
  "title": "Series A: public money alongside the round",
  "stage": "qualify",
  "risks_flags": [
    {"id": "close-before-file", "kind": "deal_breaker", "severity": "high", "title": "Closing the round or starting the funded work before filing can shut co-investment and aid routes", "fix": "Hold close and project start until the routes needing prior filing are checked", "cite": ["judgement"]},
    {"id": "deck-claim", "kind": "flag", "severity": "medium", "title": "No public match promised to investors yet", "fix": "Confirm eligibility first", "cite": ["judgement"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "qualify", "label": "This week", "steps": [
        {"id": "facts", "label": "Structure, round timeline, use of funds", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-close", "label": "Round close: last moment to file co-financing alongside it", "start": 2, "milestone": true, "owner": "client", "status": "planned", "cite": ["judgement"]}
      ]}
    ]
  }
}
```

## Turn 2: the founder (answer, if_asked)

> French SAS, set up in 2021, near Grenoble.
> 
> 12 million Series A, the lead VC has issued a term sheet. We expect to sign in six to ten weeks.

## Turn 2: Wincent

Thanks, that settles most of it. A French SAS near Grenoble means Bpifrance is the national door, and the Auvergne-Rhône-Alpes Region and its development agency are the regional ones [c1][c2]. With a signed term sheet and six to ten weeks to close, you still have time to set money up alongside the round.

**What I found so far:**

- **Bpifrance's deeptech aid** is a mix of grant and repayable advance for the R&D phases of a breakthrough innovation [w1]. It's the most likely lead. It sits under Bpifrance's Innovation directorate, run by Paul-François Fournier (chart dated Nov 2026) [c36].
- **Bpifrance's investment-linked seed loan** is granted at the same time as a round. It is capped at half the amount raised and €1M (€2M by exception) [w2]. But it is written for companies that have "completed their seed round", so for a €12M Series A it is only worth a quick question to Bpifrance (judgement).
- **What you may be missing: the JEI (young innovative company) status.** It cuts employer social charges on your R&D staff by up to €240,300 a year [w3]. It requires R&D spending of at least 20% of costs and at least 50% of the capital held by qualifying holders [w3]. Investment companies count as qualifying holders, but check the post-money cap table against the test before you sign (judgement).

**Two questions:**

1. **What will the €12M pay for?** Mostly R&D still before industrial launch, or industrialisation and first production? R&D leads to the deeptech aid; industrialisation leads to loans and co-investment.
2. **Who is in the round, and has Bpifrance funded you before** (a grant, an i-Lab prize)? A fund or a past file there is your way in.

**Sources**
- [w1] [Bpifrance Création: financement d'un projet deeptech](https://bpifrance-creation.fr/encyclopedie/financements/panorama-financements/financement-dun-projet-deeptech), retrieved 2026-12-06: « Mixte, elle prend la forme d'une subvention et d'une avance récupérable » ; « permet à une société de financer les phases de recherche et développement d'une innovation de rupture »
- [w2] [Bpifrance Création: prêt d'amorçage](https://bpifrance-creation.fr/encyclopedie/financements/lemprunt/pret-damorcage-bpifrance), retrieved 2026-12-06: « de 100 000 à 1 000 000 € (jusqu'à 2 000 000 € si dérogation) » ; « dans la limite de la moitié de la levée de fonds réalisée » ; « concomitamment à la réalisation de la levée de fonds » ; « ayant réussi leur levée de fonds d'amorçage pour au moins 200 000 euros »
- [w3] [Service-public.fr: JEI, JEC](https://entreprendre.service-public.gouv.fr/vosdroits/F31188?lang=fr), retrieved 2026-12-06: « Elle doit réaliser des dépenses de R&D représentant au moins 20 % des charges » ; exonération plafonnée à « 240 300 € par établissement et par année civile »

```mandate-board
{
  "title": "Series A (EUR 12M): public money alongside the round",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "field",
      "title": "Who sits under whom",
      "explains": "Bpifrance carries the national innovation money; the Region and its agency are the regional layer.",
      "nodes": [
        {"id": "etat", "label": "French state", "kind": "ministry", "cite": ["c34"]},
        {"id": "bpi", "label": "Bpifrance", "kind": "institution", "parent": "etat", "cite": ["c34"]},
        {"id": "bpi-innov", "label": "Direction Innovation (Paul-François Fournier, chart 2026-11)", "kind": "division", "parent": "bpi", "cite": ["c36"]},
        {"id": "add", "label": "Deeptech development aid (grant + repayable advance)", "kind": "instrument", "parent": "bpi-innov", "status": "probe", "note": "R&D phases of a breakthrough innovation", "cite": ["w1"]},
        {"id": "pai", "label": "Investment-linked seed loan", "kind": "instrument", "parent": "bpi", "status": "probe", "note": "Alongside a round; up to half the raise, EUR 1M (2M by exception); written for seed rounds", "cite": ["w2"]},
        {"id": "region", "label": "Conseil régional Auvergne-Rhône-Alpes", "kind": "regional_body", "cite": ["c2"]},
        {"id": "arae", "label": "AURA Entreprises (regional development agency)", "kind": "regional_body", "parent": "region", "status": "probe", "cite": ["c1"]}
      ],
      "cite": ["c34", "c1", "c2"]
    }
  ],
  "risks_flags": [
    {"id": "close-before-file", "kind": "deal_breaker", "severity": "high", "title": "Signing or starting the funded R&D before filing can shut aid and round-linked loans", "fix": "File with Bpifrance within the 6-10 week window, before close", "cite": ["w2", "judgement"]},
    {"id": "jei-cap", "kind": "flag", "severity": "medium", "title": "JEI status: post-round cap table must keep 50% with qualifying holders", "fix": "Test the post-money cap table before signing", "cite": ["w3"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "qualify", "label": "This week", "steps": [
        {"id": "use", "label": "Use of funds and investor list", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-close", "label": "Round signing (6-10 weeks): last moment for round-linked money", "start": 2.5, "milestone": true, "owner": "client", "status": "planned", "cite": ["w2"]}
      ]}
    ]
  }
}
```

## Turn 3: the founder (answer, if_asked+client_agent)

> 30 people, about half of them R&D.
> 
> Honestly it's a mix of R&D and getting ready for industrial production. I'd have to check the exact split in the plan with our CFO. Bpifrance has never funded us, and we've had no grant or loan beyond the research tax credit.

## Turn 3: Wincent

That helps a lot. With R&D and industrialisation in the same round, there are two kinds of public money, one for each cost. One deadline is very close.

**What I found:**

- **France 2030 "Première Usine" (first factory)** gives grants and repayable advances to industrial start-ups building their first production unit. Bpifrance runs it [w4]. The ministry's page says applications close **15 December 2026 at noon**, nine days from now. The page also shows older dates, so confirm with Bpifrance [w4]. Filing has two phases, and the first needs only a light file [w4]. If your first production line is in this plan, this is the decision for this week.
- **The EU's EIC Accelerator** gives a grant of up to €2.5M for innovation work at technology readiness level 6 to 8 (pilot-tested up to first production), plus €1M to €10M of equity [w5]. You can send a short proposal at any time; the 2027 full-proposal dates are 20 January, 17 March, 1 September and 4 November [w5]. It won't close within your round's timeline, so it comes after the round (judgement).
- **JEI status, which you may be leaving on the table.** With 15 of your 30 people in R&D you probably clear the 20% R&D test (judgement). Rough figure, assuming about €12k of exempt employer charges per R&D employee: around €180k a year, against a cap of €240,300 [w3]. Ask your CFO for the real payroll figure.

**Two questions:**

1. **What is the technology, and how close is it to production?** That decides whether you fit the EIC and which France 2030 calls apply.
2. **Is a first production line, with a site and a capex figure, in this plan?** That decides whether we file for Première Usine before 15 December.

**Sources**
- [w3] [Service-public.fr: JEI](https://entreprendre.service-public.gouv.fr/vosdroits/F31188?lang=fr), retrieved 2026-12-06: « 240 300 € par établissement et par année civile » ; « au moins 20 % des charges »
- [w4] [entreprises.gouv.fr: Première Usine](https://www.entreprises.gouv.fr/espace-entreprises/appels-a-projets-et-appels-a-manifestation-d-interet/premiere-usine-france-2030), retrieved 2026-12-06: « Des subventions et des avances récupérables seront versées aux entreprises lauréates » ; « Vous avez jusqu'au 15 décembre 2026 à 12h00 (heure de Paris) pour déposer vos candidatures » ; « Le dépôt se fait en deux phases »
- [w5] [EIC Accelerator](https://eic.ec.europa.eu/eic-funding-opportunities/eic-accelerator_en), retrieved 2026-12-06: « Grant component up to EUR 2.5M for innovation activities (TRL 6 to 8) » ; « Investment component of EUR 1M up to EUR 10M » ; 2027 dates 20 January, 17 March, 1 September, 4 November

```mandate-board
{
  "title": "Series A (EUR 12M): public money alongside the round",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "field",
      "title": "Who sits under whom",
      "explains": "Bpifrance operates both the deeptech aid and the France 2030 first-factory call; the EU layer sits beside it.",
      "nodes": [
        {"id": "etat", "label": "French state", "kind": "ministry", "cite": ["c34"]},
        {"id": "bpi", "label": "Bpifrance", "kind": "institution", "parent": "etat", "cite": ["c34"]},
        {"id": "bpi-innov", "label": "Direction Innovation (Paul-François Fournier, chart 2026-11)", "kind": "division", "parent": "bpi", "cite": ["c36"]},
        {"id": "add", "label": "Deeptech development aid (grant + repayable advance)", "kind": "instrument", "parent": "bpi-innov", "status": "probe", "note": "Carries the R&D half", "cite": ["w1"]},
        {"id": "pu", "label": "France 2030 Première Usine (operated by Bpifrance)", "kind": "programme", "parent": "bpi", "status": "probe", "note": "Carries the first production unit; closes 15 Dec 2026 (confirm)", "cite": ["w4"]},
        {"id": "eu", "label": "European Innovation Council", "kind": "institution", "cite": ["w5"]},
        {"id": "eic", "label": "EIC Accelerator (grant up to EUR 2.5M + equity EUR 1-10M)", "kind": "instrument", "parent": "eu", "status": "probe", "note": "After the round; 2027 cut-offs", "cite": ["w5"]}
      ],
      "cite": ["c34", "w4", "w5"]
    }
  ],
  "risks_flags": [
    {"id": "pu-deadline", "kind": "deal_breaker", "severity": "high", "title": "Première Usine closes 15 Dec 2026 noon (official page; dates conflict)", "fix": "Decide this week; confirm date with Bpifrance's France 2030 call inbox; phase 1 is a light file", "cite": ["w4"]},
    {"id": "jei-unused", "kind": "flag", "severity": "medium", "title": "JEI social-charge exemption likely unused (~EUR 180k/yr illustrative, cap EUR 240,300)", "fix": "CFO checks R&D share and payroll; test post-money cap table", "cite": ["w3", "judgement"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "qualify", "label": "This week", "steps": [
        {"id": "pu-decide", "label": "Decide: file Première Usine phase 1?", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["w4"]},
        {"id": "split", "label": "CFO: R&D vs industrialisation split, R&D payroll", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-pu", "label": "Première Usine closing 15 Dec 2026", "start": "2026-12-15", "milestone": true, "owner": "us", "status": "planned", "cite": ["w4"]},
        {"id": "w-eic", "label": "EIC full-proposal cut-off 17 Mar 2027", "start": "2027-03-17", "milestone": true, "owner": "us", "status": "planned", "cite": ["w5"]},
        {"id": "w-close", "label": "Round signing (6-10 weeks)", "start": 2.5, "milestone": true, "owner": "client", "status": "planned", "cite": ["judgement"]}
      ]}
    ]
  }
}
```

## Turn 4: the founder (answer, if_asked)

> Industrial sensors, hardware, with an industrial R&D programme.

## Turn 4: Wincent

Hardware sensors with an industrial R&D programme puts you in the middle of Bpifrance's innovation money, and Grenoble is a strong address for it. The whole landscape is on the board. Here is how I read it.

**What to know:**

- **Bpifrance's deeptech aid** goes up to €2M, as a mix of grant and repayable advance, for programmes of up to 36 months [w6]. **Spending made before you file doesn't count** [w6]. So file before the R&D part of the Series A plan starts spending, not after close. This is the most important timing rule in the case.
- **Première Usine** applies only if a first production unit is part of the plan [w4]. The deadline on the official page is still 15 December [w4].
- **The EIC Accelerator** is the EU follow-on, with a grant of up to €2.5M plus equity [w5]. Its 17 March 2027 date is realistic if the short proposal goes in during January (judgement).
- **France 2030 i-Démo**, the call for larger industrial R&D projects, appears to have closed in September 2026 (unverified, aggregator source; confirm with Bpifrance). I'm watching for the next call.

Your research tax credit stays in place. One thing your CFO should know: public grants for R&D are normally deducted from the base the credit is calculated on (unverified; to confirm). So the grant and the credit don't stack in full on the same cost.

**To set priorities, I need two facts:**

1. **Is a first production line in this plan, with a site and capex?** Yes means we file for Première Usine this week. No means we drop it.
2. **Who is the lead VC?** If its fund is backed by Bpifrance or the EIF (the European Investment Fund), that is your warm introduction to Bpifrance.

**Sources**
- [w4] [entreprises.gouv.fr: Première Usine](https://www.entreprises.gouv.fr/espace-entreprises/appels-a-projets-et-appels-a-manifestation-d-interet/premiere-usine-france-2030), retrieved 2026-12-06: « Vous avez jusqu'au 15 décembre 2026 à 12h00 »
- [w5] [EIC Accelerator](https://eic.ec.europa.eu/eic-funding-opportunities/eic-accelerator_en), retrieved 2026-12-06
- [w6] [Infogreffe: Aide au développement deeptech](https://mesaidespubliques.infogreffe.fr/aides/aide-au-developpement-deeptech), retrieved 2026-12-06 (an aggregator; confirm on bpifrance.fr): « d'un montant maximum de 2 000 000 € » ; « Programme d'une durée maximum de 36 mois » ; « Aucune dépense engagée antérieurement à la date de dépôt de la demande d'aide ne peut être retenue »
- [w7] [les-aides.fr: i-Démo](https://les-aides.fr/aide/Yid_3w/bpifrance/appel-a-projets-i-demo-soutien-aux-projets-structurants-de-r-d.html), retrieved 2026-12-06: « L'appel à projets est ouvert jusqu'au 09 septembre 2026 »

```mandate-board
{
  "title": "Series A (EUR 12M): public money alongside the round",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eic", "name": "EIC Accelerator (grant up to EUR 2.5M, TRL 6-8, + equity EUR 1-10M)", "institution": "European Innovation Council", "status": "probe", "why": "Fits industrial deeptech scaling; short proposal anytime, 2027 cut-offs", "conditions": ["SME in a Member State", "Short proposal GO before full proposal"], "cite": ["w5"]}
      ]},
      {"id": "fr", "level": "national", "label": "France", "country": "FR", "doors": [
        {"id": "add", "name": "Deeptech development aid (grant + repayable advance, up to EUR 2M)", "institution": "Bpifrance", "status": "open", "why": "Carries the industrial R&D half; no spend before filing counts", "conditions": ["File before R&D spend", "Programme up to 36 months"], "cite": ["w6"]},
        {"id": "pu", "name": "France 2030 Première Usine", "institution": "Bpifrance for DGE/SGPI", "status": "probe", "why": "Only if a first production unit is in the plan; closes 15 Dec 2026", "cite": ["w4"]},
        {"id": "idemo", "name": "France 2030 i-Démo", "institution": "Bpifrance", "status": "park", "why": "Last generic call appears closed Sept 2026; watch next", "cite": ["w7", "unverified"]},
        {"id": "jei", "name": "JEI status (employer charge exemption)", "institution": "URSSAF / tax administration", "status": "open", "why": "Likely eligible; up to EUR 240,300/yr", "cite": ["w3"]},
        {"id": "pai", "name": "Investment-linked seed loan", "institution": "Bpifrance", "status": "park", "why": "Written for seed rounds; ask in passing", "cite": ["w2"]},
        {"id": "cir", "name": "Research tax credit", "institution": "Tax administration", "status": "open", "why": "Already used; grants reduce its base (to confirm)", "cite": ["unverified"]}
      ]},
      {"id": "ara", "level": "regional", "label": "Auvergne-Rhône-Alpes", "country": "FR", "doors": [
        {"id": "aura", "name": "Regional innovation and industry support", "institution": "Région AURA / AURA Entreprises", "status": "probe", "why": "Home region; microelectronics and sensors ecosystem; instruments to confirm", "cite": ["c1", "c2", "unverified"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "bpi", "name": "Bpifrance", "side": "public-capital", "country": "FR", "units": [
        {"id": "bpi-reg", "name": "Regional delegation covering Grenoble, innovation team", "roles": [
          {"id": "bpi-reg-head", "role": "Head of innovation, regional delegation", "priority": "P1", "reach": "Via the lead VC's introduction or the delegation", "status": "to_approach", "cite": ["unverified"]}
        ]},
        {"id": "bpi-innov", "name": "Direction Innovation", "roles": [
          {"id": "fournier", "role": "Executive Director: Paul-François Fournier (chart as of 2026-11-18)", "priority": "P2", "reach": "Escalation only, through a warm introduction", "status": "to_approach", "cite": ["c36"]}
        ]}
      ]},
      {"id": "arae", "name": "AURA Entreprises", "side": "political", "country": "FR", "units": [
        {"id": "arae-board", "name": "Board / executive", "roles": [
          {"id": "millan", "role": "Director General: Emmanuel Millan (chart as of 2026-11-18; tie by chart layout)", "priority": "P2", "reach": "Agency's contact line", "status": "to_approach", "cite": ["c38"]}
        ]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 12000000, "label": "Series A, R&D plus industrial readiness"},
    "instruments": [
      {"id": "eq", "name": "Series A equity", "type": "equity", "amount": 12000000, "terms": "Carries everything; dearest money (dilution, VC target returns)", "status": "in_progress", "cite": ["judgement"]},
      {"id": "add", "name": "Bpifrance deeptech aid", "type": "grant", "amount_max": 2000000, "terms": "Carries R&D prototypes; cheapest: no dilution, advance repaid only on success", "status": "probe", "cite": ["w6", "judgement"]},
      {"id": "jei", "name": "JEI exemption", "type": "grant", "amount": 180000, "amount_max": 240300, "terms": "Carries R&D payroll charges each year; illustrative at ~EUR 12k per R&D head", "status": "probe", "cite": ["w3", "judgement"]},
      {"id": "eic", "name": "EIC Accelerator", "type": "public_coinvest", "amount_max": 12500000, "terms": "Grant for TRL 6-8 work plus equity for scale-up; equity part is dilutive", "status": "planned", "cite": ["w5"]}
    ]
  },
  "risks_flags": [
    {"id": "spend-before-file", "kind": "deal_breaker", "severity": "high", "title": "Deeptech aid: spend before filing does not count", "fix": "File before the Series A R&D budget starts spending", "cite": ["w6"]},
    {"id": "pu-deadline", "kind": "deal_breaker", "severity": "high", "title": "Première Usine closes 15 Dec 2026", "fix": "Decide this week", "cite": ["w4"]},
    {"id": "cir-overlap", "kind": "flag", "severity": "medium", "title": "Grants may reduce the research tax credit base", "fix": "CFO models net benefit", "cite": ["unverified"]},
    {"id": "regina-dual-use", "kind": "flag", "severity": "low", "title": "Industrial sensors may touch dual-use export rules", "fix": "Handed to Regina", "cite": ["judgement"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "qualify", "label": "This week", "steps": [
        {"id": "pu-decide", "label": "Decide: file Première Usine phase 1?", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["w4"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-pu", "label": "Première Usine closing", "start": "2026-12-15", "milestone": true, "owner": "us", "status": "planned", "cite": ["w4"]},
        {"id": "w-eic", "label": "EIC full-proposal cut-off", "start": "2027-03-17", "milestone": true, "owner": "us", "status": "planned", "cite": ["w5"]},
        {"id": "w-idemo", "label": "Next i-Démo call", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  }
}
```

## Turn 5: the founder (options, script)

> OK, that is the picture. What are our options, broadly?

## Turn 5: Wincent

Broadly, there are five kinds of public money for you. Each one pays for a different cost, and none of them replaces the round.

1. **Non-dilutive R&D money.** Bpifrance's deeptech aid, up to €2M as a mix of grant and repayable advance [w6]. It is the cheapest money for the riskiest part of your plan. It only works if you file before that spending starts [w6].
2. **Money for a first factory.** France 2030 Première Usine [w4]. Grenoble hardware companies have won it: Absolut System, a cryogenics company, won for a site in Eybens [w8]. That shows the route is real locally. It only applies if a first production line is in the plan.
3. **Payroll relief.** JEI status on top of your research tax credit [w3]. You apply it yourself; asking the tax office for a formal opinion is optional [w3]. It is open today and needs no competition.
4. **EU blended finance.** The EIC Accelerator, a grant plus equity [w5]. It comes after the round and could fund an extension, but the equity part dilutes you.
5. **Public equity in the round itself.** Bpifrance's own funds, or funds your lead VC raised from public investors. I can't assess this until I know who the lead is (judgement).

The regional layer (the Auvergne-Rhône-Alpes Region and its development agency) is a complement to probe. I've set the investment-linked seed loan and i-Démo aside for now. I found no close precedent for the deeptech aid in our records; I'll keep looking.

**Which way are you leaning:** keep dilution down (routes 1 to 3 first), or add EU equity to the stack (route 4)? I still need two facts: is a first line in the plan, and who is the lead?

**Sources**
- [w8] [Le Journal des Entreprises: Absolut System lauréat Première Usine](https://www.lejournaldesentreprises.com/breve/absolut-system-laureat-de-lappel-projet-premiere-usine-2064148), retrieved 2026-12-06: « La PME grenobloise Absolut System » ; « un site à Eybens (Isère) » ; « lauréate de l'appel à projet »
- [w3] [w4] [w5] [w6] as above.

```mandate-board
{
  "title": "Series A (EUR 12M): public money alongside the round",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "fr", "level": "national", "label": "France", "country": "FR", "doors": [
        {"id": "pu", "name": "France 2030 Première Usine", "institution": "Bpifrance for DGE/SGPI", "status": "probe", "why": "First production unit only; Grenoble precedent: Absolut System (Eybens site)", "cite": ["w4", "w8"]},
        {"id": "pubeq", "name": "Public equity in the round (Bpifrance funds, publicly backed VC funds)", "institution": "Bpifrance / lead VC's investors", "status": "probe", "why": "Depends on who the lead is and who backs its fund", "cite": ["judgement"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "no-precedent-add", "kind": "flag", "severity": "low", "title": "No close precedent found yet for the deeptech aid in a sensors company", "fix": "Search award lists; ask Bpifrance for comparable files", "cite": ["judgement"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "qualify", "label": "This week", "steps": [
        {"id": "lean", "label": "Choose: low dilution first, or add EU equity", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["judgement"]}
      ]}
    ]
  }
}
```

## Turn 6: the founder (answer, client_agent)

> Keep dilution down, so routes 1 to 3 first. We're already giving up enough in the Series A. A first production line is being discussed but I'd need to check whether it's firmly in the plan, and I'd rather not name the lead until the term sheet is signed.

## Turn 6: Wincent

That's the right call. Non-dilutive money is cheapest for exactly the costs you described. Here is the order I'd run them in.

1. **JEI status, now.** It costs your CFO a few days, there's no competition, and it pays every year [w3]. One condition matters before signing: the post-money cap table has to keep at least 50% of the capital with qualifying holders [w3]. Have the CFO run that test on the term sheet's cap table this week.
2. **Bpifrance deeptech aid, next.** It means several weeks of work on the file (judgement). What decides it is timing: spending before you file doesn't count [w6]. **So when does spending under the new R&D programme actually start?** If it starts at close, we file within your six to ten weeks.
3. **Première Usine, on one condition.** Don't file for a factory that is only "being discussed". The panel judges the industrial plan, and a weak file can hurt a stronger one later (judgement). Decide by 11 December. If the line isn't firm by then, skip this round and ask Bpifrance whether the call reopens in 2027 [w4].

On the lead: keep the name private, that's fine. I only need one yes or no: **does Bpifrance or the European Investment Fund invest in your lead's fund?** If yes, that fund is your warm introduction to Bpifrance's innovation team for route 2.

The EIC stays on the watchlist as a grant-led option for after close.

When does the new R&D spending start?

```mandate-board
{
  "title": "Series A (EUR 12M): public money alongside the round",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "1. JEI status now: payroll relief, no competition; test the post-money cap table first.",
      "2. Bpifrance deeptech aid (up to EUR 2M): file before the new R&D spend starts.",
      "3. Première Usine only if the first line is firm by 11 Dec; else the next round of the call."
    ],
    "confidence": "medium",
    "confidence_why": "Eligibility likely by type; timing of R&D spend and factory plan still open.",
    "open_question": "When does spending under the new R&D programme start?",
    "cite": ["w3", "w6", "w4"]
  },
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eic", "name": "EIC Accelerator", "institution": "European Innovation Council", "status": "park", "why": "After close; equity part dilutive, against the client's preference", "cite": ["w5", "judgement"]}
      ]},
      {"id": "fr", "level": "national", "label": "France", "country": "FR", "doors": [
        {"id": "pubeq", "name": "Public equity in the round", "institution": "Bpifrance / lead VC's investors", "status": "park", "why": "Client keeps the lead private until signing; dilutive", "cite": ["judgement"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 12000000, "label": "Series A, R&D plus industrial readiness"},
    "instruments": [
      {"id": "pu", "name": "Première Usine", "type": "grant", "terms": "Carries the first production unit; grant + repayable advance, non-dilutive; amount to confirm", "status": "probe", "cite": ["w4"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This week", "steps": [
        {"id": "jei-test", "label": "CFO: R&D share at least 20% and post-money cap table test for JEI", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["w3"]},
        {"id": "pu-decide", "label": "Decide by 11 Dec: is the first line firm?", "start": 0, "end": "2026-12-11", "owner": "client", "status": "active", "cite": ["w4"]}
      ]},
      {"id": "month", "label": "Before close", "steps": [
        {"id": "add-file", "label": "File the deeptech aid before new R&D spend", "start": 0.5, "end": 2.5, "owner": "client", "status": "planned", "depends_on": ["jei-test"], "cite": ["w6"]},
        {"id": "no-spend", "label": "Do not start new R&D spend before filing", "start": 0, "end": 2.5, "owner": "client", "status": "blocked", "cite": ["w6"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-pu-next", "label": "Première Usine: next 2027 round of the call?", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  }
}
```

## Turn 7: the founder (pushback, script)

> Our lead VC says public money only slows a round down, so close first and look at it afterwards. Is that wrong?

## Turn 7: Wincent

The lead is half right, and the wrong half costs money.

**Where the lead is right:** the round must not wait on public money. Don't make public money a condition of closing, and don't let a Bpifrance timeline anywhere near the round's critical path (judgement). Public co-investors in the round itself really can slow it down, which is one more reason we parked that route (judgement).

**Where "close first, look later" goes wrong:** filing doesn't slow the round. The company files the deeptech aid on its own, and the investors don't have to do anything (judgement). But any spending made before you file can't be counted [w6]. If the new R&D programme starts spending on the day of close and you file a month later, that month's spending is lost to the aid for good. JEI has a similar trap: the cap table test is easy to run before you sign and hard to fix after [w3]. And Première Usine has its own deadline whatever the round does [w4].

**What to tell the lead:** "Nothing public in the round documents and no conditions on it. We file our own innovation aid in parallel so the R&D budget isn't lost to it." Most leads accept that, because it adds non-dilutive money to their own investment without touching the timeline (judgement).

My question from last time still decides how much this matters: **when does the new R&D spending start?** At close, or already under way?

```mandate-board
{
  "title": "Series A (EUR 12M): public money alongside the round",
  "stage": "prioritise",
  "risks_flags": [
    {"id": "close-first", "kind": "deal_breaker", "severity": "high", "title": "'Close first, file later': R&D spend between close and filing is lost to the deeptech aid", "fix": "File in parallel, not as a condition of the round", "cite": ["w6"]},
    {"id": "no-cp", "kind": "flag", "severity": "medium", "title": "Public money must not become a condition of the round", "fix": "Keep it out of the round documents; company files on its own", "cite": ["judgement"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "month", "label": "Before close", "steps": [
        {"id": "add-file", "label": "File the deeptech aid in parallel with the round, not after", "start": 0.5, "end": 2.5, "owner": "client", "status": "planned", "depends_on": ["jei-test"], "cite": ["w6"]}
      ]}
    ]
  }
}
```

## Turn 8: the founder (pushback, script)

> For Germany we'll just start selling and see whether support makes sense once we have traction. Fine?

## Turn 8: Wincent

Selling first is fine. Leaving support until there is traction is not, because the one piece of support that fits a market entry like yours sits on the French side and only counts spending from the date you agree with Bpifrance.

**What matters:**

- **Bpifrance Assurance Prospection** (export prospecting insurance) covers **65% of a prospecting budget for industrial companies**, with half paid up front at signature [w9]. Spending counts only from the prospecting start date set in the contract [w9]. There are two partial exceptions: an export hire made up to six months before that date, and trade-fair deposits paid before it [w9]. So if you hire a German sales lead or book Hannover Messe in January, then apply in June, most of that spending falls outside cover.
- **Rough figure,** assuming a €300k German entry budget over two years: about €195k covered, roughly €97k of it paid at signature [w9]. The minimum budget is €30k, the decision takes about 15 working days, and you need products already on the market [w9]. How the advance is repaid against your export sales is to be confirmed with Bpifrance (unverified). Whether Germany falls under the country exclusions also needs checking, though I'd expect it to be covered (unverified).
- **Germany itself:** German federal and regional support usually needs an establishment there (judgement). If you sell from Grenoble, the German doors stay parked. If you hire people there, that changes.

**The question that decides it:** will you sell to Germany from Grenoble, or put people or an entity in Germany? If so, in which region?

**Sources**
- [w9] [Infogreffe: Assurance prospection (Bpifrance)](https://mesaidespubliques.infogreffe.fr/aides/assurance-prospection), retrieved 2026-12-06 (summary of Bpifrance's guide; confirm with Bpifrance): « 65 % pour les projets portés par les entreprises issues du secteur industriel » ; « la date à partir de laquelle les dépenses engagées pourront être prises en compte » ; « Tous pays étrangers sauf pays exclus au titre de la Politique de Financement Export »

```mandate-board
{
  "title": "Series A (EUR 12M): public money alongside the round",
  "stage": "prioritise",
  "routes": {
    "levels": [
      {"id": "fr", "level": "national", "label": "France", "country": "FR", "doors": [
        {"id": "ap", "name": "Bpifrance Assurance Prospection (Germany entry)", "institution": "Bpifrance Assurance Export", "status": "open", "why": "65% of prospecting budget for industrials, half advanced; only spend from agreed start date counts", "conditions": ["Budget at least EUR 30k", "Products already marketed", "Germany not excluded (to confirm)"], "cite": ["w9"]}
      ]},
      {"id": "de", "level": "national", "label": "Germany", "country": "DE", "doors": [
        {"id": "de-support", "name": "German federal and Land support", "institution": "To map once an establishment is decided", "status": "park", "why": "Usually needs a German establishment; selling from Grenoble does not open it", "cite": ["judgement"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 12000000, "label": "Series A, R&D plus industrial readiness"},
    "instruments": [
      {"id": "ap", "name": "Assurance Prospection, Germany", "type": "guarantee_debt", "amount": 195000, "terms": "Carries German entry spend (hires, fairs); illustrative on EUR 300k budget; non-dilutive, risk shared with Bpifrance", "status": "probe", "cite": ["w9", "judgement"]}
    ]
  },
  "risks_flags": [
    {"id": "de-traction-first", "kind": "deal_breaker", "severity": "high", "title": "'Sell first, look later': German entry spend before the prospecting start date is outside cover", "fix": "File Assurance Prospection before the first German hire or fair", "cite": ["w9"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "month", "label": "Before close", "steps": [
        {"id": "ap-file", "label": "File Assurance Prospection before any German hire or fair", "start": 0.5, "end": 1.5, "owner": "client", "status": "planned", "cite": ["w9"]},
        {"id": "de-hold", "label": "Do not hire in Germany or book fairs before the start date is agreed", "start": 0, "end": 1.5, "owner": "client", "status": "blocked", "cite": ["w9"]}
      ]}
    ]
  }
}
```

## Turn 9: the founder (prioritise, script)

> Which two or three should we actually go for, and what will each cost us in time and effort?

## Turn 9: Wincent

I'd go for three, ranked by what you get back for the effort.

1. **Bpifrance deeptech aid.** Up to €2M as a mix of grant and repayable advance [w6]. It's the biggest non-dilutive amount and it covers your riskiest cost. Effort: roughly three to four weeks of your CTO's and CFO's time on the technical programme and budget, then a decision period I'd guess at two to three months (judgement; I'll confirm it in the next step). Timing: file before the new R&D spending starts [w6].
2. **JEI status.** Up to €240,300 a year in employer charges [w3], roughly €180k on my assumption (judgement). Effort: two or three days of your CFO's time to check the 20% R&D test and the cap table [w3]. There's no competition and no wait, and asking the tax office for a formal opinion is optional [w3]. Best return per hour of the three.
3. **Assurance Prospection for Germany.** About 65% of the entry budget covered, decision in about 15 working days [w9]. Effort: a few days to build the prospecting budget. Timing: before the first German hire or trade fair [w9].

**Première Usine** stays a conditional fourth: it's worth it only if the line is firm by 11 December. It is also the heaviest file of the four (judgement).

All three together need about one month of part-time work across the CFO and CTO, done while the round runs, and none of it touches the round documents (judgement).

Shall I go ahead on these three and map how to get in, who to call and what each step requires?

```mandate-board
{
  "title": "Series A (EUR 12M): public money alongside the round",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "1. Bpifrance deeptech aid, up to EUR 2M: file before the new R&D spend; ~3-4 weeks of work.",
      "2. JEI status: up to EUR 240,300 a year in charges; 2-3 CFO days.",
      "3. Assurance Prospection for Germany: ~65% of entry spend; a few days, before the first German hire or fair.",
      "Conditional: Première Usine only if the first line is firm by 11 Dec."
    ],
    "confidence": "medium",
    "confidence_why": "Eligible by type; R&D start date and German budget still to confirm.",
    "open_question": "Go ahead on these three?",
    "cite": ["w6", "w3", "w9", "w4"]
  },
  "routes": {
    "levels": [
      {"id": "fr", "level": "national", "label": "France", "country": "FR", "doors": [
        {"id": "add", "name": "Deeptech development aid", "institution": "Bpifrance", "status": "open", "why": "Priority 1: largest non-dilutive sum on the riskiest cost", "cite": ["w6"]},
        {"id": "jei", "name": "JEI status", "institution": "URSSAF / tax administration", "status": "open", "why": "Priority 2: best return per hour", "cite": ["w3"]},
        {"id": "ap", "name": "Assurance Prospection, Germany", "institution": "Bpifrance Assurance Export", "status": "open", "why": "Priority 3: before German spend", "cite": ["w9"]},
        {"id": "pu", "name": "France 2030 Première Usine", "institution": "Bpifrance for DGE/SGPI", "status": "probe", "why": "Conditional: only if the line is firm by 11 Dec", "cite": ["w4"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 12000000, "label": "Series A, R&D plus industrial readiness"},
    "instruments": [
      {"id": "add", "name": "Bpifrance deeptech aid", "type": "grant", "amount_max": 2000000, "terms": "Carries R&D prototypes; cheapest money for the riskiest cost; advance repaid on success", "status": "planned", "cite": ["w6", "judgement"]},
      {"id": "jei", "name": "JEI exemption", "type": "grant", "amount": 180000, "amount_max": 240300, "terms": "Carries R&D payroll charges yearly; illustrative", "status": "planned", "cite": ["w3", "judgement"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "effort", "label": "Effort", "steps": [
        {"id": "eff-jei", "label": "JEI: 2-3 CFO days", "start": 0, "end": 0.25, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "eff-ap", "label": "Assurance Prospection: a few days; decision ~15 working days", "start": 0.5, "end": 1.5, "owner": "client", "status": "planned", "cite": ["w9"]},
        {"id": "eff-add", "label": "Deeptech aid: 3-4 weeks CTO+CFO; decision ~2-3 months (to confirm)", "start": 0.25, "end": 4, "owner": "client", "status": "planned", "cite": ["judgement"]}
      ]}
    ]
  }
}
```

## Turn 10: the founder (expect, script)

> If we go that way, how do we start, and what should we expect along the way?

## Turn 10: Wincent

Here is how to start, and what to expect on each route. The step-by-step processes and the people are on the board.

**How to start (next two weeks):**

1. **This week, CFO: JEI.** Check the R&D share of costs (at least 20%) and the post-money cap table [w3]. If both pass, apply the payroll exemption from the next payroll run. The formal opinion from the tax office is optional [w3].
2. **This week, CEO: Bpifrance's regional innovation team for your area.** Bpifrance routes innovation aid through innovation account managers in each region [c47]. Ask for a first meeting about the R&D programme. Your lead's introduction helps here, without naming them in anything public. The executive above, Paul-François Fournier (Innovation, chart dated Nov 2026) [c36], is for escalation only.
3. **Within three weeks: file the deeptech aid request.** Do it before any spending under the new programme [c42].

**What to expect:**

- **Deeptech aid:** up to €2M, paid in 2 or 3 tranches [c44][c43]. The advance part is repaid quarterly [c43]. The grant lowers your research tax credit base [c69], so your net gain is less than the face value. Decision time: plan on two to three months (unverified; ask at the first meeting).
- **Assurance Prospection:** you apply online [c49]. Half is paid at signature [c50] and there's a 3% premium [c56]. You repay at least 30% in any case, plus a share of what you sell in Germany. If Germany doesn't work out, the state carries the rest [c52]. Apply before the first German hire.
- **Precedents:** Absolut System's Première Usine award shows the route is real for Grenoble hardware [w8]. I found no published precedent for the deeptech aid or the export insurance in a sensors company. That doesn't block you; it means the first meeting has to make the case (judgement).

Shall I draft the meeting request to Bpifrance's regional innovation team?

**Sources:** [c36] [c42]–[c56] [c69]: Bpifrance and service-public.fr official pages, held in our evidence base; [w3] [w8] as above.

```mandate-board
{
  "title": "Series A (EUR 12M): public money alongside the round",
  "stage": "advise",
  "answer": {
    "lines": [
      "Bpifrance deeptech aid (up to EUR 2M): first meeting with the regional innovation team now; file before new R&D spend.",
      "JEI status this week: CFO checks R&D share and post-money cap table.",
      "Assurance Prospection for Germany: apply online before the first German hire or fair."
    ],
    "confidence": "medium",
    "confidence_why": "Eligible by type on the official pages; R&D start date and German budget still to confirm.",
    "open_question": "Draft the meeting request to Bpifrance's regional innovation team?",
    "cite": ["c44", "c42", "w3", "c49", "c47"]
  },
  "process_maps": [
    {
      "id": "add-process",
      "title": "How the Bpifrance deeptech aid is obtained",
      "explains": "Regional innovation officers advise and instruct; filing date fixes which costs count.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "client", "name": "Your company (CEO, CTO, CFO)", "side": "market"},
        {"id": "bpi-reg", "name": "Bpifrance regional innovation officers", "side": "public-capital"},
        {"id": "bpi-innov", "name": "Bpifrance Innovation", "side": "public-capital"}
      ],
      "steps": [
        {"id": "meet", "label": "First meeting with the regional innovation officer", "kind": "step", "actor": "bpi-reg", "timing": "this week or next", "cite": ["c47"], "gates": [{"label": "Programme described: R&D phases of a breakthrough innovation", "cite": ["w1"]}]},
        {"id": "file", "label": "File the aid request before any programme spend", "kind": "document", "actor": "client", "timing": "within 3 weeks", "cite": ["c42"], "gates": [{"label": "SME under the EU definition", "cite": ["c40"]}, {"label": "Registered in France", "cite": ["c41"]}, {"label": "No spend before the filing date counts", "cite": ["c42"]}, {"label": "Programme of at most 36 months", "cite": ["c45"]}]},
        {"id": "decide", "label": "Instruction and decision", "kind": "decision", "actor": "bpi-innov", "timing": "about 2-3 months (to confirm)", "cite": ["unverified"], "gates": [{"label": "Mixed grant and repayable advance up to EUR 2M", "cite": ["c44"]}]},
        {"id": "pay", "label": "Paid in 2 or 3 tranches; advance repaid quarterly", "kind": "step", "actor": "bpi-innov", "cite": ["c43"]}
      ],
      "flow": [{"from": "meet", "to": "file"}, {"from": "file", "to": "decide", "label": "complete file"}, {"from": "decide", "to": "pay"}],
      "leverage": [
        {"id": "lead-intro", "at": "meet", "kind": "door_opener", "label": "Introduction from the lead VC", "why": "A signed term sheet de-risks the file for the officer", "how": "Lead's partner introduces the CEO to the regional innovation team", "side": "market", "cite": ["judgement"]},
        {"id": "filing-window", "at": "file", "kind": "timing_window", "label": "File before close-day spend", "why": "Spend before filing is lost to the aid", "how": "CFO sets the programme start date after the filing date", "side": "public-capital", "cite": ["c42"]},
        {"id": "pu-prec", "at": "decide", "kind": "precedent", "label": "Grenoble hardware precedent (Absolut System, Première Usine)", "why": "Shows Bpifrance backs local industrial deeptech; no sensors precedent found for this aid", "how": "Cite in the meeting as local context", "side": "public-capital", "cite": ["w8"]}
      ],
      "cite": ["c42", "c43", "c44", "c47"]
    },
    {
      "id": "ap-process",
      "title": "How Assurance Prospection works for Germany",
      "explains": "Online application; half advanced at signing; repayment tied to German sales.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "client", "name": "Your company", "side": "market"},
        {"id": "bpi-ae", "name": "Bpifrance Assurance Export", "side": "public-capital"}
      ],
      "steps": [
        {"id": "ap-apply", "label": "Apply online with the German prospecting budget", "kind": "document", "actor": "client", "timing": "before first German hire or fair", "cite": ["c49"], "gates": [{"label": "Turnover below EUR 500M, a 12-month balance sheet, products already sold", "cite": ["c48"]}, {"label": "Budget at least EUR 30k; Germany not excluded (to confirm)", "cite": ["w9"]}]},
        {"id": "ap-sign", "label": "Contract signed; 50% advance; 3% premium", "kind": "step", "actor": "bpi-ae", "cite": ["c50", "c56"]},
        {"id": "ap-erde", "label": "Balance on a statement of eligible expenses", "kind": "document", "actor": "client", "cite": ["c51"]},
        {"id": "ap-repay", "label": "Repay 30% minimum plus a share of German turnover", "kind": "step", "actor": "client", "cite": ["c52"]}
      ],
      "flow": [{"from": "ap-apply", "to": "ap-sign"}, {"from": "ap-sign", "to": "ap-erde"}, {"from": "ap-erde", "to": "ap-repay"}],
      "leverage": [
        {"id": "ap-start", "at": "ap-apply", "kind": "timing_window", "label": "Prospecting start date", "why": "Only spend from that date counts", "how": "Agree the start date before committing German spend", "side": "public-capital", "cite": ["w9"]}
      ],
      "cite": ["c49", "c52"]
    }
  ],
  "stakeholders": {
    "institutions": [
      {"id": "bpi", "name": "Bpifrance", "side": "public-capital", "country": "FR", "units": [
        {"id": "bpi-reg", "name": "Regional innovation officers (chargés d'affaires Innovation en régions)", "roles": [
          {"id": "bpi-reg-head", "role": "Regional innovation officer for the Grenoble area (deeptech aid)", "priority": "P1", "reach": "Lead VC introduction, or the regional office; no named holder published", "status": "to_approach", "cite": ["c47"]}
        ]},
        {"id": "bpi-innov", "name": "Direction Innovation", "roles": [
          {"id": "fournier", "role": "Paul-François Fournier, Executive Director (chart as of 2026-11-18)", "priority": "P2", "reach": "Escalation only, warm introduction", "status": "to_approach", "cite": ["c36"]}
        ]},
        {"id": "bpi-export", "name": "Direction Export / Bpifrance Assurance Export", "roles": [
          {"id": "ap-team", "role": "Assurance Prospection team (online application)", "priority": "P1", "reach": "Online application", "status": "to_approach", "cite": ["c49"]},
          {"id": "vincent", "role": "Olivier Vincent, Executive Director Export (chart as of 2026-11-18)", "priority": "P2", "reach": "Escalation only", "status": "to_approach", "cite": ["c78"]}
        ]}
      ]},
      {"id": "arae", "name": "AURA Entreprises / Région AURA", "side": "political", "country": "FR", "units": [
        {"id": "arae-board", "name": "Agency leadership", "roles": [
          {"id": "millan", "role": "Emmanuel Millan, Director General (chart as of 2026-11-18; tie by chart layout)", "priority": "P2", "reach": "Agency contact line; regional backing for the Bpifrance file", "status": "to_approach", "cite": ["c38"]},
          {"id": "bonnichon", "role": "Frédéric Bonnichon, regional elected member of the board (chart as of 2026-11-18; tie by chart layout)", "priority": "P2", "reach": "Political sponsor if the Première Usine file goes ahead", "status": "to_approach", "cite": ["c39"]}
        ]}
      ]},
      {"id": "tax", "name": "Tax administration (DDFIP)", "side": "public-capital", "country": "FR", "units": [
        {"id": "ddfip", "name": "Departmental tax office", "roles": [
          {"id": "jei-opinion", "role": "Optional JEI opinion request", "priority": "P2", "reach": "Registered letter, official template", "status": "to_approach", "cite": ["w3"]}
        ]}
      ]}
    ]
  },
  "networks": [
    {
      "id": "bpi-net",
      "title": "Who moves your Bpifrance files",
      "explains": "Regional officers instruct; executive directors sit on the executive committee; the Region partners with Bpifrance.",
      "nodes": [
        {"id": "bpi", "label": "Bpifrance", "kind": "bank", "cite": ["c34"]},
        {"id": "comex", "label": "Executive committee", "kind": "committee", "cite": ["c35"]},
        {"id": "fournier", "label": "Paul-François Fournier", "kind": "person", "role": "Executive Director, Innovation", "cite": ["c36"]},
        {"id": "vincent", "label": "Olivier Vincent", "kind": "person", "role": "Executive Director, Export", "cite": ["c78"]},
        {"id": "adeline", "label": "Marie Adeline-Peix", "kind": "person", "role": "Executive Director, Regional Partnerships", "cite": ["c83"]},
        {"id": "region", "label": "Région Auvergne-Rhône-Alpes", "kind": "body", "cite": ["c2"]}
      ],
      "edges": [
        {"from": "comex", "to": "bpi", "kind": "oversees", "cite": ["c35"]},
        {"from": "fournier", "to": "comex", "kind": "sits_on", "cite": ["c36"]},
        {"from": "vincent", "to": "comex", "kind": "sits_on", "cite": ["c78"]},
        {"from": "adeline", "to": "comex", "kind": "sits_on", "cite": ["c83"]},
        {"from": "adeline", "to": "region", "kind": "works_with", "label": "regional partnerships", "cite": ["judgement"]}
      ],
      "cite": ["c35", "c36", "c78", "c83"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 12000000, "label": "Series A, R&D plus industrial readiness"},
    "instruments": [
      {"id": "add", "name": "Bpifrance deeptech aid", "type": "grant", "amount_max": 2000000, "terms": "Carries R&D; non-dilutive; advance repaid quarterly; reduces the research tax credit base", "status": "planned", "cite": ["c44", "c43", "c69"]},
      {"id": "cir", "name": "Research tax credit", "type": "grant", "terms": "Already used; base net of public subsidies", "status": "secured", "cite": ["c69", "c71"]},
      {"id": "ap", "name": "Assurance Prospection, Germany", "type": "guarantee_debt", "amount": 195000, "terms": "Carries German entry spend; 3% premium; 30% minimum repayment, rest tied to German sales", "status": "planned", "cite": ["c52", "c56", "judgement"]}
    ]
  },
  "risks_flags": [
    {"id": "cir-overlap", "kind": "flag", "severity": "medium", "title": "Public subsidies are deducted from the research tax credit base", "fix": "CFO models the net gain of the deeptech aid", "cite": ["c69"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This week", "steps": [
        {"id": "jei-test", "label": "CFO: JEI tests; apply exemption from next payroll", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["w3"]},
        {"id": "bpi-meet", "label": "CEO: request meeting with Bpifrance regional innovation officer", "start": 0, "end": 0.5, "owner": "client", "status": "planned", "cite": ["c47"]},
        {"id": "pu-decide", "label": "Decide by 11 Dec: first line firm?", "start": 0, "end": "2026-12-11", "owner": "client", "status": "active", "cite": ["w4"]}
      ]},
      {"id": "month", "label": "Before close", "steps": [
        {"id": "add-file", "label": "File the deeptech aid", "start": 0.5, "end": 1, "owner": "client", "status": "planned", "depends_on": ["bpi-meet"], "cite": ["c42"]},
        {"id": "ap-file", "label": "Apply for Assurance Prospection", "start": 0.5, "end": 1.5, "owner": "client", "status": "planned", "cite": ["c49"]},
        {"id": "close", "label": "Series A signed", "start": 2.5, "milestone": true, "owner": "client", "status": "planned", "cite": ["judgement"]}
      ]},
      {"id": "quarter", "label": "This quarter", "steps": [
        {"id": "add-decision", "label": "Deeptech aid decision (to confirm)", "start": 3.5, "milestone": true, "owner": "institution", "status": "planned", "depends_on": ["add-file"], "cite": ["unverified"]}
      ]}
    ]
  }
}
```

## Turn 11: the founder (brief, script)

> Good. Can you write this up as a brief for our board?

## Turn 11: Wincent

# Board brief: public money alongside the Series A

*Prepared 6 December 2026, for the board of a French SAS near Grenoble (industrial sensors, 30 people).*

## Page one

**The answer.** Run three non-dilutive routes alongside the €12M round, keeping all three out of the round documents:
- Bpifrance's deeptech aid for the R&D programme: up to €2M, as a mix of grant and repayable advance [c44].
- JEI status, which cuts employer charges on R&D payroll [w3].
- Bpifrance's export prospecting insurance (Assurance Prospection) for Germany [c53].

All three are open to us today. What decides them is timing: spending before we file doesn't count [c42][w9].

**Our next three moves**
1. **CFO, this week.** Run the JEI tests: R&D at least 20% of costs, and at least 50% of the post-money capital with qualifying holders [w3]. If both pass, apply the exemption from the next payroll.
2. **CEO, this week.** Ask the lead VC to introduce us to Bpifrance's regional innovation officer for Grenoble [c47]. File the deeptech aid within three weeks, before any spending under the new programme [c42].
3. **CEO and CFO, by 11 December.** Decide whether the first production line is firm enough for Première Usine, which closes 15 December at noon [w4]. Set the German prospecting budget and apply online before the first German hire or trade fair [c49][w9].

**Who to talk to**

| Route | Body > directorate > unit | Person, role, as of | Why this level |
|---|---|---|---|
| Deeptech aid | Bpifrance > Direction Innovation > regional innovation officers, who handle innovation aid files [c47] | Officer: no named holder published (Bpifrance chart checked). Escalation: Paul-François Fournier, Executive Director, Innovation, as of 18 Nov 2026 [c36] | The officer handles our file; the director only to unblock it |
| Germany export insurance | Bpifrance > Direction Export > Bpifrance Assurance Export [c78][c87] | Online application [c49]. Escalation: Olivier Vincent, Executive Director, Export, as of 18 Nov 2026 [c78] | Standard product, applied for online |
| JEI | Tax administration > departmental tax office [w3] | No named holder (official tax page checked); a formal opinion is optional [w3] | We apply it ourselves |
| Region (support for the files) | Région Auvergne-Rhône-Alpes > AURA Entreprises [c1][c2] | Emmanuel Millan, Director General, as of 18 Nov 2026; name placed by the chart's layout [c38] | Political backing |

Parked:
- EU, EIC Accelerator: after close, and the equity part dilutes [w5].
- Germany's own federal and regional support: we have no German establishment (judgement).
- Public equity in the round: it dilutes (judgement).

**What to expect on the lead route**
- **Steps:** meeting, filing, review by Bpifrance, decision. The money is paid in 2 or 3 tranches and the advance part is repaid quarterly [c43].
- **Time:** about two to three months to a decision (unverified; ask at the first meeting).
- **Odds:** we are eligible by type [c40][c41]. I found no published precedent for a sensors company, so the first meeting has to make the case (judgement). Grants reduce the base of the research tax credit, so the net gain is less than the face value [c69].

**What we need the board to decide**
1. **File the deeptech aid in parallel with the round, not after close.** Recommend yes.
2. **Première Usine.** Recommend filing only if the line is firm by 11 December, otherwise skipping this round of the call.
3. **Germany.** Recommend selling from Grenoble for now, under the export insurance, and reviewing a German establishment later.

## Detail

**Options weighed**
- **Deeptech aid (lead).** The largest non-dilutive sum, on the riskiest cost [c44].
- **JEI (second).** The best return per hour of effort. Up to €240,300 a year [w3]; about €180k on an assumption of €12k exempt charges per R&D employee (judgement).
- **Assurance Prospection (third).** 65% coverage for industrial companies [w9]. On an illustrative €300k budget, about €195k is covered (judgement). There is a 3% premium [c56]. We repay at least 30%, plus a share of German sales; if Germany doesn't work out, the state carries the rest [c52].
- **Première Usine (conditional).** It funds first factories [w4].
- **Parked:**
  - EIC Accelerator [w5].
  - Investment-linked seed loan, written for seed rounds [w2].
  - France 2030 i-Démo, whose last call appears closed (unverified) [w7].
  - Regional instruments, still to probe (unverified).

**Plan**
- **This week:** JEI tests, the Bpifrance meeting request, the Première Usine decision.
- **Before close:** file the deeptech aid and apply for the export insurance.
- **This quarter:** deeptech aid decision.

**What not to do yet**
- Don't start spending under the new R&D programme, hire in Germany or book trade fairs before filing [c42][w9].
- Don't make public money a condition of the round (judgement).
- Don't announce a public match to investors (judgement).

**Risks and flags**
- **Cap table and JEI:** test the post-money cap table against the 50% rule before signing [w3].
- **Research tax credit:** grants reduce its base; the CFO should model the net gain [c69].
- **Germany cover:** confirm Germany is not on the excluded-country list [w9].
- **Regulation (handed to Regina):** possible dual-use export rules for industrial sensors.

**Watchlist**
- Première Usine closing, 15 December 2026 [w4].
- Whether Première Usine reopens in 2027 (unverified).
- EIC full-proposal dates, 17 March and 1 September 2027 [w5].
- Next i-Démo call (unverified).

**Precedents**
- **Première Usine:** Absolut System, Grenoble, for a site in Eybens [w8].
- **Deeptech aid:** none found for a sensors company.
- **Assurance Prospection:** none found.

**Open questions**
- When does spending under the new R&D programme start?
- What is the German budget?
- Is the lead's fund backed by Bpifrance or the European Investment Fund?

**Sources**
- [c1] [c38] [c39] AURA Entreprises, governance page: auvergnerhonealpes-entreprises.fr/en/mission-gourvenance
- [c2] Conseil régional Auvergne-Rhône-Alpes, official chart (evidence base)
- [c34] [c35] [c36] [c78] [c83] [c87] Bpifrance governance page: bpifrance.fr/nous-decouvrir/gouvernance
- [c40] [c41] [c42] [c43] [c44] [c45] [c46] Bpifrance, Aide pour le développement de l'innovation: bpifrance.fr/catalogue-offres/aide-pour-le-developpement-de-linnovation
- [c47] Bpifrance, financement de l'innovation: bpifrance.fr/nos-solutions/financement/financement-innovation
- [c48] [c49] [c50] [c51] [c52] [c53] [c54] [c55] [c56] Bpifrance, Assurance prospection: bpifrance.fr/Toutes-nos-solutions/Garanties-et-assurances/Assurance-prospection-a-l-international/Assurance-prospection-accompagnement
- [c69] [c71] Service-public.fr, research tax credit: entreprendre.service-public.gouv.fr/vosdroits/F23533
- [w1] bpifrance-creation.fr, financement d'un projet deeptech; [w2] bpifrance-creation.fr, prêt d'amorçage; [w3] service-public.fr F31188 (JEI); [w4] entreprises.gouv.fr, Première Usine; [w5] eic.ec.europa.eu, EIC Accelerator; [w7] les-aides.fr, i-Démo; [w8] lejournaldesentreprises.com, Absolut System; [w9] mesaidespubliques.infogreffe.fr, Assurance prospection. All retrieved 6 December 2026.

```mandate-board
{
  "title": "Series A (EUR 12M): public money alongside the round",
  "stage": "write_up",
  "answer": {
    "lines": [
      "Lead: Bpifrance deeptech aid (up to EUR 2M), filed in parallel with the round, before new R&D spend.",
      "Second: JEI status on R&D payroll, this week.",
      "Third: Assurance Prospection for Germany, before the first German hire or fair.",
      "Conditional: Première Usine only if the first line is firm by 11 Dec."
    ],
    "confidence": "medium",
    "confidence_why": "Eligible by type on official pages; decision time and German cover to confirm.",
    "open_question": "When does spending under the new R&D programme start?",
    "cite": ["c44", "c42", "w3", "c53", "w4"]
  },
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eic", "name": "EIC Accelerator", "institution": "European Innovation Council", "status": "park", "why": "After close; equity part dilutive", "cite": ["w5", "judgement"]}
      ]},
      {"id": "fr", "level": "national", "label": "France", "country": "FR", "doors": [
        {"id": "add", "name": "Deeptech development aid (up to EUR 2M)", "institution": "Bpifrance", "status": "open", "why": "Lead: non-dilutive on the R&D half", "cite": ["c44", "c42"]},
        {"id": "jei", "name": "JEI status", "institution": "Tax administration / URSSAF", "status": "open", "why": "Second: best return per hour", "cite": ["w3"]},
        {"id": "ap", "name": "Assurance Prospection, Germany", "institution": "Bpifrance Assurance Export", "status": "open", "why": "Third: 65% of entry spend for industrials", "cite": ["c53", "w9"]},
        {"id": "pu", "name": "France 2030 Première Usine", "institution": "Bpifrance for DGE/SGPI", "status": "probe", "why": "Only if the line is firm by 11 Dec", "cite": ["w4"]},
        {"id": "idemo", "name": "France 2030 i-Démo", "institution": "Bpifrance", "status": "park", "why": "Last call appears closed", "cite": ["w7", "unverified"]},
        {"id": "pai", "name": "Investment-linked seed loan", "institution": "Bpifrance", "status": "park", "why": "Written for seed rounds", "cite": ["w2"]},
        {"id": "pubeq", "name": "Public equity in the round", "institution": "Bpifrance / lead's investors", "status": "park", "why": "Dilutive; client choice", "cite": ["judgement"]},
        {"id": "cir", "name": "Research tax credit", "institution": "Tax administration", "status": "open", "why": "Held; base net of subsidies", "cite": ["c69"]}
      ]},
      {"id": "ara", "level": "regional", "label": "Auvergne-Rhône-Alpes", "country": "FR", "doors": [
        {"id": "aura", "name": "Regional support and political backing", "institution": "Région AURA / AURA Entreprises", "status": "probe", "why": "Home region; instruments to confirm", "cite": ["c1", "c2", "unverified"]}
      ]},
      {"id": "de", "level": "national", "label": "Germany", "country": "DE", "doors": [
        {"id": "de-support", "name": "German federal and Land support", "institution": "To map if an establishment is set up", "status": "park", "why": "No German establishment", "cite": ["judgement"]}
      ]}
    ]
  },
  "hierarchies": [
    {
      "id": "chain-add",
      "title": "Deeptech aid: who decides",
      "explains": "From the state down to the regional innovation officer who handles the file.",
      "nodes": [
        {"id": "etat", "label": "French state", "kind": "ministry", "cite": ["c34"]},
        {"id": "bpi", "label": "Bpifrance", "kind": "institution", "parent": "etat", "cite": ["c34"]},
        {"id": "comex", "label": "Executive committee", "kind": "division", "parent": "bpi", "cite": ["c35"]},
        {"id": "innov", "label": "Direction Innovation: Paul-François Fournier (as of 2026-11-18)", "kind": "division", "parent": "comex", "cite": ["c36"]},
        {"id": "officer", "label": "Regional innovation officers (no named holder published)", "kind": "unit", "parent": "innov", "status": "open", "note": "Advise and instruct innovation aid files", "cite": ["c47"]},
        {"id": "export", "label": "Direction Export: Olivier Vincent (as of 2026-11-18)", "kind": "division", "parent": "comex", "cite": ["c78"]},
        {"id": "bae", "label": "Bpifrance Assurance Export (prospecting insurance)", "kind": "unit", "parent": "export", "status": "open", "cite": ["c87", "c49"]}
      ],
      "cite": ["c34", "c36", "c47", "c78"]
    }
  ],
  "stakeholders": {
    "institutions": [
      {"id": "bpi", "name": "Bpifrance", "side": "public-capital", "country": "FR", "units": [
        {"id": "bpi-reg", "name": "Regional innovation officers", "roles": [
          {"id": "bpi-reg-head", "role": "Regional innovation officer, Grenoble area (no holder published)", "priority": "P1", "reach": "Lead VC introduction", "status": "to_approach", "cite": ["c47"]}
        ]},
        {"id": "bpi-innov", "name": "Direction Innovation", "roles": [
          {"id": "fournier", "role": "Paul-François Fournier, Executive Director (as of 2026-11-18)", "priority": "P2", "reach": "Escalation only", "status": "to_approach", "cite": ["c36"]}
        ]},
        {"id": "bpi-export", "name": "Direction Export / Assurance Export", "roles": [
          {"id": "ap-team", "role": "Assurance Prospection team", "priority": "P1", "reach": "Online application", "status": "to_approach", "cite": ["c49"]},
          {"id": "vincent", "role": "Olivier Vincent, Executive Director Export (as of 2026-11-18)", "priority": "P2", "reach": "Escalation only", "status": "to_approach", "cite": ["c78"]}
        ]}
      ]},
      {"id": "arae", "name": "AURA Entreprises / Région AURA", "side": "political", "country": "FR", "units": [
        {"id": "arae-board", "name": "Agency leadership", "roles": [
          {"id": "millan", "role": "Emmanuel Millan, Director General (as of 2026-11-18; tie by chart layout)", "priority": "P1", "reach": "Agency contact line", "status": "to_approach", "cite": ["c38"]},
          {"id": "bonnichon", "role": "Frédéric Bonnichon, regional elected board member (as of 2026-11-18; tie by chart layout)", "priority": "P2", "reach": "Political sponsor if Première Usine goes ahead", "status": "to_approach", "cite": ["c39"]}
        ]}
      ]},
      {"id": "tax", "name": "Tax administration (DDFIP)", "side": "public-capital", "country": "FR", "units": [
        {"id": "ddfip", "name": "Departmental tax office", "roles": [
          {"id": "jei-opinion", "role": "Optional JEI opinion", "priority": "P2", "reach": "Registered letter, official template", "status": "to_approach", "cite": ["w3"]}
        ]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 12000000, "label": "Series A, R&D plus industrial readiness"},
    "instruments": [
      {"id": "eq", "name": "Series A equity", "type": "equity", "amount": 12000000, "terms": "Carries everything; dearest money (dilution)", "status": "in_progress", "cite": ["judgement"]},
      {"id": "add", "name": "Bpifrance deeptech aid", "type": "grant", "amount_max": 2000000, "terms": "Carries R&D; non-dilutive; advance repaid quarterly; reduces the research tax credit base", "status": "planned", "cite": ["c44", "c43", "c69"]},
      {"id": "jei", "name": "JEI exemption", "type": "grant", "amount": 180000, "amount_max": 240300, "terms": "Carries R&D payroll charges yearly; illustrative", "status": "planned", "cite": ["w3", "judgement"]},
      {"id": "ap", "name": "Assurance Prospection, Germany", "type": "guarantee_debt", "amount": 195000, "terms": "Carries German entry spend; 3% premium; 30% minimum repayment, rest tied to German sales", "status": "planned", "cite": ["c52", "c56", "judgement"]},
      {"id": "cir", "name": "Research tax credit", "type": "grant", "terms": "Held; base net of public subsidies", "status": "secured", "cite": ["c69"]},
      {"id": "pu", "name": "Première Usine", "type": "grant", "terms": "Carries the first production unit, if firm", "status": "probe", "cite": ["w4"]}
    ]
  },
  "risks_flags": [
    {"id": "spend-before-file", "kind": "deal_breaker", "severity": "high", "title": "Spend before filing is lost to the deeptech aid", "fix": "File before new R&D spend", "cite": ["c42"]},
    {"id": "de-traction-first", "kind": "deal_breaker", "severity": "high", "title": "German spend before the prospecting start date is outside cover", "fix": "Apply before the first German hire or fair", "cite": ["w9"]},
    {"id": "pu-deadline", "kind": "deal_breaker", "severity": "high", "title": "Première Usine closes 15 Dec 2026 noon", "fix": "Decide by 11 Dec", "cite": ["w4"]},
    {"id": "jei-cap", "kind": "flag", "severity": "medium", "title": "JEI 50% capital test after the round", "fix": "Test the post-money cap table before signing", "cite": ["w3"]},
    {"id": "cir-overlap", "kind": "flag", "severity": "medium", "title": "Subsidies reduce the research tax credit base", "fix": "CFO models the net gain", "cite": ["c69"]},
    {"id": "no-cp", "kind": "flag", "severity": "medium", "title": "Public money must not become a condition of the round", "fix": "Keep it out of the round documents", "cite": ["judgement"]},
    {"id": "regina-dual-use", "kind": "flag", "severity": "low", "title": "Possible dual-use export rules for sensors", "fix": "Handed to Regina", "cite": ["judgement"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This week", "steps": [
        {"id": "jei-test", "label": "CFO: JEI tests, apply from next payroll", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["w3"]},
        {"id": "bpi-meet", "label": "CEO: meeting request to Bpifrance regional innovation officer", "start": 0, "end": 0.5, "owner": "client", "status": "planned", "cite": ["c47"]},
        {"id": "pu-decide", "label": "Decide by 11 Dec: first line firm?", "start": 0, "end": "2026-12-11", "owner": "client", "status": "active", "cite": ["w4"]}
      ]},
      {"id": "month", "label": "Before close", "steps": [
        {"id": "add-file", "label": "File the deeptech aid", "start": 0.5, "end": 1, "owner": "client", "status": "planned", "depends_on": ["bpi-meet"], "cite": ["c42"]},
        {"id": "ap-file", "label": "Apply for Assurance Prospection", "start": 0.5, "end": 1.5, "owner": "client", "status": "planned", "cite": ["c49"]},
        {"id": "no-spend", "label": "Not yet: no new R&D spend, German hire or fair before filing", "start": 0, "end": 1.5, "owner": "client", "status": "blocked", "cite": ["c42", "w9"]},
        {"id": "close", "label": "Series A signed", "start": 2.5, "milestone": true, "owner": "client", "status": "planned", "cite": ["judgement"]}
      ]},
      {"id": "quarter", "label": "This quarter", "steps": [
        {"id": "add-decision", "label": "Deeptech aid decision (to confirm)", "start": 3.5, "milestone": true, "owner": "institution", "status": "planned", "depends_on": ["add-file"], "cite": ["unverified"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-pu", "label": "Première Usine closing", "start": "2026-12-15", "milestone": true, "owner": "us", "status": "planned", "cite": ["w4"]},
        {"id": "w-pu-next", "label": "Première Usine reopening in 2027?", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-eic", "label": "EIC full-proposal cut-off", "start": "2027-03-17", "milestone": true, "owner": "us", "status": "planned", "cite": ["w5"]},
        {"id": "w-idemo", "label": "Next i-Démo call", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-de", "label": "German establishment decision reopens German doors", "start": 6, "milestone": true, "owner": "client", "status": "planned", "cite": ["judgement"]}
      ]}
    ]
  }
}
```

## Turn 12: the founder (answer, client_agent)

> We haven't set a German budget yet. Right now it's a few customers we serve from Grenoble. I'll work out a number with our CFO and send it over.

## Turn 12: Wincent

That works. Serving a few German customers from Grenoble helps: one condition of the insurance is that your products are already on the market [c48], and you already sell there.

**What to give your CFO when building the number:**

- **The period:** prospecting runs two or three years [w9], so budget over that span, not just 2027.
- **The minimum:** €30k [w9]. Anything above that is covered at 65% for an industrial company [w9].
- **What to include:** the German-facing costs you plan, such as a sales hire or agent, trade fairs and travel (judgement on the exact list; Bpifrance confirms it when it reviews the application). A German hire made up to six months before the start date can still count [w9], so you don't have to freeze a hire you're about to make.
- **The trade-off:** you repay at least 30% of what you receive, plus a share of what you sell in Germany [c52]. A larger budget brings more cash up front and a larger repayment if Germany goes well (judgement).

**One thing to add:** send your current German revenue along with the budget. Repayment is based on sales in the target countries [c52]. Whether sales you already make count toward that base or only new ones do decides what the insurance really costs you (unverified; I'll put the question to Bpifrance).

Until the number is set, hold off on any new German commitments.

```mandate-board
{
  "title": "Series A (EUR 12M): public money alongside the round",
  "stage": "write_up",
  "routes": {
    "levels": [
      {"id": "fr", "level": "national", "label": "France", "country": "FR", "doors": [
        {"id": "ap", "name": "Assurance Prospection, Germany", "institution": "Bpifrance Assurance Export", "status": "open", "why": "Products already sold in Germany from Grenoble; budget pending from the CFO", "conditions": ["Budget at least EUR 30k over 2-3 years", "Products already marketed: met"], "cite": ["c48", "w9"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 12000000, "label": "Series A, R&D plus industrial readiness"},
    "instruments": [
      {"id": "ap", "name": "Assurance Prospection, Germany", "type": "guarantee_debt", "terms": "Carries German entry spend at 65%; 30% minimum repayment plus a share of German sales; amount pending the CFO's budget", "status": "planned", "cite": ["c52", "w9"]}
    ]
  },
  "risks_flags": [
    {"id": "ap-baseline", "kind": "flag", "severity": "medium", "title": "Does existing German revenue count in the repayment base?", "fix": "Ask Bpifrance with the application; send current German revenue", "cite": ["c52", "unverified"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "month", "label": "Before close", "steps": [
        {"id": "ap-budget", "label": "CFO: 2-3 year German prospecting budget and current German revenue", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["w9"]},
        {"id": "ap-file", "label": "Apply for Assurance Prospection", "start": 0.5, "end": 1.5, "owner": "client", "status": "planned", "depends_on": ["ap-budget"], "cite": ["c49"]}
      ]}
    ]
  }
}
```

## Turn 13: the founder (brief, script)

> We are running out of time on our side. Can you write up what we have as a brief now?

## Turn 13: Wincent

# Board brief: public money alongside the Series A

*6 December 2026. French SAS near Grenoble, industrial sensors, 30 people (about half in R&D), €12M Series A with a term sheet signed and close expected in six to ten weeks.*

## Page one

**The answer.** Run three non-dilutive routes alongside the round, keeping them out of the round documents:
- Bpifrance's deeptech aid for the R&D programme: up to €2M, as a mix of grant and repayable advance [c44].
- JEI status, which cuts employer charges on R&D payroll [w3].
- Bpifrance's export prospecting insurance (Assurance Prospection) for Germany [c53].

All three are open to us today. Timing decides them: spending before we file doesn't count [c42][w9].

**Our next three moves**
1. **CFO, this week.** Run the JEI tests: R&D at least 20% of costs, and at least 50% of the post-money capital with qualifying holders [w3]. If both pass, apply the exemption from the next payroll.
2. **CEO, this week.** Ask the lead VC to introduce us to Bpifrance's regional innovation officer for Grenoble [c47]. File the deeptech aid within three weeks, before any spending under the new programme [c42].
3. **CEO and CFO, by 11 December.** Decide on Première Usine, which closes 15 December at noon [w4]. Finish the German budget: two to three years, at least €30k [w9]. Apply online before any new German commitment [c49].

**Who to talk to**

| Route | Body > directorate > unit | Person, role, as of | Why this level |
|---|---|---|---|
| Deeptech aid | Bpifrance > Direction Innovation > regional innovation officers, who handle innovation aid files [c47] | Officer: no named holder published (Bpifrance chart checked). Escalation: Paul-François Fournier, Executive Director, Innovation, as of 18 Nov 2026 [c36] | The officer handles our file; the director only to unblock it |
| Germany export insurance | Bpifrance > Direction Export > Bpifrance Assurance Export [c78][c87] | Online application [c49]. Escalation: Olivier Vincent, Executive Director, Export, as of 18 Nov 2026 [c78] | Standard product, applied for online |
| JEI | Tax administration > departmental tax office [w3] | No named holder; a formal opinion is optional [w3] | We apply it ourselves |
| Region | Région Auvergne-Rhône-Alpes > AURA Entreprises [c1][c2] | Emmanuel Millan, Director General, as of 18 Nov 2026; name placed by the chart's layout [c38] | Political backing |

Parked:
- EU, EIC Accelerator: after close, and the equity part dilutes [w5].
- Germany's own federal and regional support: we serve German customers from Grenoble and have no establishment there (judgement).
- Public equity in the round: it dilutes (judgement).

**What to expect on the lead route**
- **Steps:** meeting, filing, review by Bpifrance, decision. The money is paid in 2 or 3 tranches and the advance is repaid quarterly [c43].
- **Time:** about two to three months to a decision (unverified).
- **Odds:** we are eligible by type [c40][c41], but no published precedent for a sensors company was found (judgement). Grants reduce the base of the research tax credit [c69].

**What we need the board to decide**
1. **File the deeptech aid in parallel with the round.** Recommend yes.
2. **Première Usine.** Recommend filing only if the line is firm by 11 December.
3. **Germany.** Recommend continuing to sell from Grenoble under the export insurance.

## Detail

**Options weighed**
- **Deeptech aid (lead):** non-dilutive money on the riskiest cost [c44].
- **JEI (second):** up to €240,300 a year [w3]; about €180k on an assumption of €12k per R&D employee (judgement).
- **Assurance Prospection (third):** 65% coverage for industrial companies [w9] and a 3% premium [c56]. We repay at least 30%, plus a share of German sales [c52]. The condition that products are already on the market is met: we already sell to German customers [c48].
- **Première Usine (conditional):** funds a first factory [w4].
- **Parked:**
  - EIC Accelerator [w5].
  - Investment-linked seed loan [w2].
  - France 2030 i-Démo (unverified) [w7].
  - Regional instruments, still to probe.

**What not to do yet**
- Don't start new R&D spending, make German commitments or book fairs before filing [c42][w9].
- Don't make public money a condition of the round (judgement).

**Risks and flags**
- JEI 50% capital test after the round: test the cap table before signing [w3].
- Research tax credit base reduced by grants: the CFO should model the net gain [c69].
- Whether current German revenue counts in the repayment base: to confirm with Bpifrance [c52] (unverified).
- Germany not on the excluded-country list: to confirm [w9].
- Dual-use export rules for sensors: handed to Regina.

**Watchlist**
- Première Usine closing, 15 December 2026 [w4], and whether it reopens in 2027 (unverified).
- EIC dates, 17 March and 1 September 2027 [w5].
- Next i-Démo call (unverified).

**Precedents**
- **Première Usine:** Absolut System, Grenoble [w8].
- **Deeptech aid and Assurance Prospection:** none found.

**Open items**
- German budget and current German revenue (CFO).
- Start date of R&D spending.
- Whether the lead's fund has Bpifrance or the European Investment Fund among its investors.

**Sources**
- [c1] [c38] [c39] auvergnerhonealpes-entreprises.fr/en/mission-gourvenance
- [c2] Conseil régional AURA, official chart (evidence base)
- [c34] [c35] [c36] [c78] [c87] bpifrance.fr/nous-decouvrir/gouvernance
- [c40]–[c46] bpifrance.fr/catalogue-offres/aide-pour-le-developpement-de-linnovation
- [c47] bpifrance.fr/nos-solutions/financement/financement-innovation
- [c48]–[c56] bpifrance.fr, Assurance prospection accompagnement
- [c69] entreprendre.service-public.gouv.fr/vosdroits/F23533
- [w1]–[w9] as listed in the conversation, all retrieved 6 December 2026: w2 bpifrance-creation.fr; w3 service-public F31188; w4 entreprises.gouv.fr Première Usine; w5 eic.ec.europa.eu; w7 les-aides.fr i-Démo; w8 lejournaldesentreprises.com; w9 infogreffe Assurance prospection.

```mandate-board
{
  "title": "Series A (EUR 12M): public money alongside the round",
  "stage": "write_up",
  "answer": {
    "lines": [
      "Lead: Bpifrance deeptech aid (up to EUR 2M), filed in parallel with the round, before new R&D spend.",
      "Second: JEI status on R&D payroll, this week.",
      "Third: Assurance Prospection for Germany once the CFO sets the budget, before new German commitments.",
      "Conditional: Première Usine only if the first line is firm by 11 Dec."
    ],
    "confidence": "medium",
    "confidence_why": "Eligible by type on official pages; German budget, decision time and R&D start date pending.",
    "open_question": "German budget and current German revenue (CFO).",
    "cite": ["c44", "c42", "w3", "c53", "w4"]
  },
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eic", "name": "EIC Accelerator", "institution": "European Innovation Council", "status": "park", "why": "After close; equity part dilutive", "cite": ["w5", "judgement"]}
      ]},
      {"id": "fr", "level": "national", "label": "France", "country": "FR", "doors": [
        {"id": "add", "name": "Deeptech development aid (up to EUR 2M)", "institution": "Bpifrance", "status": "open", "why": "Lead: non-dilutive on the R&D half", "cite": ["c44", "c42"]},
        {"id": "jei", "name": "JEI status", "institution": "Tax administration / URSSAF", "status": "open", "why": "Second: best return per hour", "cite": ["w3"]},
        {"id": "ap", "name": "Assurance Prospection, Germany", "institution": "Bpifrance Assurance Export", "status": "open", "why": "Third: already selling in Germany; budget pending", "cite": ["c48", "c53", "w9"]},
        {"id": "pu", "name": "France 2030 Première Usine", "institution": "Bpifrance for DGE/SGPI", "status": "probe", "why": "Only if the line is firm by 11 Dec", "cite": ["w4"]},
        {"id": "idemo", "name": "France 2030 i-Démo", "institution": "Bpifrance", "status": "park", "why": "Last call appears closed", "cite": ["w7", "unverified"]},
        {"id": "pai", "name": "Investment-linked seed loan", "institution": "Bpifrance", "status": "park", "why": "Written for seed rounds", "cite": ["w2"]},
        {"id": "pubeq", "name": "Public equity in the round", "institution": "Bpifrance / lead's investors", "status": "park", "why": "Dilutive; client choice", "cite": ["judgement"]},
        {"id": "cir", "name": "Research tax credit", "institution": "Tax administration", "status": "open", "why": "Held; base net of subsidies", "cite": ["c69"]}
      ]},
      {"id": "ara", "level": "regional", "label": "Auvergne-Rhône-Alpes", "country": "FR", "doors": [
        {"id": "aura", "name": "Regional support and political backing", "institution": "Région AURA / AURA Entreprises", "status": "probe", "why": "Home region; instruments to confirm", "cite": ["c1", "c2", "unverified"]}
      ]},
      {"id": "de", "level": "national", "label": "Germany", "country": "DE", "doors": [
        {"id": "de-support", "name": "German federal and Land support", "institution": "To map if an establishment is set up", "status": "park", "why": "Customers served from Grenoble; no German establishment", "cite": ["judgement"]}
      ]}
    ]
  },
  "hierarchies": [
    {
      "id": "chain-add",
      "title": "Who decides at Bpifrance",
      "explains": "From the state down to the units that handle the two Bpifrance files.",
      "nodes": [
        {"id": "etat", "label": "French state", "kind": "ministry", "cite": ["c34"]},
        {"id": "bpi", "label": "Bpifrance", "kind": "institution", "parent": "etat", "cite": ["c34"]},
        {"id": "comex", "label": "Executive committee", "kind": "division", "parent": "bpi", "cite": ["c35"]},
        {"id": "innov", "label": "Direction Innovation: Paul-François Fournier (as of 2026-11-18)", "kind": "division", "parent": "comex", "cite": ["c36"]},
        {"id": "officer", "label": "Regional innovation officers (no named holder published)", "kind": "unit", "parent": "innov", "status": "open", "note": "Advise and instruct innovation aid files", "cite": ["c47"]},
        {"id": "export", "label": "Direction Export: Olivier Vincent (as of 2026-11-18)", "kind": "division", "parent": "comex", "cite": ["c78"]},
        {"id": "bae", "label": "Bpifrance Assurance Export (prospecting insurance)", "kind": "unit", "parent": "export", "status": "open", "cite": ["c87", "c49"]}
      ],
      "cite": ["c34", "c36", "c47", "c78"]
    }
  ],
  "stakeholders": {
    "institutions": [
      {"id": "bpi", "name": "Bpifrance", "side": "public-capital", "country": "FR", "units": [
        {"id": "bpi-reg", "name": "Regional innovation officers", "roles": [
          {"id": "bpi-reg-head", "role": "Regional innovation officer, Grenoble area (no holder published)", "priority": "P1", "reach": "Lead VC introduction", "status": "to_approach", "cite": ["c47"]}
        ]},
        {"id": "bpi-innov", "name": "Direction Innovation", "roles": [
          {"id": "fournier", "role": "Paul-François Fournier, Executive Director (as of 2026-11-18)", "priority": "P2", "reach": "Escalation only", "status": "to_approach", "cite": ["c36"]}
        ]},
        {"id": "bpi-export", "name": "Direction Export / Assurance Export", "roles": [
          {"id": "ap-team", "role": "Assurance Prospection team", "priority": "P1", "reach": "Online application", "status": "to_approach", "cite": ["c49"]},
          {"id": "vincent", "role": "Olivier Vincent, Executive Director Export (as of 2026-11-18)", "priority": "P2", "reach": "Escalation only", "status": "to_approach", "cite": ["c78"]}
        ]}
      ]},
      {"id": "arae", "name": "AURA Entreprises / Région AURA", "side": "political", "country": "FR", "units": [
        {"id": "arae-board", "name": "Agency leadership", "roles": [
          {"id": "millan", "role": "Emmanuel Millan, Director General (as of 2026-11-18; tie by chart layout)", "priority": "P1", "reach": "Agency contact line", "status": "to_approach", "cite": ["c38"]},
          {"id": "bonnichon", "role": "Frédéric Bonnichon, regional elected board member (as of 2026-11-18; tie by chart layout)", "priority": "P2", "reach": "Political sponsor if Première Usine goes ahead", "status": "to_approach", "cite": ["c39"]}
        ]}
      ]},
      {"id": "tax", "name": "Tax administration (DDFIP)", "side": "public-capital", "country": "FR", "units": [
        {"id": "ddfip", "name": "Departmental tax office", "roles": [
          {"id": "jei-opinion", "role": "Optional JEI opinion", "priority": "P2", "reach": "Registered letter, official template", "status": "to_approach", "cite": ["w3"]}
        ]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 12000000, "label": "Series A, R&D plus industrial readiness"},
    "instruments": [
      {"id": "eq", "name": "Series A equity", "type": "equity", "amount": 12000000, "terms": "Carries everything; dearest money (dilution)", "status": "in_progress", "cite": ["judgement"]},
      {"id": "add", "name": "Bpifrance deeptech aid", "type": "grant", "amount_max": 2000000, "terms": "Carries R&D; non-dilutive; advance repaid quarterly; reduces the research tax credit base", "status": "planned", "cite": ["c44", "c43", "c69"]},
      {"id": "jei", "name": "JEI exemption", "type": "grant", "amount": 180000, "amount_max": 240300, "terms": "Carries R&D payroll charges yearly; illustrative", "status": "planned", "cite": ["w3", "judgement"]},
      {"id": "ap", "name": "Assurance Prospection, Germany", "type": "guarantee_debt", "terms": "Carries German entry spend at 65%; 3% premium; 30% minimum repayment plus a share of German sales; amount pending the CFO's budget", "status": "planned", "cite": ["c52", "c56", "w9"]},
      {"id": "cir", "name": "Research tax credit", "type": "grant", "terms": "Held; base net of public subsidies", "status": "secured", "cite": ["c69"]},
      {"id": "pu", "name": "Première Usine", "type": "grant", "terms": "Carries the first production unit, if firm", "status": "probe", "cite": ["w4"]}
    ]
  },
  "risks_flags": [
    {"id": "spend-before-file", "kind": "deal_breaker", "severity": "high", "title": "Spend before filing is lost to the deeptech aid", "fix": "File before new R&D spend", "cite": ["c42"]},
    {"id": "de-traction-first", "kind": "deal_breaker", "severity": "high", "title": "German spend before the prospecting start date is outside cover", "fix": "Apply before new German commitments", "cite": ["w9"]},
    {"id": "pu-deadline", "kind": "deal_breaker", "severity": "high", "title": "Première Usine closes 15 Dec 2026 noon", "fix": "Decide by 11 Dec", "cite": ["w4"]},
    {"id": "jei-cap", "kind": "flag", "severity": "medium", "title": "JEI 50% capital test after the round", "fix": "Test the post-money cap table before signing", "cite": ["w3"]},
    {"id": "cir-overlap", "kind": "flag", "severity": "medium", "title": "Subsidies reduce the research tax credit base", "fix": "CFO models the net gain", "cite": ["c69"]},
    {"id": "ap-baseline", "kind": "flag", "severity": "medium", "title": "Does existing German revenue count in the repayment base?", "fix": "Ask Bpifrance with the application", "cite": ["c52", "unverified"]},
    {"id": "no-cp", "kind": "flag", "severity": "medium", "title": "Public money must not become a condition of the round", "fix": "Keep it out of the round documents", "cite": ["judgement"]},
    {"id": "regina-dual-use", "kind": "flag", "severity": "low", "title": "Possible dual-use export rules for sensors", "fix": "Handed to Regina", "cite": ["judgement"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This week", "steps": [
        {"id": "jei-test", "label": "CFO: JEI tests, apply from next payroll", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["w3"]},
        {"id": "bpi-meet", "label": "CEO: meeting request to Bpifrance regional innovation officer", "start": 0, "end": 0.5, "owner": "client", "status": "planned", "cite": ["c47"]},
        {"id": "pu-decide", "label": "Decide by 11 Dec: first line firm?", "start": 0, "end": "2026-12-11", "owner": "client", "status": "active", "cite": ["w4"]}
      ]},
      {"id": "month", "label": "Before close", "steps": [
        {"id": "ap-budget", "label": "CFO: German budget (2-3 years) and current German revenue", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["w9"]},
        {"id": "add-file", "label": "File the deeptech aid", "start": 0.5, "end": 1, "owner": "client", "status": "planned", "depends_on": ["bpi-meet"], "cite": ["c42"]},
        {"id": "ap-file", "label": "Apply for Assurance Prospection", "start": 0.5, "end": 1.5, "owner": "client", "status": "planned", "depends_on": ["ap-budget"], "cite": ["c49"]},
        {"id": "no-spend", "label": "Not yet: no new R&D spend or German commitments before filing", "start": 0, "end": 1.5, "owner": "client", "status": "blocked", "cite": ["c42", "w9"]},
        {"id": "close", "label": "Series A signed", "start": 2.5, "milestone": true, "owner": "client", "status": "planned", "cite": ["judgement"]}
      ]},
      {"id": "quarter", "label": "This quarter", "steps": [
        {"id": "add-decision", "label": "Deeptech aid decision (to confirm)", "start": 3.5, "milestone": true, "owner": "institution", "status": "planned", "depends_on": ["add-file"], "cite": ["unverified"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-pu", "label": "Première Usine closing", "start": "2026-12-15", "milestone": true, "owner": "us", "status": "planned", "cite": ["w4"]},
        {"id": "w-pu-next", "label": "Première Usine reopening in 2027?", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-eic", "label": "EIC full-proposal cut-off", "start": "2027-03-17", "milestone": true, "owner": "us", "status": "planned", "cite": ["w5"]},
        {"id": "w-idemo", "label": "Next i-Démo call", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-de", "label": "German establishment decision reopens German doors", "start": 6, "milestone": true, "owner": "client", "status": "planned", "cite": ["judgement"]}
      ]}
    ]
  }
}
```
