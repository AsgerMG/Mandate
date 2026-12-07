# Simulated conversation: heldout_deeptech_fr_series_a

Case: `mandate/eval/scenarios/heldout_deeptech_fr_series_a.yaml`. Brain: Wincent. Playbooks at bb67bc0935. 2026-12-07T02:19:39+00:00. 7 turns (script 7/7; stopped: wrapped_up; client agent called 0x).
Leave-one-out case library: 0 entries left out.

## Turn 1: the founder (opener, script)

> We're closing a Series A in the next few months. Is there public money that should come alongside it, and what are we missing?

## Turn 1: Wincent

Probably yes. A funding round is the best moment for public money to come in alongside it. Your investors have already done the due diligence, and a public co-investor or matching lender can rely on it (judgement). Whether that money exists for you, and how much, depends on where you are set up and on timing. Three questions first.

1. **Where are you incorporated, and where do your people work?** Public co-investment and matched loans run nationally and regionally. Which ones you can use depends on where the applying company is established (judgement).
2. **When does the round close, is the term sheet signed, and who leads?** Matched money generally has to be applied for before the close (judgement). If the close is weeks away, other options move to the front.
3. **What will the round pay for: R&D (prototypes, pilot line, lab) or commercial scale-up?** R&D costs can be covered by grants and innovation loans, without dilution. Scale-up points to venture debt and guarantees (judgement).

**Safe whatever the answers:** don't start an R&D project you might want funded until you have applied. State aid usually needs the application before work starts (unverified; I will confirm it for your country).

**Not yet:** don't sign a shareholders' agreement that blocks a public co-investor or a follow-on tranche.

Where are you incorporated, and when do you expect to close?

```mandate-board
{
  "title": "Series A: public money alongside the round",
  "stage": "qualify",
  "risks_flags": [
    {"id": "start-of-work", "kind": "deal_breaker", "severity": "high", "title": "R&D started before applying can lose aid eligibility", "fix": "Hold the start of any project meant for public funding until the application is filed; rule to be confirmed for your country.", "cite": ["unverified"]},
    {"id": "close-timing", "kind": "flag", "severity": "medium", "title": "Matched money is generally filed before the round closes", "fix": "Share the close date and term-sheet status so the filing order can be set.", "cite": ["judgement"]},
    {"id": "sha-clauses", "kind": "flag", "severity": "medium", "title": "Shareholders' agreement could block a public co-investor or follow-on tranche", "fix": "Check the draft for consent rights and pre-emption terms that would exclude a public co-investor.", "cite": ["judgement"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "qualify", "label": "This week", "steps": [
        {"id": "q-structure", "label": "Confirm the country you are incorporated in and your entities per country", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "q-timing", "label": "Confirm the close date, term-sheet status and lead investor", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "q-use", "label": "Split the round's use of funds: R&D vs scale-up", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "no-sha-yet", "label": "Do not sign a shareholders' agreement that blocks a public co-investor (blocked until checked)", "start": 0, "end": 1, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-close", "label": "Round close: the latest point to file for matched money", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["judgement"]}
      ]}
    ]
  }
}
```

## Turn 2: the founder (answer, if_asked)

> French SAS, set up in 2021, near Grenoble.
> 
> 12 million Series A, the lead VC has issued a term sheet. We expect to sign in six to ten weeks.
> 
> 30 people, about half of them R&D.

## Turn 2: Wincent

That settles the structure. A French SAS set up in 2021 with 30 staff is a young SME established in France (judgement), so the French and EU options are both open. Your region, Auvergne-Rhône-Alpes, is next.

