# Simulated conversation: robotics_deployment_it

Case: `mandate/eval/scenarios/robotics_deployment_it.yaml`. Brain: Wincent. Playbooks at a61eb0854e. 2026-12-10T14:00:28+00:00. 9 turns (script 10/10; stopped: wrapped_up; client agent called 4x).
Leave-one-out case library: 1 entry left out (robotics_status_and_geography).

## Turn 1: the founder (opener, script)

> We're bringing our robots-as-a-service to Italy. Someone said get startup innovativa status, or a 106 licence. Which one?

## Turn 1: Wincent

They aren't alternatives. Each answers a different question.

- **Startup innovativa** is a status for a young, innovative SME. The company can be no more than 60 months old [c14]. It must be resident in Italy, or be an EU company with an Italian branch or production site [c15]. It must be listed in a special section of the business register [c17]. It gives your investors 30% income-tax relief [c11] and you get first review at the State SME guarantee fund [c3].
- **Art. 106** is a Bank of Italy licence to lend to the public [c18]. It needs an Italian head office and minimum capital [c19][c20]. The licensed company may only do financing [c21], so your operating company can't hold it. You'd need it only if your contract is really a loan to the customer.

My read: startup innovativa is probably the one, if you qualify (judgement).

Two questions decide it:
1. **Where are you incorporated, since when, and what will you have in Italy (a branch, an Italian company, staff)?** That decides whether you qualify.
2. **Who owns the robots during the contract, and can the customer end up owning them?** If you keep them, you're the borrower and need no licence. If the customer pays its way to ownership, that may count as lending, which goes to Regina, our regulatory specialist.

For now, don't apply to the Bank of Italy (judgement).

```mandate-board
{
  "title": "Robots-as-a-service into Italy: which status?",
  "stage": "qualify",
  "hierarchies": [
    {
      "id": "it-statuses",
      "title": "Italy: the two statuses and what each opens",
      "explains": "Startup innovativa is a company status for the operator; Art. 106 is a lending licence for a separate, finance-only company.",
      "nodes": [
        {"id": "it", "label": "Italy", "kind": "institution", "cite": ["judgement"]},
        {"id": "reg", "label": "Business register, special section (Chambers of Commerce)", "kind": "institution", "parent": "it", "cite": ["c17"]},
        {"id": "si", "label": "Start-up innovativa status", "kind": "programme", "parent": "reg", "status": "probe", "note": "At most 60 months old; resident in Italy, or EU with an Italian site or branch.", "cite": ["c14", "c15", "c17"]},
        {"id": "si-tax", "label": "30% income-tax relief for your investors", "kind": "instrument", "parent": "si", "status": "probe", "note": "Up to five years from registration.", "cite": ["c11", "c12"]},
        {"id": "si-fdg", "label": "State SME guarantee fund: priority review", "kind": "instrument", "parent": "si", "status": "probe", "note": "Needs an Italian establishment first.", "cite": ["c2", "c3"]},
        {"id": "si-ss", "label": "Smart&Start Italia (Invitalia zero-interest loan)", "kind": "instrument", "parent": "si", "status": "probe", "note": "Reserved to registered start-up innovative; to confirm on current rules.", "cite": ["unverified"]},
        {"id": "bdi", "label": "Bank of Italy: register of Art. 106 intermediaries", "kind": "institution", "parent": "it", "cite": ["c18"]},
        {"id": "a106", "label": "Art. 106 lending licence", "kind": "programme", "parent": "bdi", "status": "park", "note": "Italian head office, minimum capital, finance-only object: never the operating company.", "cite": ["c19", "c20", "c21"]},
        {"id": "a106-fdg", "label": "Guarantee fund cover on loans you grant", "kind": "instrument", "parent": "a106", "status": "park", "note": "Only relevant if you lend to customers.", "cite": ["c4", "c5", "c7"]}
      ],
      "cite": ["c17", "c18", "judgement"]
    }
  ],
  "risks_flags": [
    {"id": "contract-qual", "kind": "flag", "severity": "medium", "title": "Could the RaaS contract count as reserved lending?", "fix": "Depends on who owns the robots and whether the customer can acquire them; handed to Regina.", "cite": ["c18", "judgement"]},
    {"id": "eligibility", "kind": "deal_breaker", "severity": "high", "title": "Startup innovativa needs age of 60 months or less and an Italian site", "fix": "Confirm incorporation date and plan the Italian branch or company.", "cite": ["c14", "c15"]}
  ]
}
```

Sources: normattiva.it (DL 179/2012 arts. 25, 29; TUB arts. 106, 107) and the State SME guarantee fund's operating rules.

## Turn 2: the founder (answer, if_asked+client_agent)

> We're a German GmbH, six years old, about 120 people and 18 million revenue. No Italian company yet.
> 
> We buy the robots and own them during the contract, and the customer pays a monthly fee over 3–5 years. I'm not sure what happens at the end in Italy. In Germany our leasing partner handles that part, so I'll check what options they give customers.

## Turn 2: Wincent

**Startup innovativa is ruled out.** It only covers companies up to 60 months old [c14], and yours is six years old.

**You won't hold Art. 106 yourself.** You own the robots, so in Italy you're the borrower, not the lender (judgement). Whether anyone in the chain is doing lending that needs a licence [c18] depends on the end of the contract: can the customer buy the robot? I'm passing that to Regina.

**The status that fits is PMI innovativa**, the version for established SMEs [c30]. You look like an SME unless a larger group holds a big stake in you (unverified). An EU company qualifies with an Italian branch or production site, audited accounts, and two of three: R&D spending of at least 3%, qualified staff, or a patent or registered software [w1]. It gives your investors 30% tax relief [c29].

Something you didn't ask: in robots-as-a-service, you're the one buying the machinery. Italy subsidises SMEs that buy machinery, including through leasing [c28]. I'll check whether that covers robots placed at customer sites (unverified).

Two questions:
1. **How do you finance the fleet: your own bank line, or does the leasing partner pay for the robots?** Is that partner active in Italy? It's likely your channel to Italian public guarantees.
2. **Does any shareholder hold 25% or more?** That decides the SME test.

```mandate-board
{
  "title": "Robots-as-a-service into Italy: which status?",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "it-statuses",
      "title": "Italy: the statuses and what each opens",
      "explains": "Startup innovativa is closed by age; PMI innovativa is the status that fits; Art. 106 belongs to a lender, not to you.",
      "nodes": [
        {"id": "it", "label": "Italy", "kind": "institution", "cite": ["judgement"]},
        {"id": "reg", "label": "Business register, special sections (Chambers of Commerce)", "kind": "institution", "parent": "it", "cite": ["c17", "c31"]},
        {"id": "si", "label": "Start-up innovativa status", "kind": "programme", "parent": "reg", "status": "shut", "note": "At most 60 months old; the GmbH is six years old.", "cite": ["c14"]},
        {"id": "pmi", "label": "PMI innovativa status", "kind": "programme", "parent": "reg", "status": "probe", "note": "SME; Italian site or branch; audited accounts; 2 of 3 innovation tests.", "cite": ["c30", "w1"]},
        {"id": "si-tax", "label": "30% income-tax relief for investors", "kind": "instrument", "parent": "pmi", "status": "probe", "note": "Extends to PMI innovative within EU risk-finance rules.", "cite": ["c11", "c29"]},
        {"id": "si-ss", "label": "Smart&Start Italia (Invitalia zero-interest loan)", "kind": "instrument", "parent": "si", "status": "shut", "note": "Reserved to start-up innovative.", "cite": ["unverified"]},
        {"id": "si-fdg", "label": "State SME guarantee fund: priority review", "kind": "instrument", "parent": "si", "status": "shut", "note": "Priority is for start-up innovative.", "cite": ["c3"]},
        {"id": "sabatini", "label": "Nuova Sabatini: subsidised loans for SME machinery, incl. leasing", "kind": "instrument", "parent": "it", "status": "probe", "note": "You are the buyer of the robots; does it cover a rented-out fleet? To research.", "cite": ["c28", "unverified"]},
        {"id": "bdi", "label": "Bank of Italy: register of Art. 106 intermediaries", "kind": "institution", "parent": "it", "cite": ["c18"]},
        {"id": "a106", "label": "Art. 106 lending licence", "kind": "programme", "parent": "bdi", "status": "park", "note": "Not your status: you own the robots and borrow. Relevant only to whoever offers the end-of-term purchase.", "cite": ["c18", "c21", "judgement"]}
      ],
      "cite": ["c14", "c30", "w1", "judgement"]
    }
  ],
  "risks_flags": [
    {"id": "contract-qual", "kind": "flag", "severity": "medium", "title": "End-of-term purchase option: reserved lending in Italy?", "fix": "Check the leasing partner's customer options; Regina assesses the Italian qualification.", "cite": ["c18", "judgement"]},
    {"id": "eligibility", "kind": "deal_breaker", "severity": "high", "title": "Startup innovativa closed: company older than 60 months", "fix": "Aim for PMI innovativa instead.", "cite": ["c14", "w1"]},
    {"id": "sme-test", "kind": "flag", "severity": "high", "title": "SME test depends on shareholders and linked companies", "fix": "Confirm any 25%+ shareholder and group figures.", "cite": ["c32", "unverified"]},
    {"id": "it-site", "kind": "flag", "severity": "medium", "title": "No Italian site or branch yet", "fix": "PMI innovativa and Italian doors need a production site or branch in Italy; choose branch or Srl.", "cite": ["w1"]}
  ]
}
```

