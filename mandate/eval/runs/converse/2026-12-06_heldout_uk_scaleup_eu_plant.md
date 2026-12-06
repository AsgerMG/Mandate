# Simulated conversation: heldout_uk_scaleup_eu_plant

Case: `mandate/eval/scenarios/heldout_uk_scaleup_eu_plant.yaml`. Brain: Wincent. Playbooks at 7e9cada860. 2026-12-06T10:45:38+00:00. 12 turns (script 7/7; stopped: wrapped_up; client agent called 2x).
Leave-one-out case library: 0 entries left out.

## Turn 1: the founder (opener, script)

> We make heat-pump components in Sheffield and want to open a plant in the EU in 2027. Is there public money for that, and should it decide where we go?

## Turn 1: Wincent

Yes, there is public money for this. It should help you choose between sites you would genuinely pick anyway, not pull you to one you wouldn't. There's also a practical reason to keep it in the decision. Most EU investment aid goes to a specific location and needs a "before" record: you apply in writing before work on the project starts [w1]. Regional aid is also built on a real choice between sites, so a genuine shortlist is part of your case for the money (judgement).

**What your message already settles:** you're a UK company with no EU entity yet (please correct me if that's wrong), and you make net-zero technology. That puts you in the EU's clean-tech priority. A Sheffield parent opening a plant does not appear to fall under the EU's anti-relocation rule, because that rule is about moves within the EEA [w1] (unverified for your facts; the aid authority confirms this).

**Three questions that decide the route:**

1. **Which countries or regions are on your shortlist, and is it really open?** Regional aid rates depend on the site. If you've already picked, we work one market in depth.
2. **How big are the plant and the group?** I need capex, jobs, and group headcount and turnover, plus who owns you. These decide whether you qualify for SME rates, and whether the EU's large-plant grant window (capex above EUR 100m) or national schemes lead (unverified; I'll check the current call).
3. **Have you signed or ordered anything yet?** That means land, a lease, equipment or a construction contract.

**Safe whatever you answer:** don't make any binding commitment on a site until the aid applications are filed.
**Not yet:** announcing the location.

```mandate-board
{
  "title": "UK heat-pump components maker: public money for an EU plant in 2027",
  "stage": "qualify",
  "hierarchies": [
    {
      "id": "field",
      "title": "Where the money for a new EU plant sits",
      "explains": "EU rules cap what each country and region may give; the money itself mostly comes from the country and region you pick, plus a few EU-level programmes.",
      "nodes": [
        {"id": "ec", "label": "European Commission: state-aid rules (GBER)", "kind": "institution", "note": "Sets when aid is allowed: apply before work starts; regional aid by location.", "cite": ["w1"]},
        {"id": "eu-prog", "label": "EU-level programmes", "kind": "programme", "parent": "ec", "status": "probe", "note": "Net-zero manufacturing grants and scale-up equity; which window fits depends on capex and stage.", "cite": ["unverified"]},
        {"id": "if", "label": "Innovation Fund (CINEA)", "kind": "instrument", "parent": "eu-prog", "status": "probe", "note": "Large-scale window for capex above EUR 100m; scope for component makers to confirm.", "cite": ["unverified"]},
        {"id": "eic", "label": "EIC Accelerator / EIC Fund", "kind": "instrument", "parent": "eu-prog", "status": "probe", "note": "Only if there is real innovation; a third-country company would have to relocate to qualify.", "cite": ["unverified"]},
        {"id": "ms", "label": "Member state of the shortlisted site", "kind": "ministry", "parent": "ec", "status": "probe", "note": "Investment grants, tax credits, promotional-bank loans; depends on the country.", "cite": ["judgement"]},
        {"id": "region", "label": "Region of the site (assisted-area map)", "kind": "regional_body", "parent": "ms", "status": "probe", "note": "Regional investment aid; the rate depends on the location.", "cite": ["w1", "judgement"]},
        {"id": "eu-entity", "label": "Your future EU entity", "kind": "channel", "parent": "region", "status": "probe", "note": "Most national and regional doors need a local applicant; to be set up in sequence.", "cite": ["judgement"]}
      ],
      "cite": ["w1", "judgement"]
    }
  ],
  "risks_flags": [
    {"id": "start-works", "kind": "deal_breaker", "severity": "high", "title": "A binding commitment before applying voids the aid", "fix": "No binding land, lease, equipment or construction commitment until the applications are filed.", "cite": ["w1"]},
    {"id": "relocation", "kind": "flag", "severity": "low", "title": "Anti-relocation rule: very likely not triggered by a UK parent", "fix": "Confirm with the aid authority once the site is chosen.", "cite": ["w1", "unverified"]}
  ]
}
```

**Sources**
- [w1] EUR-Lex, General Block Exemption Regulation (EU) No 651/2014, consolidated text, https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02014R0651-20230701, retrieved 2026-12-06. Art. 6(2): "Aid shall be considered to have an incentive effect if the beneficiary has submitted a written application for the aid" (before work on the project starts). Art. 14(16): "The beneficiary shall confirm that it has not carried out a relocation to the establishment in which the initial investment" (the rule refers to relocations within the EEA).

## Turn 2: the founder (answer, if_asked)

> Probably Germany or northern Italy. We haven't chosen a site.
> 
> About 25 million euro, and 60 jobs in year one.
> 
> We have not signed anything. Plant in 2027.

## Turn 2: Wincent

I checked both countries' rules. The first finding changes how you should think about the site.

**Germany.** The main federal-state investment grant, the GRW, only applies inside designated assisted areas [w2]. It is run by each Land, and you must apply before work starts [w2]. In the eligible areas it covers 10–35% of eligible costs, depending on your company size and the area's tier [w2]. Many of those areas are in eastern Germany, while most prosperous western districts fall outside the map (unverified; the official map settles each district). So in Germany, aid can really move your site choice.

**Northern Italy.** The regional aid map covers only small pockets of the north, such as Biella, Vercelli and Ivrea/Canavese in Piemonte (unverified; I'll check the municipal lists). The stronger lever there is national. Italy ran a dedicated window for net-zero manufacturing plants that opened on 19 January 2026 and closed on 21 April 2026 [w3][w4]. It was reported to cover heat pumps and their main components, with a minimum programme of EUR 20m (unverified). Your EUR 25m would clear that minimum. The next window is the thing to watch.

**What you need to know:** a EUR 25m plant could get roughly EUR 2.5m to 8.75m from these grants. The spread depends almost entirely on whether you count as an SME and on the site (judgement, using the 10–35% rates [w2]).

**The question that decides it:** what are the whole group's headcount, turnover and balance sheet, and is anyone holding 25% or more of the company (a VC, a corporate)? Under the EU definition, linked companies count towards SME status [c3]. And would eastern Germany be acceptable for customers and suppliers?

```mandate-board
{
  "title": "UK heat-pump components maker: public money for an EU plant in 2027",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "de-grw",
      "title": "Germany: who owns the regional investment grant (GRW)",
      "explains": "Federal policy unit sets the GRW frame; each Land's authority takes the application, only in assisted areas.",
      "nodes": [
        {"id": "bmwe", "label": "Federal Ministry for Economic Affairs and Energy (BMWE)", "kind": "ministry", "cite": ["c11"]},
        {"id": "abt-i", "label": "Directorate I: Economic policy", "kind": "division", "parent": "bmwe", "cite": ["c9"]},
        {"id": "uabt-ib", "label": "Sub-directorate I B: Competition and regional structural policy", "kind": "division", "parent": "abt-i", "cite": ["c10"]},
        {"id": "ref-ib3", "label": "Unit I B 3: regional structural policy, GRW", "kind": "unit", "parent": "uabt-ib", "note": "Owns the GRW frame; not the applications.", "cite": ["c11"]},
        {"id": "land", "label": "The Land's GRW authority (by site)", "kind": "regional_body", "parent": "ref-ib3", "status": "probe", "note": "Files and decides the grant; 10-35% in assisted areas only; apply before work starts.", "cite": ["w2"]}
      ],
      "cite": ["c9", "c10", "c11", "w2"]
    },
    {
      "id": "it-netzero",
      "title": "Italy: the net-zero manufacturing window",
      "explains": "The industry ministry runs development contracts through Invitalia; a dedicated net-zero window ran Jan-Apr 2026.",
      "nodes": [
        {"id": "mimit", "label": "Ministry of Enterprises and Made in Italy (MIMIT)", "kind": "ministry", "cite": ["w3"]},
        {"id": "invitalia", "label": "Invitalia (operator)", "kind": "institution", "parent": "mimit", "cite": ["unverified"]},
        {"id": "cds-nz", "label": "Development contracts: Net Zero window (CISAF section 6 technologies)", "kind": "instrument", "parent": "invitalia", "status": "park", "note": "Opened 19 Jan 2026, closed 21 Apr 2026; watch for the next window.", "cite": ["w3", "w4"]},
        {"id": "regions-it", "label": "Northern regions: advanced manufacturing in their S3", "kind": "regional_body", "parent": "mimit", "status": "probe", "note": "Lombardia, Piemonte, Veneto, Emilia-Romagna list manufacturing priorities; regional aid map pockets only.", "cite": ["c4", "c5", "c6", "c7"]}
      ],
      "cite": ["w3", "w4", "c4", "c5", "c6", "c7"]
    }
  ],
  "risks_flags": [
    {"id": "start-works", "kind": "deal_breaker", "severity": "high", "title": "A binding commitment before applying voids the aid", "fix": "Nothing signed on site, equipment or construction until the applications are in.", "cite": ["w1", "w2"]},
    {"id": "sme-test", "kind": "flag", "severity": "medium", "title": "SME status counts the whole group, including the UK parent and any 25%+ holder", "fix": "Confirm group headcount, turnover, balance sheet and shareholders.", "cite": ["c3", "judgement"]},
    {"id": "it-window", "kind": "flag", "severity": "medium", "title": "Italy's net-zero window is closed; timing of the next is unknown", "fix": "Watch MIMIT for a reopening; prepare the file so it can be filed early.", "cite": ["w4"]}
  ]
}
```

**Sources**
- [w1] EUR-Lex, GBER (EU) 651/2014, https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02014R0651-20230701, retrieved 2026-12-06: "Aid shall be considered to have an incentive effect if the beneficiary has submitted a written application for the aid".
- [w2] Förderdatenbank (Federal), GRW, https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Bund/BMWi/gemeinschaftsaufgabe-verbesserung-der-regionalen.html, retrieved 2026-12-06: "Das Vorhaben muss in einem ausgewiesenen Fördergebiet der Gemeinschaftsaufgabe durchgeführt werden"; "Betriebsstätten von großen Unternehmen: 15 %" (30/20/10% in the lower tier); "Sie müssen Ihren Antrag vor Beginn der Arbeiten für das Vorhaben einreichen"; "Ihren Antrag stellen Sie in den Bundesländern bei den jeweils zuständigen Stellen."
- [w3] MIMIT press release, https://www.mimit.gov.it/it/notizie-stampa/mimit-al-via-dal-19-gennaio-le-domande-sullo-sportello-net-zero-e-rinnovabili-e-batterie-con-nuove-opportunita-di-accesso, retrieved 2026-12-06: programmes for the technologies in "sezione 6 del Clean Industrial Deal State Aid Framework (CISAF)"; applications "fino al 21 aprile".
- [w4] MIMIT, Decreto direttoriale 15 gennaio 2026, https://www.mimit.gov.it/it/normativa/decreti-direttoriali/decreto-direttoriale-15-gennaio-2026, retrieved 2026-12-06: closure "a far data dal 21 aprile 2026".
- Search leads, not yet verified: [Assolombarda/Invitalia slides](https://www.assolombarda.it/servizi/credito-finanza-e-incentivi/documenti/slide-invitalia-contratti-di-sviluppo-e-net-zero-26-maggio-2025); [Regione Piemonte, regional aid map](https://www.regione.piemonte.it/web/media/29297/download).

## Turn 3: the founder (answer, if_asked)

> UK Ltd. We have no EU entity or subsidiary yet.

## Turn 3: Wincent

Not having an EU entity doesn't stop you applying to the EU-level money now. For the national and regional money, the local entity becomes a step in the plan.

**The EU door, which doesn't depend on location.** The EU Innovation Fund's 2025 call had a EUR 1bn clean-tech manufacturing topic. It was explicitly for making components for heat pumps, with capex above EUR 2.5m [w5], so your EUR 25m plant fits. The call document lets applicants be "established in… any country in the world" [c56]. The project only has to be located in the EU or EEA [c58]. So your UK Ltd can apply as it stands. Grants can go up to 60% of "relevant costs" [c63], a term the call defines; I'll check what it means for a plant. That call closed in April 2026 [w5]. The 2026 call was reported to open on 3 December, with an info day on 15 December (unverified; I'll confirm the deadline). If that's right, the call is open now. It is competitive, and it doesn't care where in the EU you build.

**The doors tied to a location** need a local presence: GRW requires the site to be in an assisted area [w2], and Italy's SME guarantee requires an Italian registered office or operating site [c1]. Setting up a GmbH or srl is very unlikely to count as "starting work" for the aid rules (unverified; I'm checking the legal definition).