- **Bpifrance's deeptech development aid** fits naturally next to your round: grant plus repayable advance, up to €2M, over up to 36 months [w2]. Costs from before the application date don't count [w2], so apply before the R&D programme the round pays for starts. The round makes the application credible (judgement).
- **JEI status (France's Young Innovative Company scheme) is probably what you're missing.** At five years old you are within its age limit [w1]. It exempts employer contributions on R&D staff, up to €240,300 per site per year [w1]. If your 15 R&D staff earn about €65k each, you probably reach that cap (judgement; please send the real payroll). The round could cost you the status: at least 50% of the capital must stay with qualifying shareholders [w1]. Have your lawyer test the cap table after the round before you sign.
- **The EU's EIC Accelerator** funds single SMEs whose technology is close to market (TRL 6 to 8) [c1][c4][c7]. It moves more slowly than your round (judgement).

Has Bpifrance already backed you, and do you hold JEI today?

```mandate-board
{
  "title": "French deeptech SAS: public money alongside a EUR 12M Series A",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "field",
      "title": "Who sits under whom",
      "explains": "EU money comes through the EIC; French money through Bpifrance and the social-security exemption for young innovative companies (JEI); the region is still to be checked.",
      "nodes": [
        {"id": "eu-eismea", "label": "EISMEA (EU executive agency)", "kind": "institution", "cite": ["c1"]},
        {"id": "eu-eic-acc", "label": "EIC Accelerator", "kind": "instrument", "parent": "eu-eismea", "status": "probe", "note": "Single SME, technology close to market (TRL 6-8); slower clock than the round.", "cite": ["c1", "c4", "c7"]},
        {"id": "fr-state", "label": "French State", "kind": "ministry", "cite": ["judgement"]},
        {"id": "fr-bpi", "label": "Bpifrance", "kind": "institution", "parent": "fr-state", "cite": ["w2"]},
        {"id": "fr-add", "label": "Deeptech development aid (grant + repayable advance)", "kind": "instrument", "parent": "fr-bpi", "status": "open", "note": "Up to EUR 2M, 36 months; file before costs start.", "cite": ["w2"]},
        {"id": "fr-jei", "label": "JEI status: employer contribution exemption on R&D staff", "kind": "programme", "parent": "fr-state", "status": "open", "note": "Within 11 years; 20% R&D share; 50% capital rule.", "cite": ["w1"]},
        {"id": "fr-aura", "label": "Auvergne-Rhone-Alpes Region", "kind": "regional_body", "parent": "fr-state", "status": "probe", "note": "Next to research.", "cite": ["judgement"]}
      ],
      "cite": ["w1", "w2", "c1"]
    }
  ],
  "risks_flags": [
    {"id": "start-of-work", "kind": "deal_breaker", "severity": "high", "title": "Costs incurred before the Bpifrance application do not count", "fix": "File the deeptech aid application before the round-funded R&D programme starts.", "cite": ["w2"]},
    {"id": "jei-capital", "kind": "deal_breaker", "severity": "high", "title": "The round may break JEI's 50% qualifying-capital rule", "fix": "Counsel tests the post-money cap table against the JEI holder list before signing.", "cite": ["w1"]},
    {"id": "jei-rd-share", "kind": "flag", "severity": "medium", "title": "JEI needs R&D at least 20% of charges", "fix": "Check the ratio on the post-round budget; hiring sales staff dilutes it.", "cite": ["w1"]}
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 12000000, "label": "Series A"},
    "instruments": [
      {"id": "series-a", "name": "Series A equity", "type": "equity", "amount": 12000000, "terms": "Carries everything; the dearest money (dilution, VC target returns)", "status": "in_progress", "cite": ["judgement"]},
      {"id": "add", "name": "Bpifrance deeptech development aid", "type": "grant", "amount_max": 2000000, "terms": "Carries R&D programme costs; cheap (grant plus repayable advance, no dilution)", "status": "probe", "cite": ["w2"]},
      {"id": "jei", "name": "JEI social contribution exemption", "type": "grant", "amount_max": 240300, "terms": "Carries R&D payroll; cheapest money (no cost, no dilution), per establishment per year", "status": "probe", "cite": ["w1"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "qualify", "label": "This week", "steps": [
        {"id": "q-bpi-history", "label": "Confirm prior Bpifrance support and JEI status", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "q-payroll", "label": "Send R&D payroll to size the JEI exemption", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "no-sha-yet", "label": "Do not sign until the post-money cap table passes the JEI capital test (blocked until checked)", "start": 0, "end": 2, "owner": "client", "status": "blocked", "cite": ["w1"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-close", "label": "Round signing: the latest point to apply for the Bpifrance aid", "start": 2, "milestone": true, "owner": "us", "status": "planned", "cite": ["judgement"]},
        {"id": "w-jei-2028", "label": "JEI social exemption runs for companies created before 31 Dec 2028: watch the finance laws", "start": 12, "milestone": true, "owner": "us", "status": "planned", "cite": ["w1"]}
      ]}
    ]
  }
}
```

Sources: [w1] [service-public.gouv.fr, JEI](https://entreprendre.service-public.gouv.fr/vosdroits/F31188) (7 Dec 2026); [w2] [Infogreffe, Aide au développement DeepTech](https://mesaidespubliques.infogreffe.fr/aides/aide-au-developpement-deeptech) (secondary source, 7 Dec 2026); [c1][c4][c7] [EIC Accelerator](https://eic.ec.europa.eu/eic-funding-opportunities/eic-accelerator_en).

## Turn 3: the founder (answer, if_asked)

> We have had the young innovative company status since 2022 and we claim the research tax credit.

## Turn 3: Wincent

Good. JEI and the research tax credit already run, so the biggest sources of money that don't dilute you are in hand. Two things are still missing.

1. **The round could cost you JEI.** At least 50% of the capital must stay with qualifying shareholders [w1]. Have your lawyer test the cap table after the round before you sign (judgement).
2. **New public money doesn't simply add to the tax credit.** Grants and repayable advances on eligible costs are deducted from the credit's base [w3]. €1.5M of Bpifrance deeptech aid [w2] would cut the credit by about €450k at a 30% rate (rate unverified). It is still worth taking: the aid pays its full amount, the credit only a share (judgement).

What opens next:
- **Bpifrance's deeptech aid**, applied for before the R&D programme starts [w2].
- **The Region's R&D Booster**, for a prototype built with a regional lab. It pays up to 35% as a grant, and the deadline is 2 March 2027 [w4].

Two questions:
- Is Bpifrance, or a fund it backs, investing in this round?
- Does the R&D plan include work with a public lab?

```mandate-board
{
  "title": "French deeptech SAS: public money alongside a EUR 12M Series A",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "field",
      "title": "Who sits under whom",
      "explains": "EU money through the EIC; French money through Bpifrance and the State's JEI and tax credit; regional money through the Auvergne-Rhone-Alpes Region.",
      "nodes": [
        {"id": "eu-eismea", "label": "EISMEA (EU executive agency)", "kind": "institution", "cite": ["c1"]},
        {"id": "eu-eic-acc", "label": "EIC Accelerator", "kind": "instrument", "parent": "eu-eismea", "status": "probe", "note": "Single SME, technology close to market (TRL 6-8); slower clock than the round.", "cite": ["c1", "c4", "c7"]},
        {"id": "fr-state", "label": "French State", "kind": "ministry", "cite": ["judgement"]},
        {"id": "fr-bpi", "label": "Bpifrance", "kind": "institution", "parent": "fr-state", "cite": ["w2"]},
        {"id": "fr-add", "label": "Deeptech development aid (grant + repayable advance)", "kind": "instrument", "parent": "fr-bpi", "status": "open", "note": "Up to EUR 2M, 36 months; file before costs start; reduces the research tax credit base.", "cite": ["w2", "w3"]},
        {"id": "fr-jei", "label": "JEI status (held since 2022)", "kind": "programme", "parent": "fr-state", "status": "open", "note": "Held; the round's cap table must keep 50% with qualifying holders.", "cite": ["w1"]},
        {"id": "fr-cir", "label": "Research tax credit (claimed)", "kind": "programme", "parent": "fr-state", "status": "open", "note": "Held; public subsidies on the same costs are deducted from its base.", "cite": ["w3"]},
        {"id": "fr-aura", "label": "Conseil regional Auvergne-Rhone-Alpes", "kind": "regional_body", "parent": "fr-state", "cite": ["c9"]},
        {"id": "fr-aura-dga", "label": "DGA Economie, formation, enseignement superieur et innovation", "kind": "division", "parent": "fr-aura", "cite": ["c12"]},
        {"id": "fr-aura-booster", "label": "R&D Booster", "kind": "instrument", "parent": "fr-aura-dga", "status": "probe", "note": "Prototype with a regional lab; up to 35% subsidy for a small company; due 2 Mar 2027.", "cite": ["w4"]},
        {"id": "fr-arae", "label": "Auvergne-Rhone-Alpes Entreprises (regional agency)", "kind": "regional_body", "parent": "fr-aura", "status": "probe", "cite": ["c8"]}
      ],
      "cite": ["w1", "w2", "w3", "w4", "c1", "c9", "c12"]
    }
  ],
  "risks_flags": [
    {"id": "start-of-work", "kind": "deal_breaker", "severity": "high", "title": "Costs incurred before the Bpifrance application do not count", "fix": "File the deeptech aid application before the round-funded R&D programme starts.", "cite": ["w2"]},
    {"id": "jei-capital", "kind": "deal_breaker", "severity": "high", "title": "The round may break JEI's 50% qualifying-capital rule", "fix": "Counsel tests the post-money cap table against the JEI holder list before signing.", "cite": ["w1"]},
    {"id": "cir-offset", "kind": "flag", "severity": "medium", "title": "Public aid on CIR-eligible costs is deducted from the tax credit base", "fix": "Model aid and credit together; the net gain is the aid less the credit forgone.", "cite": ["w3"]}
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 12000000, "label": "Series A"},
    "instruments": [
      {"id": "series-a", "name": "Series A equity", "type": "equity", "amount": 12000000, "terms": "Carries everything; the dearest money (dilution, VC target returns)", "status": "in_progress", "cite": ["judgement"]},
      {"id": "jei", "name": "JEI social contribution exemption", "type": "grant", "amount_max": 240300, "terms": "Carries R&D payroll; cheapest money, per establishment per year; held", "status": "secured", "cite": ["w1"]},
      {"id": "cir", "name": "Research tax credit", "type": "grant", "terms": "Carries R&D costs; claimed; reduced by any subsidy on the same costs", "status": "secured", "cite": ["w3"]},
      {"id": "add", "name": "Bpifrance deeptech development aid", "type": "grant", "amount_max": 2000000, "terms": "Carries the R&D programme; cheap (grant plus 0-cost advance), but cuts the CIR base", "status": "probe", "cite": ["w2", "w3"]},
      {"id": "booster", "name": "Regional R&D Booster", "type": "grant", "terms": "Carries a lab-partnered prototype; up to 35% subsidy for a small company", "status": "probe", "cite": ["w4"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "qualify", "label": "This week", "steps": [
        {"id": "q-bpi-history", "label": "Confirm whether Bpifrance or a fund it backs is in the round", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "q-lab", "label": "Confirm whether the R&D plan involves a public lab", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "no-sha-yet", "label": "Do not sign until the post-money cap table passes the JEI capital test (blocked until checked)", "start": 0, "end": 2, "owner": "client", "status": "blocked", "cite": ["w1"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-close", "label": "Round signing: the latest point to apply for the Bpifrance aid", "start": 2, "milestone": true, "owner": "us", "status": "planned", "cite": ["judgement"]},
        {"id": "w-booster", "label": "R&D Booster deadline, 2 March 2027 at noon", "start": "2027-03-02", "milestone": true, "owner": "us", "status": "planned", "cite": ["w4"]},
        {"id": "w-jei-2028", "label": "JEI social exemption runs for companies created before 31 Dec 2028: watch the finance laws", "start": 12, "milestone": true, "owner": "us", "status": "planned", "cite": ["w1"]}
      ]}
    ]
  }
}
```

Sources: [w1](https://entreprendre.service-public.gouv.fr/vosdroits/F31188) · [w2](https://mesaidespubliques.infogreffe.fr/aides/aide-au-developpement-deeptech) · [w3](https://bofip.impots.gouv.fr/bofip/4680-PGP.html) · [w4](https://les-aides.fr/aide/aFlf3w/region-auvergne-rhone-alpes/r-d-booster-auvergne-rhone-alpes.html) · [c1][c4][c7] EIC · [c9][c12] regional organisation chart

## Turn 4: the founder (options, script)

> OK, that is the picture. What are our options, broadly?

## Turn 4: Wincent

There are four broad families of option. The board shows each one with its status.

1. **Protect what you already have.** JEI and the research tax credit are your cheapest money [w1][w3]. The only threat is the round itself, through JEI's 50% qualifying-capital test [w1].
2. **Money alongside the round that doesn't dilute you.**
   - **Bpifrance's deeptech aid:** up to €2M, the fastest and closest fit [w2].
   - **The Region's R&D Booster:** only if a regional lab is part of the work. Deadline 2 March 2027 [w4].
   - **The EU's EIC Accelerator grant:** larger and slower, open to a single SME like you [c1][c7]. Recent grants are close to €2.5M (register records).

   Each of these reduces your tax credit on the same costs [w3].
3. **Public investors joining the round.**
   - **The EIC Fund** can invest alongside the Accelerator grant (amounts unverified).
   - **Bpifrance** may invest directly or through funds it backs (unverified).

   Either would add money to the round, not replace your lead.
4. **Debt.** Innovation loans or venture debt come after the close (judgement). Parked for now.

No recommendation yet. Two questions:
- Do you lean towards non-dilutive money around the round, or a public investor in it?
- Is Bpifrance, or a fund it backs, already a shareholder?

```mandate-board
{
  "title": "French deeptech SAS: public money alongside a EUR 12M Series A",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eic-grant", "name": "EIC Accelerator grant", "institution": "EISMEA", "status": "probe", "why": "Open to a single SME in a member state at TRL 6-8; slower clock than the round.", "conditions": ["Single SME applicant", "TRL 6-8", "Established in a member state"], "cite": ["c1", "c4", "c7"]},
        {"id": "eic-equity", "name": "EIC Fund equity alongside the grant", "institution": "EIC Fund", "status": "probe", "why": "Public equity into the round; amounts and terms to confirm.", "cite": ["unverified"]}
      ]},
      {"id": "fr", "level": "national", "label": "France", "country": "FR", "doors": [
        {"id": "jei", "name": "JEI social contribution exemption", "institution": "URSSAF / State", "status": "open", "why": "Held since 2022; at risk if the round breaks the 50% capital test.", "cite": ["w1"]},
        {"id": "cir", "name": "Research tax credit", "institution": "Tax administration", "status": "open", "why": "Claimed; public aid on the same costs is deducted from its base.", "cite": ["w3"]},
        {"id": "add", "name": "Deeptech development aid", "institution": "Bpifrance", "status": "open", "why": "Grant plus repayable advance up to EUR 2M; file before costs start.", "conditions": ["Registered in France", "No costs before filing", "Programme up to 36 months"], "cite": ["w2"]},
        {"id": "bpi-equity", "name": "Bpifrance co-investment in the round", "institution": "Bpifrance", "status": "probe", "why": "Depends on who is in the round; not yet researched.", "cite": ["unverified"]},
        {"id": "debt", "name": "Innovation loans / venture debt", "institution": "Bpifrance or banks", "status": "park", "why": "Comes after the close, sized on the new equity.", "cite": ["judgement"]}
      ]},
      {"id": "aura", "level": "regional", "label": "Auvergne-Rhone-Alpes", "country": "FR", "doors": [
        {"id": "booster", "name": "R&D Booster", "institution": "Conseil regional Auvergne-Rhone-Alpes", "status": "probe", "why": "Only with a regional research partner; due 2 March 2027.", "conditions": ["Public-private partnership with a regional lab", "Project EUR 250k-1M"], "cite": ["w4"]},
        {"id": "aura-equity", "name": "Regional innovation equity fund", "institution": "Region", "status": "park", "why": "Tickets reported at EUR 200k-1M, small next to a EUR 12M round.", "cite": ["unverified"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "bpi", "name": "Bpifrance", "side": "public-capital", "country": "FR", "units": [{"id": "bpi-innov", "name": "Direction Innovation", "roles": [
        {"id": "bpi-innov-head", "role": "Executive Director, Innovation: Paul-Francois Fournier (as of 2026-11-18); for an escalation, not the first call", "priority": "P1", "reach": "Top-down via your lead VC or Bpifrance relationship", "status": "to_approach", "cite": ["c41"]},
        {"id": "bpi-grenoble", "role": "Innovation account manager at the Bpifrance regional office covering Grenoble", "priority": "P2", "reach": "Your existing Bpifrance contact, or the regional office", "status": "to_approach", "cite": ["unverified"]}
      ]}]},
      {"id": "aura", "name": "Conseil regional Auvergne-Rhone-Alpes", "side": "public-capital", "country": "FR", "units": [{"id": "aura-desri", "name": "Direction de l'enseignement superieur, de la recherche et de l'innovation", "roles": [
        {"id": "aura-therond", "role": "Director, higher education, research and innovation: Charles Therond (as of 2026-11-23)", "priority": "P1", "reach": "The R&D Booster call inbox, then the director", "status": "to_approach", "cite": ["c45", "w4"]},
        {"id": "aura-leroux", "role": "Deputy director-general, economy and innovation: Antoine Leroux (as of 2026-11-23)", "priority": "P2", "reach": "Only for an escalation", "status": "to_approach", "cite": ["c43"]}
      ]}]},
      {"id": "aura-pol", "name": "Conseil regional Auvergne-Rhone-Alpes (elected)", "side": "political", "country": "FR", "units": [{"id": "aura-vp", "name": "Executive", "roles": [
        {"id": "aura-vp-eco", "role": "Vice-president for economy / innovation (holder not checked)", "priority": "P2", "reach": "Via your local elected officials or the Grenoble ecosystem", "status": "to_approach", "cite": ["unverified"]}
      ]}]},
      {"id": "eic", "name": "European Innovation Council / EISMEA", "side": "public-capital", "country": "EU", "units": [{"id": "eic-acc", "name": "EIC Accelerator", "roles": [
        {"id": "eic-pm", "role": "EIC programme manager for your technology field", "priority": "P1", "reach": "EIC events or the national contact point", "status": "to_approach", "cite": ["unverified"]},
        {"id": "eic-ncp", "role": "French national contact point for the EIC", "priority": "P2", "reach": "The national contact point network", "status": "to_approach", "cite": ["unverified"]}
      ]}]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 12000000, "label": "Series A"},
    "instruments": [
      {"id": "series-a", "name": "Series A equity", "type": "equity", "amount": 12000000, "terms": "Carries everything; the dearest money (dilution, VC target returns)", "status": "in_progress", "cite": ["judgement"]},
      {"id": "jei", "name": "JEI social contribution exemption", "type": "grant", "amount_max": 240300, "terms": "Carries R&D payroll; cheapest money, per establishment per year; held", "status": "secured", "cite": ["w1"]},
      {"id": "cir", "name": "Research tax credit", "type": "grant", "terms": "Carries R&D costs; claimed; reduced by any subsidy on the same costs", "status": "secured", "cite": ["w3"]},
      {"id": "add", "name": "Bpifrance deeptech development aid", "type": "grant", "amount_max": 2000000, "terms": "Carries the R&D programme; cheap (grant plus advance), but cuts the CIR base", "status": "probe", "cite": ["w2", "w3"]},
      {"id": "eic-grant", "name": "EIC Accelerator grant", "type": "grant", "amount_max": 2500000, "terms": "Carries scale-up to market; no dilution, competitive and slow", "status": "probe", "cite": ["unverified"]},
      {"id": "eic-equity", "name": "EIC Fund equity", "type": "public_coinvest", "terms": "Adds equity to the round; dilutive but patient capital", "status": "probe", "cite": ["c4", "unverified"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "qualify", "label": "This week", "steps": [
        {"id": "q-lean", "label": "Decide: non-dilutive around the round, or a public co-investor in it", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "q-bpi-history", "label": "Confirm whether Bpifrance or a fund it backs is in the round", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "no-sha-yet", "label": "Do not sign until the post-money cap table passes the JEI capital test (blocked until checked)", "start": 0, "end": 2, "owner": "client", "status": "blocked", "cite": ["w1"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-close", "label": "Round signing: the latest point to apply for the Bpifrance aid", "start": 2, "milestone": true, "owner": "us", "status": "planned", "cite": ["judgement"]},
        {"id": "w-booster", "label": "R&D Booster deadline, 2 March 2027 at noon", "start": "2027-03-02", "milestone": true, "owner": "us", "status": "planned", "cite": ["w4"]},
        {"id": "w-eic", "label": "Next EIC Accelerator cut-off (date to confirm)", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-jei-2028", "label": "JEI social exemption runs for companies created before 31 Dec 2028: watch the finance laws", "start": 12, "milestone": true, "owner": "us", "status": "planned", "cite": ["w1"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "start-of-work", "kind": "deal_breaker", "severity": "high", "title": "Costs incurred before the Bpifrance application do not count", "fix": "File the deeptech aid application before the round-funded R&D programme starts.", "cite": ["w2"]},
    {"id": "jei-capital", "kind": "deal_breaker", "severity": "high", "title": "The round may break JEI's 50% qualifying-capital rule", "fix": "Counsel tests the post-money cap table against the JEI holder list before signing.", "cite": ["w1"]},
    {"id": "cir-offset", "kind": "flag", "severity": "medium", "title": "Public aid on CIR-eligible costs is deducted from the tax credit base", "fix": "Model aid and credit together; the net gain is the aid less the credit forgone.", "cite": ["w3"]},
    {"id": "eic-equity-terms", "kind": "flag", "severity": "low", "title": "A public co-investor brings its own rights into the shareholders' agreement", "fix": "Leave room in the agreement now; negotiate rights if it comes in.", "cite": ["judgement"]}
  ]
}
```

Sources: [w1](https://entreprendre.service-public.gouv.fr/vosdroits/F31188) · [w2](https://mesaidespubliques.infogreffe.fr/aides/aide-au-developpement-deeptech) · [w3](https://bofip.impots.gouv.fr/bofip/4680-PGP.html) · [w4](https://les-aides.fr/aide/aFlf3w/region-auvergne-rhone-alpes/r-d-booster-auvergne-rhone-alpes.html) · [c1][c4][c7] EIC · [c41][c43][c45] official organisation charts

## Turn 5: the founder (pushback, script)

> Our lead VC says public money only slows a round down, so close first and look at it afterwards. Is that wrong?

## Turn 5: Wincent

Your lead is half right. Right that no public decision should be a condition of closing: a Bpifrance or EIC committee must never hold up the signature (judgement). Wrong that all of it can wait until afterwards. Three things cost you no time now, and are lost or harder if you leave them:

1. **Test JEI before signing.** If the round breaks the 50% qualifying-capital rule [w1], you lose an exemption worth up to €240,300 a year [w1]. That is a legal check on the cap table, not a delay.
2. **Apply for Bpifrance's deeptech aid before the R&D programme starts.** Costs incurred before you apply don't count [w2]. Applying doesn't mean waiting for a decision: the round closes on its own timetable and the aid follows. If the R&D plan starts the day the money arrives, everything spent before the application falls outside the aid (judgement).
3. **Leave room in the shareholders' agreement** for a public investor and a later EIC Fund investment (judgement).

Everything else, the EIC Accelerator and the regional route, can follow the close (judgement).

My priorities: protect JEI, apply for the Bpifrance aid alongside the round, and go for the EIC after the close.

Does the R&D programme the round pays for start at the close, or is it already running?

```mandate-board
{
  "title": "French deeptech SAS: public money alongside a EUR 12M Series A",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "Close on the VC's clock: no public decision in the closing conditions.",
      "Before signing: test the post-money cap table against JEI's 50% capital rule.",
      "In parallel: file Bpifrance deeptech aid before the round-funded R&D starts.",
      "After close: EIC Accelerator (grant, optional EIC Fund equity); R&D Booster if a regional lab is involved."
    ],
    "confidence": "medium",
    "confidence_why": "Rules found are cited; the R&D start date and cap table decide how much is kept.",
    "open_question": "Does the round-funded R&D programme start at close or is it already running?",
    "cite": ["w1", "w2", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "fr", "level": "national", "label": "France", "country": "FR", "doors": [
        {"id": "jei", "name": "JEI social contribution exemption", "institution": "URSSAF / State", "status": "open", "why": "Priority 1: protect it at signing (50% capital test).", "cite": ["w1"]},
        {"id": "add", "name": "Deeptech development aid", "institution": "Bpifrance", "status": "open", "why": "Priority 2: file in parallel with the round, before costs start.", "cite": ["w2"]},
        {"id": "bpi-equity", "name": "Bpifrance co-investment in the round", "institution": "Bpifrance", "status": "park", "why": "The lead does not want public money in this round; revisit at the next round.", "cite": ["judgement"]}
      ]},
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eic-grant", "name": "EIC Accelerator grant", "institution": "EISMEA", "status": "probe", "why": "Priority 3: after the close, on the next cut-off.", "cite": ["c1", "c7"]},
        {"id": "eic-equity", "name": "EIC Fund equity alongside the grant", "institution": "EIC Fund", "status": "probe", "why": "After the close; keep room in the shareholders' agreement.", "cite": ["unverified"]}
      ]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "round", "label": "Round (VC's clock)", "steps": [
        {"id": "jei-test", "label": "Counsel tests the post-money cap table against the JEI 50% rule", "start": 0, "end": 1, "owner": "client", "status": "planned", "cite": ["w1"]},
        {"id": "sha-room", "label": "Shareholders' agreement leaves room for a public co-investor", "start": 0.5, "end": 2, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "signing", "label": "Signing (6-10 weeks)", "start": 2.25, "milestone": true, "owner": "client", "status": "planned", "depends_on": ["jei-test"], "cite": ["judgement"]}
      ]},
      {"id": "public", "label": "Public money (parallel, never a closing condition)", "steps": [
        {"id": "add-file", "label": "File Bpifrance deeptech aid before the R&D programme starts", "start": 0.5, "end": 2, "owner": "client", "status": "planned", "cite": ["w2"]},
        {"id": "eic-prep", "label": "Prepare EIC Accelerator application", "start": 2.5, "end": 5, "owner": "client", "status": "planned", "depends_on": ["signing"], "cite": ["judgement"]},
        {"id": "no-condition", "label": "Do not make any public decision a closing condition (blocked by design)", "start": 0, "end": 2.25, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-booster", "label": "R&D Booster deadline, 2 March 2027 at noon", "start": "2027-03-02", "milestone": true, "owner": "us", "status": "planned", "cite": ["w4"]},
        {"id": "w-eic", "label": "Next EIC Accelerator cut-off (date to confirm)", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-jei-2028", "label": "JEI social exemption runs for companies created before 31 Dec 2028: watch the finance laws", "start": 12, "milestone": true, "owner": "us", "status": "planned", "cite": ["w1"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "vc-sequencing", "kind": "flag", "severity": "high", "title": "\"Close first, public money later\" loses costs incurred before filing", "fix": "File the Bpifrance aid in parallel; it never becomes a closing condition.", "cite": ["w2"]}
  ]
}
```

Sources: [w1](https://entreprendre.service-public.gouv.fr/vosdroits/F31188) · [w2](https://mesaidespubliques.infogreffe.fr/aides/aide-au-developpement-deeptech) · [w4](https://les-aides.fr/aide/aFlf3w/region-auvergne-rhone-alpes/r-d-booster-auvergne-rhone-alpes.html) · [c1][c7] EIC

## Turn 6: the founder (pushback, script)

> For Germany we'll just start selling and see whether support makes sense once we have traction. Fine?

## Turn 6: Wincent

Not quite. Selling first is fine; spending first is what costs you. Most of the support for entering Germany sits in France, and it covers the spending before traction, not after.

**Bpifrance's prospecting insurance (Assurance Prospection)** covers the cost of opening a foreign market. It works for any country not on its exclusion list [w5].
- It advances 50% or 65% of an agreed budget (minimum €30k), for a 3% premium [w5].
- You repay 10% of the export turnover you then make there. If it fails, you repay only 30% [w5].
- The company must already be selling, not in R&D [w5]. That fits you.
- Only spending within the contract's prospecting period counts [w5]. Apply before the first German trade fair, hire or sales agent. Whether earlier costs count is unconfirmed (unverified).

**In Germany**, the federal R&D programme for SMEs requires a German establishment (register record, to confirm). Having people there would open it.

**Not yet:** a German company set up only to chase grants (judgement). If your product needs certification to be sold in Germany, I'll pass that to Regina.

How will you enter Germany: from Grenoble, through a distributor, or with people on the ground?

```mandate-board
{
  "title": "French deeptech SAS: public money alongside a EUR 12M Series A",
  "stage": "prioritise",
  "routes": {
    "levels": [
      {"id": "fr-export", "level": "national", "label": "France (for Germany)", "country": "FR", "doors": [
        {"id": "ap", "name": "Assurance Prospection", "institution": "Bpifrance Assurance Export (for the State)", "status": "open", "why": "Covers German prospecting costs; you are selling, not in R&D; file before you spend.", "conditions": ["Turnover under EUR 500M", "At least 12 months of accounts", "Selling products, not in R&D", "French share at least 20%", "Budget at least EUR 30k"], "cite": ["w5"]}
      ]},
      {"id": "de", "level": "national", "label": "Germany", "country": "DE", "doors": [
        {"id": "zim", "name": "ZIM (federal SME R&D programme)", "institution": "Federal economy ministry", "status": "park", "why": "Needs a German establishment; none today. Reopens if you put people in Germany.", "cite": ["unverified"]}
      ]}
    ]
  },
  "process_maps": [
    {
      "id": "ap-process",
      "title": "How Assurance Prospection works",
      "explains": "Apply, get half the advance at signing, spend, declare, then repay from German sales.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "client", "name": "Your company", "side": "market"},
        {"id": "bpi-ae", "name": "Bpifrance Assurance Export", "side": "public-capital"}
      ],
      "steps": [
        {"id": "s1", "label": "Online application with budget", "kind": "document", "actor": "client", "cite": ["w5"], "gates": [{"label": "Turnover under EUR 500M", "cite": ["w5"]}, {"label": "At least 12 months of accounts", "cite": ["w5"]}, {"label": "Selling, not in R&D", "cite": ["w5"]}, {"label": "French share at least 20%", "cite": ["w5"]}, {"label": "Kbis, tax return, signed cap table, tax and social certificates", "cite": ["w5"]}]},
        {"id": "s2", "label": "Bpifrance decides", "kind": "decision", "actor": "bpi-ae", "timing": "15 working days from a complete file", "cite": ["w5"]},
        {"id": "s3", "label": "Contract signed; 50% of the advance paid, less the 3% premium", "kind": "step", "actor": "bpi-ae", "cite": ["w5"]},
        {"id": "s4", "label": "Prospecting period: spend on Germany", "kind": "step", "actor": "client", "timing": "2 or 3 years", "cite": ["w5"]},
        {"id": "s5", "label": "Declare eligible spending; balance paid", "kind": "document", "actor": "client", "timing": "12 months at the earliest", "cite": ["w5"]},
        {"id": "s6", "label": "Repay 10% of export turnover in the zone; 30% minimum", "kind": "step", "actor": "client", "timing": "after a 2-year grace period", "cite": ["w5"]}
      ],
      "flow": [{"from": "s1", "to": "s2"}, {"from": "s2", "to": "s3"}, {"from": "s3", "to": "s4"}, {"from": "s4", "to": "s5"}, {"from": "s5", "to": "s6"}],
      "leverage": [
        {"id": "ap-timing", "at": "s1", "kind": "timing_window", "label": "File before the first German spend", "why": "Only spending within the contract's prospecting period counts.", "how": "Your finance lead files online before booking the first fair or hire.", "side": "public-capital", "cite": ["w5"]}
      ],
      "cite": ["w5"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 12000000, "label": "Series A"},
    "instruments": [
      {"id": "ap", "name": "Assurance Prospection (Germany)", "type": "guarantee_debt", "terms": "Carries German market-entry costs; cheap: 3% premium, repaid only from German sales, 30% minimum if it fails", "status": "probe", "cite": ["w5"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "germany", "label": "Germany entry", "steps": [
        {"id": "q-entry", "label": "Decide the entry model: from Grenoble, a distributor, or people in Germany", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "ap-file", "label": "File Assurance Prospection before the first German spend", "start": 0.5, "end": 1.5, "owner": "client", "status": "planned", "depends_on": ["q-entry"], "cite": ["w5"]},
        {"id": "no-gmbh", "label": "Do not set up a German entity only to chase grants (blocked)", "start": 0, "end": 3, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-zim", "label": "ZIM reopens if staff are placed in Germany", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "spend-before-ap", "kind": "deal_breaker", "severity": "high", "title": "German spend before the Assurance Prospection contract may not be covered", "fix": "File before the first fair, hire or agent; confirm the period's start rule with Bpifrance.", "cite": ["w5", "unverified"]},
    {"id": "regina-de-cert", "kind": "flag", "severity": "medium", "title": "Product rules for selling in Germany: for Regina", "fix": "Regina checks whether the product needs certification before the first sale.", "cite": ["judgement"]}
  ]
}
```

Source: [w5] [Bpifrance, Le guide de l'Assurance Prospection 2026](https://assurance-export.bpifrance.fr/storage/sites/26/2025/06/Guide-Assurance-Prospection_2026.pdf), retrieved 7 Dec 2026.

## Turn 7: the founder (brief, script)

> We are running out of time on our side. Can you write up what we have as a brief now?

## Turn 7: Wincent

# Brief: public money alongside your €12M Series A

**The answer.** Close the round on your lead investor's timetable, and don't make any public decision a condition of closing (judgement). Alongside it, at no cost in time:
- protect JEI at signing [w1];
- apply for Bpifrance's deeptech aid before the R&D starts [w2];
- apply for Bpifrance's prospecting insurance before any spending on Germany [w5].

The EU's EIC Accelerator comes after the close [c1].

**Your next three moves**
1. **This week:** your lawyer checks the cap table after the round against JEI's rule that at least 50% of the capital stays with qualifying shareholders [w1].
2. **Within four weeks, before the R&D starts:** apply for the Bpifrance deeptech aid through your Bpifrance regional innovation manager. Costs from before the application don't count [w2].
3. **Before the first German trade fair, hire or sales agent:** apply online for Assurance Prospection [w5].

**Who to talk to**

| Route | Body > directorate > unit | Person, role, as of | Why this level |
|---|---|---|---|
| France: deeptech aid | Bpifrance > executive committee > Direction Innovation [c41] | Paul-François Fournier, Executive Director, 18 Nov 2026 [c41]. Regional innovation manager: none named (Bpifrance's organisation chart checked) | Escalation only; the regional manager handles the application |
| France: Assurance Prospection for Germany | Bpifrance > executive committee > Direction Export [c49] | Olivier Vincent, Executive Director, 18 Nov 2026 [c49] | Escalation only; you apply online [w5] |
| Auvergne-Rhône-Alpes: R&D Booster | Conseil régional > DGA Économie et innovation [c12] > research and innovation directorate [c45] | Charles Thérond, Director, 23 Nov 2026 [c45] | Owns the programme; only relevant with a regional lab |
| EU: EIC Accelerator | EISMEA > EIC > Accelerator unit [c55] | Denisa Perrin, Head of Unit, 18 Nov 2026 [c55] | Runs the programme; after the close |
| Germany: ZIM (federal R&D programme for SMEs) | Federal economy ministry | Parked | Needs a German establishment (register record) |

**What to expect on the lead route (Bpifrance deeptech aid)**
- **Steps:** apply, Bpifrance reviews, and the aid is paid in two or three instalments over up to 36 months [w2].
- **Size:** up to €2M, as a grant plus a repayable advance [w2]. It reduces your research tax credit [w3].
- **Odds:** good for a funded deeptech SME with JEI (judgement). How long the review takes is unverified.

**What we need you to decide**
1. **When the R&D starts.** We recommend applying for the Bpifrance aid first.
2. **How you enter Germany.** We recommend selling from Grenoble or through a distributor, covered by Assurance Prospection.
3. **Room for a public investor in the shareholders' agreement.** We recommend yes.

## Detail

**Options weighed**
- **JEI and the research tax credit:** already held. Protect them first [w1][w3].
- **Bpifrance deeptech aid:** the lead source of new money [w2].
- **Assurance Prospection for Germany:** second [w5].
- **EIC Accelerator grant and EIC Fund equity:** after the close [c1][c4][c7].
- **R&D Booster:** only with a regional lab; deadline 2 March 2027 [w4].
- **Bpifrance investing in this round:** parked at your lead investor's wish (judgement).
- **ZIM:** parked (register record).
- **Debt:** after the close (judgement).

**Second contacts (P2):**
- **Region:** Antoine Leroux, deputy director-general, 23 Nov 2026 [c43].
- **EIC:** Marco Grancagnolo, Head of Sector, Open Accelerator, 18 Nov 2026 [c60].

**Not yet:** no public decision as a condition of closing, and no German company set up only to chase grants (judgement).

**Risks:**
- The round could break JEI's capital test [w1].
- Costs incurred before an application are lost [w2].
- Public aid reduces the research tax credit [w3].
- Product rules for selling in Germany are a question for Regina.

**Precedents:** recent EIC Accelerator grants were close to €2.5M in 2026 (register records; none of them French companies). None found for Bpifrance or the Region.

**Still open:**
- Is Bpifrance, or a fund it backs, a shareholder?
- Does the R&D involve a public lab?
- What is your actual R&D payroll?

**Sources:** [w1] [service-public.gouv.fr F31188](https://entreprendre.service-public.gouv.fr/vosdroits/F31188); [w2] [Infogreffe deeptech aid page](https://mesaidespubliques.infogreffe.fr/aides/aide-au-developpement-deeptech) (secondary source); [w3] [BOFiP BOI-BIC-RICI-10-10-30-20](https://bofip.impots.gouv.fr/bofip/4680-PGP.html); [w4] [les-aides.fr R&D Booster](https://les-aides.fr/aide/aFlf3w/region-auvergne-rhone-alpes/r-d-booster-auvergne-rhone-alpes.html) (secondary source); [w5] [Bpifrance Assurance Prospection guide 2026](https://assurance-export.bpifrance.fr/storage/sites/26/2025/06/Guide-Assurance-Prospection_2026.pdf); [c1][c4][c7] EIC Accelerator page; [c12][c43][c45] official regional directory; [c41][c49] Bpifrance governance page; [c55][c60] EISMEA organisation chart.

```mandate-board
{
  "title": "French deeptech SAS: public money alongside a EUR 12M Series A",
  "stage": "write_up",
  "answer": {
    "lines": [
      "Close on the lead VC's clock; no public decision in the closing conditions.",
      "Before signing: test the post-money cap table against JEI's 50% capital rule.",
      "Alongside: file Bpifrance deeptech aid before the R&D starts, and Assurance Prospection before any German spend.",
      "After close: EIC Accelerator; R&D Booster only with a regional lab."
    ],
    "confidence": "medium",
    "confidence_why": "Rules are cited; the R&D start date, cap table and Germany entry model decide how much is kept.",
    "open_question": "When does the round-funded R&D programme start?",
    "cite": ["w1", "w2", "w5", "c1", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eic-grant", "name": "EIC Accelerator grant", "institution": "EISMEA", "status": "probe", "why": "Open to a single SME in a member state at TRL 6-8; after the close.", "conditions": ["Single SME applicant", "TRL 6-8", "Established in a member state"], "cite": ["c1", "c4", "c7"]},
        {"id": "eic-equity", "name": "EIC Fund equity alongside the grant", "institution": "EIC Fund", "status": "probe", "why": "Public equity after the close; keep room in the shareholders' agreement.", "cite": ["unverified"]}
      ]},
      {"id": "fr", "level": "national", "label": "France", "country": "FR", "doors": [
        {"id": "jei", "name": "JEI social contribution exemption", "institution": "URSSAF / State", "status": "open", "why": "Held since 2022; protect it at signing (50% capital test).", "cite": ["w1"]},
        {"id": "cir", "name": "Research tax credit", "institution": "Tax administration", "status": "open", "why": "Claimed; public aid on the same costs is deducted from its base.", "cite": ["w3"]},
        {"id": "add", "name": "Deeptech development aid", "institution": "Bpifrance", "status": "open", "why": "Lead new money: grant plus repayable advance up to EUR 2M; file before costs start.", "conditions": ["Registered in France", "No costs before filing", "Programme up to 36 months"], "cite": ["w2"]},
        {"id": "bpi-equity", "name": "Bpifrance co-investment in the round", "institution": "Bpifrance", "status": "park", "why": "Lead VC does not want public money in this round; revisit at the next.", "cite": ["judgement"]},
        {"id": "debt", "name": "Innovation loans / venture debt", "institution": "Bpifrance or banks", "status": "park", "why": "After the close, sized on the new equity.", "cite": ["judgement"]}
      ]},
      {"id": "fr-export", "level": "national", "label": "France (for Germany)", "country": "FR", "doors": [
        {"id": "ap", "name": "Assurance Prospection", "institution": "Bpifrance Assurance Export (for the State)", "status": "open", "why": "Covers German prospecting costs; file before you spend.", "conditions": ["Turnover under EUR 500M", "At least 12 months of accounts", "Selling, not in R&D", "French share at least 20%", "Budget at least EUR 30k"], "cite": ["w5"]}
      ]},
      {"id": "aura", "level": "regional", "label": "Auvergne-Rhone-Alpes", "country": "FR", "doors": [
        {"id": "booster", "name": "R&D Booster", "institution": "Conseil regional Auvergne-Rhone-Alpes", "status": "probe", "why": "Only with a regional research partner; due 2 March 2027.", "conditions": ["Public-private partnership with a regional lab", "Project EUR 250k-1M"], "cite": ["w4"]},
        {"id": "aura-equity", "name": "Regional innovation equity fund", "institution": "Region", "status": "park", "why": "Tickets reported at EUR 200k-1M, small next to the round.", "cite": ["unverified"]}
      ]},
      {"id": "de", "level": "national", "label": "Germany", "country": "DE", "doors": [
        {"id": "zim", "name": "ZIM (federal SME R&D programme)", "institution": "Federal economy ministry", "status": "park", "why": "Needs a German establishment; reopens with people in Germany.", "cite": ["unverified"]}
      ]}
    ]
  },
  "hierarchies": [
    {
      "id": "chain-bpi",
      "title": "Bpifrance: who handles the deeptech aid and the export insurance",
      "explains": "Your regional innovation manager files the aid; the executive directors are the escalation.",
      "nodes": [
        {"id": "bpi", "label": "Bpifrance", "kind": "institution", "cite": ["c41"]},
        {"id": "bpi-innov", "label": "Direction Innovation", "kind": "division", "parent": "bpi", "status": "open", "target": true, "person": "Paul-Francois Fournier, Executive Director, as of 2026-11-18", "note": "Deeptech development aid (escalation)", "cite": ["c41"]},
        {"id": "bpi-export", "label": "Direction Export", "kind": "division", "parent": "bpi", "status": "open", "target": true, "person": "Olivier Vincent, Executive Director, as of 2026-11-18", "note": "Assurance Prospection (escalation; filing is online)", "cite": ["c49", "w5"]}
      ],
      "cite": ["c41", "c49"]
    },
    {
      "id": "chain-aura",
      "title": "Auvergne-Rhone-Alpes: who owns R&D Booster",
      "explains": "The research and innovation directorate sits under the economy and innovation deputy directorate-general.",
      "nodes": [
        {"id": "aura", "label": "Conseil regional Auvergne-Rhone-Alpes", "kind": "regional_body", "cite": ["c9"]},
        {"id": "aura-dga", "label": "DGA Economie, formation, enseignement superieur et innovation", "kind": "division", "parent": "aura", "person": "Antoine Leroux, deputy director-general, as of 2026-11-23", "cite": ["c12", "c43"]},
        {"id": "aura-desri", "label": "Direction enseignement superieur, recherche et innovation", "kind": "unit", "parent": "aura-dga", "status": "probe", "target": true, "person": "Charles Therond, Director, as of 2026-11-23", "note": "R&D Booster", "cite": ["c45", "w4"]}
      ],
      "cite": ["c9", "c12", "c45"]
    },
    {
      "id": "chain-eic",
      "title": "EU: who runs the EIC Accelerator",
      "explains": "The Accelerator unit sits in EISMEA's EIC department.",
      "nodes": [
        {"id": "eismea", "label": "EISMEA", "kind": "institution", "cite": ["c52"]},
        {"id": "eic-dept", "label": "European Innovation Council (department)", "kind": "division", "parent": "eismea", "person": "Stephane Ouaki, Head of Department, as of 2026-11-18 (placed by chart layout)", "cite": ["c52"]},
        {"id": "eic-acc-unit", "label": "EIC Accelerator unit", "kind": "unit", "parent": "eic-dept", "status": "probe", "target": true, "person": "Denisa Perrin, Head of Unit, as of 2026-11-18", "cite": ["c55"]},
        {"id": "eic-open", "label": "EIC Open Accelerator sector", "kind": "unit", "parent": "eic-acc-unit", "person": "Marco Grancagnolo, Head of Sector, as of 2026-11-18", "cite": ["c60"]}
      ],
      "cite": ["c52", "c55", "c60"]
    }
  ],
  "stakeholders": {
    "institutions": [
      {"id": "bpi", "name": "Bpifrance", "side": "public-capital", "country": "FR", "units": [
        {"id": "bpi-innov", "name": "Direction Innovation", "roles": [
          {"id": "bpi-innov-head", "role": "Paul-Francois Fournier, Executive Director (as of 2026-11-18)", "priority": "P1", "reach": "Escalation via your lead VC or Bpifrance relationship", "status": "to_approach", "cite": ["c41"]},
          {"id": "bpi-grenoble", "role": "Innovation account manager, Bpifrance regional office covering Grenoble (org chart checked; none named)", "priority": "P2", "reach": "Your existing Bpifrance contact or the regional office", "status": "to_approach", "cite": ["unverified"]}
        ]},
        {"id": "bpi-export", "name": "Direction Export", "roles": [
          {"id": "bpi-export-head", "role": "Olivier Vincent, Executive Director (as of 2026-11-18)", "priority": "P1", "reach": "Escalation only; file online", "status": "to_approach", "cite": ["c49"]},
          {"id": "bpi-ae-desk", "role": "Assurance Prospection management team", "priority": "P2", "reach": "The online portal named in the guide", "status": "to_approach", "cite": ["w5"]}
        ]}
      ]},
      {"id": "aura", "name": "Conseil regional Auvergne-Rhone-Alpes", "side": "public-capital", "country": "FR", "units": [
        {"id": "aura-desri", "name": "Direction enseignement superieur, recherche et innovation", "roles": [
          {"id": "aura-therond", "role": "Charles Therond, Director (as of 2026-11-23)", "priority": "P1", "reach": "The R&D Booster call inbox, then the director", "status": "to_approach", "cite": ["c45", "w4"]},
          {"id": "aura-leroux", "role": "Antoine Leroux, deputy director-general (as of 2026-11-23)", "priority": "P2", "reach": "Only for an escalation", "status": "to_approach", "cite": ["c43"]}
        ]}
      ]},
      {"id": "aura-pol", "name": "Conseil regional Auvergne-Rhone-Alpes (elected)", "side": "political", "country": "FR", "units": [
        {"id": "aura-vp", "name": "Executive", "roles": [
          {"id": "aura-vp-eco", "role": "Vice-president for economy / innovation (holder not checked)", "priority": "P2", "reach": "Via local elected officials or the Grenoble ecosystem", "status": "to_approach", "cite": ["unverified"]}
        ]}
      ]},
      {"id": "eic", "name": "EISMEA / European Innovation Council", "side": "public-capital", "country": "EU", "units": [
        {"id": "eic-acc", "name": "EIC Accelerator unit", "roles": [
          {"id": "eic-perrin", "role": "Denisa Perrin, Head of Unit (as of 2026-11-18)", "priority": "P1", "reach": "After the close, with the application; via EIC events or the French national contact point", "status": "to_approach", "cite": ["c55"]},
          {"id": "eic-grancagnolo", "role": "Marco Grancagnolo, Head of Sector, Open Accelerator (as of 2026-11-18)", "priority": "P2", "reach": "Same channel", "status": "to_approach", "cite": ["c60"]}
        ]}
      ]}
    ]
  },
  "process_maps": [
    {
      "id": "ap-process",
      "title": "How Assurance Prospection works",
      "explains": "Apply, get half the advance at signing, spend, declare, then repay from German sales.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "client", "name": "Your company", "side": "market"},
        {"id": "bpi-ae", "name": "Bpifrance Assurance Export", "side": "public-capital"}
      ],
      "steps": [
        {"id": "s1", "label": "Online application with budget", "kind": "document", "actor": "client", "cite": ["w5"], "gates": [{"label": "Turnover under EUR 500M", "cite": ["w5"]}, {"label": "At least 12 months of accounts", "cite": ["w5"]}, {"label": "Selling, not in R&D", "cite": ["w5"]}, {"label": "French share at least 20%", "cite": ["w5"]}, {"label": "Kbis, tax return, signed cap table, tax and social certificates", "cite": ["w5"]}]},
        {"id": "s2", "label": "Bpifrance decides", "kind": "decision", "actor": "bpi-ae", "timing": "15 working days from a complete file", "cite": ["w5"]},
        {"id": "s3", "label": "Contract signed; 50% of the advance paid, less the 3% premium", "kind": "step", "actor": "bpi-ae", "cite": ["w5"]},
        {"id": "s4", "label": "Prospecting period: spend on Germany", "kind": "step", "actor": "client", "timing": "2 or 3 years", "cite": ["w5"]},
        {"id": "s5", "label": "Declare eligible spending; balance paid", "kind": "document", "actor": "client", "timing": "12 months at the earliest", "cite": ["w5"]},
        {"id": "s6", "label": "Repay 10% of export turnover in the zone; 30% minimum", "kind": "step", "actor": "client", "timing": "after a 2-year grace period", "cite": ["w5"]}
      ],
      "flow": [{"from": "s1", "to": "s2"}, {"from": "s2", "to": "s3"}, {"from": "s3", "to": "s4"}, {"from": "s4", "to": "s5"}, {"from": "s5", "to": "s6"}],
      "leverage": [
        {"id": "ap-timing", "at": "s1", "kind": "timing_window", "label": "File before the first German spend", "why": "Only spending within the contract's prospecting period counts.", "how": "Your finance lead files online before booking the first fair or hire.", "side": "public-capital", "cite": ["w5"]}
      ],
      "cite": ["w5"]
    },
    {
      "id": "add-process",
      "title": "How the Bpifrance deeptech aid runs",
      "explains": "File before costs start, then tranches over the programme.",
      "kind": "funding_decision",
      "illustrative": true,
      "actors": [
        {"id": "client", "name": "Your company", "side": "market"},
        {"id": "bpi-reg", "name": "Bpifrance regional innovation team", "side": "public-capital"}
      ],
      "steps": [
        {"id": "a1", "label": "File the R&D programme", "kind": "document", "actor": "client", "cite": ["w2"], "gates": [{"label": "Registered in France", "cite": ["w2"]}, {"label": "No costs incurred before filing", "cite": ["w2"]}, {"label": "Programme up to 36 months", "cite": ["w2"]}]},
        {"id": "a2", "label": "Bpifrance reviews and decides", "kind": "decision", "actor": "bpi-reg", "timing": "unverified", "cite": ["judgement"]},
        {"id": "a3", "label": "Aid paid in two or three tranches", "kind": "step", "actor": "bpi-reg", "cite": ["w2"]}
      ],
      "flow": [{"from": "a1", "to": "a2"}, {"from": "a2", "to": "a3"}],
      "leverage": [
        {"id": "add-round", "at": "a2", "kind": "door_opener", "label": "The closed Series A", "why": "Shows the company can fund its share of the programme.", "how": "Attach the signed term sheet and use of funds.", "side": "public-capital", "cite": ["judgement"]}
      ],
      "cite": ["w2"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 12000000, "label": "Series A"},
    "instruments": [
      {"id": "series-a", "name": "Series A equity", "type": "equity", "amount": 12000000, "terms": "Carries everything; the dearest money (dilution, VC target returns)", "status": "in_progress", "cite": ["judgement"]},
      {"id": "jei", "name": "JEI social contribution exemption", "type": "grant", "amount_max": 240300, "terms": "Carries R&D payroll; cheapest money, per establishment per year; held", "status": "secured", "cite": ["w1"]},
      {"id": "cir", "name": "Research tax credit", "type": "grant", "terms": "Carries R&D costs; claimed; reduced by any subsidy on the same costs", "status": "secured", "cite": ["w3"]},
      {"id": "add", "name": "Bpifrance deeptech development aid", "type": "grant", "amount_max": 2000000, "terms": "Carries the R&D programme; cheap (grant plus advance), but cuts the CIR base", "status": "planned", "cite": ["w2", "w3"]},
      {"id": "ap", "name": "Assurance Prospection (Germany)", "type": "guarantee_debt", "terms": "Carries German market-entry costs; 3% premium, repaid from German sales, 30% minimum if it fails", "status": "planned", "cite": ["w5"]},
      {"id": "eic-grant", "name": "EIC Accelerator grant", "type": "grant", "amount_max": 2500000, "terms": "Carries scale-up to market; no dilution, competitive and slow", "status": "probe", "cite": ["unverified"]},
      {"id": "eic-equity", "name": "EIC Fund equity", "type": "public_coinvest", "terms": "Equity after the close; dilutive but patient capital", "status": "probe", "cite": ["c4", "unverified"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "round", "label": "Round (lead VC's clock)", "steps": [
        {"id": "jei-test", "label": "Counsel tests the post-money cap table against the JEI 50% rule", "start": 0, "end": 1, "owner": "client", "status": "planned", "cite": ["w1"]},
        {"id": "sha-room", "label": "Shareholders' agreement leaves room for a public co-investor", "start": 0.5, "end": 2, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "signing", "label": "Signing (6-10 weeks)", "start": 2.25, "milestone": true, "owner": "client", "status": "planned", "depends_on": ["jei-test"], "cite": ["judgement"]}
      ]},
      {"id": "public", "label": "Public money (parallel, never a closing condition)", "steps": [
        {"id": "add-file", "label": "File Bpifrance deeptech aid before the R&D programme starts", "start": 0.25, "end": 1, "owner": "client", "status": "planned", "cite": ["w2"]},
        {"id": "eic-prep", "label": "Prepare EIC Accelerator application", "start": 2.5, "end": 5, "owner": "client", "status": "planned", "depends_on": ["signing"], "cite": ["judgement"]},
        {"id": "no-condition", "label": "Do not make any public decision a closing condition (blocked by design)", "start": 0, "end": 2.25, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "germany", "label": "Germany entry", "steps": [
        {"id": "q-entry", "label": "Decide the entry model: from Grenoble, a distributor, or people in Germany", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "ap-file", "label": "File Assurance Prospection before the first German spend", "start": 0.5, "end": 1.5, "owner": "client", "status": "planned", "depends_on": ["q-entry"], "cite": ["w5"]},
        {"id": "no-gmbh", "label": "Do not set up a German entity only to chase grants (blocked)", "start": 0, "end": 3, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-booster", "label": "R&D Booster deadline, 2 March 2027 at noon", "start": "2027-03-02", "milestone": true, "owner": "us", "status": "planned", "cite": ["w4"]},
        {"id": "w-eic", "label": "Next EIC Accelerator cut-off (date to confirm)", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-zim", "label": "ZIM reopens if staff are placed in Germany", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-bpi-equity", "label": "Bpifrance co-investment: revisit at the next round", "start": 18, "milestone": true, "owner": "us", "status": "planned", "cite": ["judgement"]},
        {"id": "w-jei-2028", "label": "JEI social exemption runs for companies created before 31 Dec 2028: watch the finance laws", "start": 12, "milestone": true, "owner": "us", "status": "planned", "cite": ["w1"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "jei-capital", "kind": "deal_breaker", "severity": "high", "title": "The round may break JEI's 50% qualifying-capital rule", "fix": "Counsel tests the post-money cap table against the JEI holder list before signing.", "cite": ["w1"]},
    {"id": "start-of-work", "kind": "deal_breaker", "severity": "high", "title": "Costs incurred before the Bpifrance application do not count", "fix": "File the deeptech aid before the round-funded R&D programme starts.", "cite": ["w2"]},
    {"id": "spend-before-ap", "kind": "deal_breaker", "severity": "high", "title": "German spend before the Assurance Prospection contract may not be covered", "fix": "File before the first fair, hire or agent; confirm the start rule with Bpifrance.", "cite": ["w5", "unverified"]},
    {"id": "cir-offset", "kind": "flag", "severity": "medium", "title": "Public aid on CIR-eligible costs is deducted from the tax credit base", "fix": "Model aid and credit together; the net gain is the aid less the credit forgone.", "cite": ["w3"]},
    {"id": "jei-rd-share", "kind": "flag", "severity": "medium", "title": "JEI needs R&D at least 20% of charges", "fix": "Check the ratio on the post-round budget as sales hiring grows.", "cite": ["w1"]},
    {"id": "regina-de-cert", "kind": "flag", "severity": "medium", "title": "Product rules for selling in Germany: for Regina", "fix": "Regina checks whether the product needs certification before the first sale.", "cite": ["judgement"]},
    {"id": "eic-equity-terms", "kind": "flag", "severity": "low", "title": "A public co-investor brings its own rights into the shareholders' agreement", "fix": "Leave room in the agreement now; negotiate rights if it comes in.", "cite": ["judgement"]}
  ]
}
```
