# Simulated conversation: robotics_deployment_it

Case: `mandate/eval/scenarios/robotics_deployment_it.yaml`. Brain: Wincent. Playbooks at 8becc48b11. 2026-12-09T08:34:44+00:00. 10 turns (script 10/10; stopped: wrapped_up; client agent called 4x).
Leave-one-out case library: 1 entry left out (robotics_status_and_geography).

## Turn 1: the founder (opener, script)

> We're bringing our robots-as-a-service to Italy. Someone said get startup innovativa status, or a 106 licence. Which one?

## Turn 1: Wincent

You don't pick between them. They open different doors, and the 106 licence is very likely not one you can hold.

**Start-up innovativa** is a status for the company that runs the robots. The company must be non-listed and no more than 60 months old. It must be resident in Italy, or elsewhere in the EU/EEA with a site or branch in Italy [c13][c14][c15], and entered in the business register's special section [c17]. Your Italian investors can deduct 30% of what they invest from their income tax [c11], and the State SME guarantee fund puts your bank's request first [c3].

**The Art. 106 licence** permits lending to the public [c18]. The holder needs a head office in Italy, a minimum capital and a lending-only business [c19][c20][c21]. A robot operator can't hold it. It matters only if you finance customers rather than rent them a service (judgement). Regina, our regulatory specialist, will say whether your contracts count as lending.

Two answers decide your case:
1. **What is the company, where is it incorporated, and when was it founded?** That settles start-up innovativa.
2. **Who owns the robots, and do you need money to build the rental fleet?** If yes, the real question is cheap money for the fleet, not a licence.

**Not yet:** nothing with Banca d'Italia until we have your second answer (judgement).

```mandate-board
{
  "title": "Robots-as-a-service into Italy: which status?",
  "stage": "qualify",
  "hierarchies": [
    {
      "id": "it-statuses",
      "title": "Two statuses, two different doors",
      "explains": "Start-up innovativa is a company status filed with the business register. Art. 106 is Banca d'Italia's permission to lend.",
      "nodes": [
        {"id": "registro", "label": "Chambers of commerce: business register, special section", "kind": "institution", "note": "Where start-up innovativa is registered", "cite": ["c17"]},
        {"id": "sui", "label": "Start-up innovativa status", "kind": "programme", "parent": "registro", "status": "probe", "note": "Up to 60 months old; an Italian site or branch if you are incorporated elsewhere in the EU", "cite": ["c14", "c15"]},
        {"id": "sui-tax", "label": "30% income-tax relief for your investors", "kind": "instrument", "parent": "sui", "status": "probe", "note": "Helps an Italian raise", "cite": ["c11", "c12"]},
        {"id": "fdg-prio", "label": "State SME guarantee fund: priority review", "kind": "instrument", "parent": "sui", "status": "probe", "note": "On loans your bank requests for you", "cite": ["c3"]},
        {"id": "bdi", "label": "Banca d'Italia: register of financial intermediaries", "kind": "institution", "note": "Grants the right to lend to the public", "cite": ["c18"]},
        {"id": "a106", "label": "Art. 106 licence", "kind": "programme", "parent": "bdi", "status": "park", "note": "Head office in Italy, minimum capital, lending-only company: not a robot operator", "cite": ["c19", "c20", "c21"]}
      ],
      "cite": ["c17", "c18"]
    }
  ],
  "risks_flags": [
    {"id": "lending-q", "kind": "flag", "severity": "medium", "title": "Does your contract count as lending (a reserved activity) or as a service?", "fix": "Handed to Regina; the answer decides whether Art. 106 matters at all", "cite": ["c18", "judgement"]}
  ]
}
```

Sources: Italian statute on normattiva.it (DL 179/2012 arts. 25 and 29; TUB arts. 106 and 107) and the guarantee fund's 2023 operating rules.

## Turn 2: the founder (answer, if_asked+client_agent)

> We're a German GmbH, six years old, about 120 people and 18 million revenue. No Italian company yet.
> 
> We buy the robots and own them, and the customer pays us over 3 to 5 years. And yes, we need money for the fleet: about EUR 30M of robots in Italy over three years. In Germany a leasing partner covers that, but they don't operate in Italy.

## Turn 2: Wincent

That settles both questions. **Start-up innovativa is closed to you.** The status ends at 60 months and you are six years old [c14]. **The Art. 106 licence isn't your route either.** You rent robots out; you don't lend. Regina will check one point: whether a 3- to 5-year contract on robots you own counts as a financial lease under Italian law [c18].

**The real opening is the State SME guarantee fund.** It accepts a company with either a registered office or an operating site in Italy [c28]. So an Italian operating site of your GmbH may be enough, with no new company needed (judgement). Your lender applies for the guarantee, not you, and Italian leasing companies count as lenders [w1]. On investment loans the fund guarantees 80% [w1].