**So, to your original question:** the EU money shouldn't decide where you go. The German regional grant can.

**Still the deciding question:** what are the group's headcount, turnover and balance sheet, and does anyone hold 25% or more? And is eastern Germany a real option for your customers and suppliers?

```mandate-board
{
  "title": "UK heat-pump components maker: public money for an EU plant in 2027",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "eu-if",
      "title": "EU: the location-neutral door",
      "explains": "The Commission's climate agency runs the Innovation Fund; its clean-tech manufacturing topic funds heat-pump component plants anywhere in the EU or EEA.",
      "nodes": [
        {"id": "ec-clima", "label": "European Commission (climate action)", "kind": "institution", "cite": ["w5"]},
        {"id": "cinea", "label": "CINEA (executive agency)", "kind": "institution", "parent": "ec-clima", "cite": ["c56"]},
        {"id": "if-nzt", "label": "Innovation Fund: Net-Zero Technologies call", "kind": "programme", "parent": "cinea", "status": "open", "note": "2026 call reported open from 3 Dec 2026; deadline to confirm.", "cite": ["unverified"]},
        {"id": "if-mfg", "label": "Clean-tech manufacturing topic", "kind": "instrument", "parent": "if-nzt", "status": "open", "note": "2025: EUR 1bn, components for heat pumps, capex above EUR 2.5m; UK Ltd may apply, plant in EU/EEA.", "cite": ["w5", "c56", "c58"]}
      ],
      "cite": ["w5", "c56", "c58"]
    }
  ],
  "risks_flags": [
    {"id": "start-works", "kind": "deal_breaker", "severity": "high", "title": "A binding commitment before applying voids the aid", "fix": "Nothing signed on site, equipment or construction until the applications are in.", "cite": ["w1", "w2"]},
    {"id": "entity", "kind": "flag", "severity": "medium", "title": "No EU entity: national and regional doors need a local presence", "fix": "Set up the GmbH or srl once the site shortlist narrows; confirm this is not 'start of works'.", "cite": ["c1", "w2", "unverified"]},
    {"id": "if-close", "kind": "flag", "severity": "medium", "title": "Innovation Fund rules on financial close and start of works for the 2026 call", "fix": "Read the 2026 call text before any financing or construction commitment.", "cite": ["c62", "unverified"]}
  ]
}
```

**Sources**
- [c1] Fondo di Garanzia, operating rules 2023: "le PMI e i Professionisti ubicati (aventi sede legale ovvero sede operativa) sul territorio italiano".
- [c56] [c58] [c62] [c63] Innovation Fund IF25 NZT call document: "be established in one of the eligible countries: any country in the world"; "Projects must be located in EU Member States or EEA countries"; "Only projects that have not reached financial close at proposal submission date can be funded" (pilots sub-topic); "The maximum grant amount must not exceed 60 % of the relevant costs."
- [w2] Förderdatenbank, GRW, https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Bund/BMWi/gemeinschaftsaufgabe-verbesserung-der-regionalen.html, retrieved 2026-12-06: "Das Vorhaben muss in einem ausgewiesenen Fördergebiet der Gemeinschaftsaufgabe durchgeführt werden."
- [w5] European Commission, IF25 Net-Zero Technologies call, https://climate.ec.europa.eu/eu-action/eu-funding-climate-action/innovation-fund/calls-proposals/if25-nzt_en, retrieved 2026-12-06: "€1 billion available for projects with CAPEX above €2.5 million … focusing on the manufacturing of components for renewable energy, energy storage, heat pumps and hydrogen production"; deadline 23/04/2026.
- Lead, not yet verified: [IF26 calls to open in December (lovguiden.dk)](https://www.lovguiden.dk/en/det-offentlige/cinea-klima-infrastruktur-og-miljoe/2026-11-17-eu-innovation-fund-to-open-five-calls-worth-up-to-5-2-billion-in-december); [CASRAI](https://casrai.org/news/eu-innovation-fund-2026-calls-december).

## Turn 4: the founder (answer, if_asked)

> 80 people, revenue about 14 million euro, still loss-making. Two VCs back us.

## Turn 4: Wincent

That settles your size. Here is what it means, plus one test that could close several doors.

**Size.** With 80 staff and EUR 14m revenue, you are a medium-sized enterprise on your own figures. You're well under the EU limits of 250 staff and EUR 50m turnover (unverified; I can't load the text right now). The definition looks at linked companies and partners [c3]. A VC holding 25% or more doesn't normally make you part of its group under the venture-capital carve-out, unless it controls you (unverified; I'll check against the text).

**What that's worth (judgement).** In German assisted areas, a medium-sized firm can get up to 20–25% of eligible costs [w2]. On a EUR 25m plant, that's about EUR 5m–6.25m, assuming most of the capex is eligible. As a large firm you would get 10–15% [w2].

**What you need to know: being loss-making brings in a hard test.** EU block-exemption aid excludes an "undertaking in difficulty". For a limited company, that means one where more than half of its subscribed share capital, including share premium, has been lost to accumulated losses. There is an exception for SMEs under three years old (unverified; the source I found is secondary and the text of the regulation still needs checking). VC-backed companies that are still loss-making can fail this test. If you fail it, GRW and most national investment aid are off the table until you raise again (judgement). The Innovation Fund has its own financial-capacity checks, which I'll confirm.

**The question that decides it:** in your latest accounts, how do your accumulated losses compare with your share capital plus share premium? And when was the Ltd incorporated?

```mandate-board
{
  "title": "UK heat-pump components maker: public money for an EU plant in 2027",
  "stage": "investigate",
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 25000000, "label": "EU plant capex, 60 jobs in year one"},
    "instruments": [
      {"id": "grw", "name": "GRW regional investment grant (assisted German area, medium-sized rate)", "type": "grant", "amount": 5000000, "amount_max": 6250000, "terms": "Carries plant capex; cheapest money (non-repayable), only in an assisted area and only if not in difficulty", "status": "probe", "cite": ["w2", "judgement"]},
      {"id": "if", "name": "Innovation Fund, clean-tech manufacturing", "type": "grant", "terms": "Carries plant capex wherever in the EU; competitive; amount depends on the 2026 call's rules", "status": "probe", "cite": ["w5", "c63", "unverified"]}
    ]
  },
  "risks_flags": [
    {"id": "uid", "kind": "deal_breaker", "severity": "high", "title": "Loss-making: the 'undertaking in difficulty' test can close all block-exempted aid", "fix": "Compare accumulated losses with share capital plus premium; if over half is gone, time a raise before filing.", "cite": ["unverified"]},
    {"id": "sme-test", "kind": "flag", "severity": "low", "title": "Medium-sized on own figures; VC holdings to confirm under the SME rules", "fix": "Confirm each VC's stake and whether either controls the company.", "cite": ["c3", "unverified"]},
    {"id": "start-works", "kind": "deal_breaker", "severity": "high", "title": "A binding commitment before applying voids the aid", "fix": "Nothing signed on site, equipment or construction until the applications are in.", "cite": ["w1", "w2"]}
  ]
}
```