Source: [w1] DL 3/2015 art. 4 on normattiva.it, retrieved 2026-12-10.

## Turn 3: the founder (answer, if_asked+client_agent)

> About 30 million of robots over three years.
> 
> In Germany a leasing partner finances our customers, but they don't work in Italy.
> 
> On the purchase option, I still need to check what our contracts allow at the end of the term. I'll have the CFO confirm the shareholdings too; I don't know offhand whether anyone is above 25%. On financing: in Germany the leasing partner does it, but they don't operate in Italy.

## Turn 3: Wincent

I couldn't open our internal database this turn, so the new points below come from official public pages.

With no leasing partner in Italy, the money that matters is for **your own fleet**: about EUR 30m of robots that you buy and carry. Don't solve that by having customers finance the robots. It makes your offer less competitive (judgement).

**Rough sizing** (judgement, based on my assumptions): you buy EUR 10m of robots a year, contracts run 48 months, and fees pay back the cost evenly. At the end of year three you'd still be carrying about EUR 22.5m. That is the borrowing a public guarantee should make cheaper. What are your real contract lengths and margins?

**A new lead: Nuova Sabatini.** The Italian ministry says a company that rents out equipment can use it to buy that equipment, if the robots are booked as fixed assets [w2]. All the goods must belong to one Italian local unit [w2]. Whether robots placed at customer sites count is still open (unverified). Sabatini loans also get priority at the State SME guarantee fund [c3], and your lender is the one that applies for that guarantee [c4][c6].

Both point the same way: you need a base in Italy first, as PMI innovativa does [w1].

1. **Who will own the Italian robots and employ the staff: the GmbH, an Italian branch, or an Italian company? Which regions?**
2. **Which bank does the GmbH use, and in which German state?**

```mandate-board
{
  "title": "Robots-as-a-service into Italy: financing the fleet",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "it-statuses",
      "title": "Italy: the statuses and what each opens",
      "explains": "PMI innovativa is the status that fits; the fleet money runs through an Italian establishment and its lender.",
      "nodes": [
        {"id": "it", "label": "Italy", "kind": "institution", "cite": ["judgement"]},
        {"id": "reg", "label": "Business register, special sections (Chambers of Commerce)", "kind": "institution", "parent": "it", "cite": ["c17", "c31"]},
        {"id": "si", "label": "Start-up innovativa status", "kind": "programme", "parent": "reg", "status": "shut", "note": "At most 60 months old; the GmbH is six years old.", "cite": ["c14"]},
        {"id": "pmi", "label": "PMI innovativa status", "kind": "programme", "parent": "reg", "status": "probe", "note": "SME; Italian site or branch; audited accounts; 2 of 3 innovation tests.", "cite": ["c30", "w1"]},
        {"id": "sabatini", "label": "Nuova Sabatini: subsidised loans for SME machinery, incl. leasing", "kind": "instrument", "parent": "it", "status": "probe", "note": "Rental companies may buy rental equipment if booked as fixed assets; goods tied to one Italian local unit. Customer-site placement to confirm.", "cite": ["c28", "w2"]},
        {"id": "fdg", "label": "State SME guarantee fund: cover on the fleet loans", "kind": "instrument", "parent": "it", "status": "probe", "note": "Requested by your lender; Sabatini loans get priority.", "cite": ["c3", "c4", "c6"]},
        {"id": "bdi", "label": "Bank of Italy: register of Art. 106 intermediaries", "kind": "institution", "parent": "it", "cite": ["c18"]},
        {"id": "a106", "label": "Art. 106 lending licence", "kind": "programme", "parent": "bdi", "status": "park", "note": "Not your status: you own the robots and borrow.", "cite": ["c18", "c21", "judgement"]}
      ],
      "cite": ["c30", "w1", "w2", "judgement"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 30000000, "label": "Robots for Italy over three years (stated); about 22.5m still carried at year three (illustrative)"},
    "instruments": []
  },
  "risks_flags": [
    {"id": "contract-qual", "kind": "flag", "severity": "medium", "title": "End-of-term purchase option: reserved lending in Italy?", "fix": "Check the contracts; Regina assesses the Italian qualification.", "cite": ["c18", "judgement"]},
    {"id": "sme-test", "kind": "flag", "severity": "high", "title": "SME test depends on shareholders and linked companies", "fix": "CFO confirms any 25%+ shareholder.", "cite": ["c32", "unverified"]},
    {"id": "it-site", "kind": "deal_breaker", "severity": "high", "title": "No Italian establishment yet", "fix": "Decide GmbH, branch or Srl before signing Italian contracts.", "cite": ["w1", "w2"]},
    {"id": "sab-site", "kind": "flag", "severity": "medium", "title": "Sabatini ties goods to one Italian local unit; robots sit at customer sites", "fix": "Confirm with the ministry's helpdesk or a convention bank.", "cite": ["w2", "unverified"]}
  ]
}
```