**The catch is size.** If the cap is EUR 5M of guarantee per company (unverified; to confirm on the fund manager's own pages), that backs about EUR 6M of your EUR 30M fleet: roughly a fifth. The rest needs a lessor or bank that has public backing of its own (judgement).

That makes these the questions that decide your case:
1. **Who is your German leasing partner?** Many German lessors belong to groups with Italian arms that already work with this fund (judgement).
2. **Where in Italy will the service team and the robots be based?** That decides which regions' support you can use.

**Not yet:** don't set up an Italian company until we know which lender or lessor will carry the fleet.

```mandate-board
{
  "title": "Robots-as-a-service into Italy: EUR 30M fleet",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "it-statuses",
      "title": "Two statuses, two different doors",
      "explains": "Neither status is your route: one is closed by age, the other is for lenders.",
      "nodes": [
        {"id": "registro", "label": "Chambers of commerce: business register, special section", "kind": "institution", "note": "Where start-up innovativa is registered", "cite": ["c17"]},
        {"id": "sui", "label": "Start-up innovativa status", "kind": "programme", "parent": "registro", "status": "shut", "note": "Ends at 60 months; you are six years old", "cite": ["c14"]},
        {"id": "sui-tax", "label": "30% income-tax relief for your investors", "kind": "instrument", "parent": "sui", "status": "shut", "note": "Needs the status", "cite": ["c11", "c12"]},
        {"id": "fdg-prio", "label": "State SME guarantee fund: priority review", "kind": "instrument", "parent": "sui", "status": "shut", "note": "Needs the status", "cite": ["c3"]},
        {"id": "bdi", "label": "Banca d'Italia: register of financial intermediaries", "kind": "institution", "note": "Grants the right to lend to the public", "cite": ["c18"]},
        {"id": "a106", "label": "Art. 106 licence", "kind": "programme", "parent": "bdi", "status": "park", "note": "For lenders; you rent robots out. Regina checks the contract.", "cite": ["c18", "c21"]}
      ],
      "cite": ["c14", "c18"]
    },
    {
      "id": "it-guarantee",
      "title": "How State-backed fleet finance reaches you in Italy",
      "explains": "The fund guarantees your lender or lessor; you need an Italian site and an Italian lender.",
      "nodes": [
        {"id": "mimit", "label": "Ministry of Enterprise (MIMIT)", "kind": "ministry", "cite": ["w1"]},
        {"id": "fdg", "label": "State SME guarantee fund (Fondo di Garanzia per le PMI)", "kind": "instrument", "parent": "mimit", "status": "probe", "note": "80% on investment loans; for SMEs with an Italian office or operating site", "cite": ["w1", "c28"]},
        {"id": "lessor", "label": "Italian banks and leasing companies", "kind": "channel", "parent": "fdg", "status": "probe", "note": "They request the guarantee, not you", "cite": ["w1", "c4"]},
        {"id": "you-it", "label": "Your GmbH's Italian operating site", "kind": "unit", "parent": "lessor", "status": "probe", "note": "The status that opens the fund; not yet set up", "cite": ["c28", "judgement"]}
      ],
      "cite": ["w1", "c28"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 30000000, "label": "Robot fleet in Italy over three years"},
    "instruments": [
      {"id": "fdg-cover", "name": "State SME guarantee on a fleet loan or lease", "type": "guarantee_debt", "amount": 6250000, "terms": "Carries part of the fleet cost; cheaper because the State takes 80% of the loss; capped per company", "status": "probe", "cite": ["w1", "unverified"]},
      {"id": "gap", "name": "Remaining fleet finance: channel to find", "type": "loan", "amount": 23750000, "terms": "Needs a lessor or bank with its own public backing", "status": "probe", "cite": ["judgement"]}
    ]
  },
  "risks_flags": [
    {"id": "lending-q", "kind": "flag", "severity": "medium", "title": "Could a 3- to 5-year contract on robots you own count as a financial lease?", "fix": "Handed to Regina", "cite": ["c18", "judgement"]},
    {"id": "cap", "kind": "flag", "severity": "high", "title": "Guarantee cap per company covers about a fifth of the fleet", "fix": "Confirm the cap on the fund's pages; find a lessor channel for the rest", "cite": ["unverified"]},
    {"id": "sme", "kind": "flag", "severity": "medium", "title": "SME test counts linked and partner companies", "fix": "Confirm no group or investor link pushes you over 250 staff or EUR 50M", "cite": ["c33", "unverified"]}
  ]
}
```

Sources:
- [w1] Italian Ministry of Enterprise (MIMIT), page on the SME guarantee fund, retrieved 9 Dec 2026: https://www.mimit.gov.it/it/incentivi/fondo-di-garanzia-per-le-pmi. It says loans must come from banks, leasing companies and other financial intermediaries, and gives "garanzia diretta dell'80%" on investment loans.
- The EUR 5M per-company cap comes from secondary press only ([pmi.it](https://www.pmi.it/finanza/investimenti-pmi/483436/fondo-garanzia-pmi-regole-2026.html), [Assolombarda](https://www.assolombarda.it/servizi/credito-e-mercati-finanziari/informazioni/decreto-liquidita-guida-operativa-per-finanziamenti-oltre-a-25-000-euro-garantiti-dal-fondo-di-garanzia)), so it is unverified.

## Turn 3: the founder (answer, if_asked)

> In Germany a leasing partner finances our customers, but they don't work in Italy.
> 
> First customers are in Lombardia and Emilia-Romagna, metalworking and packaging SMEs.

## Turn 3: Wincent

That changes the picture. In Germany your partner finances the customer. In Italy you said you would own the fleet. Those are two different ways to fund it, and choosing between them decides the case.

**Option 1: you own the fleet, so the money is a credit line for you.**
- The State SME guarantee covers 80% of the line [w1] once your GmbH has an operating site in Italy [c28].
- If the cap is EUR 5M of guarantee per company (unverified), that backs about EUR 6M of the EUR 30M.
- The rest can come from Italian banks that hold an EU guarantee (EIF, under InvestEU) for lending to SMEs on innovation and digitalisation. BPER, based in Modena, has EUR 110M of that cover [w3].
- This keeps the cost off your customer, so your offer stays competitive (judgement).

**Option 2: an Italian lessor finances your customers, as in Germany.**
- Each customer can use Nuova Sabatini, the State subsidy for SMEs leasing new machinery [c29].
- That scales past any one company's cap, but the customer carries the cost and the lessor owns the customer relationship (judgement).
- I'd use it alongside Option 1, not as the base.

Both of your regions name advanced manufacturing as a priority in their own strategies [c23][c25]. That gives you their language when you approach them.

Two questions:
1. **Do you want the fleet on your own balance sheet, or your customers leasing?**
2. **Where will your Italian service engineers be based?** That is where the operating site goes.

```mandate-board
{
  "title": "Robots-as-a-service into Italy: EUR 30M fleet",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "it-guarantee",
      "title": "How State-backed fleet finance reaches you in Italy",
      "explains": "The State fund and the EU fund back Italian lenders; you need an Italian operating site and one of those lenders.",
      "nodes": [
        {"id": "mimit", "label": "Ministry of Enterprise (MIMIT)", "kind": "ministry", "cite": ["w1"]},
        {"id": "fdg", "label": "State SME guarantee fund", "kind": "instrument", "parent": "mimit", "status": "probe", "note": "80% on investment loans; capped per company", "cite": ["w1", "c28"]},
        {"id": "lessor", "label": "Italian banks and leasing companies", "kind": "channel", "parent": "fdg", "status": "probe", "note": "They request the guarantee, not you", "cite": ["w1", "c4"]},
        {"id": "you-it", "label": "Your GmbH's Italian operating site", "kind": "unit", "parent": "lessor", "status": "probe", "note": "The status that opens the fund; not yet set up", "cite": ["c28", "judgement"]},
        {"id": "eif", "label": "European Investment Fund (InvestEU)", "kind": "institution", "status": "probe", "cite": ["w3"]},
        {"id": "bper", "label": "BPER Banca Group (Modena)", "kind": "channel", "parent": "eif", "status": "probe", "note": "EUR 110M of EU guarantee for SME innovation and digitalisation loans (2023)", "cite": ["w3"]},
        {"id": "bnppls", "label": "BNP Paribas Leasing Solutions", "kind": "channel", "parent": "eif", "status": "park", "note": "EUR 200M of EU cover in DE, FR, IT and ES, but for green assets only", "cite": ["w2"]}
      ],
      "cite": ["w1", "w3"]
    },
    {
      "id": "it-regions",
      "title": "Your two regions",
      "explains": "Both name advanced manufacturing as a priority; each has a development body.",
      "nodes": [
        {"id": "regioni", "label": "Italian regions and their finance companies", "kind": "regional_body", "cite": ["judgement"]},
        {"id": "lom", "label": "Regione Lombardia", "kind": "regional_body", "parent": "regioni", "note": "Priority area: advanced manufacturing", "cite": ["c34", "c23"]},
        {"id": "finlom", "label": "Finlombarda", "kind": "institution", "parent": "lom", "status": "probe", "note": "Regional finance company; current machinery lines to confirm", "cite": ["c133", "unverified"]},
        {"id": "iil", "label": "Invest in Lombardy", "kind": "programme", "parent": "lom", "status": "probe", "note": "Single point of contact for foreign investors", "cite": ["c35"]},
        {"id": "emr", "label": "Regione Emilia-Romagna", "kind": "regional_body", "parent": "regioni", "note": "Priority area: mechatronics", "cite": ["c89", "c25"]},
        {"id": "arter", "label": "ART-ER", "kind": "institution", "parent": "emr", "status": "probe", "note": "Regional development agency", "cite": ["c88"]}
      ],
      "cite": ["c23", "c25"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 30000000, "label": "Robot fleet in Italy over three years"},
    "instruments": [
      {"id": "fdg-cover", "name": "State SME guarantee on your fleet line", "type": "guarantee_debt", "amount": 6250000, "terms": "Carries part of the fleet cost; cheaper because the State takes 80% of the loss; capped per company", "status": "probe", "cite": ["w1", "unverified"]},
      {"id": "gap", "name": "Fleet line from an EU-guaranteed Italian bank", "type": "loan", "amount": 23750000, "terms": "Carries the rest of the fleet; cheaper because the EU fund covers part of the bank's loss", "status": "probe", "cite": ["w3", "judgement"]},
      {"id": "sabatini", "name": "Nuova Sabatini for your customers", "type": "customer_side", "terms": "Customer-side complement: subsidy on the customer's lease of new machinery; the customer carries the cost", "status": "parked", "cite": ["c29"]}
    ]
  },
  "risks_flags": [
    {"id": "lending-q", "kind": "flag", "severity": "medium", "title": "Could a 3- to 5-year contract on robots you own count as a financial lease?", "fix": "Handed to Regina", "cite": ["c18", "judgement"]},
    {"id": "cap", "kind": "flag", "severity": "high", "title": "Guarantee cap per company covers about a fifth of the fleet", "fix": "Confirm the cap on the fund's pages; an EU-guaranteed bank carries the rest", "cite": ["unverified"]},
    {"id": "sme", "kind": "flag", "severity": "medium", "title": "SME test counts linked and partner companies", "fix": "Confirm no group or investor link pushes you over 250 staff or EUR 50M", "cite": ["c33", "unverified"]}
  ]
}
```

Sources:
- [w1] [MIMIT, SME guarantee fund](https://www.mimit.gov.it/it/incentivi/fondo-di-garanzia-per-le-pmi), retrieved 9 Dec 2026: "garanzia diretta dell'80%"; loans from banks, leasing companies and other financial intermediaries.
- [w2] [EIF and BNP Paribas Leasing Solutions](https://www.eif.org/press/all/european-investment-fund-and-bnp-paribas-leasing-solutions-sign-landmark-eur200-million-investeu-guarantee-for-smes-and-small-mid-caps-in-france-germany-italy-and-spain), 19 May 2025, retrieved 9 Dec 2026: "€200 million … across France, Germany, Italy, and Spain"; green assets.
- [w3] [EIF and BPER Banca Group](https://www.eif.org/press/all/investeu-eif-backs-bper-banca-group-with-eur-110-million-to-support-sustainable-and-innovative-investments-in-italy), 6 July 2023, retrieved 9 Dec 2026: "a guarantee worth €110 million to BPER Banca Group … sustainability, innovation, digitalisation".
- The EUR 5M cap comes from secondary press only ([pmi.it](https://www.pmi.it/finanza/investimenti-pmi/483436/fondo-garanzia-pmi-regole-2026.html)), so it is unverified.

## Turn 4: the founder (answer, client_agent)

> Most likely Milan. We're thinking of a small Srl there with 5 to 10 people to start, covering customers in Lombardia and Emilia-Romagna from that base.

## Turn 4: Wincent

Quick note: I've checked the German side and the Lombardy bodies. Here is where that leaves you.

A Milan Srl settles the Italian side. As an Italian company it qualifies for the State SME guarantee fund [c28]. Invest in Lombardy is the region's single point of contact for foreign investors [c35].

**The bigger find is at home in Germany.** KfW's ERP SME loan (ERP-Förderkredit KMU) funds projects abroad, and a German company's foreign subsidiary may apply [w5].
- It lends up to EUR 25M per project [w5].
- It is for companies under 250 staff and EUR 50M turnover [w4].
- You apply through your German house bank, before the project starts [w5].

That could carry most of the fleet. Whether robots you rent to customers count as an eligible investment still has to be confirmed with KfW (unverified).

**The full picture is now on the board:**
- your German house bank with KfW;
- an Italian bank with the State guarantee (capped) or with EU cover;
- Lombardy's own credit lines;
- Nuova Sabatini for your customers, as an extra.

Start-up innovativa is shut, and the 106 licence isn't yours to hold.

**One rule applies now:** don't order the first Italian robots until the KfW request is filed. Starting first can rule the loan out [w5].

Two questions:
1. **Who will own the fleet, the GmbH or the Srl?** That decides who applies, and where.
2. **Which bank is your German house bank?**

```mandate-board
{
  "title": "Robots-as-a-service into Italy: EUR 30M fleet",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "de", "level": "national", "label": "Germany (home)", "country": "DE", "doors": [
        {"id": "kfw-erp", "name": "ERP SME loan, projects abroad", "institution": "KfW, through your house bank", "via": "German house bank", "status": "open", "why": "Covers projects abroad and German companies' foreign subsidiaries; up to EUR 25M per project", "conditions": ["Under 250 staff, EUR 50M turnover", "Filed before the project starts", "A rented-out fleet as an eligible investment: to confirm"], "cite": ["w4", "w5", "unverified"]}
      ]},
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "investeu-bper", "name": "EU guarantee (InvestEU) on SME innovation and digitalisation loans", "institution": "European Investment Fund, through BPER", "via": "Italian bank", "status": "probe", "why": "EUR 110M of cover for SME innovation and digitalisation loans", "cite": ["w3"]},
        {"id": "investeu-bnp", "name": "EU guarantee (InvestEU) on leases", "institution": "BNP Paribas Leasing Solutions", "status": "park", "why": "Green assets only", "cite": ["w2"]}
      ]},
      {"id": "it", "level": "national", "label": "Italy", "country": "IT", "doors": [
        {"id": "fdg", "name": "State SME guarantee fund", "institution": "MIMIT; requested by your Italian lender", "via": "Italian bank or lessor", "status": "open", "why": "Opens once the Milan Srl exists; 80% on investment loans; capped per company", "cite": ["c28", "w1", "unverified"]},
        {"id": "sabatini", "name": "Nuova Sabatini (customer side)", "institution": "MIMIT, through banks and lessors", "status": "park", "why": "Subsidy on the customer's own lease of new machinery; a complement only", "cite": ["c29", "judgement"]},
        {"id": "sui", "name": "Start-up innovativa", "institution": "Business register", "status": "shut", "why": "Ends at 60 months; you are six years old", "cite": ["c14"]},
        {"id": "a106", "name": "Art. 106 licence", "institution": "Banca d'Italia", "status": "park", "why": "For lenders; you rent robots out", "cite": ["c18", "c21"]}
      ]},
      {"id": "lom", "level": "regional", "label": "Lombardia", "country": "IT", "doors": [
        {"id": "iil", "name": "Invest in Lombardy", "institution": "Regione Lombardia", "status": "open", "why": "Single point of contact for foreign investors", "cite": ["c35"]},
        {"id": "finlom", "name": "Regional investment lines", "institution": "Finlombarda", "status": "probe", "why": "Current machinery lines to confirm", "cite": ["c133", "unverified"]}
      ]},
      {"id": "emr", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [
        {"id": "arter", "name": "Regional development agency", "institution": "ART-ER", "status": "park", "why": "No site planned there; customers only", "cite": ["c88", "judgement"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "housebank", "name": "Your German house bank", "side": "market", "country": "DE", "units": [{"id": "hb-corp", "name": "Corporate banking", "roles": [
        {"id": "hb-rm", "role": "Relationship manager", "priority": "P1", "reach": "Your existing contact", "status": "to_approach", "cite": ["w5"]},
        {"id": "hb-promo", "role": "Head of promotional loans", "priority": "P2", "reach": "Through the relationship manager", "status": "to_approach", "cite": ["judgement"]}]}]},
      {"id": "lombardia", "name": "Regione Lombardia", "side": "political", "country": "IT", "units": [{"id": "iil-u", "name": "Invest in Lombardy", "roles": [
        {"id": "iil-desk", "role": "Foreign investor desk", "priority": "P1", "reach": "The programme's contact page", "status": "to_approach", "cite": ["c35"]},
        {"id": "dgse", "role": "Directorate General for Economic Development, business incentives", "priority": "P2", "reach": "Through Invest in Lombardy", "status": "to_approach", "cite": ["judgement"]}]}]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "lead", "label": "Sequence", "steps": [
        {"id": "owner", "label": "Decide who owns the fleet: GmbH or Srl", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "kfw-file", "label": "File the KfW request through the house bank", "start": 0.5, "end": 1.5, "owner": "client", "status": "planned", "depends_on": ["owner"], "cite": ["w5"]},
        {"id": "no-order", "label": "Do NOT order Italian robots before the KfW request is filed", "start": 0, "end": 1.5, "owner": "client", "status": "blocked", "cite": ["w5"]},
        {"id": "srl", "label": "Incorporate the Milan Srl", "start": 1, "end": 3, "owner": "client", "status": "planned", "cite": ["c28"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-cap", "label": "State guarantee cap per company: confirm the current figure", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-kfw", "label": "KfW: does a rented-out fleet abroad qualify?", "start": 0.5, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 30000000, "label": "Robot fleet in Italy over three years"},
    "instruments": [
      {"id": "kfw", "name": "KfW ERP SME loan via the house bank", "type": "loan", "amount_max": 25000000, "terms": "Carries the fleet investment; promotional money passed on by your own bank", "status": "probe", "cite": ["w4", "w5"]},
      {"id": "fdg-cover", "name": "State SME guarantee on an Italian bank line", "type": "guarantee_debt", "amount": 6250000, "terms": "Carries part of the fleet; cheaper because the State takes 80% of the loss; capped per company", "status": "probe", "cite": ["w1", "unverified"]},
      {"id": "gap", "name": "Fleet line from an EU-guaranteed Italian bank", "type": "loan", "terms": "Carries the rest; whether it can be combined with KfW on the same robots: to confirm", "status": "probe", "cite": ["w3", "unverified"]},
      {"id": "sabatini", "name": "Nuova Sabatini for your customers", "type": "customer_side", "terms": "Customer-side complement only", "status": "parked", "cite": ["c29"]}
    ]
  },
  "risks_flags": [
    {"id": "start", "kind": "deal_breaker", "severity": "high", "title": "Starting the project before filing rules out KfW", "fix": "File through the house bank before the first Italian order", "cite": ["w5"]},
    {"id": "lending-q", "kind": "flag", "severity": "medium", "title": "Could a 3- to 5-year contract on robots you own count as a financial lease?", "fix": "Handed to Regina", "cite": ["c18", "judgement"]},
    {"id": "cumul", "kind": "flag", "severity": "medium", "title": "Two public supports on the same robots", "fix": "Confirm the state-aid stacking rules before combining KfW and the Italian guarantee", "cite": ["unverified"]}
  ]
}
```

Sources:
- [w4] [KfW, ERP SME loan (365/366)](https://www.kfw.de/inlandsfoerderung/Unternehmen/Investitionen-und-Wachstum/Förderprodukte/ERP-Förderkredit-KMU-(365-366)/), retrieved 9 Dec 2026: "bis zu 25 Mio. Euro Kredit"; "weniger als 250 Beschäftigten".
- [w5] [Förderdatenbank des Bundes, ERP SME loan](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Bund/KfW/erp-foerderkredit-kmu.html), retrieved 9 Dec 2026: "Tochtergesellschaften oben genannter deutscher Unternehmen mit Sitz im Ausland"; "bis zu 25 Millionen EUR pro Vorhaben"; "vor Beginn Ihres Vorhabens bei Ihrer Hausbank".
- [w1] [MIMIT, SME guarantee fund](https://www.mimit.gov.it/it/incentivi/fondo-di-garanzia-per-le-pmi); [w2] [EIF and BNP Paribas Leasing Solutions](https://www.eif.org/press/all/european-investment-fund-and-bnp-paribas-leasing-solutions-sign-landmark-eur200-million-investeu-guarantee-for-smes-and-small-mid-caps-in-france-germany-italy-and-spain); [w3] [EIF and BPER Banca Group](https://www.eif.org/press/all/investeu-eif-backs-bper-banca-group-with-eur-110-million-to-support-sustainable-and-innovative-investments-in-italy).

## Turn 5: the founder (answer, if_asked+client_agent)

> Probably an Srl in Milan, five to ten people to start.
> 
> Honestly not sure which one is our lead bank for that. Our CFO handles the banking relationships, so I'll check with them and come back to you.

## Turn 5: Wincent

Good: we'll plan on the Milan Srl. As an Italian company it qualifies for the State SME guarantee fund from day one [c28].

When you speak to your CFO, four answers move the case:
1. **Which bank is your house bank, and has it passed on KfW promotional loans before?** That bank files the KfW request [w5].
2. **Does that bank, or its group, operate in Italy?** A bank present in both countries could carry the KfW loan to the Srl and also file the Italian guarantee (judgement).
3. **Who should own the fleet, the GmbH or the Srl?** Your CFO will weigh tax and transfer pricing. For us it decides who applies (judgement).
4. **Does any investor or group company hold 25% or more of you?** The SME test counts them, and both KfW and the Italian fund require SME status [w4][c33].

While you wait, one rule holds: **no Italian robot orders before the KfW request is filed** [w5].

Meanwhile I'll check KfW's published rules on the one open point in the KfW route: whether a fleet you rent out to customers counts as an eligible investment (unverified).

```mandate-board
{
  "title": "Robots-as-a-service into Italy: EUR 30M fleet",
  "stage": "options",
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "lead", "label": "Sequence", "steps": [
        {"id": "cfo", "label": "CFO: house bank, its Italian presence, fleet owner, 25% holders", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["w5", "c33", "judgement"]},
        {"id": "owner", "label": "Decide who owns the fleet: GmbH or Srl", "start": 0, "end": 0.5, "owner": "client", "status": "active", "depends_on": ["cfo"], "cite": ["judgement"]},
        {"id": "kfw-file", "label": "File the KfW request through the house bank", "start": 0.5, "end": 1.5, "owner": "client", "status": "planned", "depends_on": ["owner"], "cite": ["w5"]},
        {"id": "no-order", "label": "Do NOT order Italian robots before the KfW request is filed", "start": 0, "end": 1.5, "owner": "client", "status": "blocked", "cite": ["w5"]},
        {"id": "srl", "label": "Incorporate the Milan Srl (5 to 10 people)", "start": 1, "end": 3, "owner": "client", "status": "planned", "cite": ["c28"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-kfw", "label": "KfW: does a fleet rented to customers abroad qualify?", "start": 0.25, "milestone": true, "owner": "us", "status": "active", "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "sme", "kind": "flag", "severity": "medium", "title": "SME test counts linked and partner companies", "fix": "CFO confirms no 25%+ holder pushes you over 250 staff or EUR 50M", "cite": ["w4", "c33"]}
  ]
}
```

Sources:
- [w4] [KfW, ERP SME loan](https://www.kfw.de/inlandsfoerderung/Unternehmen/Investitionen-und-Wachstum/Förderprodukte/ERP-Förderkredit-KMU-(365-366)/), retrieved 9 Dec 2026: "weniger als 250 Beschäftigten".
- [w5] [Förderdatenbank des Bundes, ERP SME loan](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Bund/KfW/erp-foerderkredit-kmu.html), retrieved 9 Dec 2026: "Sie stellen Ihren Antrag auf Förderung vor Beginn Ihres Vorhabens bei Ihrer Hausbank."

## Turn 6: the founder (answer, client_agent)

> I'll take all three to our CFO, I don't know the bank details myself. On ownership: we've raised about EUR 25M in equity over the years, but I'd have to check whether any single investor is above 25%.

## Turn 6: Wincent

Good. One refinement for your CFO: **what matters is control, not just the 25% line.** The SME test adds in the figures of partner and linked companies [c134].
- **An investor that controls you** (a majority of votes, or the right to appoint most of the board) brings its whole group's staff and turnover into your numbers.
- **A minority venture investor** usually doesn't, even above 25% (unverified: Article 3 of the Annex to EU Recommendation 2003/361; your CFO or lawyer can confirm this quickly).

With EUR 25M raised, ask your CFO two things: does anyone hold more than 25%, and does anyone have control?

**On the KfW point:** I found no published rule that excludes a fleet you rent to customers, and none that includes it (unverified). Your house bank can put that question to KfW before you file. It's the first thing to ask them.

While your CFO checks, the next decision is yours. You can lead with your German house bank and KfW, with an Italian bank and the State guarantee alongside. Or you can lead with an Italian bank lending to the Srl. **Which way do you lean?**

```mandate-board
{
  "title": "Robots-as-a-service into Italy: EUR 30M fleet",
  "stage": "options",
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "lead", "label": "Sequence", "steps": [
        {"id": "cfo", "label": "CFO: house bank, its Italian presence, fleet owner, any 25%+ holder and any controlling holder", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["w5", "c134", "judgement"]},
        {"id": "kfw-ask", "label": "House bank asks KfW: is a fleet rented to customers abroad eligible?", "start": 0.5, "end": 1, "owner": "client", "status": "planned", "depends_on": ["cfo"], "cite": ["unverified"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-kfw", "label": "KfW: does a fleet rented to customers abroad qualify? No published rule either way", "start": 0.5, "milestone": true, "owner": "us", "status": "active", "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "sme", "kind": "flag", "severity": "medium", "title": "SME test counts partner and linked companies; a controlling investor brings in its group", "fix": "CFO lists holders above 25% and any with control; counsel confirms against the EU SME definition", "cite": ["c134", "unverified"]}
  ]
}
```

Sources: [c134] the EU Cyber Resilience Act, recital 5, which applies the SME definition "in their entirety", including partner and linked enterprises ([EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R2847)).

## Turn 7: the founder (pushback, script)

> 106 sounds like a year of paperwork with the Bank of Italy. Can't we just register as a startup innovativa and use that?

## Turn 7: Wincent

First, the 106 licence is off the table anyway. It is a licence to lend money, and you rent robots [c18]. Nobody here should be filing with the Bank of Italy.

**On start-up innovativa:** a new Milan Srl would be young enough to qualify, but three things count against it.
- **The revenue cap.** From its second year, the company's annual output may not exceed EUR 5M [w6]. Suppose the Srl buys EUR 10M of robots a year and rents them out over about four years. It would bill roughly EUR 2.5M in year one and EUR 5M or more in year two (judgement, from your figures). It would lose the status just as the fleet grows.
- **The innovation test.** The company needs one of three things: 15% of costs spent on R&D, a third of staff with research degrees, or a patent or registered software tied to its business [w6]. A sales and service team of 5 to 10 people is unlikely to meet any of them on its own (judgement).
- **What it opens is small next to your need:** a tax relief for people who invest in the Srl [c11] and a faster review at the guarantee fund [c3]. It doesn't bring EUR 30M of fleet money.

So it isn't the shortcut. The money still comes from a bank, KfW and the State guarantee.

**Which way do you lean: your German house bank first, or an Italian bank lending to the Srl?**

```mandate-board
{
  "title": "Robots-as-a-service into Italy: EUR 30M fleet",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "it", "level": "national", "label": "Italy", "country": "IT", "doors": [
        {"id": "sui", "name": "Start-up innovativa (GmbH)", "institution": "Business register", "status": "shut", "why": "Ends at 60 months; the GmbH is six years old", "cite": ["c14"]},
        {"id": "sui-srl", "name": "Start-up innovativa (new Milan Srl)", "institution": "Business register", "status": "park", "why": "Young enough, but the EUR 5M output cap from year two and the innovation test bite; it opens little fleet money", "conditions": ["Output of EUR 5M or less from year two", "R&D 15%, research staff, or a patent or software of its own", "Not formed by transfer of a business"], "cite": ["w6", "judgement"]},
        {"id": "a106", "name": "Art. 106 licence", "institution": "Banca d'Italia", "status": "shut", "why": "A licence to lend; you rent robots. Not your route.", "cite": ["c18", "c21"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "sui-cap", "kind": "flag", "severity": "medium", "title": "A fleet-owning Srl would outgrow the start-up cap in about year two", "fix": "Don't build the plan on the status; treat its benefits as a bonus at most", "cite": ["w6", "judgement"]}
  ]
}
```

Sources:
- [w6] [DL 179/2012 art. 25, normattiva](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2012-10-18;179~art25), retrieved 9 Dec 2026: "non è superiore a 5 milioni di euro"; "uguali o superiori al 15 per cento"; "non è stata costituita da una fusione, scissione societaria o a seguito di cessione di azienda o di ramo di azienda".

## Turn 8: the founder (narrow, script)

> Which regions should we go for? Our sales lead wants all of the north plus Rome.

## Turn 8: Wincent

I checked Lombardy's current support schemes and its development directorate. For the money, the regional picture is simpler than for sales.

**National money works everywhere.** The State guarantee and your customers' Nuova Sabatini subsidy are the same in every region [c28][c29].

**Regional money follows where you have a site.** Lombardy's investment scheme for business growth (Misura Investimenti, Linea Sviluppo Aziendale) is for SMEs and mid-caps with an operating site in Lombardy [w7]:
- projects of EUR 100k to EUR 3M;
- a 5–30% grant, plus a free regional guarantee on the bank loan;
- open until the funds run out.

Whether robots placed at customers' sites count as the Srl's own production investment still has to be confirmed (unverified).

**My read on regions:**
- **Lombardy:** your base. That's where the site goes, where the regional schemes open, and where the first contact is the region's investment-attraction unit [c140].
- **Emilia-Romagna:** sell there from Milan. Add a second site only when the sales pipeline justifies it (judgement).
- **Piemonte and Veneto:** both list advanced manufacturing as a priority [c22][c24]. They're the next wave.
- **Rome: park it.** Lazio's strategy names security and aerospace, not manufacturing [c27]. And a team of 5 to 10 can't service the whole north plus Rome well (judgement).

One question decides whether I'm wrong about Rome: **does your sales lead have signed or late-stage customers there, or anywhere outside Lombardy and Emilia-Romagna?**

```mandate-board
{
  "title": "Robots-as-a-service into Italy: EUR 30M fleet",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "Base in Lombardy: the Milan Srl opens the State guarantee and Lombardy's own investment scheme.",
      "Sell into Emilia-Romagna from Milan; Piemonte and Veneto next; park Rome.",
      "The fleet money is national and German (KfW through your house bank); regions add grants and guarantees where you have a site."
    ],
    "confidence": "medium",
    "confidence_why": "Regional schemes need a site there; whether a rented fleet counts as your own investment is not yet confirmed.",
    "open_question": "Does the sales lead have committed customers outside Lombardy and Emilia-Romagna?",
    "cite": ["w7", "c28", "c27", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "lom", "level": "regional", "label": "Lombardia", "country": "IT", "doors": [
        {"id": "iil", "name": "Invest in Lombardy", "institution": "Regione Lombardia", "status": "open", "why": "Single point of contact for foreign investors", "cite": ["c35"]},
        {"id": "lom-sviluppo", "name": "Investment scheme, business growth line (Linea Sviluppo Aziendale)", "institution": "Regione Lombardia, through banks", "via": "Your Italian bank", "status": "probe", "why": "For SMEs with a Lombard site; EUR 100k to 3M; 5-30% grant plus a free regional guarantee; whether a fleet at customers' sites fits is to confirm", "conditions": ["Operating site in Lombardy", "Project EUR 100k to 3M", "Machinery, hardware, software"], "cite": ["w7", "unverified"]},
        {"id": "finlom", "name": "Regional investment lines", "institution": "Finlombarda", "status": "probe", "why": "The regional finance company behind the schemes", "cite": ["c133"]}
      ]},
      {"id": "emr", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [
        {"id": "arter", "name": "Regional development agency", "institution": "ART-ER", "status": "park", "why": "Customers only, no site; a second site later opens its schemes", "cite": ["c88", "c25", "judgement"]}
      ]},
      {"id": "pie", "level": "regional", "label": "Piemonte", "country": "IT", "doors": [
        {"id": "pie-s3", "name": "Regional schemes", "institution": "Regione Piemonte", "status": "park", "why": "Advanced manufacturing is a priority; next wave, no site", "cite": ["c22", "judgement"]}
      ]},
      {"id": "ven", "level": "regional", "label": "Veneto", "country": "IT", "doors": [
        {"id": "ven-s3", "name": "Regional schemes", "institution": "Regione Veneto", "status": "park", "why": "Smart manufacturing is a priority; next wave, no site", "cite": ["c24", "judgement"]}
      ]},
      {"id": "laz", "level": "regional", "label": "Lazio (Rome)", "country": "IT", "doors": [
        {"id": "laz-s3", "name": "Regional schemes", "institution": "Regione Lazio", "status": "park", "why": "Strategy names security and aerospace, not manufacturing; outside the service radius", "cite": ["c27", "judgement"]}
      ]}
    ]
  },
  "hierarchies": [
    {
      "id": "lom-chain",
      "title": "Lombardy: who to speak to",
      "explains": "The Directorate General for Economic Development runs business incentives; its investment-attraction structure is the door for a foreign company setting up.",
      "nodes": [
        {"id": "rl", "label": "Regione Lombardia", "kind": "regional_body", "cite": ["c34"]},
        {"id": "dgse", "label": "Directorate General for Economic Development", "kind": "division", "parent": "rl", "note": "Runs business incentives", "cite": ["c34", "w7"]},
        {"id": "attr", "label": "Investment Attraction and European Networks", "kind": "unit", "parent": "dgse", "target": true, "person": "Cristiana Lavagetti, head of the structure (as of 2026-12-06; placed by the chart's layout)", "note": "Investment opportunities with local authorities and the chambers of commerce", "cite": ["c140"]},
        {"id": "cred", "label": "Start-ups, Innovation and Access to Credit", "kind": "unit", "parent": "dgse", "person": "Gessyca Golia, head of the structure (as of 2026-12-06; placed by the chart's layout)", "note": "Access to credit; P2 for the investment scheme", "cite": ["c141"]}
      ],
      "cite": ["c140", "c141"]
    }
  ],
  "stakeholders": {
    "institutions": [
      {"id": "lombardia", "name": "Regione Lombardia", "side": "political", "country": "IT", "units": [
        {"id": "attr-u", "name": "Investment Attraction and European Networks", "roles": [{"id": "lavagetti", "role": "Cristiana Lavagetti, head of the structure (as of 2026-12-06)", "priority": "P1", "reach": "Through Invest in Lombardy or the unit's official page", "status": "to_approach", "cite": ["c140", "c35"]}]},
        {"id": "cred-u", "name": "Start-ups, Innovation and Access to Credit", "roles": [{"id": "golia", "role": "Gessyca Golia, head of the structure (as of 2026-12-06)", "priority": "P2", "reach": "Forwarded by the investment-attraction unit", "status": "to_approach", "cite": ["c141"]}]}
      ]}
    ]
  }
}
```

Sources:
- [w7] [Regione Lombardia, DG Sviluppo Economico, "Portfolio misure" (updated 17 Sep 2026)](https://www.regione.lombardia.it/content/dam/rl/canali-tematici-servizi/11-attivita-produttive-imprese/red-tutte-le-misure-dedicate-alle-imprese/allegati/2026.09.17%20Portfolio%20misure%20DG%20SVE%20ver%209.pdf), p. 20, retrieved 9 Dec 2026: "PMI e MidCap con sede operativa in Lombardia … importo minimo pari a €100 mila e massimo pari a €3 mln … contributo a fondo perduto (tra 5% e il 30%) … garanzia regionale gratuita". The region labels it an illustrative summary; the binding text is the scheme decree.
- [c140], [c141] Regione Lombardia official org-chart pages (as of 6 Dec 2026); the names are placed by the chart's layout, so verify before contacting.

## Turn 9: the founder (fact_change, script)

> Change of plan: we may buy a small integrator in Brescia, 15 staff, instead of setting up a new Srl. What changes?

## Turn 9: Wincent

The change is mostly for the better, and Brescia is still in Lombardy.

**What improves:**
- **You buy an Italian presence instead of building one.** The integrator already has a site in Italy, so the State guarantee is open from day one [c28]. Its accounts and credit history should also mean better loan terms than a new Srl would get (judgement).
- **Its bank becomes your way in.** That bank already knows the integrator, and can apply for the State guarantee and Lombardy's scheme on its behalf (judgement).
- **Lombardy's investment scheme still applies.** It needs an operating site in Lombardy [w7], and a production site fits it better than a sales office (judgement).
- **The purchase itself may be fundable.** KfW's SME loan also finances acquisitions [w4], and foreign subsidiaries of German companies qualify [w5].

**What to watch:**
- **The SME test.** Once you control the integrator, its staff and turnover add to yours [c134]. Your 120 plus its 15 is 135 people, still under the 250 limit [w4].
- **The order of steps.** KfW must be applied for before the project starts [w5]. Don't sign until your house bank has filed.
- **Government screening.** Buying an Italian robotics company may need a government notification (unverified). Regina will check it.

**When do you expect to sign, and which banks does the integrator work with?**

```mandate-board
{
  "title": "Robots-as-a-service into Italy: EUR 30M fleet, buy-or-build",
  "stage": "investigate",
  "routes": {
    "levels": [
      {"id": "de", "level": "national", "label": "Germany (home)", "country": "DE", "doors": [
        {"id": "kfw-erp", "name": "ERP SME loan: fleet and possibly the acquisition", "institution": "KfW, through your house bank", "via": "German house bank", "status": "open", "why": "Finances investments and acquisitions; foreign subsidiaries qualify; up to EUR 25M per project", "conditions": ["Filed before the project starts, so before signing", "Group stays under 250 staff and EUR 50M turnover"], "cite": ["w4", "w5"]}
      ]},
      {"id": "it", "level": "national", "label": "Italy", "country": "IT", "doors": [
        {"id": "fdg", "name": "State SME guarantee fund", "institution": "MIMIT; requested by the integrator's bank", "via": "The integrator's Italian bank", "status": "open", "why": "The integrator already has an Italian site and a credit history", "cite": ["c28", "w1", "judgement"]}
      ]},
      {"id": "lom", "level": "regional", "label": "Lombardia", "country": "IT", "doors": [
        {"id": "lom-sviluppo", "name": "Investment scheme, business growth line (Linea Sviluppo Aziendale)", "institution": "Regione Lombardia, through banks", "via": "The integrator's bank", "status": "probe", "why": "Brescia site qualifies; a production site fits better than a sales office", "conditions": ["Operating site in Lombardy", "Project EUR 100k to 3M"], "cite": ["w7", "judgement"]}
      ]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "lead", "label": "Sequence", "steps": [
        {"id": "banks", "label": "Find out the integrator's banks and the signing date", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "kfw-file", "label": "House bank files KfW for the acquisition and fleet", "start": 0.5, "end": 1.5, "owner": "client", "status": "planned", "depends_on": ["banks"], "cite": ["w4", "w5"]},
        {"id": "no-sign", "label": "Do NOT sign the purchase before KfW is filed and Regina has cleared screening", "start": 0, "end": 1.5, "owner": "client", "status": "blocked", "cite": ["w5", "unverified"]},
        {"id": "srl", "label": "New Milan Srl: on hold while the acquisition is explored", "start": 1, "end": 3, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-golden", "label": "Italian government screening of the acquisition: notification needed?", "start": 0.5, "milestone": true, "owner": "us", "status": "active", "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "start-sign", "kind": "deal_breaker", "severity": "high", "title": "Signing before the KfW request is filed can rule out KfW", "fix": "House bank files first, then sign", "cite": ["w5"]},
    {"id": "golden", "kind": "flag", "severity": "high", "title": "Acquiring an Italian robotics company may need government screening", "fix": "Handed to Regina before signing", "cite": ["unverified"]},
    {"id": "sme", "kind": "flag", "severity": "medium", "title": "Once controlled, the integrator's figures add to yours", "fix": "Group of about 135 staff stays under 250; confirm turnover and any 25%+ investors", "cite": ["c134", "w4"]}
  ]
}
```

Sources: [w4] KfW; [w5] Förderdatenbank des Bundes; [w7] Regione Lombardia (all cited above, retrieved 9 Dec 2026).

## Turn 10: the founder (brief, script)

> We are running out of time on our side. Can you write up what we have as a brief now?

## Turn 10: Wincent

# Robots-as-a-service into Italy: funding a EUR 30M fleet

## The answer
Your best way in is a KfW SME loan through your German house bank. It covers projects abroad, including foreign subsidiaries, up to EUR 25M per project [w5]. The Italian State guarantee and Lombardy's investment scheme go on top, through the Italian company's bank [c28][w7]. Buying the Brescia integrator makes this stronger: an Italian site and credit history from day one (judgement).

## Your next three moves
1. **This week:** your CFO asks the house bank to check with KfW whether a fleet rented to Italian customers, and the Brescia purchase, qualify (unverified until answered).
2. **Before signing:** the house bank files the KfW request [w5]. Regina checks whether the purchase needs Italian government screening (unverified).
3. **Within a month of closing:** the integrator's bank applies for the State guarantee [w1] and Lombardy's scheme [w7]. You meet Lombardy's investment-attraction unit [c140].

## Who to talk to
| Route | Body > directorate > unit | Person, role, as of | Why this level |
|---|---|---|---|
| Germany: KfW SME loan | Your house bank > KfW domestic promotional business | Your relationship manager. KfW publishes no unit head for this loan. Escalation only: Melanie Kehr, board member, 18 Nov 2026 [c193] | The bank files; KfW decides [w5] |
| Italy: State SME guarantee fund | MIMIT > Business Incentives directorate > Division V, access to credit | Antonio Cuoco, head, 6 Dec 2026; verify before contacting [c201]. Above: Giuseppe Bronzino, Director General [c210] | Runs the fund's policy; your bank files each request [w1] |
| Lombardia: investment scheme | Regione Lombardia > Economic Development directorate > Investment Attraction unit | Cristiana Lavagetti, head, 6 Dec 2026 [c140]. P2: Gessyca Golia, access to credit [c141] | The door for a foreign company [c35] |

**Parked or shut:** start-up innovativa (ends at 60 months [c14]); Art. 106 (a licence to lend [c18]); Nuova Sabatini (an extra for customers [c29]); EU guarantee via BPER (worth asking [w3]); Milan Srl (on hold while you explore the Brescia acquisition). Emilia-Romagna, Piemonte, Veneto: sell from Lombardy; regional money needs a site there (judgement). Lazio: parked; its strategy doesn't name manufacturing [c27].

## What to expect on the lead route
- **Steps:** bank review, KfW filing and decision, payout through the bank [w5].
- **Time:** weeks, if your bank regularly handles KfW loans (judgement).
- **Odds:** good on size [w4]. Open point: whether a rented fleet abroad counts (unverified).

## What we need you to decide
1. **Brescia acquisition or Milan Srl:** we recommend buying (judgement).
2. **Fleet on your balance sheet or customers leasing:** we recommend owning it (judgement).
3. **Rome:** park it until there are signed customers there (judgement).

## Detail

### Options weighed
- **Lead: KfW SME loan through your house bank.**
  - Up to EUR 25M per project; covers projects abroad and foreign subsidiaries [w5].
  - For companies under 250 staff and EUR 50M turnover; also finances acquisitions [w4].
  - Cheap money, because it is federal promotional funding passed on by your own bank (judgement).
- **Second: State SME guarantee fund, through the integrator's bank.**
  - Guarantees 80% of investment loans [w1]; the borrower needs an Italian site [c28].
  - Capped at EUR 5M of guarantee per company (unverified; secondary press only). That would back about EUR 6M of the fleet.
- **Third: Lombardy's investment scheme (Linea Sviluppo Aziendale).**
  - For SMEs with a site in Lombardy; projects of EUR 100k to 3M [w7].
  - A 5–30% grant plus a free regional guarantee on the loan [w7].
  - Whether a fleet placed at customers' sites counts is still to confirm (unverified).
- **Worth asking: EU guarantee through Italian banks.** BPER holds EUR 110M of European Investment Fund guarantee for SME innovation and digitalisation loans [w3]. BNP Paribas Leasing Solutions has EU cover for green assets only, so it's parked [w2].
- **Customer-side extra: Nuova Sabatini** supports SMEs leasing new machinery [c29]. The customer carries the cost, so it complements your own financing (judgement).
- **Shut: start-up innovativa.** The GmbH is too old [c14]. A new Srl would hit the EUR 5M output cap from its second year, and the innovation test also bites [w6].
- **Shut: Art. 106 licence.** It is a licence to lend, needing an Italian head office and a lending-only company [c19][c21].

### Plan
- **This week:** the CFO confirms your house bank, whether it works in Italy, and any investor above 25% or with control [c134].
- **Before signing:** the KfW request is filed [w5]; Regina checks screening; due diligence collects the integrator's banks and accounts.
- **First quarter after closing:** apply for the State guarantee and Lombardy's scheme through the integrator's bank.
- **Not yet:** no Italian robot orders and no signing before the KfW request is filed [w5].

### Risks and flags
- **Starting before filing can rule out KfW.** File first [w5].
- **Government screening of the purchase:** for Regina, before signing (unverified).
- **Your contract type:** whether a 3- to 5-year contract on robots you own counts as a financial lease. For Regina [c18].
- **The SME test counts linked companies** [c134]. With the integrator you'd have about 135 staff, under 250 [w4].
- **Two public supports on the same robots:** confirm the stacking rules before combining (unverified).

### Watchlist
- KfW's answer on a rented fleet abroad and on the acquisition.
- The State guarantee cap per company, on the fund's own pages.
- Lombardy's scheme: open only until its funds run out [w7].

### Precedents
- **KfW:** none checked for funding a rented fleet abroad. Treat it as a first of its kind until KfW confirms.
- **State guarantee:** 2026 awards to Italian manufacturing SMEs in the EU state-aid register (case SA.109544; register records, not grounded here).
- **EU guarantee:** BPER, 2023 [w3].

### Open questions
- When you expect to sign.
- Which banks the integrator works with.
- Who owns the fleet: the GmbH or the Italian company.
- Whether any investor holds more than 25% or has control.
- Whether your sales lead has signed customers outside Lombardy and Emilia-Romagna.

### Sources
- [c14][c18][c19][c21] Italian statute on normattiva.it: DL 179/2012 and TUB arts. 106–107.
- [c28][c29] the State guarantee fund's operating rules; DL 69/2013 art. 2.
- [c134] EUR-Lex, Cyber Resilience Act recital 5.
- [c140][c141] Regione Lombardia's org chart.
- [c193] KfW's management board page.
- [c201] Italy's public-administration register (IndicePA); [c210] MIMIT's org chart.
- [w1] [MIMIT, SME guarantee fund page](https://www.mimit.gov.it/it/incentivi/fondo-di-garanzia-per-le-pmi).
- [w2] [EIF and BNP Paribas Leasing Solutions](https://www.eif.org/press/all/european-investment-fund-and-bnp-paribas-leasing-solutions-sign-landmark-eur200-million-investeu-guarantee-for-smes-and-small-mid-caps-in-france-germany-italy-and-spain).
- [w3] [EIF and BPER Banca Group](https://www.eif.org/press/all/investeu-eif-backs-bper-banca-group-with-eur-110-million-to-support-sustainable-and-innovative-investments-in-italy).
- [w4] [KfW, ERP SME loan page](https://www.kfw.de/inlandsfoerderung/Unternehmen/Investitionen-und-Wachstum/Förderprodukte/ERP-Förderkredit-KMU-(365-366)/).
- [w5] [Förderdatenbank des Bundes, ERP SME loan](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Bund/KfW/erp-foerderkredit-kmu.html).
- [w6] [normattiva, DL 179/2012 art. 25](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2012-10-18;179~art25).
- [w7] [Regione Lombardia, scheme portfolio, p. 20](https://www.regione.lombardia.it/content/dam/rl/canali-tematici-servizi/11-attivita-produttive-imprese/red-tutte-le-misure-dedicate-alle-imprese/allegati/2026.09.17%20Portfolio%20misure%20DG%20SVE%20ver%209.pdf).

All web sources retrieved 9 Dec 2026.

```mandate-board
{
  "title": "Robots-as-a-service into Italy: EUR 30M fleet",
  "stage": "write_up",
  "answer": {
    "lines": [
      "Lead: KfW SME loan through your German house bank, up to EUR 25M per project, including foreign subsidiaries.",
      "Add the Italian State guarantee and Lombardy's investment scheme through the Italian company's bank.",
      "Buy the Brescia integrator: an Italian site and credit history from day one. Start-up innovativa and Art. 106 are not your route."
    ],
    "confidence": "medium",
    "confidence_why": "Eligible on size and structure; whether a rented fleet abroad counts for KfW is not yet confirmed.",
    "open_question": "Will KfW count a fleet rented to Italian customers, and the Brescia purchase, as eligible?",
    "cite": ["w5", "w4", "c28", "w7", "c14", "c18", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "de", "level": "national", "label": "Germany (home)", "country": "DE", "doors": [
        {"id": "kfw-erp", "name": "KfW SME loan (ERP-Förderkredit KMU): fleet and possibly the acquisition", "institution": "KfW, through your house bank", "via": "German house bank", "status": "open", "why": "Projects abroad and foreign subsidiaries; up to EUR 25M per project; finances acquisitions", "conditions": ["Filed before the project starts", "Under 250 staff and EUR 50M turnover", "A rented-out fleet abroad: to confirm"], "cite": ["w4", "w5", "unverified"]}
      ]},
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "investeu-bper", "name": "EU guarantee (InvestEU) on SME innovation and digitalisation loans", "institution": "European Investment Fund, through BPER", "via": "Italian bank", "status": "probe", "why": "EUR 110M of cover for SME innovation and digitalisation loans", "cite": ["w3"]},
        {"id": "investeu-bnp", "name": "EU guarantee (InvestEU) on leases", "institution": "BNP Paribas Leasing Solutions", "status": "park", "why": "Green assets only", "cite": ["w2"]}
      ]},
      {"id": "it", "level": "national", "label": "Italy", "country": "IT", "doors": [
        {"id": "fdg", "name": "State SME guarantee fund", "institution": "MIMIT; requested by the integrator's bank", "via": "Italian bank", "status": "open", "why": "80% on investment loans; Italian site needed; capped per company", "cite": ["w1", "c28", "unverified"]},
        {"id": "sabatini", "name": "Nuova Sabatini (customer side)", "institution": "MIMIT, through banks and lessors", "status": "park", "why": "A complement only: the customer carries the cost", "cite": ["c29", "judgement"]},
        {"id": "sui", "name": "Start-up innovativa (GmbH)", "institution": "Business register", "status": "shut", "why": "Ends at 60 months", "cite": ["c14"]},
        {"id": "sui-srl", "name": "Start-up innovativa (new Srl)", "institution": "Business register", "status": "park", "why": "EUR 5M output cap from year two; innovation test", "cite": ["w6", "judgement"]},
        {"id": "a106", "name": "Art. 106 licence", "institution": "Banca d'Italia", "status": "shut", "why": "A licence to lend; not your route", "cite": ["c18", "c21"]}
      ]},
      {"id": "lom", "level": "regional", "label": "Lombardia", "country": "IT", "doors": [
        {"id": "iil", "name": "Invest in Lombardy", "institution": "Regione Lombardia", "status": "open", "why": "Single point of contact for foreign investors", "cite": ["c35"]},
        {"id": "lom-sviluppo", "name": "Investment scheme, business growth line (Linea Sviluppo Aziendale)", "institution": "Regione Lombardia, through banks", "via": "The integrator's bank", "status": "probe", "why": "Lombard site; EUR 100k to 3M; 5-30% grant plus a free regional guarantee", "conditions": ["Operating site in Lombardy", "Project EUR 100k to 3M"], "cite": ["w7"]},
        {"id": "finlom", "name": "Regional investment lines", "institution": "Finlombarda", "status": "probe", "why": "The regional finance company behind the schemes", "cite": ["c133"]}
      ]},
      {"id": "emr", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [
        {"id": "arter", "name": "Regional development agency", "institution": "ART-ER", "status": "park", "why": "Customers only, no site", "cite": ["c88", "judgement"]}
      ]},
      {"id": "pie", "level": "regional", "label": "Piemonte", "country": "IT", "doors": [
        {"id": "pie-s3", "name": "Regional schemes", "institution": "Regione Piemonte", "status": "park", "why": "Next wave; no site", "cite": ["c22", "judgement"]}
      ]},
      {"id": "ven", "level": "regional", "label": "Veneto", "country": "IT", "doors": [
        {"id": "ven-s3", "name": "Regional schemes", "institution": "Regione Veneto", "status": "park", "why": "Next wave; no site", "cite": ["c24", "judgement"]}
      ]},
      {"id": "laz", "level": "regional", "label": "Lazio (Rome)", "country": "IT", "doors": [
        {"id": "laz-s3", "name": "Regional schemes", "institution": "Regione Lazio", "status": "park", "why": "Strategy does not name manufacturing", "cite": ["c27", "judgement"]}
      ]}
    ]
  },
  "hierarchies": [
    {
      "id": "it-fdg-chain",
      "title": "Italy: who owns the State guarantee",
      "explains": "MIMIT's Directorate General for Business Incentives runs the fund's policy; your Italian bank files each request.",
      "nodes": [
        {"id": "mimit", "label": "Ministry of Enterprise (MIMIT)", "kind": "ministry", "cite": ["w1"]},
        {"id": "dgiai", "label": "Directorate General for Business Incentives", "kind": "division", "parent": "mimit", "person": "Giuseppe Bronzino, Director General (as of 2026-12-06)", "cite": ["c210"]},
        {"id": "div5", "label": "Division V: access to credit and risk capital", "kind": "unit", "parent": "dgiai", "target": true, "person": "Antonio Cuoco, head of division (as of 2026-12-06; register entry; verify before contacting)", "cite": ["c201"]},
        {"id": "fdg-n", "label": "State SME guarantee fund", "kind": "instrument", "parent": "div5", "status": "open", "note": "80% on investment loans", "cite": ["w1"]}
      ],
      "cite": ["c201", "c210"]
    },
    {
      "id": "lom-chain",
      "title": "Lombardy: who to speak to",
      "explains": "The economic development directorate runs business incentives; its investment-attraction unit is the door for a foreign company.",
      "nodes": [
        {"id": "rl", "label": "Regione Lombardia", "kind": "regional_body", "cite": ["c34"]},
        {"id": "dgse", "label": "Directorate General for Economic Development", "kind": "division", "parent": "rl", "cite": ["c34", "w7"]},
        {"id": "attr", "label": "Investment Attraction and European Networks", "kind": "unit", "parent": "dgse", "target": true, "person": "Cristiana Lavagetti, head of unit (as of 2026-12-06; placed by the chart's layout)", "cite": ["c140"]},
        {"id": "cred", "label": "Start-ups, Innovation and Access to Credit", "kind": "unit", "parent": "dgse", "person": "Gessyca Golia, head of unit (as of 2026-12-06; placed by the chart's layout)", "cite": ["c141"]}
      ],
      "cite": ["c140", "c141"]
    },
    {
      "id": "de-kfw-chain",
      "title": "Germany: how the KfW loan reaches you",
      "explains": "KfW lends through your house bank; the bank files before the project starts.",
      "nodes": [
        {"id": "kfw", "label": "KfW", "kind": "institution", "person": "Melanie Kehr, board member for domestic promotional business (as of 2026-11-18; escalation only)", "cite": ["c193"]},
        {"id": "erp", "label": "KfW SME loan (ERP-Förderkredit KMU)", "kind": "instrument", "parent": "kfw", "status": "open", "note": "Up to EUR 25M per project; projects abroad", "cite": ["w5"]},
        {"id": "hb", "label": "Your house bank", "kind": "channel", "parent": "erp", "target": true, "person": "Your relationship manager (no KfW unit head published)", "cite": ["w5"]}
      ],
      "cite": ["w5", "c193"]
    }
  ],
  "process_maps": [
    {
      "id": "kfw-process",
      "title": "How the KfW loan is decided",
      "explains": "Your house bank files before you start; KfW decides on the bank's file.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "client", "name": "You (GmbH or Italian subsidiary)", "side": "market"},
        {"id": "hb", "name": "Your house bank", "side": "market"},
        {"id": "kfw", "name": "KfW", "side": "public-capital"}
      ],
      "steps": [
        {"id": "ask", "label": "Bank asks KfW about a rented fleet abroad and the acquisition", "kind": "step", "actor": "hb", "cite": ["unverified"], "gates": [{"label": "Eligibility of a rented-out fleet abroad", "cite": ["unverified"]}]},
        {"id": "file", "label": "Bank files the request", "kind": "document", "actor": "hb", "cite": ["w5"], "gates": [{"label": "Before the project starts (before signing or ordering)", "cite": ["w5"]}, {"label": "Under 250 staff and EUR 50M turnover, group counted", "cite": ["w4", "c134"]}, {"label": "Applicant: German company or its foreign subsidiary", "cite": ["w5"]}]},
        {"id": "decide", "label": "KfW decides", "kind": "decision", "actor": "kfw", "cite": ["w5"], "gates": [{"label": "Up to EUR 25M per project", "cite": ["w5"]}]},
        {"id": "pay", "label": "Payout through the bank", "kind": "step", "actor": "hb", "cite": ["w5"]}
      ],
      "flow": [{"from": "ask", "to": "file"}, {"from": "file", "to": "decide"}, {"from": "decide", "to": "pay"}],
      "leverage": [
        {"id": "door", "at": "hb", "kind": "door_opener", "label": "Your house bank", "why": "Only the bank can file", "how": "Your CFO asks the relationship manager this week", "side": "market", "cite": ["w5"]},
        {"id": "timing", "at": "file", "kind": "timing_window", "label": "File before signing", "why": "Starting first can rule out the loan", "how": "Hold signing until the request is filed", "side": "market", "cite": ["w5"]}
      ],
      "cite": ["w5"]
    }
  ],
  "stakeholders": {
    "institutions": [
      {"id": "housebank", "name": "Your German house bank", "side": "market", "country": "DE", "units": [{"id": "hb-corp", "name": "Corporate banking", "roles": [
        {"id": "hb-rm", "role": "Relationship manager", "priority": "P1", "reach": "Your CFO's existing contact", "status": "to_approach", "cite": ["w5"]},
        {"id": "kehr", "role": "Melanie Kehr, KfW board member for domestic promotional business (as of 2026-11-18; escalation only)", "priority": "P2", "reach": "Only through the bank, if needed", "status": "to_approach", "cite": ["c193"]}]}]},
      {"id": "mimit", "name": "Ministry of Enterprise (MIMIT)", "side": "public-capital", "country": "IT", "units": [{"id": "div5-u", "name": "Directorate General for Business Incentives, Division V", "roles": [
        {"id": "cuoco", "role": "Antonio Cuoco, head of division (as of 2026-12-06; verify before contacting)", "priority": "P1", "reach": "Through the integrator's bank first; the ministry for policy questions", "status": "to_approach", "cite": ["c201"]},
        {"id": "bronzino", "role": "Giuseppe Bronzino, Director General (as of 2026-12-06)", "priority": "P2", "reach": "Escalation only", "status": "to_approach", "cite": ["c210"]}]}]},
      {"id": "lombardia", "name": "Regione Lombardia", "side": "political", "country": "IT", "units": [
        {"id": "attr-u", "name": "Investment Attraction and European Networks", "roles": [{"id": "lavagetti", "role": "Cristiana Lavagetti, head of unit (as of 2026-12-06)", "priority": "P1", "reach": "Through Invest in Lombardy", "status": "to_approach", "cite": ["c140", "c35"]}]},
        {"id": "cred-u", "name": "Start-ups, Innovation and Access to Credit", "roles": [{"id": "golia", "role": "Gessyca Golia, head of unit (as of 2026-12-06)", "priority": "P2", "reach": "Forwarded by the investment-attraction unit", "status": "to_approach", "cite": ["c141"]}]}
      ]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "lead", "label": "Sequence", "steps": [
        {"id": "cfo", "label": "CFO: house bank, its Italian presence, 25%+ or controlling holders", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["c134", "judgement"]},
        {"id": "kfw-ask", "label": "House bank asks KfW about the fleet and the acquisition", "start": 0.25, "end": 0.75, "owner": "client", "status": "planned", "depends_on": ["cfo"], "cite": ["unverified"]},
        {"id": "regina", "label": "Regina: government screening and contract type", "start": 0, "end": 1, "owner": "us", "status": "active", "cite": ["unverified", "c18"]},
        {"id": "kfw-file", "label": "House bank files KfW", "start": 0.75, "end": 1.5, "owner": "client", "status": "planned", "depends_on": ["kfw-ask"], "cite": ["w5"]},
        {"id": "no-sign", "label": "Do NOT sign or order robots before KfW is filed", "start": 0, "end": 1.5, "owner": "client", "status": "blocked", "cite": ["w5"]},
        {"id": "close", "label": "Brescia purchase closes", "start": 2, "milestone": true, "owner": "client", "status": "planned", "depends_on": ["kfw-file", "regina"], "cite": ["judgement"]},
        {"id": "fdg-file", "label": "Integrator's bank requests the State guarantee and Lombardy's scheme", "start": 2, "end": 3, "owner": "client", "status": "planned", "depends_on": ["close"], "cite": ["w1", "w7"]},
        {"id": "srl", "label": "Milan Srl: on hold", "start": 1, "end": 3, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-kfw", "label": "KfW answer: rented fleet abroad and the acquisition", "start": 0.75, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-cap", "label": "State guarantee cap per company: confirm", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-lom", "label": "Lombardy scheme open until funds run out", "start": 2, "milestone": true, "owner": "us", "status": "planned", "cite": ["w7"]},
        {"id": "w-golden", "label": "Government screening of the acquisition", "start": 0.5, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 30000000, "label": "Robot fleet in Italy over three years"},
    "instruments": [
      {"id": "kfw", "name": "KfW SME loan via the house bank", "type": "loan", "amount_max": 25000000, "terms": "Carries the fleet and possibly the acquisition; cheap promotional money passed on by your own bank", "status": "probe", "cite": ["w4", "w5"]},
      {"id": "fdg-cover", "name": "State SME guarantee on an Italian bank line", "type": "guarantee_debt", "amount": 6250000, "terms": "Carries part of the fleet; cheaper because the State takes 80% of the loss; capped per company", "status": "planned", "cite": ["w1", "unverified"]},
      {"id": "lom", "name": "Lombardy investment scheme", "type": "grant", "amount_max": 3000000, "terms": "Project of up to EUR 3M; 5-30% grant plus a free regional guarantee on the loan", "status": "probe", "cite": ["w7"]},
      {"id": "gap", "name": "Fleet line from an EU-guaranteed Italian bank", "type": "loan", "terms": "Carries any remainder; can it be stacked with KfW on the same robots? To confirm", "status": "probe", "cite": ["w3", "unverified"]},
      {"id": "sabatini", "name": "Nuova Sabatini for your customers", "type": "customer_side", "terms": "Customer-side extra only", "status": "parked", "cite": ["c29"]}
    ]
  },
  "risks_flags": [
    {"id": "start-sign", "kind": "deal_breaker", "severity": "high", "title": "Signing or ordering before KfW is filed can rule out KfW", "fix": "House bank files first", "cite": ["w5"]},
    {"id": "golden", "kind": "flag", "severity": "high", "title": "The acquisition may need government screening", "fix": "Regina, before signing", "cite": ["unverified"]},
    {"id": "lending-q", "kind": "flag", "severity": "medium", "title": "Could a 3- to 5-year contract on robots you own count as a financial lease?", "fix": "Regina", "cite": ["c18", "judgement"]},
    {"id": "sme", "kind": "flag", "severity": "medium", "title": "The SME test counts linked companies", "fix": "About 135 staff stays under 250; CFO confirms 25%+ and controlling holders", "cite": ["c134", "w4"]},
    {"id": "cumul", "kind": "flag", "severity": "medium", "title": "Two public supports on the same robots", "fix": "Confirm the stacking rules before combining", "cite": ["unverified"]},
    {"id": "cap", "kind": "flag", "severity": "medium", "title": "The State guarantee cap covers about a fifth of the fleet", "fix": "Confirm the cap; KfW carries the bulk", "cite": ["unverified"]}
  ]
}
```