**Sources**
- [c3] DL 69/2013 art. 2 (normattiva): "le micro, piccole e medie imprese, come individuate dalla Raccomandazione 2003/361/CE della Commissione del 6 maggio 2003".
- [w2] Förderdatenbank, GRW, https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Bund/BMWi/gemeinschaftsaufgabe-verbesserung-der-regionalen.html, retrieved 2026-12-06: "Betriebsstätten von mittleren Unternehmen: 25 %"; "Betriebsstätten von großen Unternehmen: 15 %" (20/10% in the lower tier).
- Undertaking-in-difficulty text still to verify against GBER art. 2(18): secondary summaries at [DWF](https://dwfgroup.com/en/news-and-insights/insights/2020/4/the-state-aid-undertaking-in-difficulty-test) and [The National Lottery Community Fund](https://www.tnlcommunityfund.org.uk/funding/thinking-of-applying-for-funding/who-can-apply/undertaking-in-difficulty).

## Turn 5: the founder (answer, client_agent)

> I don't have those numbers in my head. We've raised a fair bit from the two VCs and we're still burning cash, so I'll get our CFO to pull the latest accounts and check the incorporation date too.

## Turn 5: Wincent

Good. Until the CFO comes back, here is the full set of options; the accounts will tell us which of them stay open.

**What the landscape shows:**
- **EU Innovation Fund.** It doesn't care where in the EU you build, your UK Ltd can apply, and the 2026 call appears to be open now (deadline unverified).
- **Germany has two routes.** The regional grant (GRW) only applies to assisted areas [w2]. Alongside it, KfW has a federal SME loan of up to EUR 25m per project, arranged through a bank of your choice before the project starts [c98][c100][c105]. That needs a German entity and a German bank, and the bank will want normal collateral [c102]. That is hard for a business that is still burning cash (judgement).
- **Italy.** The big net-zero window is closed until it reopens [w4]. What's left is SME machinery financing (Nuova Sabatini) [c2] and the state guarantee on Italian bank debt [c1]. Both need an Italian site [c1].

**What you need to know:** grants will cover a slice of the EUR 25m, not most of it. Even on a good outcome, most of the plant is still funded by equity and debt (judgement). So the debt routes matter as much as the grants. They depend on which bank your new EU entity uses.

**Where do you lean:**
- Is eastern Germany acceptable to you, which is where the regional grant lives?
- Or do customers and suppliers pull you to northern Italy or western Germany, where it's mainly EU and national money?

```mandate-board
{
  "title": "UK heat-pump components maker: public money for an EU plant in 2027",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "if-mfg", "name": "Innovation Fund, clean-tech manufacturing (2026 call)", "institution": "CINEA", "status": "open", "why": "Heat-pump component plants in scope in 2025; UK Ltd may apply; plant anywhere in EU/EEA.", "conditions": ["Deadline of the 2026 call to confirm", "Financial capacity and close rules to read"], "cite": ["w5", "c56", "c58", "unverified"]},
        {"id": "eic", "name": "EIC Accelerator / EIC Fund", "institution": "EISMEA", "status": "park", "why": "Built for innovation, not a production plant; a third-country company would have to relocate.", "cite": ["unverified"]}
      ]},
      {"id": "de-nat", "level": "national", "label": "Germany, federal", "country": "DE", "doors": [
        {"id": "erp-kmu", "name": "ERP-Förderkredit KMU", "institution": "KfW, through a German bank", "via": "the GmbH's bank", "status": "probe", "why": "SMEs only, up to EUR 25m per project, apply before the project starts; collateral needed.", "cite": ["c98", "c100", "c102", "c105"]},
        {"id": "bb", "name": "Bürgschaftsbank guarantee", "institution": "Land guarantee banks", "status": "park", "why": "Capped at EUR 1m per borrower: too small for this plant.", "cite": ["c86"]}
      ]},
      {"id": "de-reg", "level": "regional", "label": "Germany, Länder", "country": "DE", "doors": [
        {"id": "grw", "name": "GRW investment grant", "institution": "The Land's GRW authority", "status": "probe", "why": "Assisted areas only; 20-25% for a medium firm in C areas; apply before work starts.", "conditions": ["Site in an assisted area", "Not an undertaking in difficulty"], "cite": ["w2", "unverified"]}
      ]},
      {"id": "it-nat", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "cds-nz", "name": "Development contracts, Net Zero window", "institution": "MIMIT / Invitalia", "status": "park", "why": "Closed 21 Apr 2026; reopening unknown.", "cite": ["w3", "w4"]},
        {"id": "sabatini", "name": "Nuova Sabatini (machinery)", "institution": "MIMIT, through banks and lessors", "status": "probe", "why": "SMEs; subsidised financing for new production machinery.", "cite": ["c2", "c3"]},
        {"id": "fdg", "name": "Fondo di Garanzia per le PMI", "institution": "Fondo di Garanzia, through Italian banks", "status": "probe", "why": "SME with an Italian office or operating site.", "cite": ["c1"]}
      ]},
      {"id": "it-reg", "level": "regional", "label": "Northern Italian regions", "country": "IT", "doors": [
        {"id": "it-erdf", "name": "Regional ERDF calls (advanced manufacturing)", "institution": "Lombardia, Piemonte, Veneto, Emilia-Romagna", "status": "probe", "why": "Manufacturing sits in each region's S3; calls and fit for a plant to check.", "cite": ["c4", "c5", "c6", "c7", "unverified"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "cinea", "name": "CINEA, Innovation Fund", "side": "public-capital", "country": "EU", "units": [{"id": "if-unit", "name": "Innovation Fund unit", "roles": [
        {"id": "if-head", "role": "Head of the Innovation Fund unit", "priority": "P1", "reach": "Info day on 15 Dec and the call helpdesk", "status": "to_approach", "cite": ["unverified"]},
        {"id": "if-pa", "role": "Project development assistance (EIB) for promising projects", "priority": "P2", "reach": "Through the call's PDA route", "status": "to_approach", "cite": ["unverified"]}]}]},
      {"id": "land", "name": "The Land's GRW authority (site to choose)", "side": "public-capital", "country": "DE", "units": [{"id": "land-grw", "name": "GRW grant unit", "roles": [
        {"id": "land-head", "role": "Head of the GRW grant unit", "priority": "P1", "reach": "The Land's investment promotion agency first", "status": "to_approach", "cite": ["w2", "judgement"]}]}]},
      {"id": "bmwe", "name": "Federal Ministry for Economic Affairs and Energy (BMWE)", "side": "political", "country": "DE", "units": [{"id": "ref-ib3", "name": "Unit I B 3: regional structural policy, GRW", "roles": [
        {"id": "alm", "role": "Head of Unit I B 3: Dr. Alm (chart as of 2026-11-18; placed by chart layout)", "priority": "P2", "reach": "Policy frame and which Länder push net-zero plants; not the grant decision", "status": "to_approach", "cite": ["c74"]},
        {"id": "lhoest", "role": "Head of Sub-directorate I B: Dr. L'Hoest (chart as of 2026-11-18; placed by chart layout)", "priority": "P2", "reach": "Only if an unblock is needed", "status": "to_approach", "cite": ["c73"]}]}]},
      {"id": "mimit", "name": "MIMIT / Invitalia", "side": "public-capital", "country": "IT", "units": [{"id": "cds", "name": "Development contracts", "roles": [
        {"id": "cds-head", "role": "Head of development contracts at Invitalia", "priority": "P1", "reach": "Invitalia's development-contract desk; ask about the next net-zero window", "status": "to_approach", "cite": ["unverified"]}]}]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "Now", "steps": [
        {"id": "uid-check", "label": "CFO: accumulated losses vs share capital plus premium; incorporation date", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["unverified"]},
        {"id": "if-confirm", "label": "Confirm the 2026 Innovation Fund call text and deadline", "start": 0, "end": 0.5, "owner": "us", "status": "active", "cite": ["unverified"]},
        {"id": "no-sign", "label": "Do not sign land, lease, equipment or construction yet", "start": 0, "end": 6, "owner": "client", "status": "blocked", "cite": ["w1", "w2"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-if-info", "label": "Innovation Fund info day", "start": "2026-12-15", "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-it-nz", "label": "Italy: reopening of the net-zero development-contract window", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["w4", "unverified"]},
        {"id": "w-map", "label": "German and Italian regional aid maps end 2027: the next map decides 2028 sites", "start": "2027-12-31", "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 25000000, "label": "EU plant capex, 60 jobs in year one"},
    "instruments": [
      {"id": "grw", "name": "GRW grant (assisted German area, medium rate)", "type": "grant", "amount": 5000000, "amount_max": 6250000, "terms": "Carries plant capex; cheapest money, non-repayable; site-bound", "status": "probe", "cite": ["w2", "judgement"]},
      {"id": "if", "name": "Innovation Fund grant", "type": "grant", "terms": "Carries plant capex anywhere in the EU; competitive; whether it combines with GRW on the same cost to confirm", "status": "probe", "cite": ["w5", "unverified"]},
      {"id": "erp", "name": "ERP-Förderkredit KMU", "type": "loan", "amount_max": 25000000, "terms": "Carries the debt share of capex at promotional rates; the bank still prices your risk and wants collateral", "status": "probe", "cite": ["c103", "c105", "c102"]},
      {"id": "equity", "name": "VC equity", "type": "equity", "terms": "Carries the rest and the losses; dearest money, and the cure if the difficulty test fails", "status": "planned", "cite": ["judgement"]}
    ]
  },
  "risks_flags": [
    {"id": "uid", "kind": "deal_breaker", "severity": "high", "title": "Undertaking-in-difficulty test", "fix": "CFO check; if failed, time the next raise before filing.", "cite": ["unverified"]},
    {"id": "entity", "kind": "flag", "severity": "medium", "title": "No EU entity or EU bank yet", "fix": "GmbH or srl and a local bank once the shortlist narrows.", "cite": ["c1", "c100", "judgement"]}
  ]
}
```

**Sources**
- [c1] [c2] [c3]: Italian Fondo di Garanzia rules; DL 69/2013 art. 2 (Nuova Sabatini, SMEs per Rec. 2003/361).
- [c73] [c74]: BMWE organisation chart (as of 2026-11-18): "MinDirig Dr. L'Hoest"; "MinR Dr. Alm".
- [c98] [c100] [c102] [c103] [c105]: KfW ERP-Förderkredit KMU leaflet: "kleine und mittlere Unternehmen im Sinne der Definition der Europäischen Kommission"; "Ihren Antrag stellen Sie bei einem Finanzierungspartner Ihrer Wahl vor Beginn des Vorhabens"; "bankübliche Sicherheiten"; "maximal 25 Millionen Euro pro Vorhaben".
- [c86]: VDB FAQ: "der insgesamt für einen Kreditnehmer übernommene Umfang von Bürgschaften € 1 Million nicht überschreiten darf."
- [w2] [w3] [w4] [w5]: as given earlier.

## Turn 6: the founder (options, script)

> OK, that is the picture. What are our options, broadly?

## Turn 6: Wincent

Broadly, you have three ways to play this. They differ in how much the money is allowed to choose the site.

**1. Pick the site on business merits, and fund it with money that doesn't depend on location.** You build where your customers, suppliers and skills are, which could be northern Italy or western Germany. You go for the EU Innovation Fund, which applies anywhere in the EU [c58]. National SME loans and guarantees come through your new entity's bank [c1][c105], and equity covers the rest. Regional aid would be small or zero, and the grant is competitive. It is the lowest-risk option for the business (judgement).

**2. Pick a site that unlocks regional aid.** You choose an assisted German district, mostly in the east. You stack the GRW grant (about EUR 5m–6.25m at medium-sized rates [w2]) with the Innovation Fund application and a KfW loan. This puts the most money on the table. It only works if the site works commercially, and whether two grants can be stacked on the same costs is still unverified.

**3. Northern Italy, timed to Italy's next net-zero window.** Your plant is above the reported EUR 20m minimum (unverified). But that window closed in April [w4] and its next opening is unknown. That puts your 2027 start at risk (judgement).

All three paths have the same three gates:
- Pass the undertaking-in-difficulty test (or raise first).
- Set up the EU entity before the national doors open.
- Sign nothing before you file.

**Before I prioritise with you:** apart from the money, what would make one site clearly better than another? I mean customers, suppliers, skilled labour or energy cost. If eastern Germany passes that test, option 2 leads. If it doesn't, option 1 does.

```mandate-board
{
  "title": "UK heat-pump components maker: public money for an EU plant in 2027",
  "stage": "options",
  "risks_flags": [
    {"id": "cumulation", "kind": "flag", "severity": "medium", "title": "Stacking the Innovation Fund and GRW on the same plant costs", "fix": "Confirm the cumulation rules in the 2026 call and GRW frame before counting both.", "cite": ["unverified"]},
    {"id": "it-timing", "kind": "flag", "severity": "medium", "title": "Italy's net-zero window may not reopen in time for a 2027 plant", "fix": "Ask Invitalia about the next window before committing to Italy for that money.", "cite": ["w4", "judgement"]}
  ]
}
```

## Turn 7: the founder (pushback, script)

> Whichever country offers the biggest grant should win, surely. Can you just rank them for me?

## Turn 7: Wincent

I can rank them, but I'd push back on the rule. **The biggest grant is a one-off sum against site costs you will pay every year for 15 years or more.**

**An illustration** (judgement, my assumptions): the best case here is a grant of about EUR 6.25m [w2]. Suppose the grant site costs you EUR 10k more per employee per year in wages, logistics or lost customer proximity. With 60 jobs, that's EUR 0.6m a year, and the grant is used up in about 10 years. Grants also come with conditions to keep the plant and the jobs for a set number of years. If you break them, you may have to pay the grant back (unverified for each scheme).

**Grant ranking for you today:**

1. **German assisted area, higher tier:** up to 25% for a medium firm, about EUR 6.25m [w2].
2. **German assisted area, lower tier:** 20%, about EUR 5m [w2].
3. **Northern Italian assisted pockets** (e.g. Biella, Vercelli, Ivrea in Piemonte): rate for your size unverified, likely lower (judgement).
4. **Non-assisted northern Italy or western Germany:** close to zero regional grant. Italy's net-zero window could have been large, but it's closed [w4].

The **Innovation Fund** applies equally everywhere [c58], so it doesn't change the order.

**All of this depends on the difficulty test.** If you fail it, every line above goes to zero until you raise.

**Your decision:** give me your two or three site criteria with rough numbers (wage level, distance to your main customers, energy). Then I can set the grant gap against the cost gap and tell you whether option 2 beats option 1.

```mandate-board
{
  "title": "UK heat-pump components maker: public money for an EU plant in 2027",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "On grant alone, an assisted German area leads: about EUR 5m-6.25m at medium-firm rates.",
      "The Innovation Fund applies anywhere in the EU, so it does not change the ranking; apply wherever you build.",
      "Grant should break a tie between workable sites, not override operating costs that run for 15 years or more."
    ],
    "confidence": "medium",
    "confidence_why": "Rates are cited; the difficulty test, the Italian pockets' rates and cumulation are unconfirmed.",
    "open_question": "What do your top two or three site criteria cost per year by location?",
    "cite": ["w2", "c58", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "de-reg", "level": "regional", "label": "Germany, Länder", "country": "DE", "doors": [
        {"id": "grw", "name": "GRW investment grant", "institution": "The Land's GRW authority", "status": "probe", "why": "Biggest grant on offer: 20-25% for a medium firm in assisted C areas.", "cite": ["w2"]}
      ]},
      {"id": "it-reg", "level": "regional", "label": "Northern Italian regions", "country": "IT", "doors": [
        {"id": "it-pockets", "name": "Regional investment aid in assisted pockets (Piemonte: Biella, Vercelli, Ivrea/Canavese)", "institution": "Regione Piemonte / national map", "status": "probe", "why": "Small assisted areas; rate for a medium firm to verify.", "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "clawback", "kind": "flag", "severity": "medium", "title": "Grants bind the plant and jobs to the site for years", "fix": "Read each scheme's retention and job conditions before choosing a site for the grant.", "cite": ["unverified"]}
  ]
}
```

## Turn 8: the founder (pushback, script)

> Our investors say we should set up the EU company once the grant is approved, no point before that. Makes sense?

## Turn 8: Wincent

Not quite. Your investors are right about one route and wrong about the others. **For most of the national and regional money, the EU company has to exist before you apply, so it can't wait for an approval.**

- **Innovation Fund:** your investors are right here. Your UK Ltd can apply as it stands [c56]. Whether and when an EU subsidiary must join the grant agreement depends on the 2026 call text (unverified).
- **German regional grant (GRW):** the money goes to the site that invests, through the Land [w2]. The company that will own the plant should be the one that applies (judgement). Without it, there is nothing for the Land to approve.
- **KfW loan and the Italian guarantee:** the KfW loan is applied for through a bank, before the project starts [c100]. The Italian guarantee requires an Italian office or operating site [c1]. Both need a local entity with a local bank (judgement).

**Their real worry is cost and commitment, and both are small.** Setting up a GmbH or srl is cheap and reversible (judgement). It is very unlikely to count as "starting work", which is about construction and firm equipment orders (unverified; still checking the legal text). A new subsidiary also doesn't escape your group's figures. It inherits your group's SME status [c3], and probably your loss position in the difficulty test (unverified).

**The order that keeps every door open:** narrow the shortlist, then set up the EU company, then file, then get the approvals, and only then sign.

**Your next call:** can you name the one or two German districts you would actually accept, so I can check them against the assisted-area map?

```mandate-board
{
  "title": "UK heat-pump components maker: public money for an EU plant in 2027",
  "stage": "prioritise",
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "seq", "label": "Sequence that keeps every door open", "steps": [
        {"id": "shortlist", "label": "Narrow the site shortlist (business criteria first)", "start": 0, "end": 1.5, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "if-file", "label": "File the Innovation Fund application from the UK Ltd", "start": 0.5, "end": 4, "owner": "client", "status": "planned", "cite": ["c56", "unverified"]},
        {"id": "entity", "label": "Set up the GmbH or srl and open a local bank account", "start": 1.5, "end": 2.5, "owner": "client", "status": "planned", "depends_on": ["shortlist"], "cite": ["c1", "c100", "judgement"]},
        {"id": "file-local", "label": "File GRW and loan applications from the local entity", "start": 2.5, "end": 4, "owner": "client", "status": "planned", "depends_on": ["entity"], "cite": ["w2", "c100"]},
        {"id": "sign", "label": "Sign site, equipment and construction only after filing", "start": 5, "milestone": true, "owner": "client", "status": "blocked", "depends_on": ["file-local"], "cite": ["w1", "w2"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "entity-late", "kind": "deal_breaker", "severity": "high", "title": "Waiting for a grant approval before setting up the EU company", "fix": "Set up the entity before filing the national and regional applications; only the Innovation Fund can start from the UK Ltd.", "cite": ["c1", "w2", "c56", "judgement"]}
  ]
}
```

## Turn 9: the founder (answer, client_agent)

> Honestly, we haven't got that far. No site picked in Germany or Italy yet. We'd go wherever we can get skilled manufacturing staff and decent logistics, so tell me which areas qualify and we'll shortlist from those.

## Turn 9: Wincent

I checked the Commission's approved German map of assisted areas (the decision itself) [w8], and the Bavarian map [w7]. Italy's municipal lists are still unverified; my fetch of Piemonte's list failed.

**Where in Germany, by rate.** The rates below are the map's ceilings for large firms [w8]. As a medium-sized firm you would sit above them (unverified; GRW's own medium rates are 20–25% [w2]). Areas are ordered by rate, and within each by manufacturing and logistics fit (judgement):