Sources:
- [w1] DL 3/2015 art. 4, normattiva.it, retrieved 2026-12-10.
- [w2] [MIMIT Nuova Sabatini FAQ](https://www.mimit.gov.it/it/assistenza/domande-frequenti/beni-strumentali-nuova-sabatini-domande-frequenti-faq), retrieved 2026-12-10. FAQ 6.15 says "L'impresa in questione può beneficiare dell'agevolazione per l'acquisto delle attrezzature destinate al noleggio". FAQ 1.9 says "devono essere ubicati tutti i beni rientranti nel relativo programma di investimento".

## Turn 4: the founder (answer, if_asked+client_agent)

> First customers are in Lombardia and Emilia-Romagna, metalworking and packaging SMEs.
> 
> Contracts run three to five years, mostly around four, I think. The CFO has the margins and our bank details; we're based in Munich. The plan is an Italian Srl in Milan with 5 to 10 people. First customers are in Lombardia and Emilia-Romagna.

## Turn 4: Wincent

**The Milan company settles your base in Italy, and it reopens a door.** A new Italian company can be a startup innovativa in its own right, because it is under 60 months old [c14]. Two rules limit it. It can't be created by transferring part of your existing business to it [w4]. And from year two its yearly production value must stay at or under EUR 5m [w4]. If the Italian company owns the fleet, monthly fees on EUR 10m of robots a year pass that around year two or three (judgement). It's a short window, not a structure to build around.

**The real decision is who owns the robots.** There are three ways to set it up (all on the board):
- **The Italian company owns them** and borrows from an Italian bank, with the State SME guarantee and Nuova Sabatini [c3][w2]. Lombardy is adding a regional top-up for firms based there. Its call is due within 120 days of an October 2026 decision [w3].
- **An Italian leasing company finances the Italian company's fleet.** Sabatini also works through leasing [c28], and the cost stays with you, not your customer (judgement).
- **The GmbH owns them**, funded from Munich. I haven't confirmed whether German promotional banks back robots placed in Italy (unverified).

I also haven't confirmed the per-company caps of the Italian schemes. They likely cover part of the EUR 30m, not all of it (unverified).

**Which setup does your CFO lean toward, and does your Munich bank already lend against your German fleet?**

```mandate-board
{
  "title": "Robots-as-a-service into Italy: financing a EUR 30m fleet",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "investeu", "name": "EU-backed guarantees held by Italian banks and lessors", "institution": "EIF (InvestEU)", "via": "your Italian bank or lessor", "status": "probe", "why": "Reaches you only through a lender that holds the cover; which ones do is to research.", "cite": ["unverified"]}
      ]},
      {"id": "it", "level": "national", "label": "Italy", "country": "IT", "doors": [
        {"id": "fdg", "name": "State SME guarantee fund on the fleet loans", "institution": "Fondo di Garanzia per le PMI", "via": "your Italian lender requests it", "status": "probe", "why": "Lender asks for the cover; Sabatini operations get priority. Per-company cap to confirm.", "cite": ["c3", "c4", "c6", "unverified"]},
        {"id": "sabatini", "name": "Nuova Sabatini", "institution": "MIMIT", "via": "convention bank or leasing company", "status": "probe", "why": "Open to rental companies buying rental equipment as fixed assets; goods tied to one Italian local unit.", "conditions": ["SME", "Italian local unit", "Robots booked as fixed assets"], "cite": ["c28", "w2"]},
        {"id": "si-srl", "name": "Start-up innovativa for the new Srl", "institution": "Business register, special section", "status": "probe", "why": "Under 60 months; but not formed by transferring a business branch, and production value at most EUR 5m from year two.", "cite": ["c14", "w4", "judgement"]},
        {"id": "pmi", "name": "PMI innovativa", "institution": "Business register, special section", "status": "probe", "why": "SME with Italian site, audited accounts, 2 of 3 innovation tests.", "cite": ["c30", "w1"]},
        {"id": "si-gmbh", "name": "Start-up innovativa for the GmbH", "institution": "Business register", "status": "shut", "why": "GmbH is six years old; cap is 60 months.", "cite": ["c14"]},
        {"id": "a106", "name": "Art. 106 lending licence", "institution": "Bank of Italy", "status": "park", "why": "You own the robots and borrow; the licence is a lender's status.", "cite": ["c18", "c21", "judgement"]}
      ]},
      {"id": "lom", "level": "regional", "label": "Lombardia", "country": "IT", "doors": [
        {"id": "fdg-lom", "name": "Fondo di Garanzia Lombardia (top-up on the State guarantee)", "institution": "Regione Lombardia, managed by Finlombarda", "via": "a confidi", "status": "probe", "why": "For firms with a seat in Lombardy; tops up State cover, combined at most 80% of the loan; call due within 120 days of DGR 19 Oct 2026.", "cite": ["w3"]}
      ]},
      {"id": "er", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [
        {"id": "er-doors", "name": "Regional programmes (meccatronica S3 priority)", "institution": "Regione Emilia-Romagna", "status": "park", "why": "Fits the S3 priority; whether a site there is needed is to research.", "cite": ["c25", "unverified"]}
      ]},
      {"id": "de", "level": "national", "label": "Germany (Munich GmbH)", "country": "DE", "doors": [
        {"id": "de-bank", "name": "Munich house bank, with German promotional cover", "institution": "House bank; Bavarian and federal promotional banks", "via": "house bank", "status": "probe", "why": "Whether they back robots placed in Italy is to research.", "cite": ["unverified"]}
      ]},
      {"id": "cust", "level": "customer", "label": "Customer-side", "doors": [
        {"id": "cust-fin", "name": "Customers finance the robots", "institution": "Customers' lessors", "status": "park", "why": "Moves your cost to the customer and weakens the offer.", "cite": ["judgement"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "mimit", "name": "MIMIT (Nuova Sabatini)", "side": "public-capital", "country": "IT", "units": [{"id": "mimit-u", "name": "Unit running Nuova Sabatini", "roles": [{"id": "mimit-p1", "role": "Head of the unit running the measure", "priority": "P1", "reach": "To identify next round", "status": "to_approach", "cite": ["unverified"]}, {"id": "mimit-p2", "role": "Your convention bank or lessor's Sabatini desk", "priority": "P2", "reach": "Through the lender", "status": "to_approach", "cite": ["judgement"]}]}]},
      {"id": "finlom", "name": "Finlombarda (manager of Fondo di Garanzia Lombardia)", "side": "public-capital", "country": "IT", "units": [{"id": "finlom-u", "name": "Guarantee line team", "roles": [{"id": "finlom-p1", "role": "Head of the guarantee line", "priority": "P1", "reach": "To identify next round", "status": "to_approach", "cite": ["w3", "unverified"]}, {"id": "lom-p2", "role": "Regione Lombardia, DG for economic development, credit unit", "priority": "P2", "reach": "Political side; to identify", "status": "to_approach", "cite": ["unverified"]}]}]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 30000000, "label": "Robots for Italy over three years (stated); about 22.5m still carried at year three (illustrative, 4-year contracts)"},
    "instruments": [
      {"id": "fs-loan", "name": "Fleet loan or lease line to the owning entity", "type": "loan", "terms": "Carries the robots; dear today because lenders price RaaS contracts poorly", "status": "planned", "cite": ["judgement"]},
      {"id": "fs-fdg", "name": "State SME guarantee on that line", "type": "guarantee_debt", "terms": "Same cost, cheaper: the State takes part of the loss; cap to confirm", "status": "probe", "cite": ["c4", "c6", "unverified"]},
      {"id": "fs-sab", "name": "Nuova Sabatini contribution", "type": "grant", "terms": "Subsidises interest on the robot purchase; combines with State guarantee priority", "status": "probe", "cite": ["c3", "c28", "w2"]},
      {"id": "fs-lom", "name": "Lombardy top-up guarantee", "type": "guarantee_debt", "terms": "Tops up State cover, combined at most 80% of the loan", "status": "probe", "cite": ["w3"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "cfo", "label": "CFO: margins, shareholdings over 25%, Munich bank", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "owner-dec", "label": "Decide who owns the Italian fleet", "start": 0.5, "end": 1, "owner": "client", "status": "planned", "depends_on": ["cfo"], "cite": ["judgement"]},
        {"id": "no-transfer", "label": "Do not form the Srl by transferring a business branch (keeps start-up status possible)", "start": 0, "end": 1, "owner": "client", "status": "blocked", "cite": ["w4"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-lom", "label": "Lombardy guarantee call published (due within 120 days of 19 Oct 2026)", "start": "2027-02-16", "milestone": true, "owner": "us", "status": "planned", "cite": ["w3"]},
        {"id": "w-fdg", "label": "State SME guarantee fund 2027 reform: cover percentages", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "contract-qual", "kind": "flag", "severity": "medium", "title": "End-of-term purchase option: reserved lending in Italy?", "fix": "Check the contracts; Regina assesses.", "cite": ["c18", "judgement"]},
    {"id": "sme-test", "kind": "flag", "severity": "high", "title": "SME test for GmbH and Srl depends on shareholders", "fix": "CFO confirms any 25%+ shareholder.", "cite": ["c32", "unverified"]},
    {"id": "sab-site", "kind": "flag", "severity": "medium", "title": "Sabatini ties goods to one Italian local unit; robots sit at customer sites", "fix": "Confirm with a convention bank or the ministry.", "cite": ["w2", "unverified"]},
    {"id": "si-cap", "kind": "flag", "severity": "medium", "title": "Srl start-up status ends once production value passes EUR 5m", "fix": "Treat as a short window, not a design driver.", "cite": ["w4", "judgement"]}
  ]
}
```

Sources:
- [w2] [MIMIT Nuova Sabatini FAQ](https://www.mimit.gov.it/it/assistenza/domande-frequenti/beni-strumentali-nuova-sabatini-domande-frequenti-faq), retrieved 2026-12-10.
- [w3] [Fondo di Garanzia Lombardia](https://www.regione.lombardia.it/attivita-produttive-imprese/sostegno-alle-imprese/fondo-di-garanzia-lombardia--misura-per-sostenere-l-accesso-al-credito-delle-imprese-e-dei-lavoratori-autonomi-lombardi), retrieved 2026-12-10.
- [w4] [DL 179/2012 art. 25](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2012-10-18;179~art25), retrieved 2026-12-10.

## Turn 5: the founder (answer, client_agent)

> I haven't discussed it with the CFO yet. My gut says the Italian company should own the robots so the financing stays local. As far as I know, the German fleet is financed through our leasing partner, not a bank line, but I'll confirm.

## Turn 5: Wincent

Your instinct holds, with one condition.

**Having the Italian company own the robots is right.** Sabatini needs an Italian local unit [w2], and Lombardy's top-up needs a seat in Lombardy [w3]. Both are doors the GmbH can't open from Munich.

**The condition: a new company can't carry EUR 22.5m on its own.** With no track record, any lender will look through it to the GmbH. Plan on the GmbH guaranteeing its Italian company's lines (judgement). "Local" means an Italian lender, backed by your German balance sheet.

**The size problem, now cited.** A Sabatini loan runs from EUR 20k to EUR 4m, over at most 5 years. Its interest subsidy is 3.575% for Industry 4.0 goods, and the State guarantee can cover up to 80% of the loan [w5]. That makes the first EUR 4m cheap, not the whole EUR 30m. The rest needs a larger line, ideally from an Italian lender whose loans to SMEs carry EU guarantee backing (unverified, to research).

**What you didn't ask:** if your German fleet runs through a leasing partner, the Italian equivalent is a leasing company that has signed up to Sabatini [w5]. Your model stays the same, just with Italian public backing.

Three options fit (on the board). Startup innovativa for the Italian company is worth checking: it gets priority at the guarantee fund [c3].

**Shall I build the plan on this? And will the Italian company own registered software, or will most of its staff hold a master's degree?**

```mandate-board
{
  "title": "Robots-as-a-service into Italy: financing a EUR 30m fleet",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "The Milan Srl owns the Italian robots and borrows locally, with the GmbH guaranteeing its lines.",
      "First tranche: Nuova Sabatini loan or lease (up to EUR 4m) with State guarantee cover up to 80%.",
      "The bulk: a larger line from an Italian lessor or bank that carries public backing; Lombardy top-up as a complement.",
      "Check whether the Srl can register as a start-up innovativa for guarantee priority."
    ],
    "confidence": "medium",
    "confidence_why": "Sabatini rental eligibility is confirmed; placement at customer sites, per-company caps and the bulk line are still open.",
    "open_question": "Will the GmbH guarantee the Srl, and which Italian lessor or bank fits?",
    "cite": ["w2", "w3", "w5", "c3", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "it", "level": "national", "label": "Italy", "country": "IT", "doors": [
        {"id": "sabatini", "name": "Nuova Sabatini", "institution": "MIMIT", "via": "convention bank or leasing company", "status": "open", "why": "Rental companies may buy rental equipment; loan EUR 20k-4m, up to 5 years; 3.575% notional contribution for Industry 4.0.", "conditions": ["SME", "Italian local unit", "Robots booked as fixed assets", "Customer-site placement to confirm"], "cite": ["c28", "w2", "w5"]},
        {"id": "fdg", "name": "State SME guarantee fund on the fleet loans", "institution": "Fondo di Garanzia per le PMI", "via": "your Italian lender requests it", "status": "open", "why": "Up to 80% on Sabatini loans; Sabatini and start-up operations get priority.", "cite": ["c3", "c4", "c6", "w5"]},
        {"id": "si-srl", "name": "Start-up innovativa for the new Srl", "institution": "Business register, special section", "status": "probe", "why": "Priority at the guarantee fund; needs one innovation test, no business transfer, production value at most EUR 5m from year two.", "cite": ["c3", "c14", "w4"]}
      ]},
      {"id": "eu", "level": "eu", "level_note": "", "label": "EU", "doors": [
        {"id": "investeu", "name": "EU-backed guarantees held by Italian banks and lessors", "institution": "EIF (InvestEU)", "via": "your Italian bank or lessor", "status": "probe", "why": "Candidate home for the bulk line; which Italian lenders hold it is to research.", "cite": ["unverified"]}
      ]},
      {"id": "lom", "level": "regional", "label": "Lombardia", "country": "IT", "doors": [
        {"id": "fdg-lom", "name": "Fondo di Garanzia Lombardia (top-up on the State guarantee)", "institution": "Regione Lombardia, managed by Finlombarda", "via": "a confidi", "status": "probe", "why": "Complement only: combined cover at most 80%; call due by mid-February 2027.", "cite": ["w3"]}
      ]},
      {"id": "de", "level": "national", "label": "Germany (Munich GmbH)", "country": "DE", "doors": [
        {"id": "de-bank", "name": "German financing behind the Srl", "institution": "GmbH, its leasing partner and bank", "status": "park", "why": "Role is the parent guarantee; German promotional cover for Italian assets not researched.", "cite": ["judgement", "unverified"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 30000000, "label": "Robots for Italy over three years (stated); about 22.5m still carried at year three (illustrative, 4-year contracts)"},
    "instruments": [
      {"id": "fs-sab", "name": "Nuova Sabatini loan or lease, with contribution", "type": "loan", "amount": 4000000, "terms": "First robots; cheapest money: interest subsidised at a notional 3.575% for Industry 4.0", "status": "probe", "cite": ["w5"]},
      {"id": "fs-fdg", "name": "State SME guarantee on the Sabatini line", "type": "guarantee_debt", "terms": "Up to 80% of the loan: the State takes most of the loss, so the rate drops", "status": "probe", "cite": ["w5"]},
      {"id": "fs-loan", "name": "Bulk fleet line from an Italian lessor or bank, GmbH guarantee", "type": "loan", "amount": 18500000, "amount_max": 26000000, "terms": "Carries the rest of the robots; dear unless the lender carries public backing", "status": "planned", "cite": ["judgement"]},
      {"id": "fs-lom", "name": "Lombardy top-up guarantee", "type": "guarantee_debt", "terms": "Tops up State cover, combined at most 80% of the loan", "status": "probe", "cite": ["w3"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "cfo", "label": "CFO: margins, 25%+ shareholders, how the German fleet is financed", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "owner-dec", "label": "Decide: the Srl owns the Italian fleet, the GmbH guarantees", "start": 0.5, "end": 1, "owner": "client", "status": "planned", "depends_on": ["cfo"], "cite": ["judgement"]},
        {"id": "no-transfer", "label": "Do not form the Srl by transferring a business branch", "start": 0, "end": 1, "owner": "client", "status": "blocked", "cite": ["w4"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-lom", "label": "Lombardy guarantee call published (due within 120 days of 19 Oct 2026)", "start": "2027-02-16", "milestone": true, "owner": "us", "status": "planned", "cite": ["w3"]},
        {"id": "w-sab", "label": "Forthcoming interministerial decree updating Nuova Sabatini rules", "start": 2, "milestone": true, "owner": "us", "status": "planned", "cite": ["w5"]},
        {"id": "w-fdg", "label": "State SME guarantee fund 2027 reform: cover percentages", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "srl-credit", "kind": "flag", "severity": "high", "title": "A new Srl has no credit history for a EUR 22.5m exposure", "fix": "GmbH guarantees the Srl's lines.", "cite": ["judgement"]},
    {"id": "sab-cap", "kind": "flag", "severity": "medium", "title": "Sabatini loans run EUR 20k-4m, up to 5 years: a slice of EUR 30m", "fix": "Use for the first robots; build the bulk line alongside.", "cite": ["w5"]}
  ]
}
```

Sources:
- [w5] [MIMIT, Nuova Sabatini](https://www.mimit.gov.it/it/incentivi/agevolazioni-per-gli-investimenti-delle-pmi-in-beni-strumentali-nuova-sabatini), retrieved 2026-12-10. It says the loan is "di importo compreso tra 20.000 euro e 4 milioni di euro", is "di durata non superiore a 5 anni", and can be covered by the Fund up to 80%.
- [w2], [w3], [w4] as before.

## Turn 6: the founder (pushback, script)

> 106 sounds like a year of paperwork with the Bank of Italy. Can't we just register as a startup innovativa and use that?

## Turn 6: Wincent

They don't replace each other, and you probably need neither for lending.

**Art. 106 permits lending.** It's for a company that lends to the public [c18], and the licensed company may do nothing else [c21]. Your Italian company owns the robots and rents them out, so it borrows rather than lends (judgement). You'd need the licence only if the Italian company financed customers' purchases at the end of the contract. That's Regina's question once your CFO has the contract terms. I haven't checked how long the Bank of Italy process takes (unverified). The cleanest fix is to set up the contracts so you never need the licence.

**Startup innovativa opens support, not lending.** It gives priority at the State guarantee fund [c3] and Lombardy cover of up to 100% for start-ups [w3]. It never gives permission to lend.

**Who can hold it:** not the GmbH, which is over 60 months old [c14]. The new Italian company can, if it passes one innovation test and isn't created by transferring part of your business [w4]. Once its yearly production value passes EUR 5m, the status ends [w4]. That's around year two or three at your volumes (judgement).

The plan stands: the Italian company owns the robots, financed through Sabatini plus the State guarantee. Startup innovativa is a bonus if the company qualifies.

**Will the Italian company own registered software, or will two thirds of its staff hold a master's degree?** That decides it.

```mandate-board
{
  "title": "Robots-as-a-service into Italy: financing a EUR 30m fleet",
  "stage": "prioritise",
  "routes": {
    "levels": [
      {"id": "it", "level": "national", "label": "Italy", "country": "IT", "doors": [
        {"id": "a106", "name": "Art. 106 lending licence", "institution": "Bank of Italy", "status": "park", "why": "Permission to lend, not support; needed only if the Srl finances customer purchases. Avoid by contract design; Regina checks.", "cite": ["c18", "c21", "judgement"]},
        {"id": "si-srl", "name": "Start-up innovativa for the new Srl", "institution": "Business register, special section", "status": "probe", "why": "Support only (guarantee priority, Lombardy start-up cover); one innovation test; ends above EUR 5m production value.", "cite": ["c3", "w3", "w4"]},
        {"id": "si-gmbh", "name": "Start-up innovativa for the GmbH", "institution": "Business register", "status": "shut", "why": "Over 60 months old.", "cite": ["c14"]}
      ]}
    ]
  },
  "process_maps": [
    {
      "id": "si-registration",
      "title": "How the Srl would get start-up innovativa status",
      "explains": "A self-certified filing with the business register; benefits follow registration.",
      "kind": "status_registration",
      "illustrative": false,
      "actors": [
        {"id": "srl", "name": "Your Milan Srl", "side": "market"},
        {"id": "cciaa", "name": "Chamber of Commerce, business register special section", "side": "public-capital"}
      ],
      "steps": [
        {"id": "form", "label": "Form the Srl as a new company", "kind": "step", "actor": "srl", "cite": ["w4"], "gates": [{"label": "Not formed by merger, split or transfer of a business branch", "cite": ["w4"]}, {"label": "SME under the EU definition (group counted)", "cite": ["w4", "c32"]}]},
        {"id": "object", "label": "Set an innovative, high-tech object", "kind": "document", "actor": "srl", "cite": ["w4"], "gates": [{"label": "Exclusive or prevalent object: innovative high-tech products or services", "cite": ["w4"]}, {"label": "One of: R&D at least 15%, qualified staff, owned registered software or patent", "cite": ["w4"]}]},
        {"id": "file", "label": "Self-certify and register in the special section", "kind": "document", "actor": "cciaa", "cite": ["c17", "unverified"], "gates": [{"label": "Entry in the special section is required for every benefit", "cite": ["c10"]}]},
        {"id": "keep", "label": "Keep the status", "kind": "step", "actor": "srl", "cite": ["w4"], "gates": [{"label": "No profit distribution", "cite": ["w4"]}, {"label": "Production value at most EUR 5m from year two", "cite": ["w4"]}]}
      ],
      "flow": [{"from": "form", "to": "object"}, {"from": "object", "to": "file"}, {"from": "file", "to": "keep"}],
      "leverage": [
        {"id": "sw", "at": "object", "kind": "door_opener", "label": "Registered software owned by the Srl", "why": "The quickest innovation test for a deployment company.", "how": "Decide which software the Srl owns versus licenses from the GmbH.", "side": "market", "cite": ["w4", "judgement"]},
        {"id": "cap", "at": "keep", "kind": "blocker", "label": "EUR 5m production value cap", "why": "Fleet fees reach it around year two or three.", "how": "Treat as a bonus window, not the plan.", "side": "market", "cite": ["w4", "judgement"]}
      ],
      "cite": ["w4", "c17"]
    }
  ],
  "risks_flags": [
    {"id": "contract-qual", "kind": "flag", "severity": "medium", "title": "End-of-term purchase option could make the Srl a lender", "fix": "CFO sends contract terms; Regina checks whether the structure avoids reserved lending.", "cite": ["c18", "judgement"]}
  ]
}
```

## Turn 7: the founder (narrow, script)

> Which regions should we go for? Our sales lead wants all of the north plus Rome.

## Turn 7: Wincent

Two maps: one for selling, one for public money. Your sales lead can sell anywhere. Public money follows where the Italian company has a site, and where the region's own strategy names your activity.

**Where the public money is:**
- **Lombardy (lead).** Your Milan company opens its guarantee top-up, which is for firms based there [w3]. Its innovation strategy names advanced manufacturing [c23].
- **Emilia-Romagna (second).** Your first customers are there, and its strategy names mechatronics [c25]. Whether its regional money needs a local site is the next thing I research (unverified). I won't assume Lombardy's rule applies there.
- **Piedmont, Veneto, Tuscany.** Their strategies name manufacturing too [c22][c24][c26]. Sell there; look at their money once you have customers.
- **Rome (Lazio).** Lazio's strategy lists security, aerospace and life sciences, not manufacturing [c27]. It's a weak case for public money (judgement). Sell there if the deals come, but don't build funding around it.

**What you didn't ask:** each Sabatini application belongs to one Italian local site, where its robots must be located [w2]. Robots spread across five regions make that harder. A service site per region might help, but that's unverified, so I'll test it with a bank that has joined Sabatini.

**Will you put service technicians in Emilia-Romagna, at a registered local site?** If yes, it becomes a second funding base. If not, Lombardy carries the plan.

```mandate-board
{
  "title": "Robots-as-a-service into Italy: financing a EUR 30m fleet",
  "stage": "prioritise",
  "routes": {
    "levels": [
      {"id": "lom", "level": "regional", "label": "Lombardia", "country": "IT", "doors": [
        {"id": "fdg-lom", "name": "Fondo di Garanzia Lombardia (top-up on the State guarantee)", "institution": "Regione Lombardia, managed by Finlombarda", "via": "a confidi", "status": "probe", "why": "Lead region: Srl seat in Milan; S3 names advanced manufacturing; call due by mid-February 2027.", "cite": ["w3", "c23"]}
      ]},
      {"id": "er", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [
        {"id": "er-doors", "name": "Regional programmes (meccatronica S3 priority)", "institution": "Regione Emilia-Romagna", "status": "probe", "why": "Second region: first customers; S3 fit. Whether a local unit is needed is to research.", "cite": ["c25", "unverified"]}
      ]},
      {"id": "pie", "level": "regional", "label": "Piemonte", "country": "IT", "doors": [
        {"id": "pie-doors", "name": "Regional programmes (Manifattura avanzata S3)", "institution": "Regione Piemonte", "status": "park", "why": "Strategy fits; work it once customers are there.", "cite": ["c22", "judgement"]}
      ]},
      {"id": "ven", "level": "regional", "label": "Veneto", "country": "IT", "doors": [
        {"id": "ven-doors", "name": "Regional programmes (Smart Manufacturing S3)", "institution": "Regione Veneto", "status": "park", "why": "Strategy fits; work it once customers are there.", "cite": ["c24", "judgement"]}
      ]},
      {"id": "tos", "level": "regional", "label": "Toscana", "country": "IT", "doors": [
        {"id": "tos-doors", "name": "Regional programmes (Impresa intelligente e sostenibile S3)", "institution": "Regione Toscana", "status": "park", "why": "Strategy fits; later.", "cite": ["c26", "judgement"]}
      ]},
      {"id": "laz", "level": "regional", "label": "Lazio (Rome)", "country": "IT", "doors": [
        {"id": "laz-doors", "name": "Regional programmes", "institution": "Regione Lazio", "status": "park", "why": "S3 lists security, aerospace, life sciences, not manufacturing: weak funding case. Sales only.", "cite": ["c27", "judgement"]}
      ]}
    ]
  },
  "hierarchies": [
    {
      "id": "regions",
      "title": "Where sales go vs where public money goes",
      "explains": "Sell across the north; anchor funding where the Srl has a site and the region's strategy names manufacturing.",
      "nodes": [
        {"id": "srl", "label": "Milan Srl (seat)", "kind": "institution", "cite": ["judgement"]},
        {"id": "r-lom", "label": "Lombardia: funding base", "kind": "regional_body", "parent": "srl", "status": "open", "note": "Seat requirement met by the Milan Srl.", "cite": ["w3", "c23"]},
        {"id": "r-er", "label": "Emilia-Romagna: second base if a local unit", "kind": "regional_body", "parent": "srl", "status": "probe", "note": "First customers; meccatronica priority.", "cite": ["c25", "unverified"]},
        {"id": "r-pvt", "label": "Piemonte, Veneto, Toscana: sales first", "kind": "regional_body", "parent": "srl", "status": "park", "cite": ["c22", "c24", "c26"]},
        {"id": "r-laz", "label": "Lazio: sales only", "kind": "regional_body", "parent": "srl", "status": "park", "note": "No manufacturing priority in its S3.", "cite": ["c27"]}
      ],
      "cite": ["c22", "c23", "c24", "c25", "c26", "c27", "w3"]
    }
  ],
  "risks_flags": [
    {"id": "sab-site", "kind": "flag", "severity": "medium", "title": "Each Sabatini programme ties its robots to one Italian local unit", "fix": "Test with a convention bank how robots across regions fit; consider a service unit per region.", "cite": ["w2", "unverified"]}
  ]
}
```

## Turn 8: the founder (fact_change, script)

> Change of plan: we may buy a small integrator in Brescia, 15 staff, instead of setting up a new Srl. What changes?

## Turn 8: Wincent

The money plan mostly survives. Brescia is in Lombardy, so the Lombardy base holds: the regional top-up needs a seat in Lombardy [w3]. Three things change.

**1. Startup innovativa probably closes.** An existing integrator qualifies only if it is 60 months old or less [c14] and has an innovative, high-tech purpose rather than mainly consulting [w4]. Most integrators fail one of those (judgement). PMI innovativa becomes the status to test: audited accounts plus two of three innovation tests [w1].

**2. You gain a bank and a track record.** An existing company has accounts and a house bank, which is a better borrower than a blank new company (judgement). That bank may already hold the State guarantee and Sabatini relationships, which makes it your first call. It still can't carry EUR 22.5m alone, so the GmbH guarantee stays (judgement).

**3. The business must cover renting out equipment.** Sabatini's rental rule is for companies that rent out equipment as a main or secondary activity [w2]. An integrator may need that added to its registered activities (unverified).

**Not to do yet:** don't sign until due diligence has listed the target's existing public aid. Selling or moving robots bought with earlier subsidies can claw that aid back (unverified, to check in the target's files).

**How old is the integrator, which bank does it use, and does it have any Sabatini loans or State guarantees running?**

```mandate-board
{
  "title": "Robots-as-a-service into Italy: financing a EUR 30m fleet",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "If you buy the Brescia integrator, it owns the Italian robots and borrows locally, with the GmbH guaranteeing its lines.",
      "Its house bank is the first call: Sabatini loan or lease plus State guarantee cover up to 80%.",
      "Lombardy stays the funding base; test PMI innovativa for the target; start-up innovativa likely closes.",
      "Due diligence on the target's existing public aid before signing."
    ],
    "confidence": "medium",
    "confidence_why": "Depends on the target's age, bank, activity code and existing aid.",
    "open_question": "Integrator's age, house bank and running public aid?",
    "cite": ["w1", "w2", "w3", "w5", "c14", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "it", "level": "national", "label": "Italy", "country": "IT", "doors": [
        {"id": "si-srl", "name": "Start-up innovativa for the Italian entity", "institution": "Business register, special section", "status": "probe", "why": "New Srl: possible. Acquired integrator: only if at most 60 months old with an innovative high-tech object; likely closes.", "cite": ["c14", "w4", "judgement"]},
        {"id": "pmi", "name": "PMI innovativa for the integrator", "institution": "Business register, special section", "status": "probe", "why": "Audited accounts plus 2 of 3 innovation tests; Italian seat met.", "cite": ["c30", "w1"]},
        {"id": "sabatini", "name": "Nuova Sabatini", "institution": "MIMIT", "via": "the integrator's bank if it has joined the convention", "status": "open", "why": "Rental companies may buy rental equipment; integrator may need rental in its registered activity.", "conditions": ["SME", "Italian local unit", "Robots booked as fixed assets", "Rental as primary or secondary activity"], "cite": ["w2", "w5", "unverified"]},
        {"id": "target-bank", "name": "The integrator's house bank", "institution": "To identify", "via": "existing relationship", "status": "probe", "why": "First call for Sabatini and the State guarantee request.", "cite": ["c4", "c6", "judgement"]}
      ]},
      {"id": "lom", "level": "regional", "label": "Lombardia", "country": "IT", "doors": [
        {"id": "fdg-lom", "name": "Fondo di Garanzia Lombardia (top-up on the State guarantee)", "institution": "Regione Lombardia, managed by Finlombarda", "via": "a confidi", "status": "probe", "why": "Brescia seat keeps the Lombardy base; start-up extras only for firms under 5 years.", "cite": ["w3"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "tbank", "name": "The integrator's house bank", "side": "market", "country": "IT", "units": [{"id": "tbank-u", "name": "Corporate relationship desk", "roles": [{"id": "tbank-p1", "role": "Relationship manager for the integrator", "priority": "P1", "reach": "Through the integrator's management, after signing an NDA", "status": "to_approach", "cite": ["judgement"]}, {"id": "tbank-p2", "role": "The bank's subsidised-lending (Sabatini / guarantee fund) desk", "priority": "P2", "reach": "Forwarded by the relationship manager", "status": "to_approach", "cite": ["judgement"]}]}]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "dd-aid", "label": "Due diligence: target's age, bank, activity code, running Sabatini/guarantee aid", "start": 0, "end": 1, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "no-sign", "label": "Do not sign the acquisition before the aid check", "start": 0, "end": 1, "owner": "client", "status": "blocked", "depends_on": ["dd-aid"], "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "aid-clawback", "kind": "flag", "severity": "medium", "title": "Target's existing subsidised assets may carry retention obligations", "fix": "List all aid in due diligence; confirm rules before moving or selling those assets.", "cite": ["unverified"]},
    {"id": "activity-code", "kind": "flag", "severity": "medium", "title": "Integrator may not have rental as a registered activity", "fix": "Add rental to its activity before the Sabatini filing.", "cite": ["w2", "unverified"]}
  ]
}
```

## Turn 9: the founder (brief, script)

> We are running out of time on our side. Can you write up what we have as a brief now?

## Turn 9: Wincent

# Brief: renting robots as a service in Italy, and how to finance a EUR 30m fleet

*Wincent, Mandate, 10 December 2026*

**The answer.** Your Italian company should own the Italian robots and borrow locally, with the GmbH guaranteeing its loans. That company is the Brescia integrator if you buy it, otherwise a new Milan company. Start with Nuova Sabatini: up to EUR 4m, with an interest subsidy and State guarantee cover of up to 80% [w5]. You don't need Art. 106 if the contracts are set up right (judgement), and the GmbH is too old for startup innovativa [c14].

**Your next three moves**
1. **This week:** the CFO confirms margins, any shareholder above 25%, how the German fleet is financed, and the end-of-term contract terms. The terms go to Regina, our regulatory specialist.
2. **Before signing for Brescia:** due diligence on the integrator's age, house bank, registered activities, and any public aid it already has running.
3. **Within a month:** meet that bank, or a Milan bank or leasing company that has joined Sabatini. Test whether robots placed at customer sites qualify, and size the larger loan.

**Who to talk to** (by role; names not pulled this session)

| Route | Body and unit | Person | Why this level |
|---|---|---|---|
| Italy: Sabatini + State guarantee | Integrator's house bank > subsidised-lending desk | Relationship manager (P1), subsidised-lending desk (P2) | The bank files both requests [w5][c4] |
| Italy: a ruling on Sabatini | Industry ministry (MIMIT) > unit running Sabatini | Head of unit | Only if the bank can't answer |
| Lombardy: guarantee top-up | Regione Lombardia > Finlombarda, through a loan-guarantee cooperative (confidi) | Head of the guarantee line | Lombardy seat qualifies; call due mid-February 2027 [w3] |
| Germany: Munich GmbH | Your leasing partner or bank | CFO's contact | Backs the parent guarantee (judgement) |

Emilia-Romagna, the other regions and the EU level are parked; the reasons are in Detail.

**What to expect on the lead route**
- Steps: you apply through the bank, the bank asks for the guarantee, and you claim the subsidy once the robots are paid for [w5].
- Time: a few weeks for the credit decision (judgement).
- Odds: good for the first EUR 4m if robots at customer sites qualify (judgement).

**What we need you to decide**
1. **Integrator or new company?** Both work. The integrator brings a bank and a track record. A new company keeps startup innovativa possible (judgement).
2. **Should the GmbH guarantee the Italian company's loans?** We recommend yes.
3. **Write the end-of-term option so the Italian company never lends?** We recommend yes, with Regina's review.

## Detail

*I couldn't pull named contacts from the official org charts this session, so all contacts are by role.*

**The options weighed**
- **Lead: Sabatini plus the State guarantee.** Rental companies can buy rental equipment with Sabatini if it's booked as fixed assets [w2]. Loans run from EUR 20k to EUR 4m over at most 5 years, with a 3.575% notional subsidy for Industry 4.0 goods [w5].
- **Second: a larger loan of about EUR 16-24m from an Italian bank or leasing company, guaranteed by the GmbH** (judgement). The State guarantee is capped at EUR 5m guaranteed per company and covers 80% on investment loans [w6]. That covers loans of about EUR 6.25m (judgement).
- **Complement: the Lombardy top-up.** State plus regional cover can reach at most 80% of the loan [w3].
- **Probe: startup innovativa for a new Italian company.** It needs one innovation test, the company can't be created by transferring part of your business, and production value must stay at or under EUR 5m from year two [w4]. It closes for the integrator unless that company is 60 months old or less [c14].
- **Probe: PMI innovativa for the integrator.** It needs audited accounts and two of three innovation tests [w1], and gives your investors 30% tax relief [c29].
- **Parked: Art. 106.** It's a licence to lend, held by a finance-only company [c18][c21].
- **Parked: customers financing the robots.** It moves your cost onto them (judgement).
- **Parked: EU guarantees through Italian lenders.** I haven't researched which lenders hold them (unverified).
- **Regions:** Lombardy's innovation strategy names advanced manufacturing [c23]. Emilia-Romagna's names mechatronics [c25] but needs a decision on a local site (unverified). Piedmont, Veneto and Tuscany fit [c22][c24][c26] and come later. Lazio's strategy has no manufacturing priority [c27], so Rome is for sales only.
- **Germany:** the GmbH provides the parent guarantee. I haven't checked whether German promotional banks back robots placed in Italy (unverified).

**What not to do yet**
- Don't sign the acquisition before checking its existing public aid (unverified clawback risk).
- Don't create a new company by transferring part of your business to it [w4].
- Don't apply to the Bank of Italy.

**Risks**
- The end-of-term option goes to Regina.
- The SME test depends on shareholdings, which the CFO confirms.
- Sabatini ties all of a programme's robots to one local site [w2], which may not fit robots at customer sites.
- The integrator may need renting out equipment added to its registered activities [w2].

**Watchlist**
- Lombardy guarantee call [w3].
- The decree updating Sabatini [w5].
- State guarantee cover moving to percentages by risk class (unverified).

**Precedents.** None found this session: I couldn't run the search.

**Sources**
- [c3][c4][c6] State SME guarantee fund operating rules, 2023.
- [c14][c17] DL 179/2012 art. 25; [c11][c29] DL 179/2012 art. 29 and DL 3/2015 art. 4.
- [c18][c21] TUB arts. 106-107; [c22]-[c27] the regions' innovation strategies; [c28] DL 69/2013 art. 2; [c30] DL 3/2015 art. 4.
- [w1] [DL 3/2015 art. 4](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2015-01-24;3~art4).
- [w2] [MIMIT Sabatini FAQ](https://www.mimit.gov.it/it/assistenza/domande-frequenti/beni-strumentali-nuova-sabatini-domande-frequenti-faq).
- [w3] [Fondo di Garanzia Lombardia](https://www.regione.lombardia.it/attivita-produttive-imprese/sostegno-alle-imprese/fondo-di-garanzia-lombardia--misura-per-sostenere-l-accesso-al-credito-delle-imprese-e-dei-lavoratori-autonomi-lombardi).
- [w4] [DL 179/2012 art. 25](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2012-10-18;179~art25).
- [w5] [MIMIT Nuova Sabatini](https://www.mimit.gov.it/it/incentivi/agevolazioni-per-gli-investimenti-delle-pmi-in-beni-strumentali-nuova-sabatini).
- [w6] [Assolombarda, Fondo di Garanzia 2026](https://www.assolombarda.it/servizi/credito-e-mercati-finanziari/informazioni/decreto-liquidita-guida-operativa-per-finanziamenti-oltre-a-25-000-euro-garantiti-dal-fondo-di-garanzia).

All [w] sources were retrieved on 2026-12-10.

```mandate-board
{
  "title": "Robots-as-a-service into Italy: financing a EUR 30m fleet",
  "stage": "write_up",
  "answer": {
    "lines": [
      "The Italian entity (Brescia integrator or new Milan Srl) owns the Italian robots and borrows locally; the GmbH guarantees.",
      "First slice: Nuova Sabatini up to EUR 4m with State guarantee cover up to 80%.",
      "Bulk: a EUR 16-24m line from an Italian bank or lessor; Lombardy top-up as a complement.",
      "Art. 106 avoided by contract design; startup innovativa only for a new Srl, as a bonus."
    ],
    "confidence": "medium",
    "confidence_why": "Sabatini rental eligibility and caps cited; customer-site placement, the bulk line and the target's facts still open.",
    "open_question": "Integrator or new Srl, and will the GmbH guarantee?",
    "cite": ["w2", "w5", "w6", "w3", "c14", "c18", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "investeu", "name": "EU-backed guarantees held by Italian banks and lessors", "institution": "EIF (InvestEU)", "via": "your Italian bank or lessor", "status": "park", "why": "Possible home for the bulk line; which Italian lenders hold it not researched.", "cite": ["unverified"]}
      ]},
      {"id": "it", "level": "national", "label": "Italy", "country": "IT", "doors": [
        {"id": "sabatini", "name": "Nuova Sabatini", "institution": "MIMIT", "via": "convention bank or leasing company", "status": "open", "why": "Rental equipment eligible if booked as fixed assets; EUR 20k-4m, up to 5 years.", "conditions": ["SME", "Italian local unit", "Robots booked as fixed assets", "Rental as primary or secondary activity", "Customer-site placement to confirm"], "cite": ["c28", "w2", "w5"]},
        {"id": "fdg", "name": "State SME guarantee fund on the fleet loans", "institution": "Fondo di Garanzia per le PMI", "via": "your Italian lender requests it", "status": "open", "why": "80% on investment loans; EUR 5m guaranteed per company; Sabatini operations get priority.", "cite": ["c3", "c4", "c6", "w5", "w6"]},
        {"id": "target-bank", "name": "The integrator's house bank", "institution": "To identify in due diligence", "via": "existing relationship", "status": "probe", "why": "First call for Sabatini and the guarantee request.", "cite": ["judgement"]},
        {"id": "si-srl", "name": "Start-up innovativa for the Italian entity", "institution": "Business register, special section", "status": "probe", "why": "New Srl: possible, short window (EUR 5m production cap). Integrator: only if at most 60 months old.", "cite": ["c14", "w4"]},
        {"id": "pmi", "name": "PMI innovativa for the integrator", "institution": "Business register, special section", "status": "probe", "why": "Audited accounts plus 2 of 3 innovation tests; 30% investor relief.", "cite": ["c30", "w1", "c29"]},
        {"id": "si-gmbh", "name": "Start-up innovativa for the GmbH", "institution": "Business register", "status": "shut", "why": "Over 60 months old.", "cite": ["c14"]},
        {"id": "a106", "name": "Art. 106 lending licence", "institution": "Bank of Italy", "status": "park", "why": "A lender's licence, finance-only company; avoid by contract design.", "cite": ["c18", "c21", "judgement"]}
      ]},
      {"id": "lom", "level": "regional", "label": "Lombardia", "country": "IT", "doors": [
        {"id": "fdg-lom", "name": "Fondo di Garanzia Lombardia (top-up on the State guarantee)", "institution": "Regione Lombardia, managed by Finlombarda", "via": "a confidi", "status": "probe", "why": "Seat in Lombardy (Brescia or Milan); combined cover at most 80%; call due by mid-February 2027.", "cite": ["w3", "c23"]}
      ]},
      {"id": "er", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [
        {"id": "er-doors", "name": "Regional programmes (meccatronica S3 priority)", "institution": "Regione Emilia-Romagna", "status": "park", "why": "First customers and S3 fit; needs a local-unit decision, rules not researched.", "cite": ["c25", "unverified"]}
      ]},
      {"id": "pie", "level": "regional", "label": "Piemonte", "country": "IT", "doors": [
        {"id": "pie-doors", "name": "Regional programmes (Manifattura avanzata S3)", "institution": "Regione Piemonte", "status": "park", "why": "Strategy fits; sales first.", "cite": ["c22", "judgement"]}
      ]},
      {"id": "ven", "level": "regional", "label": "Veneto", "country": "IT", "doors": [
        {"id": "ven-doors", "name": "Regional programmes (Smart Manufacturing S3)", "institution": "Regione Veneto", "status": "park", "why": "Strategy fits; sales first.", "cite": ["c24", "judgement"]}
      ]},
      {"id": "tos", "level": "regional", "label": "Toscana", "country": "IT", "doors": [
        {"id": "tos-doors", "name": "Regional programmes (Impresa intelligente e sostenibile S3)", "institution": "Regione Toscana", "status": "park", "why": "Strategy fits; later.", "cite": ["c26", "judgement"]}
      ]},
      {"id": "laz", "level": "regional", "label": "Lazio (Rome)", "country": "IT", "doors": [
        {"id": "laz-doors", "name": "Regional programmes", "institution": "Regione Lazio", "status": "park", "why": "No manufacturing priority in its S3; sales only.", "cite": ["c27", "judgement"]}
      ]},
      {"id": "de", "level": "national", "label": "Germany (Munich GmbH)", "country": "DE", "doors": [
        {"id": "de-bank", "name": "Parent guarantee from the GmbH", "institution": "GmbH, its leasing partner or bank", "status": "open", "why": "Backs the Italian entity's lines; German promotional cover for Italian assets not researched.", "cite": ["judgement", "unverified"]}
      ]},
      {"id": "cust", "level": "customer", "label": "Customer-side", "doors": [
        {"id": "cust-fin", "name": "Customers finance the robots", "institution": "Customers' lessors", "status": "park", "why": "Moves your cost to the customer.", "cite": ["judgement"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "tbank", "name": "The integrator's house bank (or a Milan Sabatini convention bank/lessor)", "side": "market", "country": "IT", "units": [{"id": "tbank-u", "name": "Corporate relationship desk", "roles": [{"id": "tbank-p1", "role": "Relationship manager for the Italian entity", "priority": "P1", "reach": "Through the integrator's management after NDA", "status": "to_approach", "cite": ["judgement"]}, {"id": "tbank-p2", "role": "Subsidised-lending (Sabatini / guarantee fund) desk", "priority": "P2", "reach": "Forwarded by the relationship manager", "status": "to_approach", "cite": ["judgement"]}]}]},
      {"id": "mimit", "name": "MIMIT (Nuova Sabatini)", "side": "public-capital", "country": "IT", "units": [{"id": "mimit-u", "name": "Unit running Nuova Sabatini", "roles": [{"id": "mimit-p1", "role": "Head of the unit (by function; holder not pulled)", "priority": "P1", "reach": "Only for a ruling the bank cannot give", "status": "to_approach", "cite": ["unverified"]}, {"id": "mimit-p2", "role": "The measure's helpdesk", "priority": "P2", "reach": "Official contact on the measure's page", "status": "to_approach", "cite": ["unverified"]}]}]},
      {"id": "finlom", "name": "Finlombarda (manager of Fondo di Garanzia Lombardia)", "side": "public-capital", "country": "IT", "units": [{"id": "finlom-u", "name": "Guarantee line team", "roles": [{"id": "finlom-p1", "role": "Head of the guarantee line (by function)", "priority": "P1", "reach": "Through a convened confidi", "status": "to_approach", "cite": ["w3", "unverified"]}, {"id": "lom-p2", "role": "Regione Lombardia, economic development DG, credit unit (political side)", "priority": "P2", "reach": "To identify", "status": "to_approach", "cite": ["unverified"]}]}]},
      {"id": "gmbh", "name": "Your GmbH and its German financier", "side": "market", "country": "DE", "units": [{"id": "gmbh-u", "name": "Finance", "roles": [{"id": "cfo", "role": "CFO", "priority": "P1", "reach": "Internal", "status": "engaged", "cite": ["judgement"]}, {"id": "lp", "role": "German leasing partner or bank contact", "priority": "P2", "reach": "CFO's existing contact", "status": "to_approach", "cite": ["judgement"]}]}]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 30000000, "label": "Robots for Italy over three years (stated); about 22.5m still carried at year three (illustrative, 4-year contracts)"},
    "instruments": [
      {"id": "fs-sab", "name": "Nuova Sabatini loan or lease, with contribution", "type": "loan", "amount": 4000000, "terms": "First robots; cheapest: notional 3.575% interest subsidy for Industry 4.0, up to 5 years", "status": "probe", "cite": ["w5"]},
      {"id": "fs-fdg", "name": "State SME guarantee", "type": "guarantee_debt", "terms": "80% on investment loans, max EUR 5m guaranteed per company (loans of about EUR 6.25m): the State takes most of the loss, so the rate drops", "status": "probe", "cite": ["w6", "judgement"]},
      {"id": "fs-loan", "name": "Bulk fleet line from an Italian bank or lessor, GmbH guarantee", "type": "loan", "amount": 16000000, "amount_max": 24000000, "terms": "Carries the rest of the robots; dearer, priced on the GmbH's credit", "status": "planned", "cite": ["judgement"]},
      {"id": "fs-lom", "name": "Lombardy top-up guarantee", "type": "guarantee_debt", "terms": "Tops up State cover, combined at most 80% of the loan", "status": "probe", "cite": ["w3"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "cfo", "label": "CFO: margins, 25%+ shareholders, German fleet financing, end-of-term terms", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "regina", "label": "Regina reviews the end-of-term option", "start": 0.25, "end": 1, "owner": "us", "status": "planned", "depends_on": ["cfo"], "cite": ["c18"]},
        {"id": "dd-aid", "label": "Due diligence: integrator's age, bank, activity code, running aid", "start": 0, "end": 1, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "no-sign", "label": "Do not sign the acquisition before the aid check", "start": 0, "end": 1, "owner": "client", "status": "blocked", "depends_on": ["dd-aid"], "cite": ["unverified"]},
        {"id": "no-transfer", "label": "If a new Srl: do not form it by transferring a business branch", "start": 0, "end": 1, "owner": "client", "status": "blocked", "cite": ["w4"]}
      ]},
      {"id": "quarter", "label": "This quarter", "steps": [
        {"id": "bank-mtg", "label": "Meet the house bank: Sabatini placement test, size the bulk line", "start": 1, "end": 2, "owner": "client", "status": "planned", "depends_on": ["dd-aid"], "cite": ["w5", "judgement"]},
        {"id": "sab-file", "label": "First Sabatini request with the loan application", "start": 2, "end": 3, "owner": "client", "status": "planned", "depends_on": ["bank-mtg"], "cite": ["w5"]},
        {"id": "lom-file", "label": "Lombardy top-up via a confidi, once the call opens", "start": 3, "end": 4, "owner": "client", "status": "planned", "depends_on": ["sab-file"], "cite": ["w3"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-lom", "label": "Lombardy guarantee call published (due within 120 days of 19 Oct 2026)", "start": "2027-02-16", "milestone": true, "owner": "us", "status": "planned", "cite": ["w3"]},
        {"id": "w-sab", "label": "Interministerial decree updating Nuova Sabatini rules", "start": 2, "milestone": true, "owner": "us", "status": "planned", "cite": ["w5"]},
        {"id": "w-fdg", "label": "State guarantee fund: cover by risk class, EUR 5m cap confirmation", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-er", "label": "Emilia-Romagna: regional rules once a local unit is decided", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  },
  "process_maps": [
    {
      "id": "sabatini-flow",
      "title": "How the lead route works: Nuova Sabatini with the State guarantee",
      "explains": "You apply through the bank or lessor; the guarantee rides on the loan; the subsidy is claimed after the robots are paid.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "it-ent", "name": "Your Italian entity", "side": "market"},
        {"id": "bank", "name": "Convention bank or leasing company", "side": "market"},
        {"id": "fdg", "name": "State SME guarantee fund", "side": "public-capital"},
        {"id": "mimit", "name": "MIMIT", "side": "public-capital"}
      ],
      "steps": [
        {"id": "apply", "label": "Loan request plus Sabatini application to the bank", "kind": "document", "actor": "it-ent", "cite": ["w5"], "gates": [{"label": "SME under the EU definition", "cite": ["c28"]}, {"label": "Robots for one Italian local unit", "cite": ["w2"]}, {"label": "Booked as fixed assets (B.II.2 / B.II.3)", "cite": ["w2"]}, {"label": "Rental in the registered activity", "cite": ["w2"]}]},
        {"id": "credit", "label": "Bank decides the loan (EUR 20k-4m, up to 5 years)", "kind": "decision", "actor": "bank", "timing": "weeks (judgement)", "cite": ["w5"], "gates": [{"label": "Creditworthy; GmbH guarantee likely", "cite": ["judgement"]}]},
        {"id": "guar", "label": "Bank requests the State guarantee (up to 80%)", "kind": "step", "actor": "fdg", "cite": ["w5", "c4", "c6"], "gates": [{"label": "Within EUR 5m guaranteed per company", "cite": ["w6"]}]},
        {"id": "buy", "label": "Buy and pay for the robots", "kind": "step", "actor": "it-ent", "cite": ["w5"]},
        {"id": "claim", "label": "File the subsidy claim after full payment", "kind": "document", "actor": "mimit", "cite": ["w5"]}
      ],
      "flow": [{"from": "apply", "to": "credit"}, {"from": "credit", "to": "guar"}, {"from": "guar", "to": "buy"}, {"from": "buy", "to": "claim"}],
      "leverage": [
        {"id": "lv-bank", "at": "bank", "kind": "door_opener", "label": "The integrator's existing bank", "why": "Knows the company; may already run Sabatini and guarantee files.", "how": "Relationship manager, then the subsidised-lending desk.", "side": "market", "cite": ["judgement"]},
        {"id": "lv-site", "at": "apply", "kind": "blocker", "label": "Robots sit at customer sites", "why": "Each programme ties goods to one local unit.", "how": "Bank tests it first; ministry ruling only if needed.", "side": "public-capital", "cite": ["w2", "unverified"]},
        {"id": "lv-decree", "at": "claim", "kind": "timing_window", "label": "Sabatini rules being updated by decree", "why": "Terms may change before your first filing.", "how": "Watch the ministry's page.", "side": "public-capital", "cite": ["w5"]}
      ],
      "cite": ["w2", "w5", "w6"]
    }
  ],
  "hierarchies": [
    {
      "id": "regions",
      "title": "Where sales go vs where public money goes",
      "explains": "Sell across the north; anchor funding in Lombardy where the entity sits.",
      "nodes": [
        {"id": "srl", "label": "Italian entity (Brescia or Milan)", "kind": "institution", "cite": ["judgement"]},
        {"id": "r-lom", "label": "Lombardia: funding base", "kind": "regional_body", "parent": "srl", "status": "open", "note": "Seat requirement met.", "cite": ["w3", "c23"]},
        {"id": "r-er", "label": "Emilia-Romagna: second base if a local unit", "kind": "regional_body", "parent": "srl", "status": "probe", "cite": ["c25", "unverified"]},
        {"id": "r-pvt", "label": "Piemonte, Veneto, Toscana: sales first", "kind": "regional_body", "parent": "srl", "status": "park", "cite": ["c22", "c24", "c26"]},
        {"id": "r-laz", "label": "Lazio: sales only", "kind": "regional_body", "parent": "srl", "status": "park", "cite": ["c27"]}
      ],
      "cite": ["c22", "c23", "c24", "c25", "c26", "c27", "w3"]
    }
  ],
  "risks_flags": [
    {"id": "contract-qual", "kind": "flag", "severity": "medium", "title": "End-of-term purchase option could make the Italian entity a lender", "fix": "Regina reviews; design so the entity never lends.", "cite": ["c18", "judgement"]},
    {"id": "sme-test", "kind": "flag", "severity": "high", "title": "SME test depends on shareholders and linked companies", "fix": "CFO confirms any 25%+ shareholder.", "cite": ["c32", "unverified"]},
    {"id": "srl-credit", "kind": "flag", "severity": "high", "title": "Italian entity alone cannot carry EUR 22.5m", "fix": "GmbH guarantees its lines.", "cite": ["judgement"]},
    {"id": "sab-site", "kind": "flag", "severity": "medium", "title": "Sabatini ties goods to one local unit; robots sit at customer sites", "fix": "Bank tests it; ministry ruling if needed.", "cite": ["w2", "unverified"]},
    {"id": "activity-code", "kind": "flag", "severity": "medium", "title": "Integrator may lack rental as a registered activity", "fix": "Add it before the Sabatini filing.", "cite": ["w2", "unverified"]},
    {"id": "aid-clawback", "kind": "flag", "severity": "medium", "title": "Target's existing subsidised assets may carry obligations", "fix": "List all aid in due diligence before signing.", "cite": ["unverified"]},
    {"id": "fdg-cap", "kind": "flag", "severity": "medium", "title": "State guarantee capped at EUR 5m per company", "fix": "Bulk line rests on the GmbH guarantee.", "cite": ["w6"]}
  ]
}
```