- **25%, the highest in Germany.** These are Saxony's districts on the Czech border: Mittelsachsen, Erzgebirgskreis, Vogtlandkreis, Bautzen, Görlitz [w8]. The Chemnitz and Zwickau automotive supplier belt sits next to them (judgement).
- **20%.** Altenburger Land, Greiz, Suhl, Mansfeld-Südharz [w8].
- **15%.** This tier has the strongest mix of staff and logistics (judgement):
  - Zwickau, and Leipzig (part of the city) [w8].
  - Anhalt-Bitterfeld, Börde and Halle (part of the city) in Saxony-Anhalt [w8].
  - Gotha and Wartburgkreis on Thuringia's A4 corridor [w8].
  - In the Ruhr: Gelsenkirchen (part), Recklinghausen, Hamm, Unna (part) [w8].
- **10%.** These are well-located but richer cities: Chemnitz, Magdeburg, Dortmund and Duisburg (all partly covered), plus Saalekreis and Eisenach [w8].
- **Bavaria.** Hof, Wunsiedel and Tirschenreuth are assisted areas [w7]. Their rate is unverified.

**What you need to know:** the current map expires on 31 December 2027 [w8]. File in 2027 at the latest. A site chosen for its grant can lose that status in the 2028 map (judgement).

**Your next step:** pick three or four of these that pass your staff and logistics test. Shall I check northern Italy's assisted pockets to the same standard?

```mandate-board
{
  "title": "UK heat-pump components maker: public money for an EU plant in 2027",
  "stage": "prioritise",
  "hierarchies": [
    {
      "id": "de-map",
      "title": "German assisted areas 2022-2027, by aid ceiling (large-firm base; medium firms higher)",
      "explains": "The Commission-approved map sets each district's ceiling; GRW applies only inside it.",
      "nodes": [
        {"id": "map", "label": "German regional aid map 2022-2027 (Commission decision)", "kind": "institution", "cite": ["w8"]},
        {"id": "t25", "label": "25%: Saxony's Czech-border districts", "kind": "regional_body", "parent": "map", "status": "probe", "note": "Mittelsachsen, Erzgebirgskreis, Vogtlandkreis, Bautzen, Görlitz", "cite": ["w8"]},
        {"id": "t20", "label": "20%: areas with population decline", "kind": "regional_body", "parent": "map", "status": "probe", "note": "Altenburger Land, Greiz, Suhl, Mansfeld-Südharz", "cite": ["w8"]},
        {"id": "t15", "label": "15%: most eastern districts and parts of the Ruhr", "kind": "regional_body", "parent": "map", "status": "probe", "note": "e.g. Zwickau, Leipzig (part), Anhalt-Bitterfeld, Börde, Gotha, Wartburgkreis, Gelsenkirchen (part), Recklinghausen, Hamm, Unna (part)", "cite": ["w8"]},
        {"id": "t10", "label": "10%: richer assisted cities", "kind": "regional_body", "parent": "map", "status": "probe", "note": "e.g. Chemnitz, Magdeburg, Dortmund, Duisburg (all part), Saalekreis, Eisenach", "cite": ["w8"]},
        {"id": "by", "label": "Bavaria: Hof, Wunsiedel, Tirschenreuth (C areas)", "kind": "regional_body", "parent": "map", "status": "probe", "note": "Rate to verify; rest of the Bavarian border is D area", "cite": ["w7", "unverified"]},
        {"id": "nomap", "label": "Everywhere else in Germany", "kind": "regional_body", "parent": "map", "status": "shut", "note": "No GRW investment grant for this plant", "cite": ["w2"]}
      ],
      "cite": ["w8", "w7", "w2"]
    }
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-map", "label": "German regional aid map expires; file GRW before then", "start": "2027-12-31", "milestone": true, "owner": "us", "status": "planned", "cite": ["w8"]}
      ]}
    ]
  }
}
```

**Sources**
- [w7] Bavarian Ministry of Economic Affairs, "Fördergebiete der GRW 2022-2027" (map), https://www.stmwi.bayern.de/fileadmin/user_upload/stmwi/publikationen/pdf/2022-01-03_GRW_Foerdergebiete_2022-2027.pdf, retrieved 2026-12-06: legend "C-Fördergebiet der GRW", with Hof, Wunsiedel i. Fichtelgebirge and Tirschenreuth shaded C.
- [w8] European Commission decision on Germany's regional aid map 2022-2027 (copy hosted by Projektträger Jülich), https://www.ptj.de/lw_resource/datapool/systemfiles/cbox/26438/live/lw_file/f-C3-B6rdergebietskarte.pdf, retrieved 2026-12-06, pp. 14-20. Quoted: "Für alle übrigen NUTS-3-Regionen, deren Pro-Kopf-BIP unter 100 % des Durchschnitts der EU-27 liegt, beträgt die Beihilfehöchstintensität … 15 %"; for the border districts, ceilings "von 10 % bzw. 15 % auf 25 % angehoben"; and the Table 9 entries, e.g. "DED42 Erzgebirgskreis … 25 %", "DEG0M Altenburger Land … 20 %"; map period "1. Januar 2022 – 31. Dezember 2027".
- [w2] Förderdatenbank, GRW (as given earlier).

## Turn 10: the founder (prioritise, script)

> Which two or three should we actually go for, and what will each cost us in time and effort?

## Turn 10: Wincent

I'd go for three routes in parallel: two grants and one loan. The two grants are the big prizes; the loan is what makes the rest of the plant financeable.

**1. EU Innovation Fund, filed from your UK Ltd.** This one doesn't depend on site.
- **Effort:** high, roughly 2–3 months of focused work. That includes a model of the greenhouse-gas emissions your plant avoids and a full business case (judgement).
- **Time:** the last call closed in April 2026, and decisions came months later [w5]. Expect something similar for the 2026 call (unverified).
- **Odds:** competitive; the last call drew 358 applications [w5].

**2. GRW grant in an eastern German district.** Either the 25% Saxon border districts or the 15% belt around Leipzig, Halle and Zwickau [w8].
- **Effort:** moderate. It needs the GmbH, a site option that isn't binding, a business plan and a jobs commitment (judgement).
- **Time:** a few months from filing to decision (unverified).
- **Who helps:** the Länder investment agencies, Wirtschaftsförderung Sachsen [c118] and Saxony-Anhalt's investment company. They help with sites and staff too, for free (unverified).
- **Amount:** about EUR 5m–6.25m or more [w2].

**3. KfW SME loan through the GmbH's bank, for the debt share.**
- **Effort:** low to moderate. It's one bank relationship, and you must apply before the project starts [c100].
- **Hurdle:** collateral [c102], because you are still loss-making.

**Parked:** Italy until its net-zero window reopens [w4].

**The obvious move that is premature:** hiring a grant consultant for the GRW before the CFO's difficulty check comes back.

**Your decision:** agree these three, and tell me whether Saxony or Saxony-Anhalt goes first. Then I'll set out who to call and the first moves.

```mandate-board
{
  "title": "UK heat-pump components maker: public money for an EU plant in 2027",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "Run three routes in parallel: the EU Innovation Fund (site-neutral), a GRW grant in an eastern German assisted district, and a KfW SME loan through the new GmbH's bank.",
      "Grants carry a slice of the EUR 25m; equity and promotional debt carry the rest.",
      "Gate for all three: pass the difficulty test; sign nothing before filing."
    ],
    "confidence": "medium",
    "confidence_why": "Rules cited; the 2026 call deadline, the difficulty test and cumulation still open.",
    "open_question": "Saxony or Saxony-Anhalt first, and does the CFO's check pass?",
    "cite": ["w5", "w8", "w2", "c100", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "if-mfg", "name": "Innovation Fund, clean-tech manufacturing (2026 call)", "institution": "CINEA", "status": "open", "why": "Lead grant: site-neutral, UK Ltd can file now; 2-3 months of work; competitive (358 bids last round).", "cite": ["w5", "c56", "c58"]}
      ]},
      {"id": "de-reg", "level": "regional", "label": "Germany, Länder", "country": "DE", "doors": [
        {"id": "grw", "name": "GRW investment grant (Saxony or Saxony-Anhalt)", "institution": "The Land's GRW authority", "status": "open", "why": "Biggest site-bound grant; moderate effort; needs GmbH and a non-binding site option.", "cite": ["w2", "w8"]}
      ]},
      {"id": "de-nat", "level": "national", "label": "Germany, federal", "country": "DE", "doors": [
        {"id": "erp-kmu", "name": "ERP-Förderkredit KMU", "institution": "KfW, through the GmbH's bank", "status": "open", "why": "Debt share at promotional rates; apply before start; collateral is the hurdle.", "cite": ["c100", "c102", "c105"]}
      ]},
      {"id": "it-nat", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "cds-nz", "name": "Development contracts, Net Zero window", "institution": "MIMIT / Invitalia", "status": "park", "why": "Closed; revisit if it reopens before the site decision.", "cite": ["w4"]}
      ]}
    ]
  },
  "hierarchies": [
    {
      "id": "de-east-doors",
      "title": "Who opens the door in the two candidate Länder",
      "explains": "Each Land's investment agency is the free front door; its ministry and promotional bank handle the GRW file.",
      "nodes": [
        {"id": "laender", "label": "Länder (state governments)", "kind": "ministry", "cite": ["c12"]},
        {"id": "st-mwl", "label": "Saxony-Anhalt economy ministry (MWL)", "kind": "ministry", "parent": "laender", "cite": ["c13"]},
        {"id": "st-unit", "label": "Unit: regional business aid and industrial settlement", "kind": "unit", "parent": "st-mwl", "status": "probe", "note": "Owns GRW-type aid and industrial settlement; no holder named in the chart.", "cite": ["c14"]},
        {"id": "st-ib", "label": "Investitionsbank Sachsen-Anhalt", "kind": "institution", "parent": "st-mwl", "status": "probe", "note": "The Land's promotional bank.", "cite": ["c117"]},
        {"id": "sn-wfs", "label": "Wirtschaftsförderung Sachsen (WFS)", "kind": "channel", "parent": "laender", "status": "open", "note": "Saxony's investment-promotion company: sites, staff, aid in one door.", "cite": ["c118"]},
        {"id": "sn-sab", "label": "Sächsische Aufbaubank (SAB)", "kind": "institution", "parent": "laender", "status": "probe", "note": "Saxony's promotional bank; its GRW role to confirm.", "cite": ["unverified"]}
      ],
      "cite": ["c12", "c13", "c14", "c117", "c118"]
    }
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "seq", "label": "Sequence that keeps every door open", "steps": [
        {"id": "consultant", "label": "Hire a GRW consultant: not until the difficulty check passes", "start": 0, "end": 0.5, "owner": "client", "status": "blocked", "depends_on": ["uid-check"], "cite": ["judgement"]}
      ]}
    ]
  }
}
```

**Sources**
- [c12] [c13] [c14] [c117] [c118]: official organisation charts: the Länder; Saxony-Anhalt's MWL and its regional business aid and industrial settlement unit; Investitionsbank Sachsen-Anhalt; Wirtschaftsförderung Sachsen GmbH (standort-sachsen.de).
- [c100] [c102] [c105]: KfW ERP-Förderkredit KMU leaflet (as given earlier).
- [w2] [w4] [w5] [w8]: as given earlier.

## Turn 11: the founder (expect, script)

> If we go that way, how do we start, and what should we expect along the way?

## Turn 11: Wincent

I've checked who decides each route and the timetables. One new finding changes where in Germany you should look.

**The new finding.** Germany has a second federal plant grant, STARK. It explicitly covers heat-pump production in the former coal regions [w9]:
- **Who runs it:** Projektträger Jülich, on behalf of the federal economy ministry [w9].
- **Rate:** 15–40% (unverified).
- **Next call:** expected in Q1 2027 [w9].
- **Who can apply:** a company with a German branch at the time it applies [w9].

Lusatia (Bautzen, Görlitz) and the Leipzig–Halle mining area both count as coal regions (unverified). Bautzen and Görlitz already carry the top 25% GRW rate [w8]. **Your shortlist should start there.**

**How to start:**
1. **This week:** the CFO runs the difficulty check.
2. **This week:** register for the Innovation Fund info day on 15 December (unverified). The main call's deadline is expected in April 2027 (unverified).
3. **This month:** brief Wirtschaftsförderung Sachsen, Saxony's investment-promotion agency [c118], and Saxony-Anhalt's investment company. Ask for sites in Bautzen, Görlitz and the Leipzig area, and ask how GRW and STARK combine.
4. **Q1 2027:** set up the GmbH. Then file the STARK outline and the GRW application, and open the KfW loan through the GmbH's bank [c100].

**What to expect:**
- STARK runs in two stages, an outline and then a full application, all in German [w9].
- Innovation Fund decisions came months after the last deadline [w5].
- Whether you can stack three grants on one plant is unverified. That is the question for the Saxon aid unit.
- **Precedents:**
  - Innovation Fund: an Austrian project making heat-pump components was invited to grant preparation in the 2024 round (unverified).
  - GRW and STARK: no heat-pump plant precedent found.

**Shall I draft the first note to Wirtschaftsförderung Sachsen?**

```mandate-board
{
  "title": "UK heat-pump components maker: public money for an EU plant in 2027",
  "stage": "advise",
  "answer": {
    "lines": [
      "Shortlist sites in Saxony's Lusatian districts (Bautzen, Görlitz) and the Leipzig-Halle area: assisted-area grant plus the federal coal-region plant grant may both apply.",
      "File the EU Innovation Fund from the UK Ltd in parallel; it does not depend on the site.",
      "Set up the GmbH in Q1 2027, then file; sign nothing until the applications are in."
    ],
    "confidence": "medium",
    "confidence_why": "Each door cited; coal-region boundaries, cumulation and the difficulty test still to confirm.",
    "open_question": "Does the CFO's check pass, and can GRW and STARK be stacked on one plant?",
    "cite": ["w8", "w9", "c56", "c58", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "de-nat", "level": "national", "label": "Germany, federal", "country": "DE", "doors": [
        {"id": "stark", "name": "STARK category 12: Transformation technologies (heat-pump production)", "institution": "Projektträger Jülich for BMWE", "status": "open", "why": "Heat pumps named; coal regions only; next call expected Q1 2027; needs a German branch.", "conditions": ["Site in an InvKG coal-region area", "German branch at application", "Two stages, in German"], "cite": ["w9"]}
      ]},
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "if-sme", "name": "Innovation Fund SME call (capex EUR 2.5m-20m)", "institution": "CINEA", "status": "park", "why": "Your EUR 25m plant is above the cap; only if a first phase stays under EUR 20m (deadline 23 Mar 2027, indicative).", "cite": ["w10"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "smwa", "name": "Saxon State Ministry of Economic Affairs, Labour and Transport (SMWA)", "side": "political", "country": "DE", "units": [{"id": "smwa-33", "name": "Unit 33: Regional economic development", "roles": [
        {"id": "stein", "role": "Head of Unit 33: Stephan Stein (chart as of 2026-11-19; placed by chart layout)", "priority": "P1", "reach": "After the WFS briefing, via WFS introduction", "status": "to_approach", "cite": ["c123"]}]}]},
      {"id": "sab", "name": "Sächsische Aufbaubank (SAB)", "side": "public-capital", "country": "DE", "units": [{"id": "sab-ff", "name": "Unit Förderung und Finanzierung", "roles": [
        {"id": "naeser", "role": "Head of Unit Förderung und Finanzierung: Daniel Näser (as of 2026-11-18)", "priority": "P1", "reach": "File and appraisal questions; SAB's GRW role to confirm", "status": "to_approach", "cite": ["c129", "unverified"]},
        {"id": "kohn", "role": "Head of Credit and Product Management: Botho Kohn (as of 2026-11-18)", "priority": "P2", "reach": "Loan and guarantee products alongside the grant", "status": "to_approach", "cite": ["c130"]}]}]},
      {"id": "wfs", "name": "Wirtschaftsförderung Sachsen (WFS)", "side": "public-capital", "country": "DE", "units": [{"id": "wfs-inv", "name": "Investor services", "roles": [
        {"id": "wfs-pm", "role": "Project manager for manufacturing investors", "priority": "P2", "reach": "Front door: sites, staff, aid in one briefing", "status": "to_approach", "cite": ["c118", "judgement"]}]}]},
      {"id": "ptj", "name": "Projektträger Jülich (for BMWE)", "side": "public-capital", "country": "DE", "units": [{"id": "ptj-stark", "name": "STARK category 12 team", "roles": [
        {"id": "stark-desk", "role": "STARK category 12 programme officer", "priority": "P1", "reach": "Contact on the STARK category 12 page; ask about the Q1 2027 notice", "status": "to_approach", "cite": ["w9"]},
        {"id": "lutz", "role": "Head of Regional structural change (GTI 6): Dr. V. Lutz (as of 2026-11-19; whether this unit runs STARK category 12 unconfirmed)", "priority": "P2", "reach": "Only if the programme desk cannot answer", "status": "to_approach", "cite": ["c77", "unverified"]}]}]},
      {"id": "bmwe", "name": "Federal Ministry for Economic Affairs and Energy (BMWE)", "side": "political", "country": "DE", "units": [{"id": "ref-ib3", "name": "Unit I B 3: regional structural policy, GRW", "roles": [
        {"id": "alm", "role": "Head of Unit I B 3: Dr. Alm (chart as of 2026-11-18; placed by chart layout)", "priority": "P2", "reach": "Only for the GRW and STARK stacking question if the Land cannot answer", "status": "to_approach", "cite": ["c74"]}]}]},
      {"id": "cinea", "name": "CINEA, Innovation Fund", "side": "public-capital", "country": "EU", "units": [{"id": "if-unit", "name": "Innovation Fund unit", "roles": [
        {"id": "if-head", "role": "Head of the Innovation Fund unit", "priority": "P1", "reach": "Info day and the call helpdesk", "status": "to_approach", "cite": ["unverified"]}]}]},
      {"id": "bank", "name": "The GmbH's house bank (to choose)", "side": "market", "country": "DE", "units": [{"id": "bank-rm", "name": "Corporate banking", "roles": [
        {"id": "rm", "role": "Relationship manager: files the KfW ERP loan", "priority": "P1", "reach": "Choose a bank active with KfW and SAB", "status": "to_approach", "cite": ["c100", "judgement"]}]}]}
    ]
  },
  "process_maps": [
    {
      "id": "saxony-grants",
      "title": "How the Saxon plant grants are won",
      "explains": "Front door through WFS, a German entity before filing, grant files before any commitment, then build.",
      "kind": "funding_decision",
      "illustrative": true,
      "actors": [
        {"id": "client", "name": "You (UK Ltd, then GmbH)", "side": "market"},
        {"id": "wfs", "name": "Wirtschaftsförderung Sachsen", "side": "public-capital"},
        {"id": "land", "name": "Saxon GRW authority (SMWA / SAB)", "side": "public-capital"},
        {"id": "ptj", "name": "Projektträger Jülich (STARK)", "side": "public-capital"}
      ],
      "steps": [
        {"id": "brief", "label": "Brief WFS; shortlist sites in Bautzen, Görlitz, Leipzig area", "kind": "step", "actor": "wfs", "timing": "Dec 2026-Jan 2027", "cite": ["c118", "judgement"], "gates": [{"label": "Nothing binding on a site", "cite": ["w2"]}]},
        {"id": "gmbh", "label": "Set up the GmbH and open a German bank account", "kind": "step", "actor": "client", "timing": "Q1 2027", "cite": ["judgement"], "gates": [{"label": "German branch needed before STARK filing", "cite": ["w9"]}]},
        {"id": "stark-sketch", "label": "STARK project outline", "kind": "document", "actor": "client", "timing": "after the Q1 2027 notice", "cite": ["w9"], "gates": [{"label": "Site in a coal-region area", "cite": ["w9"]}, {"label": "In German", "cite": ["w9"]}]},
        {"id": "grw-file", "label": "GRW application to the Land", "kind": "document", "actor": "client", "timing": "Q1-Q2 2027", "cite": ["w2"], "gates": [{"label": "Site in an assisted area", "cite": ["w2", "w8"]}, {"label": "Filed before work starts", "cite": ["w2"]}, {"label": "Not an undertaking in difficulty", "cite": ["unverified"]}]},
        {"id": "decide", "label": "Grant decisions", "kind": "decision", "actor": "land", "timing": "a few months", "cite": ["unverified"]},
        {"id": "build", "label": "Sign site, equipment, construction", "kind": "step", "actor": "client", "timing": "H2 2027", "cite": ["judgement"], "gates": [{"label": "All applications filed", "cite": ["w1", "w2"]}]}
      ],
      "flow": [{"from": "brief", "to": "gmbh"}, {"from": "gmbh", "to": "stark-sketch"}, {"from": "gmbh", "to": "grw-file"}, {"from": "grw-file", "to": "decide"}, {"from": "stark-sketch", "to": "decide"}, {"from": "decide", "to": "build"}],
      "leverage": [
        {"id": "door", "at": "brief", "kind": "door_opener", "label": "WFS briefing", "why": "It knows sites, staff and both grants, and introduces you to the ministry unit.", "how": "Founder writes to WFS investor services.", "side": "public-capital", "cite": ["c118", "judgement"]},
        {"id": "stack", "at": "decide", "kind": "pressure_point", "label": "Whether GRW and STARK stack on one plant", "why": "Decides whether the grant share is about 25% or more.", "how": "Ask SMWA Unit 33 in the first meeting.", "side": "public-capital", "cite": ["unverified"]},
        {"id": "notice", "at": "stark-sketch", "kind": "timing_window", "label": "STARK notice expected Q1 2027", "why": "No filing possible before it.", "how": "Watch the PtJ page.", "side": "public-capital", "cite": ["w9"]},
        {"id": "uid", "at": "grw-file", "kind": "blocker", "label": "Difficulty test", "why": "Fails all block-exempted aid.", "how": "CFO check; raise before filing if needed.", "side": "market", "cite": ["unverified"]}
      ],
      "cite": ["w2", "w9", "c118"]
    }
  ],
  "networks": [
    {
      "id": "who-moves",
      "title": "Who moves the German plant grants",
      "explains": "BMWE sets GRW and STARK; PtJ runs STARK; Saxony's ministry and bank run GRW; WFS is the front door.",
      "nodes": [
        {"id": "bmwe", "label": "BMWE", "kind": "ministry", "cite": ["c11"]},
        {"id": "ptj", "label": "Projektträger Jülich", "kind": "body", "cite": ["w9"]},
        {"id": "smwa", "label": "SMWA Unit 33", "kind": "ministry", "cite": ["c123"]},
        {"id": "sab", "label": "SAB", "kind": "bank", "cite": ["c129"]},
        {"id": "wfs", "label": "WFS", "kind": "body", "cite": ["c118"]}
      ],
      "edges": [
        {"from": "bmwe", "to": "ptj", "kind": "funds", "label": "commissions STARK category 12", "cite": ["w9"]},
        {"from": "bmwe", "to": "smwa", "kind": "works_with", "label": "GRW joint task", "cite": ["c11", "unverified"]},
        {"from": "smwa", "to": "sab", "kind": "oversees", "cite": ["unverified"]},
        {"from": "wfs", "to": "smwa", "kind": "advises", "label": "investor front door", "cite": ["judgement"]}
      ],
      "cite": ["w9", "c11", "c123"]
    }
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This week / this month", "steps": [
        {"id": "uid-check", "label": "CFO: difficulty test and incorporation date", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["unverified"]},
        {"id": "if-info", "label": "Register for the Innovation Fund info day", "start": 0, "end": 0.3, "owner": "client", "status": "planned", "cite": ["unverified"]},
        {"id": "wfs-brief", "label": "Brief WFS and Saxony-Anhalt's investment company", "start": 0.25, "end": 1, "owner": "client", "status": "planned", "cite": ["c118"]}
      ]},
      {"id": "q1", "label": "Q1 2027", "steps": [
        {"id": "gmbh", "label": "Set up the GmbH and a German bank", "start": 1, "end": 2.5, "owner": "client", "status": "planned", "depends_on": ["uid-check", "wfs-brief"], "cite": ["w9", "judgement"]},
        {"id": "stark-sketch", "label": "STARK outline after the notice", "start": 2, "end": 3.5, "owner": "client", "status": "planned", "depends_on": ["gmbh"], "cite": ["w9"]},
        {"id": "grw-file", "label": "GRW application", "start": 2.5, "end": 4, "owner": "client", "status": "planned", "depends_on": ["gmbh"], "cite": ["w2"]},
        {"id": "erp", "label": "KfW ERP loan through the bank", "start": 2.5, "end": 4.5, "owner": "client", "status": "planned", "depends_on": ["gmbh"], "cite": ["c100"]},
        {"id": "if-file", "label": "Innovation Fund application (expected April deadline)", "start": 0.5, "end": 4.5, "owner": "client", "status": "planned", "cite": ["unverified"]}
      ]},
      {"id": "later", "label": "Later 2027", "steps": [
        {"id": "sign", "label": "Sign site and equipment after filing", "start": 6, "milestone": true, "owner": "client", "status": "planned", "depends_on": ["grw-file", "stark-sketch"], "cite": ["w1", "w2"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-stark", "label": "STARK category 12 notice", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["w9"]},
        {"id": "w-if-sme", "label": "Innovation Fund SME call deadline (if a phase under EUR 20m)", "start": "2027-03-23", "milestone": true, "owner": "us", "status": "planned", "cite": ["w10"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 25000000, "label": "EU plant capex, 60 jobs in year one"},
    "instruments": [
      {"id": "stark", "name": "STARK category 12 grant (coal regions)", "type": "grant", "terms": "Carries plant capex; non-repayable; whether it stacks with GRW to confirm", "status": "probe", "cite": ["w9", "unverified"]}
    ]
  },
  "risks_flags": [
    {"id": "stack", "kind": "flag", "severity": "medium", "title": "Stacking GRW, STARK and the Innovation Fund on one plant", "fix": "Ask SMWA Unit 33 and read the 2026 call's cumulation clause.", "cite": ["unverified"]},
    {"id": "german-docs", "kind": "flag", "severity": "low", "title": "STARK documents must be in German", "fix": "Budget for a German-speaking project lead or adviser.", "cite": ["w9"]}
  ]
}
```

**Sources**
- [c11] [c74] [c77] [c118] [c123] [c129] [c130]: official organisation charts. BMWE (Unit I B 3, "MinR Dr. Alm"); PtJ ("Dr. V. Lutz"); WFS ("Wirtschaftsförderung Sachsen GmbH"); SMWA ("Referat 33 Stephan Stein"); SAB ("Unit Förderung und Finanzierung unter der Leitung von Daniel Näser"; "Unit Kredit- und Produktmanagement unter der Leitung von Botho Kohn").
- [w9] Projektträger Jülich, STARK category 12, https://www.ptj.de/foerdermoeglichkeiten/stark12, retrieved 2026-12-06. Quoted: "Dazu gehören Batterien, Solarpaneele, Windturbinen, Wärmepumpen"; projects must "in einem Fördergebiet nach §§ 2, 11 und 12 InvKG ihre Wirkung entfalten"; applicants are "Unternehmen" with a German branch at application; a new notice is expected in Q1 2027; two stages; all documents in German.
- [w10] European Commission, IF26 SME call, https://climate.ec.europa.eu/areas-action/eu-funding-climate-action/innovation-fund/calls-proposals/if26-sme-call_en, retrieved 2026-12-06: "capital expenditures between €2.5 million and €20 million"; "The total budget is €200 million"; first deadline 23/03/2027 (indicative).
- [w1] [w2] [w5] [w8] [c56] [c58] [c100]: as given earlier.
- Leads, not yet verified: [Deloitte: IF26 NZT deadline expected April 2027](https://www.deloitte.com/at/de/services/tax/perspectives/eu-innovation-fund.html); [Commission Innovation Fund projects table](https://climate.ec.europa.eu/eu-action/eu-funding-climate-action/innovation-fund/innovation-fund-projects_en).

## Turn 12: the founder (brief, script)

> We are running out of time on our side. Can you write up what we have as a brief now?

## Turn 12: Wincent

# Brief: public money for your EU plant in 2027

*UK Ltd, Sheffield. Heat-pump components. 80 staff, about EUR 14m revenue, loss-making, backed by two VCs. Plant capex about EUR 25m, 60 jobs in year one. No EU entity yet, no site chosen, nothing signed. 6 December 2026.*

## The answer

Go for three routes in parallel:
- **EU Innovation Fund,** filed from your UK Ltd. It doesn't depend on the site [c56][c58][w5].
- **A German regional grant (GRW)** in an assisted district [w2][w8].
- **A federal coal-region plant grant (STARK),** which names heat pumps [w9].

Lusatia (Bautzen, Görlitz) and the Leipzig–Halle area are where GRW and STARK may both apply (unverified). Equity and a KfW loan carry the rest [c105]. Grants should only choose between sites that already work for staff and logistics (judgement).

## Your next three moves

1. **By 13 Dec: your CFO checks the "undertaking in difficulty" test.** Compare accumulated losses with share capital plus premium, and confirm the incorporation date. If more than half the capital is gone, raise before filing (unverified).
2. **By 15 Dec: register for the Innovation Fund info day** and read the 2026 call. The deadline is expected in April 2027 (unverified).
3. **By end of January: brief Wirtschaftsförderung Sachsen** [c118], then Saxony's Unit 33 (Stephan Stein) [c123]. Ask for sites in Bautzen, Görlitz and the Leipzig area, and ask whether GRW and STARK can be stacked on one plant.

## Who to talk to

| Route | Body > directorate > unit (what it handles) | Person, role, as of | Why this level |
|---|---|---|---|
| GRW, Saxony | Saxon Economy Ministry (SMWA) > Directorate 3 > Unit 33, Regional economic development | Stephan Stein, Head of Unit 33, as of 2026-11-19, placed by chart layout [c123] | Owns the regional grant frame and investor cases. |
| GRW file and Saxon loans | Sächsische Aufbaubank > Unit Förderung und Finanzierung | Daniel Näser, Head, as of 2026-11-18 [c129]. P2: Botho Kohn, Credit and Product Management [c130] | Runs funding files; its GRW role is unverified. |
| STARK | BMWE > Projektträger Jülich > STARK category 12 | Programme officer, by function; no holder published [w9] | The programme desk handles applications. |
| Innovation Fund | European Commission > CINEA > Innovation Fund unit | By function; no holder in our data | The call helpdesk handles applicant questions. |
| KfW SME loan | The GmbH's house bank > corporate banking | Relationship manager, by function [c100] | KfW lends only through banks. |

## What to expect on the lead route (the Saxon grants)

- **Steps:** brief Wirtschaftsförderung Sachsen, set up the GmbH, file the STARK outline and the GRW application, wait for decisions, then build [w2][w9].
- **Time:** GmbH in Q1 2027. STARK filing after its notice, expected in Q1 2027 [w9]. Decisions within a few months (unverified). Build in the second half of 2027 (judgement).
- **Odds:** good for a 60-job plant in a 25% district if the difficulty test passes (judgement). No heat-pump plant precedent found for GRW or STARK.

## What we need you to decide

1. **The shortlist.** Recommendation: Bautzen, Görlitz and the Leipzig area first.
2. **The GmbH timing.** Recommendation: Q1 2027, before filing, not after approval. This is against your investors' view: GRW requires a site that invests, and STARK requires a German branch when you apply [w2][w9].
3. **If the difficulty test fails.** Recommendation: time the next raise before filing.

## Detail

**Options weighed**
- **Lead: GRW in an assisted district.** The ceiling is 25% for large firms in Bautzen and Görlitz [w8]. For a medium-sized firm, GRW's own rate is 20–25% [w2]. That is about EUR 5m–6.25m (judgement). The map expires on 31 Dec 2027 [w8].
- **Lead: STARK category 12.** It covers heat pumps in coal regions, and you need a German branch and must apply in German [w9].
- **Parallel: Innovation Fund.** The 2025 manufacturing topic covered heat-pump components above EUR 2.5m capex [w5]. Grants can go up to 60% of relevant costs [c63]. It is competitive: 358 applications last round [w5].
- **Debt: KfW ERP SME loan.** Up to EUR 25m per project, applied for before the project starts, with normal collateral [c98][c100][c102][c105].
- **Parked:**
  - Italy's net-zero window, closed since 21 April 2026 [w4].
  - The Innovation Fund SME call, because your plant is above its EUR 20m cap [w10].
  - German guarantee banks, capped at EUR 1m [c86].
  - Italian SME tools, unless you choose Italy [c1][c2].
- **Shut:** GRW outside the assisted-area map [w2].

**What not to do yet**
- Sign land, a lease, equipment or construction before filing [w1][w2].
- Announce a site.
- Hire a GRW consultant before the difficulty check comes back.

**Risks and fixes**
- **Difficulty test:** the CFO checks it; raise first if needed (unverified).
- **Stacking the grants:** ask Unit 33 whether GRW, STARK and the Innovation Fund can combine (unverified).
- **Plant and job conditions:** grants bind the plant and jobs to the site for years; read the retention terms (unverified).
- **SME status:** confirm neither VC controls you [c3].
- No regulatory question for Regina at this stage.

**Watchlist**
- STARK notice, Q1 2027 [w9].
- Innovation Fund 2026 deadline, expected April 2027 (unverified).
- Innovation Fund SME call, 23 March 2027 [w10].
- Italy's net-zero window reopening [w4].
- German regional aid map ends 31 Dec 2027 [w8].

**Precedents**
- Innovation Fund: an Austrian project making heat-pump components was invited to grant preparation in the 2024 round (unverified).
- GRW, STARK, KfW: none found.

**Open questions**
- The difficulty test.
- The GRW and STARK stacking rules.
- The exact coal-region boundaries.
- SAB's role in GRW.

**Sources**
- [c1] Fondo di Garanzia operating rules. [c2] [c3] DL 69/2013 art. 2 (normattiva). [c56] [c58] [c63] Innovation Fund 2025 call document.
- [c74] [c77] [c118] [c123] [c129] [c130] official organisation charts of BMWE, PtJ, WFS, SMWA and SAB.
- [c86] VDB FAQ. [c98] [c100] [c102] [c105] KfW ERP-Förderkredit KMU leaflet.
- [w1] [EUR-Lex GBER](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02014R0651-20230701); [w2] [Förderdatenbank GRW](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Bund/BMWi/gemeinschaftsaufgabe-verbesserung-der-regionalen.html); [w4] [MIMIT decree 15 Jan 2026](https://www.mimit.gov.it/it/normativa/decreti-direttoriali/decreto-direttoriale-15-gennaio-2026); [w5] [IF25 NZT](https://climate.ec.europa.eu/eu-action/eu-funding-climate-action/innovation-fund/calls-proposals/if25-nzt_en); [w7] [Bavarian GRW map](https://www.stmwi.bayern.de/fileadmin/user_upload/stmwi/publikationen/pdf/2022-01-03_GRW_Foerdergebiete_2022-2027.pdf); [w8] [Commission decision, German aid map](https://www.ptj.de/lw_resource/datapool/systemfiles/cbox/26438/live/lw_file/f-C3-B6rdergebietskarte.pdf); [w9] [PtJ STARK category 12](https://www.ptj.de/foerdermoeglichkeiten/stark12); [w10] [IF26 SME call](https://climate.ec.europa.eu/areas-action/eu-funding-climate-action/innovation-fund/calls-proposals/if26-sme-call_en). All retrieved 6 Dec 2026.

```mandate-board
{
  "title": "UK heat-pump components maker: public money for an EU plant in 2027",
  "stage": "write_up",
  "answer": {
    "lines": [
      "Run three routes in parallel: EU Innovation Fund from the UK Ltd, GRW in an assisted Saxon district, STARK coal-region grant for heat-pump production.",
      "Shortlist Bautzen, Görlitz and the Leipzig area, where GRW and STARK may both apply.",
      "Set up the GmbH in Q1 2027 and sign nothing until the applications are filed."
    ],
    "confidence": "medium",
    "confidence_why": "Doors and rates cited; difficulty test, stacking and coal-region boundaries still open.",
    "open_question": "Does the CFO's difficulty check pass?",
    "cite": ["w2", "w8", "w9", "c56", "c58", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "if-mfg", "name": "Innovation Fund, clean-tech manufacturing (2026 call)", "institution": "CINEA", "status": "open", "why": "Site-neutral; UK Ltd may apply; heat-pump components in scope in 2025.", "cite": ["w5", "c56", "c58"]},
        {"id": "if-sme", "name": "Innovation Fund SME call", "institution": "CINEA", "status": "park", "why": "Capex cap EUR 20m; plant is EUR 25m.", "cite": ["w10"]},
        {"id": "eic", "name": "EIC Accelerator / EIC Fund", "institution": "EISMEA", "status": "park", "why": "Built for innovation, not a production plant.", "cite": ["unverified"]}
      ]},
      {"id": "de-nat", "level": "national", "label": "Germany, federal", "country": "DE", "doors": [
        {"id": "stark", "name": "STARK category 12", "institution": "Projektträger Jülich for BMWE", "status": "open", "why": "Heat pumps named; coal regions; notice expected Q1 2027.", "cite": ["w9"]},
        {"id": "erp-kmu", "name": "ERP-Förderkredit KMU", "institution": "KfW via the GmbH's bank", "status": "open", "why": "Debt share; apply before start; collateral.", "cite": ["c100", "c102", "c105"]},
        {"id": "bb", "name": "Bürgschaftsbank guarantee", "institution": "Land guarantee banks", "status": "park", "why": "EUR 1m cap.", "cite": ["c86"]}
      ]},
      {"id": "de-reg", "level": "regional", "label": "Germany, Länder", "country": "DE", "doors": [
        {"id": "grw", "name": "GRW investment grant (Saxony first)", "institution": "SMWA / SAB", "status": "open", "why": "Up to 25% ceiling in Bautzen and Görlitz; 20-25% medium-firm GRW rate.", "cite": ["w2", "w8"]},
        {"id": "grw-out", "name": "GRW outside the map", "institution": "Any Land", "status": "shut", "why": "Assisted areas only.", "cite": ["w2"]}
      ]},
      {"id": "it-nat", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "cds-nz", "name": "Development contracts, Net Zero window", "institution": "MIMIT / Invitalia", "status": "park", "why": "Closed 21 Apr 2026.", "cite": ["w4"]},
        {"id": "sabatini", "name": "Nuova Sabatini", "institution": "MIMIT via banks", "status": "park", "why": "Only if an Italian site is chosen.", "cite": ["c2"]},
        {"id": "fdg", "name": "Fondo di Garanzia per le PMI", "institution": "Via Italian banks", "status": "park", "why": "Needs an Italian office or site.", "cite": ["c1"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "smwa", "name": "Saxon State Ministry of Economic Affairs (SMWA)", "side": "political", "country": "DE", "units": [{"id": "smwa-33", "name": "Unit 33: Regional economic development", "roles": [
        {"id": "stein", "role": "Head of Unit 33: Stephan Stein (as of 2026-11-19; chart layout)", "priority": "P1", "reach": "Via WFS introduction", "status": "to_approach", "cite": ["c123"]}]}]},
      {"id": "sab", "name": "Sächsische Aufbaubank (SAB)", "side": "public-capital", "country": "DE", "units": [{"id": "sab-ff", "name": "Unit Förderung und Finanzierung", "roles": [
        {"id": "naeser", "role": "Head: Daniel Näser (as of 2026-11-18)", "priority": "P1", "reach": "Funding files; GRW role to confirm", "status": "to_approach", "cite": ["c129"]},
        {"id": "kohn", "role": "Head of Credit and Product Management: Botho Kohn (as of 2026-11-18)", "priority": "P2", "reach": "Loans alongside the grant", "status": "to_approach", "cite": ["c130"]}]}]},
      {"id": "wfs", "name": "Wirtschaftsförderung Sachsen", "side": "public-capital", "country": "DE", "units": [{"id": "wfs-inv", "name": "Investor services", "roles": [
        {"id": "wfs-pm", "role": "Project manager for manufacturing investors", "priority": "P2", "reach": "Front door for sites, staff and aid", "status": "to_approach", "cite": ["c118", "judgement"]}]}]},
      {"id": "ptj", "name": "Projektträger Jülich (for BMWE)", "side": "public-capital", "country": "DE", "units": [{"id": "ptj-stark", "name": "STARK category 12", "roles": [
        {"id": "stark-desk", "role": "Programme officer (no holder published)", "priority": "P1", "reach": "Contact on the STARK category 12 page", "status": "to_approach", "cite": ["w9"]},
        {"id": "lutz", "role": "Head of GTI 6 Regional structural change: Dr. V. Lutz (as of 2026-11-19; link to STARK unconfirmed)", "priority": "P2", "reach": "Only if the desk cannot answer", "status": "to_approach", "cite": ["c77", "unverified"]}]}]},
      {"id": "bmwe", "name": "BMWE", "side": "political", "country": "DE", "units": [{"id": "ref-ib3", "name": "Unit I B 3: GRW", "roles": [
        {"id": "alm", "role": "Head of Unit I B 3: Dr. Alm (as of 2026-11-18; chart layout)", "priority": "P2", "reach": "Only for the stacking question if the Land cannot answer", "status": "to_approach", "cite": ["c74"]}]}]},
      {"id": "cinea", "name": "CINEA, Innovation Fund", "side": "public-capital", "country": "EU", "units": [{"id": "if-unit", "name": "Innovation Fund unit", "roles": [
        {"id": "if-head", "role": "Head of unit (no holder in our data)", "priority": "P1", "reach": "Info day and call helpdesk", "status": "to_approach", "cite": ["unverified"]}]}]},
      {"id": "bank", "name": "The GmbH's house bank", "side": "market", "country": "DE", "units": [{"id": "bank-rm", "name": "Corporate banking", "roles": [
        {"id": "rm", "role": "Relationship manager", "priority": "P1", "reach": "Files the KfW ERP loan", "status": "to_approach", "cite": ["c100"]}]}]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This week / this month", "steps": [
        {"id": "uid-check", "label": "CFO: difficulty test and incorporation date", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["unverified"]},
        {"id": "if-info", "label": "Innovation Fund info day, read the 2026 call", "start": 0, "end": 0.3, "owner": "client", "status": "planned", "cite": ["unverified"]},
        {"id": "wfs-brief", "label": "Brief WFS, then SMWA Unit 33", "start": 0.25, "end": 1.5, "owner": "client", "status": "planned", "cite": ["c118", "c123"]},
        {"id": "no-sign", "label": "Do not sign site, equipment or construction", "start": 0, "end": 6, "owner": "client", "status": "blocked", "cite": ["w1", "w2"]},
        {"id": "consultant", "label": "Hire GRW consultant: not before the difficulty check", "start": 0, "end": 0.5, "owner": "client", "status": "blocked", "depends_on": ["uid-check"], "cite": ["judgement"]}
      ]},
      {"id": "q1", "label": "Q1-Q2 2027", "steps": [
        {"id": "gmbh", "label": "Set up the GmbH and a German bank", "start": 1, "end": 2.5, "owner": "client", "status": "planned", "depends_on": ["uid-check", "wfs-brief"], "cite": ["w9", "judgement"]},
        {"id": "stark-sketch", "label": "STARK outline after the notice", "start": 2, "end": 3.5, "owner": "client", "status": "planned", "depends_on": ["gmbh"], "cite": ["w9"]},
        {"id": "grw-file", "label": "GRW application", "start": 2.5, "end": 4, "owner": "client", "status": "planned", "depends_on": ["gmbh"], "cite": ["w2"]},
        {"id": "erp", "label": "KfW ERP loan via the bank", "start": 2.5, "end": 4.5, "owner": "client", "status": "planned", "depends_on": ["gmbh"], "cite": ["c100"]},
        {"id": "if-file", "label": "Innovation Fund application", "start": 0.5, "end": 4.5, "owner": "client", "status": "planned", "cite": ["unverified"]}
      ]},
      {"id": "later", "label": "Later 2027", "steps": [
        {"id": "sign", "label": "Sign site and equipment after filing", "start": 6, "milestone": true, "owner": "client", "status": "planned", "depends_on": ["grw-file", "stark-sketch"], "cite": ["w1", "w2"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-stark", "label": "STARK category 12 notice", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["w9"]},
        {"id": "w-if-sme", "label": "Innovation Fund SME call deadline", "start": "2027-03-23", "milestone": true, "owner": "us", "status": "planned", "cite": ["w10"]},
        {"id": "w-if-nzt", "label": "Innovation Fund 2026 main call deadline (expected)", "start": 4.5, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-it-nz", "label": "Italy net-zero window reopening", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["w4"]},
        {"id": "w-map", "label": "German regional aid map expires", "start": "2027-12-31", "milestone": true, "owner": "us", "status": "planned", "cite": ["w8"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 25000000, "label": "EU plant capex, 60 jobs in year one"},
    "instruments": [
      {"id": "grw", "name": "GRW grant (assisted Saxon district, medium rate)", "type": "grant", "amount": 5000000, "amount_max": 6250000, "terms": "Carries plant capex; cheapest money; site-bound", "status": "probe", "cite": ["w2", "judgement"]},
      {"id": "stark", "name": "STARK category 12 grant", "type": "grant", "terms": "Carries plant capex in coal regions; stacking with GRW to confirm", "status": "probe", "cite": ["w9", "unverified"]},
      {"id": "if", "name": "Innovation Fund grant", "type": "grant", "terms": "Carries plant capex anywhere in the EU; up to 60% of relevant costs; competitive", "status": "probe", "cite": ["c63", "w5"]},
      {"id": "erp", "name": "KfW ERP-Förderkredit KMU", "type": "loan", "amount_max": 25000000, "terms": "Carries the debt share at promotional rates; collateral needed", "status": "planned", "cite": ["c102", "c105"]},
      {"id": "equity", "name": "VC equity", "type": "equity", "terms": "Carries the rest and the losses; dearest money; cures a failed difficulty test", "status": "planned", "cite": ["judgement"]}
    ]
  },
  "risks_flags": [
    {"id": "uid", "kind": "deal_breaker", "severity": "high", "title": "Undertaking-in-difficulty test", "fix": "CFO check; raise before filing if failed.", "cite": ["unverified"]},
    {"id": "start-works", "kind": "deal_breaker", "severity": "high", "title": "Binding commitment before applying voids aid", "fix": "Sign nothing until filed.", "cite": ["w1", "w2"]},
    {"id": "entity-late", "kind": "deal_breaker", "severity": "high", "title": "GmbH only after approval", "fix": "Set up in Q1 2027, before filing.", "cite": ["w2", "w9"]},
    {"id": "stack", "kind": "flag", "severity": "medium", "title": "Stacking GRW, STARK and the Innovation Fund", "fix": "Ask SMWA Unit 33; read the call's cumulation clause.", "cite": ["unverified"]},
    {"id": "clawback", "kind": "flag", "severity": "medium", "title": "Grants bind plant and jobs to the site", "fix": "Read retention terms before choosing the site.", "cite": ["unverified"]},
    {"id": "sme-test", "kind": "flag", "severity": "low", "title": "SME status with two VCs", "fix": "Confirm neither controls the company.", "cite": ["c3"]}
  ]
}
```
