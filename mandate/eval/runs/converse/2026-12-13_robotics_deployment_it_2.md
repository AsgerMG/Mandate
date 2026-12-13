# Simulated conversation: robotics_deployment_it

Case: `mandate/eval/scenarios/robotics_deployment_it.yaml`. Brain: Wincent. Playbooks at a20e602d69. 2026-12-13T20:00:27+00:00. 9 turns (script 10/10; stopped: wrapped_up; client agent called 2x).
Leave-one-out case library: 1 entry left out (robotics_status_and_geography).

## Turn 1: the founder (opener, script)

> We're bringing our robots-as-a-service to Italy. Someone said get startup innovativa status, or a 106 licence. Which one?

## Turn 1: Wincent

Not yet. The two aren't alternatives: each answers a different question.

**Start-up innovativa** is a status that lets your company receive support. It needs a capital company at most 60 months old [c14], resident in Italy or in the EU with an Italian site or branch [c15], entered in the business register's special section [c17]. It brings priority review at Italy's SME Guarantee Fund [c3] and 30% income-tax relief for your Italian investors [c11].

**Art. 106** is a licence to lend to the public [c18]. You need it only if you finance customers yourself. It takes a separate Italian company that only lends [c19][c21], with capital set by the Bank of Italy [c20]. It would put your own loans under the State guarantee [c4][c5].

So your contract model decides (judgement). Two questions:

1. **Who owns the robots during the contract, and how does the customer pay?** If you keep ownership and bill a service fee, you aren't lending and probably don't need Art. 106 (judgement). Whether RaaS counts as financing goes to Regina. If customers buy over time or on finance lease, Art. 106 is back in play.
2. **Your legal form, where you're incorporated, when you were founded, and will you set up an Italian company or branch?** That decides whether start-up innovativa is open at all.

Not yet: no Bank of Italy filing. It's months of work for a licence you may not need.

```mandate-board
{
  "title": "Robots-as-a-service into Italy: which status, for what",
  "stage": "qualify",
  "hierarchies": [
    {
      "id": "it-statuses",
      "title": "Two Italian statuses, two different jobs",
      "explains": "Start-up innovativa makes you the supported company; Art. 106 makes you a lender. What each opens in Italy.",
      "nodes": [
        {"id": "it", "label": "Italy, national level", "kind": "institution", "cite": ["judgement"]},
        {"id": "sui", "label": "Start-up innovativa (business register, special section)", "kind": "programme", "parent": "it", "status": "probe", "note": "Capital company, at most 60 months old, resident in Italy or EU with an Italian site or branch.", "cite": ["c14", "c15", "c17"]},
        {"id": "sui-fdg", "label": "SME Guarantee Fund: priority review", "kind": "instrument", "parent": "sui", "status": "probe", "note": "Your bank's loan to you is reviewed first.", "cite": ["c3"]},
        {"id": "sui-tax", "label": "30% investor income-tax relief", "kind": "instrument", "parent": "sui", "status": "probe", "note": "A raise argument for Italian investors, up to five years from registration.", "cite": ["c11", "c12"]},
        {"id": "sui-ss", "label": "Smart&Start Italia (Invitalia)", "kind": "instrument", "parent": "sui", "status": "probe", "note": "Tied to the status; current rules still to confirm.", "cite": ["unverified"]},
        {"id": "a106", "label": "Art. 106 lending licence (Bank of Italy register)", "kind": "programme", "parent": "it", "status": "park", "note": "Only if you finance customers. Separate Italian company, lending only, capital set by the Bank of Italy.", "cite": ["c18", "c19", "c20", "c21"]},
        {"id": "a106-fdg", "label": "SME Guarantee Fund: you as the guaranteed lender", "kind": "instrument", "parent": "a106", "status": "park", "note": "Your own loans to customers under State guarantee, single or as a portfolio.", "cite": ["c4", "c5", "c7", "c8"]},
        {"id": "a106-sab", "label": "Nuova Sabatini as lender", "kind": "instrument", "parent": "a106", "status": "park", "note": "Only if your loans are guaranteed by a bank in the scheme.", "cite": ["c9"]}
      ],
      "cite": ["c3", "c14", "c18"]
    }
  ],
  "risks_flags": [
    {"id": "raas-lending", "kind": "flag", "severity": "medium", "title": "Does a RaaS contract count as lending in Italy?", "fix": "Handed to Regina; answer before any licence decision.", "cite": ["judgement"]},
    {"id": "no-106-yet", "kind": "flag", "severity": "medium", "title": "Do not file with the Bank of Italy yet", "fix": "Settle the contract model first.", "cite": ["c19", "c21", "judgement"]}
  ]
}
```

**Sources**
- [c3][c4][c5] SME Guarantee Fund (Fondo di Garanzia), operating rules 2023 (Disposizioni operative)
- [c7][c8] SME Guarantee Fund, portfolio operating rules (circ. 6/2018), fondidigaranzia.it
- [c9] DL 69/2013 art. 2 (Nuova Sabatini), normattiva.it
- [c11][c12] DL 179/2012 art. 29, normattiva.it
- [c14][c15][c17] DL 179/2012 art. 25, normattiva.it
- [c18] Italian Banking Act (TUB, D.lgs. 385/1993) art. 106, normattiva.it
- [c19][c20][c21] Italian Banking Act (TUB) art. 107, normattiva.it

## Turn 2: the founder (answer, if_asked+client_agent)

> We're a German GmbH, six years old, about 120 people and 18 million revenue. No Italian company yet.
> 
> We buy the robots and keep ownership, and the customer pays a monthly fee over 3 to 5 years. In Germany a third-party leasing partner does the financing, but they don't work in Italy. I'd have to check with our lawyer whether the contract counts as a lease or a service.

## Turn 2: Wincent

That settles a lot.

**Start-up innovativa is shut for the GmbH**: it caps company age at 60 months [c14], and you are six years old. **Art. 106 is the wrong question too.** You don't want to become a lender; you want someone to finance a fleet you own (judgement). Whether your contract is a lease or a service is a legal point; I'm handing it to Regina alongside your lawyer.

The real case: you carry the robots' cost up front and get it back over 3 to 5 years. Lenders price that badly, and spreading that risk is exactly what Italy's public guarantee exists for (judgement). Illustration: if a robot costs EUR 80k and earns it back in 30 months, 50 robots in Italy tie up EUR 4M you cannot redeploy; a guaranteed line frees it (judgement, your numbers please).

Two Italian doors look open, both tied to being registered in Italy:
- **The SME Guarantee Fund** backs loans and leases from banks and lessors to SMEs entered in the Italian business register (unverified, I'm confirming the rule).
- **Nuova Sabatini** subsidises SME machinery bought by loan or finance lease [c28]; rented-out equipment can qualify [w1], but goods must sit at the company's own Italian site [w1], and yours sit at customers'. To confirm with the ministry.

The question that decides it: **who would own the Italian robots: the GmbH from Germany, an Italian branch, or a new Italian company?** And roughly how much fleet do you plan to put into Italy over two years?

```mandate-board
{
  "title": "Robots-as-a-service into Italy: financing the fleet you own",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "it-statuses",
      "title": "What each status opens for you",
      "explains": "Start-up innovativa is shut by age; Art. 106 is for lenders. The doors that matter open with an Italian registration.",
      "nodes": [
        {"id": "it", "label": "Italy, national level", "kind": "institution", "cite": ["judgement"]},
        {"id": "sui", "label": "Start-up innovativa", "kind": "programme", "parent": "it", "status": "shut", "note": "Capped at 60 months; the GmbH is six years old.", "cite": ["c14"]},
        {"id": "a106", "label": "Art. 106 lending licence", "kind": "programme", "parent": "it", "status": "park", "note": "For lenders. You own and rent; contract nature goes to Regina.", "cite": ["c18", "judgement"]},
        {"id": "pmi", "label": "PMI innovativa", "kind": "programme", "parent": "it", "status": "park", "note": "No age cap; opens investor tax relief, useful only if you raise from Italians.", "cite": ["c29", "c30"]},
        {"id": "it-reg", "label": "Italian registration (branch or company)", "kind": "channel", "parent": "it", "status": "probe", "note": "The status the money doors below turn on.", "cite": ["w1", "unverified"]},
        {"id": "fdg", "label": "SME Guarantee Fund (Mediocredito Centrale)", "kind": "instrument", "parent": "it-reg", "status": "probe", "note": "Guarantees your bank's or lessor's line for the fleet.", "cite": ["unverified"]},
        {"id": "sab", "label": "Nuova Sabatini (Ministry of Enterprise)", "kind": "instrument", "parent": "it-reg", "status": "probe", "note": "Interest subsidy on fleet loans or leases; robots at customer sites must be confirmed.", "cite": ["c28", "w1"]}
      ],
      "cite": ["c14", "c28", "w1"]
    }
  ],
  "risks_flags": [
    {"id": "raas-lending", "kind": "flag", "severity": "medium", "title": "Lease or service? Decides whether any Italian licence is in play", "fix": "With Regina and your lawyer, before structuring the Italian entity.", "cite": ["judgement"]},
    {"id": "sab-location", "kind": "flag", "severity": "medium", "title": "Sabatini wants the goods at your own Italian site", "fix": "Ask the ministry whether robots at customer plants qualify.", "cite": ["w1"]},
    {"id": "no-106-yet", "kind": "flag", "severity": "medium", "title": "Do not file with the Bank of Italy", "fix": "Not needed to finance a fleet you own.", "cite": ["judgement"]}
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 4000000, "label": "Illustrative: 50 robots at EUR 80k in Italy (your numbers please)"},
    "instruments": [
      {"id": "fleet-line", "name": "Fleet loan or lease from an Italian bank or lessor", "type": "loan", "terms": "Carries the robots' upfront cost; dear without cover because lenders price the rental risk high", "status": "probe", "cite": ["judgement"]},
      {"id": "fdg-cover", "name": "SME Guarantee Fund cover on that line", "type": "guarantee_debt", "terms": "Same cost, cheaper: the State takes part of the loss", "status": "probe", "cite": ["unverified"]},
      {"id": "sab-subsidy", "name": "Nuova Sabatini interest contribution", "type": "grant", "terms": "Lowers the interest on the same machinery loan or lease", "status": "probe", "cite": ["c28", "w1"]}
    ]
  }
}
```

**Sources**
- [c14] DL 179/2012 art. 25, normattiva.it
- [c18] Italian Banking Act (TUB) art. 106, normattiva.it
- [c28] DL 69/2013 art. 2 (Nuova Sabatini), normattiva.it
- [c29][c30] DL 3/2015 art. 4 (PMI innovativa), normattiva.it
- [w1] [MIMIT, Nuova Sabatini FAQ](https://www.mimit.gov.it/it/assistenza/domande-frequenti/beni-strumentali-nuova-sabatini-domande-frequenti-faq), retrieved 2026-12-13: FAQ 1.9, "presso cui devono essere ubicati tutti i beni rientranti nel relativo programma di investimento"; FAQ 6.15, rental equipment qualifies "qualora i beni per loro natura e destinazione vengano riclassificati in bilancio nelle voci B.II.2 e B.II.3"
- Also used: [MIMIT, Nuova Sabatini overview](https://www.mimit.gov.it/it/incentivi/agevolazioni-per-gli-investimenti-delle-pmi-in-beni-strumentali-nuova-sabatini)

## Turn 3: the founder (answer, if_asked)

> Probably an Srl in Milan, five to ten people to start.
> 
> About 30 million of robots over three years.

## Turn 3: Wincent

A Milan Srl is the right base. It puts you in the Italian business register, which both the national and the Lombardy guarantees depend on [w4] (judgement).

The EUR 30M is the real finding. Italy's SME Guarantee Fund caps the guarantee at EUR 5M per company and covers 80% of investment loans [w2]. That backs about EUR 6.25M of loans, roughly a fifth of your fleet (judgement, from those two figures). The 2027 rules are being written now: the government wants to keep the EUR 5M cap [w3], and a draft decree would cut cover to 40-70% depending on the borrower's risk class [w3].

Lombardy's new regional guarantee fund adds cover on top of the national one, through loan-guarantee cooperatives. But it holds about EUR 20M for the whole region, and its detailed rules are due within 120 days of 19 October [w4]. It tops up; it does not carry the fleet.

So the other ~EUR 24M has to come through banks and lessors with their own public backing, or through your group's balance sheet (judgement). I found no case of the Fund backing a robot-rental fleet, so you would be the first (judgement).

One rule applies now: the bank must not approve the loan before the guarantee request, unless approval depends on the guarantee [c35]. Don't order robots for Italy on a bank loan before that request is filed.

The deciding question: **which banks and lessors does the group use today, and do any lend in Italy?** And would the GmbH guarantee the Srl's debt?

```mandate-board
{
  "title": "Robots-as-a-service into Italy: financing a EUR 30M fleet",
  "stage": "investigate",
  "routes": {
    "levels": [
      {"id": "it-nat", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "fdg", "name": "SME Guarantee Fund", "institution": "Mediocredito Centrale for the Ministry of Enterprise", "via": "your bank or lessor files", "status": "open", "why": "Srl in the register; EUR 5M guaranteed per company, 80% on investment loans: about a fifth of the fleet.", "conditions": ["SME under the EU definition, group counted", "Loan not approved before the request unless conditional on it"], "cite": ["w2", "c35", "c37"]},
        {"id": "sab", "name": "Nuova Sabatini", "institution": "Ministry of Enterprise", "via": "bank or lessor in the scheme", "status": "probe", "why": "Interest subsidy on machinery loans or leases; robots sit at customer plants, not your site.", "cite": ["c28", "w1"]},
        {"id": "sace", "name": "SACE guarantees above the Fund's cap", "institution": "SACE", "status": "park", "why": "Sources conflict on whether SMEs qualify; leasing cover unclear.", "cite": ["unverified"]},
        {"id": "sui", "name": "Start-up innovativa", "institution": "Business register", "status": "shut", "why": "The GmbH is past 60 months.", "cite": ["c14"]},
        {"id": "a106", "name": "Art. 106 lending licence", "institution": "Bank of Italy", "status": "park", "why": "For lenders; you own and rent.", "cite": ["c18", "judgement"]}
      ]},
      {"id": "it-lom", "level": "regional", "label": "Lombardy", "country": "IT", "doors": [
        {"id": "fgl", "name": "Fondo di Garanzia Lombardia, line 1A", "institution": "Regione Lombardia, managed by Finlombarda", "via": "loan-guarantee cooperatives", "status": "probe", "why": "Tops up the national cover; about EUR 20M for the region; rules due within 120 days of 19 Oct 2026.", "cite": ["w4"]}
      ]},
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eu-backed", "name": "EU-backed bank and lessor lines", "institution": "Banks and lessors with EU guarantee backing", "via": "your lenders", "status": "probe", "why": "The likely carrier for the rest of the fleet; depends on which lenders you use.", "cite": ["judgement"]}
      ]},
      {"id": "de", "level": "national", "label": "Germany (group)", "country": "DE", "doors": [
        {"id": "de-bank", "name": "Group house bank and German leasing partner", "institution": "To name", "status": "probe", "why": "The partner does not work in Italy; the house bank may lend group-level.", "cite": ["judgement"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 30000000, "label": "Robot fleet in Italy over three years"},
    "instruments": [
      {"id": "fleet-line", "name": "Fleet loans or leases to the Srl", "type": "loan", "amount": 30000000, "terms": "Carries the robots' upfront cost; dear without cover because lenders price rental risk high", "status": "probe", "cite": ["judgement"]},
      {"id": "fdg-cover", "name": "SME Guarantee Fund cover", "type": "guarantee_debt", "terms": "Up to EUR 5M guaranteed at 80%: makes about EUR 6.25M of that debt cheaper", "status": "probe", "cite": ["w2"]},
      {"id": "fgl-cover", "name": "Lombardy top-up cover", "type": "guarantee_debt", "terms": "Raises cover on part of the guaranteed slice; small", "status": "probe", "cite": ["w4"]},
      {"id": "sab-subsidy", "name": "Nuova Sabatini interest contribution", "type": "grant", "terms": "Lowers interest on machinery debt, if robots at customer sites qualify", "status": "probe", "cite": ["c28", "w1"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-fdg-2027", "label": "2027 Budget Law: EUR 5M cap kept? Graduated cover decree 40-70%?", "start": 0.5, "milestone": true, "owner": "us", "status": "planned", "cite": ["w3"]},
        {"id": "w-fgl", "label": "Lombardy guarantee fund: implementing notice due", "start": "2027-02-16", "milestone": true, "owner": "us", "status": "planned", "cite": ["w4"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "cap", "kind": "flag", "severity": "high", "title": "The national guarantee covers about a fifth of the fleet", "fix": "Find lenders with their own public backing for the rest.", "cite": ["w2", "judgement"]},
    {"id": "sequence", "kind": "deal_breaker", "severity": "high", "title": "Loan approved before the guarantee request loses the cover", "fix": "Bank files the request before approving; no robot orders on that loan first.", "cite": ["c35"]},
    {"id": "raas-lending", "kind": "flag", "severity": "medium", "title": "Lease or service? With Regina and your lawyer", "fix": "Settle before the Srl's contracts are drafted.", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [c14] DL 179/2012 art. 25, normattiva.it
- [c18] Italian Banking Act (TUB) art. 106, normattiva.it
- [c28] DL 69/2013 art. 2, normattiva.it
- [c35][c37] SME Guarantee Fund (Fondo di Garanzia), operating rules 2023 (Disposizioni operative)
- [w1] [MIMIT, Nuova Sabatini FAQ](https://www.mimit.gov.it/it/assistenza/domande-frequenti/beni-strumentali-nuova-sabatini-domande-frequenti-faq), retrieved 2026-12-13
- [w2] [Assolombarda, "Fondo di Garanzia: le regole 2026"](https://www.assolombarda.it/servizi/credito-finanza-e-incentivi/informazioni/decreto-liquidita-guida-operativa-per-finanziamenti-oltre-a-25-000-euro-garantiti-dal-fondo-di-garanzia), retrieved 2026-12-13: "importo massimo garantito a regime previsto per singola impresa di 5 milioni di euro"; "80% per tutte le operazioni di finanziamento con finalità di investimento"
- [w3] Press on the 2027 Budget Law amendments, retrieved 2026-12-13: [ItaliaOggi](https://www.italiaoggi.it/diritto-e-fisco/diritto-e-impresa/credito-stabilizzate-le-garanzie-del-fondo-pmi-sui-5-mln-a-impresa-p0yd76cl), [Portale Impresa](https://portaleimpresa.it/manovra-2027-emendamenti-governo-fondo-garanzia-pmi/), [PLTV](https://www.pltv.it/news-credito/credit-regulations/fondo-di-garanzia-pmi-nel-2027-reintrodotte-le-coperture-graduate). These are secondary sources; the bill (A.C. 3174-bis) is still in the Budget Committee.
- [w4] [Regione Lombardia, Fondo di Garanzia Lombardia](https://www.regione.lombardia.it/attivita-produttive-imprese/sostegno-alle-imprese/fondo-di-garanzia-lombardia--misura-per-sostenere-l-accesso-al-credito-delle-imprese-e-dei-lavoratori-autonomi-lombardi), retrieved 2026-12-13: DGR 6951 of 19 Oct 2026; "Dotazione iniziale: 19.999.824,60 euro"; detailed rules "entro 120 giorni dalla data della deliberazione"

## Turn 4: the founder (answer, client_agent)

> In Germany we finance customers through one third-party leasing partner, and they don't operate in Italy. I'd have to ask our CFO about our banks' Italian presence and whether the GmbH would guarantee the Srl's debt.

## Turn 4: Wincent

That answers your first question. In Italy, financing customers is reserved for licensed lenders [c18], so the Art. 106 status belongs to your leasing partner, not to you (judgement). Your job is to find an Italian partner who already holds it.

One fact now decides the shape of the case: **in Germany, who is the lessee: your GmbH or the customer?**

- **If the lessor leases the robots to you**, the Srl carries the debt and runs into the Guarantee Fund's EUR 5M cap [w2]. The rest needs lenders with their own public backing. The EU's innovation and digitalisation guarantee accepts leasing companies as intermediaries for SMEs and small mid-caps, with applications open until 30 June 2027 [w5]. A lessor that already holds EU cover is your best partner (judgement).
- **If the lessor leases to your customers**, each customer is the borrower. Each has its own EUR 5M cap [w2], and each can claim Nuova Sabatini on a finance lease [c28]. The cap problem largely disappears (judgement). The cost: your customer carries the financing, which makes your offer less of a pure service (judgement).

My lean: your own fleet financing, with the public side carrying part of the risk, leads, and customer leasing is the complement (judgement). We decide once we know the German setup.

For your CFO: which of your banks have Italian branches, will the GmbH guarantee the Srl's debt, and does your German lessor hold any EU guarantee?

Not yet: no talks with Italian lessors until those answers are back.

```mandate-board
{
  "title": "Robots-as-a-service into Italy: financing a EUR 30M fleet",
  "stage": "investigate",
  "process": [
    {
      "id": "model-own",
      "title": "Model A: the lessor finances you",
      "caption": "Your Srl owns or leases the fleet; one EUR 5M national cap; EU-backed lessor for the rest.",
      "nodes": [
        {"id": "eif", "label": "EU guarantee (EIF)", "kind": "institution", "col": 0, "row": 0},
        {"id": "fdg", "label": "SME Guarantee Fund", "kind": "institution", "col": 0, "row": 1},
        {"id": "lessor", "label": "Italian lessor or bank", "kind": "bank", "col": 1, "row": 0},
        {"id": "srl", "label": "Your Milan Srl", "kind": "client", "col": 2, "row": 0},
        {"id": "cust", "label": "Customer", "kind": "customer", "col": 3, "row": 0}
      ],
      "edges": [
        {"from": "eif", "to": "lessor", "label": "covers part of the portfolio", "kind": "risk"},
        {"from": "fdg", "to": "lessor", "label": "covers up to EUR 5M on your debt", "kind": "risk"},
        {"from": "lessor", "to": "srl", "label": "fleet financing", "kind": "money"},
        {"from": "srl", "to": "cust", "label": "robots as a service", "kind": "asset"},
        {"from": "cust", "to": "srl", "label": "monthly fee", "kind": "money"}
      ],
      "cite": ["w2", "w5", "judgement"]
    },
    {
      "id": "model-cust",
      "title": "Model B: the lessor finances your customers",
      "caption": "Each customer is the lessee: its own EUR 5M cap and its own Nuova Sabatini claim.",
      "nodes": [
        {"id": "fdg-b", "label": "SME Guarantee Fund", "kind": "institution", "col": 0, "row": 0},
        {"id": "sab-b", "label": "Nuova Sabatini", "kind": "institution", "col": 0, "row": 1},
        {"id": "lessor-b", "label": "Italian lessor", "kind": "bank", "col": 1, "row": 0},
        {"id": "cust-b", "label": "Customer (lessee)", "kind": "customer", "col": 2, "row": 0},
        {"id": "srl-b", "label": "Your Milan Srl", "kind": "client", "col": 2, "row": 1}
      ],
      "edges": [
        {"from": "fdg-b", "to": "lessor-b", "label": "covers the customer's lease", "kind": "risk"},
        {"from": "sab-b", "to": "cust-b", "label": "interest contribution", "kind": "money"},
        {"from": "lessor-b", "to": "cust-b", "label": "finance lease of the robots", "kind": "asset"},
        {"from": "srl-b", "to": "cust-b", "label": "service and operations", "kind": "info"}
      ],
      "cite": ["w2", "c28", "judgement"]
    }
  ],
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eu-backed", "name": "InvestEU innovation and digitalisation guarantee, through a lessor or bank", "institution": "European Investment Fund", "via": "your Italian lessor or bank", "status": "probe", "why": "Leasing companies may apply as intermediaries for SMEs and small mid-caps, until 30 June 2027.", "conditions": ["Your lender is selected by the EIF", "You are an SME or small mid-cap"], "cite": ["w5"]}
      ]},
      {"id": "it-nat", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "a106", "name": "Art. 106 lending licence", "institution": "Bank of Italy", "status": "park", "why": "Your leasing partner's status, not yours.", "cite": ["c18", "judgement"]},
        {"id": "cust-lease", "name": "Customer finance lease with Guarantee Fund and Nuova Sabatini", "institution": "Italian lessor", "via": "the customer", "status": "probe", "why": "Each customer brings its own cap; customer carries the financing.", "cite": ["w2", "c28", "judgement"]}
      ]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "cfo", "label": "CFO: banks in Italy, GmbH guarantee for the Srl, lessor's EU cover", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "lessee", "label": "Confirm who is the lessee in Germany", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "no-lessor-yet", "label": "Not yet: talks with Italian lessors", "start": 0.5, "end": 1, "owner": "client", "status": "blocked", "depends_on": ["cfo", "lessee"], "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-eif-close", "label": "InvestEU innovation and digitalisation call closes", "start": "2027-06-30", "milestone": true, "owner": "us", "status": "planned", "cite": ["w5"]}
      ]}
    ]
  }
}
```

**Sources**
- [c18] Italian Banking Act (TUB) art. 106, normattiva.it
- [c28] DL 69/2013 art. 2 (Nuova Sabatini), normattiva.it
- [w2] [Assolombarda, "Fondo di Garanzia: le regole 2026"](https://www.assolombarda.it/servizi/credito-finanza-e-incentivi/informazioni/decreto-liquidita-guida-operativa-per-finanziamenti-oltre-a-25-000-euro-garantiti-dal-fondo-di-garanzia), retrieved 2026-12-13
- [w5] [EIF, InvestEU Innovation and Digitalisation Capped Guarantee](https://www.eif.org/guarantee-products/all/investeu-innovation-digitalisation-capped-guarantee), retrieved 2026-12-13: intermediaries include "Leasing companies"; final recipients "SMEs" and "Small mid-caps"; application deadline 30 June 2027

## Turn 5: the founder (answer, if_asked)

> In Germany a leasing partner finances our customers, but they don't work in Italy.

## Turn 5: Wincent

Then your German model is customer leasing, and Italy can copy it. One loose end for your lawyer: if the lessor finances the customer, the lessor normally owns the robot during the contract, not you (judgement). That belongs in the lease-or-service question going to Regina.

The landscape, now on the board:

1. **Copy the German model with an Italian lessor.** Each customer leases, so each brings its own EUR 5M Guarantee Fund cap [w2] and can claim Nuova Sabatini on the lease [c28]. Fastest to scale, with no debt on the Srl (judgement). The cost sits with your customer.
2. **Finance the fleet in your own Srl.** Your offer stays a pure service. The Guarantee Fund covers about EUR 6.25M of it [w2]. The rest needs a lender with EU cover, which Italian lessors and banks can apply for until 30 June 2027 [w5].
3. **Mix the two:** customer leasing for customers who want it, your own financing for those who want a pure service (judgement).

Lombardy's new fund tops up either one [w4]. Start-up innovativa is shut; Art. 106 stays with the lessor.

The one thing to know: in model 1 the lessor picks which customers it will finance, so your growth runs at its credit appetite (judgement). A lessor active in both Germany and Italy would also give you one partner instead of two (judgement).

**Which way do you lean: your customers carrying the financing, as in Germany, or your Srl carrying the fleet?**

```mandate-board
{
  "title": "Robots-as-a-service into Italy: financing a EUR 30M fleet",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eu-backed", "name": "InvestEU innovation and digitalisation guarantee, through a lessor or bank", "institution": "European Investment Fund", "via": "your Italian lessor or bank", "status": "probe", "why": "Leasing companies may apply as intermediaries for SMEs and small mid-caps, until 30 June 2027.", "conditions": ["Your lender is selected by the EIF", "You are an SME or small mid-cap"], "cite": ["w5"]}
      ]},
      {"id": "it-nat", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "cust-lease", "name": "Model 1: customer finance lease with Guarantee Fund and Nuova Sabatini", "institution": "Italian lessor, Mediocredito Centrale, Ministry of Enterprise", "via": "the customer as lessee", "status": "open", "why": "Each customer brings its own EUR 5M cap and Sabatini claim; the customer carries the financing.", "cite": ["w2", "c28", "judgement"]},
        {"id": "fdg", "name": "Model 2: SME Guarantee Fund on the Srl's fleet line", "institution": "Mediocredito Centrale for the Ministry of Enterprise", "via": "your bank or lessor files", "status": "open", "why": "EUR 5M guaranteed at 80%: about EUR 6.25M of the EUR 30M.", "conditions": ["SME under the EU definition, group counted", "Loan not approved before the request unless conditional on it"], "cite": ["w2", "c35", "c37"]},
        {"id": "sab", "name": "Nuova Sabatini for the Srl's own fleet", "institution": "Ministry of Enterprise", "status": "probe", "why": "Goods must sit at your own Italian site; yours sit at customers'.", "cite": ["c28", "w1"]},
        {"id": "sace", "name": "SACE guarantees above the Fund's cap", "institution": "SACE", "status": "park", "why": "Sources conflict on whether SMEs qualify; leasing cover unclear.", "cite": ["unverified"]},
        {"id": "sui", "name": "Start-up innovativa", "institution": "Business register", "status": "shut", "why": "The GmbH is past 60 months.", "cite": ["c14"]},
        {"id": "a106", "name": "Art. 106 lending licence", "institution": "Bank of Italy", "status": "park", "why": "Your lessor's status, not yours.", "cite": ["c18", "judgement"]}
      ]},
      {"id": "it-lom", "level": "regional", "label": "Lombardy", "country": "IT", "doors": [
        {"id": "fgl", "name": "Fondo di Garanzia Lombardia, line 1A", "institution": "Regione Lombardia, managed by Finlombarda", "via": "loan-guarantee cooperatives", "status": "probe", "why": "Tops up the national cover in either model; small; rules due by mid-February 2027.", "cite": ["w4"]}
      ]},
      {"id": "de", "level": "national", "label": "Germany (group)", "country": "DE", "doors": [
        {"id": "de-bank", "name": "Group house bank; German leasing partner", "institution": "To name", "status": "probe", "why": "The partner does not work in Italy; the house bank may lend at group level.", "cite": ["judgement"]}
      ]}
    ]
  },
  "hierarchies": [
    {
      "id": "it-chain",
      "title": "Who runs the Italian money",
      "explains": "The ministry's incentives directorate runs Nuova Sabatini; Mediocredito Centrale manages the Guarantee Fund; Lombardy's economic development directorate runs the regional top-up.",
      "nodes": [
        {"id": "mimit", "label": "Ministry of Enterprises and Made in Italy", "kind": "ministry", "cite": ["c157"]},
        {"id": "dgiai", "label": "Directorate General for Business Incentives", "kind": "division", "parent": "mimit", "note": "Director General Giuseppe Bronzino (chart, as of 2026-12-06)", "cite": ["c157"]},
        {"id": "div9", "label": "Division IX: support for business innovation and competitiveness", "kind": "unit", "parent": "dgiai", "target": true, "person": "Alessandra De Angelis, head of unit (public register, as of 2026-12-06; verify before contacting)", "note": "Whether it owns Nuova Sabatini is to confirm.", "cite": ["c151", "unverified"]},
        {"id": "mcc", "label": "Mediocredito Centrale (Guarantee Fund manager)", "kind": "institution", "parent": "mimit", "status": "open", "note": "Only the board is published; the request comes through your lender.", "cite": ["c144"]},
        {"id": "lom", "label": "Regione Lombardia, DG Economic Development", "kind": "regional_body", "cite": ["c150"]},
        {"id": "lom-unit", "label": "Start-ups, innovation and access to credit", "kind": "unit", "parent": "lom", "target": true, "person": "Gessyca Golia, head of the structure (chart layout, as of 2026-12-06)", "status": "probe", "cite": ["c150"]}
      ],
      "cite": ["c150", "c151", "c157"]
    }
  ],
  "stakeholders": {
    "institutions": [
      {"id": "lessor", "name": "Italian lessor (to choose)", "side": "market", "country": "IT", "units": [{"id": "lessor-vendor", "name": "Vendor-leasing desk", "roles": [
        {"id": "lessor-head", "role": "Head of vendor leasing", "priority": "P1", "reach": "Introduction through your banks' Italian branches", "status": "to_approach", "cite": ["judgement"]},
        {"id": "lessor-agev", "role": "Head of subsidised finance (Sabatini and Guarantee Fund files)", "priority": "P2", "reach": "Forwarded by the P1", "status": "to_approach", "cite": ["judgement"]}
      ]}]},
      {"id": "mimit-s", "name": "Ministry of Enterprises and Made in Italy", "side": "political", "country": "IT", "units": [{"id": "dgiai-s", "name": "DG Business Incentives", "roles": [
        {"id": "div9-head", "role": "Head of Division IX, Alessandra De Angelis (as of 2026-12-06; verify before contacting)", "priority": "P1", "reach": "Only for the Sabatini question on robots at customer sites", "status": "to_approach", "cite": ["c151"]},
        {"id": "dg", "role": "Director General Giuseppe Bronzino (as of 2026-12-06)", "priority": "P2", "reach": "Escalation only", "status": "to_approach", "cite": ["c157"]}
      ]}]},
      {"id": "lom-s", "name": "Regione Lombardia", "side": "public-capital", "country": "IT", "units": [{"id": "lom-credit", "name": "Start-ups, innovation and access to credit", "roles": [
        {"id": "golia", "role": "Head of the structure, Gessyca Golia (as of 2026-12-06; name placed by chart layout)", "priority": "P1", "reach": "Regional top-up and investment welcome for the Milan Srl", "status": "to_approach", "cite": ["c150"]},
        {"id": "finlo", "role": "Finlombarda, manager of the regional guarantee fund", "priority": "P2", "reach": "Once the implementing notice is out", "status": "to_approach", "cite": ["w4"]}
      ]}]},
      {"id": "eif-s", "name": "European Investment Fund", "side": "public-capital", "country": "EU", "units": [{"id": "eif-g", "name": "InvestEU guarantees", "roles": [
        {"id": "eif-head", "role": "Team for Italian guarantee intermediaries", "priority": "P2", "reach": "Through your chosen lessor, which applies", "status": "to_approach", "cite": ["w5", "judgement"]}
      ]}]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 30000000, "label": "Robot fleet in Italy over three years"},
    "instruments": [
      {"id": "cust-lease-f", "name": "Model 1: customer finance leases", "type": "customer_side", "terms": "The customer carries the robot's cost; cheap for it with its own cap and Sabatini, but your offer becomes financed equipment", "status": "probe", "cite": ["w2", "c28", "judgement"]},
      {"id": "fleet-line", "name": "Model 2: fleet financing for the Srl", "type": "loan", "terms": "Carries the robots' upfront cost; dear without cover because lenders price rental risk high", "status": "probe", "cite": ["judgement"]},
      {"id": "fdg-cover", "name": "SME Guarantee Fund cover", "type": "guarantee_debt", "terms": "Up to EUR 5M guaranteed at 80% per borrower: in Model 2 about EUR 6.25M of the debt gets cheaper", "status": "probe", "cite": ["w2"]},
      {"id": "eu-cover", "name": "EU guarantee behind the lessor", "type": "guarantee_debt", "terms": "Lets the lessor price your risk lower on the rest of the fleet", "status": "probe", "cite": ["w5"]},
      {"id": "fgl-cover", "name": "Lombardy top-up cover", "type": "guarantee_debt", "terms": "Raises cover on part of the guaranteed slice; small", "status": "probe", "cite": ["w4"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "cfo", "label": "CFO: banks in Italy, GmbH guarantee for the Srl, lessor's EU cover", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "model", "label": "Choose the model: customer leasing, own fleet, or both", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "regina", "label": "Lease or service, and who owns the robot: Regina with your lawyer", "start": 0, "end": 1, "owner": "us", "status": "active", "cite": ["judgement"]},
        {"id": "no-lessor-yet", "label": "Not yet: talks with Italian lessors", "start": 0.5, "end": 1, "owner": "client", "status": "blocked", "depends_on": ["cfo", "model"], "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-fdg-2027", "label": "2027 Budget Law: EUR 5M cap kept? Graduated cover 40-70%?", "start": 0.5, "milestone": true, "owner": "us", "status": "planned", "cite": ["w3"]},
        {"id": "w-fgl", "label": "Lombardy guarantee fund: implementing notice due", "start": "2027-02-16", "milestone": true, "owner": "us", "status": "planned", "cite": ["w4"]},
        {"id": "w-eif-close", "label": "InvestEU innovation and digitalisation call closes", "start": "2027-06-30", "milestone": true, "owner": "us", "status": "planned", "cite": ["w5"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "cap", "kind": "flag", "severity": "high", "title": "In Model 2 the national guarantee covers about a fifth of the fleet", "fix": "A lessor with EU cover for the rest, or Model 1.", "cite": ["w2", "judgement"]},
    {"id": "sequence", "kind": "deal_breaker", "severity": "high", "title": "Loan approved before the guarantee request loses the cover", "fix": "Lender files first; no robot orders on that financing before.", "cite": ["c35"]},
    {"id": "appetite", "kind": "flag", "severity": "medium", "title": "In Model 1 growth runs at the lessor's credit appetite", "fix": "Two lessors, or Model 2 as a backstop.", "cite": ["judgement"]},
    {"id": "raas-lending", "kind": "flag", "severity": "medium", "title": "Lease or service, and who owns the robot: Regina with your lawyer", "fix": "Settle before the Srl's contracts are drafted.", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [c14] DL 179/2012 art. 25, normattiva.it
- [c18] Italian Banking Act (TUB) art. 106, normattiva.it
- [c28] DL 69/2013 art. 2 (Nuova Sabatini), normattiva.it
- [c35][c37] SME Guarantee Fund (Fondo di Garanzia), operating rules 2023 (Disposizioni operative)
- [c144] [Mediocredito Centrale, corporate bodies](https://www.mcc.it/organi-sociali/), as of 2026-11-18
- [c150] [Regione Lombardia, DG Economic Development organisation](https://www.regione.lombardia.it/direzioni-generali/direzione-generale-sviluppo-economico/organizzazione-e-uffici/sch-sostegno-investimenti-innovazione-imprese-cooperazione), as of 2026-12-06
- [c151] IndicePA public register, MIMIT units, as of 2026-12-06
- [c157] [MIMIT organisation chart](https://www.mimit.gov.it/it/organigramma), as of 2026-12-06
- [w1] [MIMIT, Nuova Sabatini FAQ](https://www.mimit.gov.it/it/assistenza/domande-frequenti/beni-strumentali-nuova-sabatini-domande-frequenti-faq), retrieved 2026-12-13
- [w2] [Assolombarda, "Fondo di Garanzia: le regole 2026"](https://www.assolombarda.it/servizi/credito-finanza-e-incentivi/informazioni/decreto-liquidita-guida-operativa-per-finanziamenti-oltre-a-25-000-euro-garantiti-dal-fondo-di-garanzia), retrieved 2026-12-13
- [w3] [ItaliaOggi](https://www.italiaoggi.it/diritto-e-fisco/diritto-e-impresa/credito-stabilizzate-le-garanzie-del-fondo-pmi-sui-5-mln-a-impresa-p0yd76cl), [PLTV](https://www.pltv.it/news-credito/credit-regulations/fondo-di-garanzia-pmi-nel-2027-reintrodotte-le-coperture-graduate), retrieved 2026-12-13
- [w4] [Regione Lombardia, Fondo di Garanzia Lombardia](https://www.regione.lombardia.it/attivita-produttive-imprese/sostegno-alle-imprese/fondo-di-garanzia-lombardia--misura-per-sostenere-l-accesso-al-credito-delle-imprese-e-dei-lavoratori-autonomi-lombardi), retrieved 2026-12-13
- [w5] [EIF, InvestEU Innovation and Digitalisation Capped Guarantee](https://www.eif.org/guarantee-products/all/investeu-innovation-digitalisation-capped-guarantee), retrieved 2026-12-13

## Turn 6: the founder (answer, if_asked)

> First customers are in Lombardia and Emilia-Romagna, metalworking and packaging SMEs.

## Turn 6: Wincent

That changes the weighting. Italian metalworking and packaging SMEs are exactly who Italy's machinery incentives target. Those incentives reward the customer for holding the robot, not for buying a service (judgement).

A customer who finance-leases a robot can claim three things:
- Nuova Sabatini on the lease [c28].
- The Guarantee Fund, on its own EUR 5M cap [w2].
- The new super-depreciation, which raises deductible lease payments for investments made from 1 January 2026 to 30 September 2028 [w6]. Robots are on its list (unverified). Illustration: at a 180% uplift on an EUR 80k robot and 24% corporate tax, about EUR 35k of tax saved per robot (unverified rates; your tax adviser should confirm).

A customer on a pure service contract gets none of these (judgement). Whether your Srl could claim the super-depreciation on its own robots placed at customer sites is unverified; that is also for the tax adviser.

Regions: Lombardy and Emilia-Romagna both list advanced manufacturing and mechatronics as priorities in their innovation strategies [c23][c25], which helps your pitch. Lombardy's guarantee fund needs a site in Lombardy [w4], so it opens for your Milan Srl and your Lombard customers. Emilia-Romagna's schemes open only to your customers there, unless you open a site (judgement).

My read: in Italy, lead with customer leasing and keep a smaller own-fleet financing line for customers who want a pure service (judgement).

**Two checks: are your robots connected to the customer's production systems, and would you accept customer leasing as the lead in Italy?**

```mandate-board
{
  "title": "Robots-as-a-service into Italy: financing a EUR 30M fleet",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "Neither start-up innovativa nor Art. 106: the GmbH is too old for the first, and the second is your lessor's licence.",
      "Lead in Italy with customer finance leases through an Italian lessor: each customer brings its own guarantee cap, Sabatini and super-depreciation.",
      "Keep a smaller own-fleet line in the Milan Srl for pure-service customers, with Guarantee Fund cover and an EU-backed lender."
    ],
    "confidence": "medium",
    "confidence_why": "Customer incentives are cited; robot eligibility for super-depreciation and the lease-or-service reading are open.",
    "open_question": "Are the robots connected to the customer's production systems, and do you accept customer leasing as the lead?",
    "cite": ["c14", "c18", "c28", "w2", "w6", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "it-nat", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "cust-lease", "name": "Model 1: customer finance lease with Guarantee Fund, Nuova Sabatini and super-depreciation", "institution": "Italian lessor, Mediocredito Centrale, Ministry of Enterprise", "via": "the customer as lessee", "status": "open", "why": "Each customer brings its own cap, subsidy and tax uplift; investments 1 Jan 2026 to 30 Sep 2028.", "cite": ["w2", "c28", "w6"]},
        {"id": "hyper-srl", "name": "Super-depreciation for the Srl's own fleet", "institution": "Tax authority, Ministry of Enterprise", "status": "probe", "why": "Unclear for robots placed at customer sites; tax adviser to confirm.", "cite": ["unverified"]}
      ]},
      {"id": "it-emr", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [
        {"id": "emr-cust", "name": "Regional support for your customers' investments", "institution": "Regione Emilia-Romagna, DG Economic Development", "via": "your customers", "status": "probe", "why": "Mechatronics is an S3 priority; the Srl has no site there, so only customers apply.", "cite": ["c25", "judgement"]}
      ]},
      {"id": "it-lom", "level": "regional", "label": "Lombardy", "country": "IT", "doors": [
        {"id": "fgl", "name": "Fondo di Garanzia Lombardia, line 1A", "institution": "Regione Lombardia, managed by Finlombarda", "via": "loan-guarantee cooperatives", "status": "probe", "why": "Needs a site in Lombardy: open for the Milan Srl and Lombard customers; advanced manufacturing is an S3 priority.", "cite": ["w4", "c23"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "emr-s", "name": "Regione Emilia-Romagna", "side": "public-capital", "country": "IT", "units": [{"id": "emr-dg", "name": "DG Economic Development, Culture and Tourism", "roles": [
        {"id": "emr-unit", "role": "Head of the unit for business credit and investment incentives (not in the chart we hold; to find)", "priority": "P1", "reach": "Regional switchboard of the DG", "status": "to_approach", "cite": ["unverified"]},
        {"id": "maini", "role": "Elisabetta Maini, head of Research and Internationalisation of Enterprises (as of 2026-12-06)", "priority": "P2", "reach": "Adjacent unit; can forward", "status": "to_approach", "cite": ["c163"]}
      ]}]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 30000000, "label": "Robot fleet in Italy over three years"},
    "instruments": [
      {"id": "cust-lease-f", "name": "Model 1: customer finance leases", "type": "customer_side", "terms": "Customer carries the cost but claims Sabatini, its own guarantee and super-depreciation: cheap for the customer", "status": "probe", "cite": ["w2", "c28", "w6"]},
      {"id": "hyper-cust", "name": "Customer super-depreciation", "type": "customer_side", "terms": "Raises deductible lease payments; illustration about EUR 35k tax per EUR 80k robot at assumed rates", "status": "probe", "cite": ["w6", "unverified"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "tax", "label": "Tax adviser: robots on the super-depreciation list; Srl's own fleet eligible?", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["w6", "unverified"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-hyper", "label": "Super-depreciation window closes", "start": "2028-09-30", "milestone": true, "owner": "us", "status": "planned", "cite": ["w6"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "service-forfeit", "kind": "flag", "severity": "high", "title": "A pure service contract forfeits the customer's Italian incentives", "fix": "Offer finance leasing through a partner as the default in Italy.", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [c14] DL 179/2012 art. 25, normattiva.it
- [c18] Italian Banking Act (TUB) art. 106, normattiva.it
- [c23] [Lombardy S3 strategy](https://www.regione.lombardia.it/ricerca-e-innovazione/governance-e-politiche-per-l-ecosistema-di-rei/strategia-di-specializzazione-intelligente)
- [c25] [Emilia-Romagna S3 strategy](https://fesr.regione.emilia-romagna.it/s3)
- [c28] DL 69/2013 art. 2 (Nuova Sabatini), normattiva.it
- [c163] [Emilia-Romagna organisation chart, updated 1 Sep 2026](https://trasparenza.regione.emilia-romagna.it/organizzazione/uffici/organigramma_complessivo_aggiornato_al_1_settembre_2026.pdf/@@download/file)
- [w2] [Assolombarda, "Fondo di Garanzia: le regole 2026"](https://www.assolombarda.it/servizi/credito-finanza-e-incentivi/informazioni/decreto-liquidita-guida-operativa-per-finanziamenti-oltre-a-25-000-euro-garantiti-dal-fondo-di-garanzia), retrieved 2026-12-13
- [w4] [Regione Lombardia, Fondo di Garanzia Lombardia](https://www.regione.lombardia.it/attivita-produttive-imprese/sostegno-alle-imprese/fondo-di-garanzia-lombardia--misura-per-sostenere-l-accesso-al-credito-delle-imprese-e-dei-lavoratori-autonomi-lombardi), retrieved 2026-12-13
- [w6] [Assolombarda, Nuovo iperammortamento](https://www.assolombarda.it/servizi/fisco/guida-agevolazioni-fiscali/sezioni/transizione-5.0/iperammortamento/lagevolazione), retrieved 2026-12-13: L. 199/2025 art. 1 commi 427-436; investments "effettuati dall'1.1.2026 al 30.9.2028"; it raises the acquisition cost, increasing deductible depreciation and "canoni di locazione finanziaria". Rates and the list of eligible goods come from secondary guides (e.g. [FiscoeTasse](https://www.fiscoetasse.com/approfondimenti/17252-iperammortamento-2026-caso-pratico-con-il-foglio-excel-per-il-calcolo.html)) and are unverified.

## Turn 7: the founder (pushback, script)

> 106 sounds like a year of paperwork with the Bank of Italy. Can't we just register as a startup innovativa and use that?

## Turn 7: Wincent

You don't need either, and one doesn't replace the other. Art. 106 isn't needed at all: the licence belongs to the Italian lessor that finances your customers [c18] (judgement). So there is no year of paperwork on your side.

Start-up innovativa for the new Srl is possible on paper: it would be new and an SME [w7]. But it would fail quickly on three tests:
- **Revenue cap.** The Srl's annual production value must stay at or under EUR 5M from its second year [w7]. EUR 30M of robots on 3- to 5-year contracts bills roughly EUR 6-10M a year (judgement; please send your numbers).
- **Innovation.** At least 15% of costs spent on R&D, a third of staff with research degrees, or a patent or registered software owned by the Srl [w7]. Your IP sits in the GmbH, and a rental Srl rarely meets these (judgement).
- **Purpose.** The Srl's main business must be innovative high-tech products or services [w7].

Even if granted, it opens little: priority review at the Guarantee Fund [c3], not a bigger cap. The investor tax relief [c11] doesn't matter when the GmbH owns the Srl (judgement).

One caution: the Srl's legal representative registers the status by declaring that it meets the tests [c17]. Registering without meeting them is a legal risk, and I've flagged it to Regina.

What actually matters is the leasing partner, not a status. **Shall I map the Italian lessors that run equipment-leasing programmes for machinery makers and have public guarantee backing, so your CFO can start there?**

```mandate-board
{
  "title": "Robots-as-a-service into Italy: financing a EUR 30M fleet",
  "stage": "prioritise",
  "routes": {
    "levels": [
      {"id": "it-nat", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "sui", "name": "Start-up innovativa", "institution": "Business register", "status": "shut", "why": "GmbH past 60 months; a new Srl would exceed the EUR 5M production cap and likely fail the innovation and purpose tests.", "cite": ["c14", "w7", "judgement"]},
        {"id": "a106", "name": "Art. 106 lending licence", "institution": "Bank of Italy", "status": "park", "why": "Not needed: your Italian lessor holds it.", "cite": ["c18", "judgement"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "sui-declaration", "kind": "flag", "severity": "high", "title": "Start-up innovativa is a self-declaration; registering without meeting the tests is a legal risk", "fix": "Do not register; question handed to Regina.", "cite": ["c17", "w7", "judgement"]},
    {"id": "sui-revenue", "kind": "flag", "severity": "medium", "title": "EUR 5M production-value cap from year two", "fix": "Fleet revenue would exceed it; not a route.", "cite": ["w7", "judgement"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "no-sui", "label": "Not to do: register the Srl as start-up innovativa or apply for Art. 106", "start": 0, "end": 0.25, "owner": "client", "status": "blocked", "cite": ["w7", "c18", "judgement"]},
        {"id": "lessor-map", "label": "Map Italian lessors with equipment-leasing programmes for machinery makers and public guarantee backing", "start": 0, "end": 0.5, "owner": "us", "status": "planned", "cite": ["judgement"]}
      ]}
    ]
  }
}
```

**Sources**
- [c3] SME Guarantee Fund (Fondo di Garanzia), operating rules 2023: priority for start-up innovative
- [c11] DL 179/2012 art. 29, normattiva.it
- [c14][c17] DL 179/2012 art. 25, normattiva.it
- [c18] Italian Banking Act (TUB) art. 106, normattiva.it
- [w7] [DL 179/2012 art. 25, normattiva.it](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2012-10-18;179~art25), retrieved 2026-12-13, text in force from 18-12-2024. The quotes: production value "non è superiore a 5 milioni di euro"; R&D "uguali o superiori al 15 per cento del maggiore valore fra costo e valore totale della produzione"; "oggetto sociale esclusivo o prevalente"; "è una microimpresa o una piccola o media impresa"

## Turn 8: the founder (narrow, script)

> Which regions should we go for? Our sales lead wants all of the north plus Rome.

## Turn 8: Wincent

I'd push back on all of the north plus Rome, for now.

The money that matters works anywhere in Italy: Nuova Sabatini [c28], the Guarantee Fund [w2] and the super-depreciation [w6] are all national. So choosing regions is mainly about where your sales, service and political case are strongest. Five to ten people in Milan can't service six regions well (judgement).

The regions' own innovation strategies sort them clearly:
- **Lombardy** names advanced manufacturing as a priority [c23], and your Srl and the regional guarantee fund are there [w4]. Lead here.
- **Emilia-Romagna** names mechatronics [c25], and your first packaging customers are there. Lead here too, served from Milan.
- **Veneto** (smart manufacturing [c24]) and **Piedmont** (advanced manufacturing [c22]) are a strong fit. Make them the second wave, once the first fleet is running.
- **Tuscany** names smart, sustainable business [c26]. Later.
- **Lazio** lists aerospace, life sciences, security and others, but not manufacturing [c27]. Rome is a weak fit for metalworking and packaging robots (judgement). Park it unless your sales lead has named customers there.

One rule to know: a regional scheme for your own Srl needs a site in that region, as Lombardy's does [w4]. Elsewhere, only your customers can claim regional money (judgement).

So: Lombardy and Emilia-Romagna in year one, Veneto and Piedmont when the service team grows (judgement).

**Does your sales lead have signed or named customers in Rome? And shall I go ahead with the lessor map?**

```mandate-board
{
  "title": "Robots-as-a-service into Italy: financing a EUR 30M fleet",
  "stage": "prioritise",
  "routes": {
    "levels": [
      {"id": "it-lom", "level": "regional", "label": "Lombardy", "country": "IT", "doors": [
        {"id": "lom-lead", "name": "Lead region: Srl site, customers, regional guarantee fund", "institution": "Regione Lombardia", "status": "open", "why": "Advanced manufacturing in its S3; the Milan Srl qualifies for the regional fund.", "cite": ["c23", "w4"]}
      ]},
      {"id": "it-emr", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [
        {"id": "emr-cust", "name": "Lead region: first packaging customers, served from Milan", "institution": "Regione Emilia-Romagna", "via": "your customers", "status": "open", "why": "Mechatronics in its S3; regional money reaches customers, not the Srl without a site.", "cite": ["c25", "judgement"]}
      ]},
      {"id": "it-ven", "level": "regional", "label": "Veneto", "country": "IT", "doors": [
        {"id": "ven-wave2", "name": "Second wave", "institution": "Regione Veneto", "status": "park", "why": "Smart manufacturing in its S3; enter when the service team grows.", "cite": ["c24", "judgement"]}
      ]},
      {"id": "it-pie", "level": "regional", "label": "Piedmont", "country": "IT", "doors": [
        {"id": "pie-wave2", "name": "Second wave", "institution": "Regione Piemonte", "status": "park", "why": "Advanced manufacturing in its S3; enter when the service team grows.", "cite": ["c22", "judgement"]}
      ]},
      {"id": "it-tos", "level": "regional", "label": "Tuscany", "country": "IT", "doors": [
        {"id": "tos-later", "name": "Later", "institution": "Regione Toscana", "status": "park", "why": "Smart, sustainable business in its S3; weaker fit.", "cite": ["c26", "judgement"]}
      ]},
      {"id": "it-laz", "level": "regional", "label": "Lazio (Rome)", "country": "IT", "doors": [
        {"id": "laz-park", "name": "Parked unless named customers", "institution": "Regione Lazio", "status": "park", "why": "Its S3 does not name manufacturing; weak fit for metalworking and packaging.", "cite": ["c27", "judgement"]}
      ]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "regions", "label": "Regional roll-out", "steps": [
        {"id": "y1", "label": "Year one: Lombardy and Emilia-Romagna, served from Milan", "start": 0, "end": 12, "owner": "client", "status": "planned", "cite": ["c23", "c25", "judgement"]},
        {"id": "y2", "label": "Second wave: Veneto and Piedmont", "start": 12, "end": 24, "owner": "client", "status": "planned", "depends_on": ["y1"], "cite": ["c22", "c24", "judgement"]},
        {"id": "rome-no", "label": "Not yet: Rome, unless the sales lead has named customers", "start": 0, "end": 1, "owner": "client", "status": "blocked", "cite": ["c27", "judgement"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "spread", "kind": "flag", "severity": "medium", "title": "Six regions with five to ten people stretches service coverage", "fix": "Two lead regions in year one.", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [c22] [Piedmont S3](https://www.regione.piemonte.it/web/node/13709)
- [c23] [Lombardy S3](https://www.regione.lombardia.it/ricerca-e-innovazione/governance-e-politiche-per-l-ecosistema-di-rei/strategia-di-specializzazione-intelligente)
- [c24] [Veneto S3](https://www.regione.veneto.it/web/attivita-produttive/smart-specialisation-strategy)
- [c25] [Emilia-Romagna S3](https://fesr.regione.emilia-romagna.it/s3)
- [c26] [Tuscany S3](https://www.regione.toscana.it/cos-%C3%A8-la-strategia-di-ricerca-e-innovazione-s3)
- [c27] [Lazio S3](https://www.lazioeuropa.it/s3/)
- [c28] DL 69/2013 art. 2, normattiva.it
- [w2] [Assolombarda, Fondo di Garanzia 2026](https://www.assolombarda.it/servizi/credito-finanza-e-incentivi/informazioni/decreto-liquidita-guida-operativa-per-finanziamenti-oltre-a-25-000-euro-garantiti-dal-fondo-di-garanzia), retrieved 2026-12-13
- [w4] [Regione Lombardia, Fondo di Garanzia Lombardia](https://www.regione.lombardia.it/attivita-produttive-imprese/sostegno-alle-imprese/fondo-di-garanzia-lombardia--misura-per-sostenere-l-accesso-al-credito-delle-imprese-e-dei-lavoratori-autonomi-lombardi), retrieved 2026-12-13
- [w6] [Assolombarda, Nuovo iperammortamento](https://www.assolombarda.it/servizi/fisco/guida-agevolazioni-fiscali/sezioni/transizione-5.0/iperammortamento/lagevolazione), retrieved 2026-12-13

## Turn 9: the founder (brief, script)

> We are running out of time on our side. Can you write up what we have as a brief now?

## Turn 9: Wincent

# Robots-as-a-service into Italy: brief, 13 December 2026

## The answer
Neither start-up innovativa nor Art. 106: the GmbH is past the 60-month limit [c14], and Art. 106 is the licence of whoever finances customers, not yours [c18]. Finance the robots your Milan Srl will own through your German house bank with KfW's ERP SME loan, which funds German companies' subsidiaries abroad up to EUR 25M per project [w8] (judgement). Add one Italian lessor so customers who prefer to lease claim Italy's machinery incentives [c28][w2][w6]; start in Lombardia and Emilia-Romagna (judgement).

## Your next three moves
1. **This week:** your CFO asks your house bank's relationship manager to file KfW's ERP SME loan for the Srl's first fleet, before any robot is ordered [w8].
2. **By 31 December:** incorporate the Milan Srl; your lawyer settles lease or service with Regina; your tax adviser confirms super-depreciation for robots (judgement).
3. **By March 2027:** choose one Italian lessor; ask whether it holds EU guarantee cover [w5].

## Who to talk to
| Route | Body > directorate > unit (what it handles) | Person, role, as of | Why this level |
|---|---|---|---|
| Germany (DE): KfW ERP SME loan | Your house bank > corporate clients (files with KfW) [w8] | Your relationship manager. Escalation: Melanie Kehr, KfW Board, domestic promotional business, 2026-11-18, placed by chart layout [c237] | The bank decides the credit; KfW only if it stalls |
| Italy: customer leases | Italian lessor > vendor-leasing desk | Head of vendor leasing: no holder published (org charts checked; lessor not yet chosen) | Files Sabatini and Guarantee Fund requests (judgement) |
| Italy: Sabatini and Guarantee Fund rules | MIMIT > DG Business Incentives > Division V, access to credit [c169] | Antonio Cuoco, head of unit, 2026-12-06, verify before contacting [c182] | Owns credit-access schemes; Sabatini ownership unverified |
| Lombardia: regional guarantee | DG Economic Development > Start-ups, innovation and access to credit | Gessyca Golia, head, 2026-12-06, placed by chart layout [c150] | Owns credit access in Lombardia |
| Emilia-Romagna: customers' regional support | DG Economic Development > Financial instruments area | Elissa Piantini, head, 2026-12-06 [c175] | Runs the region's financial instruments |
| EU: InvestEU cover behind the lessor | EIF > Client Services > Guarantee Services | Gianluca Palermo, head, 2026-11-18 [c180] | Your lessor applies [w5] |

Parked: Veneto and Piemonte, second wave [c24][c22]; Toscana later [c26]; Lazio, whose strategy omits manufacturing [c27]. Start-up innovativa shut [c14][w7]; Art. 106 not needed [c18].

## What to expect on the lead route
- Steps: house bank checks credit and SME declaration, forwards to KfW; funds drawable for 36 months [w8].
- Time: weeks, set by your bank (unverified).
- Odds: good if the bank already lends to the group (judgement); bank-standard collateral, no legal right to the loan [w8].

## What we need you to decide
1. Own fleet through KfW as lead, customer leasing as complement: we recommend yes.
2. The Srl borrows, guaranteed by the GmbH: we recommend yes (judgement).
3. Rome parked unless your sales lead names customers: we recommend yes.

## Detail

### Options weighed
- **KfW ERP SME loan, through your house bank (lead).** Open to subsidiaries of German companies based abroad, SMEs under 250 staff and EUR 50M turnover, up to EUR 25M per project, up to 100% of eligible costs, investment terms up to 20 years [w8]. Your group's 120 staff and EUR 18M fit, if your owners do not push the group over (judgement). It keeps your offer a pure service. This replaces my earlier lean toward customer leasing (judgement).
- **Customer finance leases via an Italian lessor (complement).** Each customer carries its own EUR 5M Guarantee Fund cap at 80% on investment loans [w2], claims Nuova Sabatini on the lease [c28], and the super-depreciation on lease payments for investments from 1 January 2026 to 30 September 2028 [w6]. The customer carries the cost (judgement).
- **Guarantee Fund on the Srl's own debt.** EUR 5M guaranteed per company [w2]: about a fifth of EUR 30M (judgement).
- **Lombardia guarantee fund.** Tops up national cover through loan-guarantee cooperatives, about EUR 20M for the region, for firms with a site in Lombardia [w4].
- **InvestEU innovation and digitalisation guarantee.** Leasing companies may apply as intermediaries for SMEs and small mid-caps until 30 June 2027 [w5].
- **Nuova Sabatini for the Srl's own fleet:** probe; goods must sit at your own Italian site [w1].
- **SACE:** parked; whether SMEs qualify is unverified.
- **Start-up innovativa:** shut for the GmbH [c14]; a new Srl would exceed the EUR 5M production cap from year two and likely fail the innovation test [w7].
- **Art. 106:** your lessor's licence [c18].

### Plan
- This week: house bank on KfW 365 or 366; CFO on banks' Italian branches.
- This month: Srl incorporated; lease-or-service answered.
- This quarter: lessor chosen; first KfW tranche committed; first robots ordered after the application [w8].
- Later: Veneto and Piemonte when the service team grows (judgement).
- Not yet: no Bank of Italy filing; no start-up innovativa registration; no robot orders before the KfW application or before a lender files a Guarantee Fund request [w8][c35].

### Risks and flags
- Starting before applying voids the KfW loan [w8]; a loan approved before the Guarantee Fund request loses the cover [c35].
- KfW excludes purchases between linked companies [w8]: the Srl buys robots from the manufacturer, not from the GmbH.
- KfW's interest subsidy is state aid under the de minimis or SME investment rules; combining it with Italian aid on the same robots must stay within the ceilings [w8][c38].
- Lease or service, and who owns the robot in a customer lease: handed to Regina with your lawyer.
- Start-up innovativa is a self-declaration [c17]; registering without meeting the tests is a legal risk (judgement); with Regina.
- 2027 Guarantee Fund rules: EUR 5M cap proposed to stay, cover may fall to 40-70% by risk class [w3].

### Watchlist
- 2027 Budget Law and Guarantee Fund decree [w3].
- Lombardia guarantee fund notice, due by mid-February 2027 [w4].
- InvestEU call closes 30 June 2027 [w5].
- Super-depreciation window closes 30 September 2028 [w6].

### Precedents
- Guarantee Fund backing a robot-rental fleet: none found (judgement: first of a kind).
- KfW ERP SME loan for a German SME's Italian subsidiary: none found in our records.

### Open questions
- Which banks have Italian branches; will the GmbH guarantee the Srl (CFO).
- Are your robots connected to customers' production systems (super-depreciation).
- Signed or named customers in Rome (sales lead).

### Sources
- [c14][c17] DL 179/2012 art. 25, normattiva.it
- [c18] Italian Banking Act (TUB) art. 106, normattiva.it
- [c22]–[c27] Regional innovation strategies (S3): [Piemonte](https://www.regione.piemonte.it/web/node/13709), [Lombardia](https://www.regione.lombardia.it/ricerca-e-innovazione/governance-e-politiche-per-l-ecosistema-di-rei/strategia-di-specializzazione-intelligente), [Veneto](https://www.regione.veneto.it/web/attivita-produttive/smart-specialisation-strategy), [Emilia-Romagna](https://fesr.regione.emilia-romagna.it/s3), [Toscana](https://www.regione.toscana.it/cos-%C3%A8-la-strategia-di-ricerca-e-innovazione-s3), [Lazio](https://www.lazioeuropa.it/s3/)
- [c28] DL 69/2013 art. 2 (Nuova Sabatini), normattiva.it
- [c35][c38] SME Guarantee Fund (Fondo di Garanzia), operating rules 2023 (Disposizioni operative)
- [c150] [Regione Lombardia organisation chart](https://www.regione.lombardia.it/direzioni-generali/direzione-generale-sviluppo-economico/organizzazione-e-uffici/sch-sostegno-investimenti-innovazione-imprese-cooperazione)
- [c169][c182] IndicePA public register, MIMIT units
- [c175] [Emilia-Romagna organisation chart, 1 Sep 2026](https://trasparenza.regione.emilia-romagna.it/organizzazione/uffici/organigramma_complessivo_aggiornato_al_1_settembre_2026.pdf/@@download/file)
- [c180] [EIF organisation chart](https://www.eif.org/files/governance/eif-organisational-chart.pdf)
- [c237] [KfW Management Board](https://www.kfw.de/%C3%9Cber-die-KfW/Arbeitsweise-und-Unternehmensf%C3%BChrung/Vorstand/)
- [w1] [MIMIT, Nuova Sabatini FAQ](https://www.mimit.gov.it/it/assistenza/domande-frequenti/beni-strumentali-nuova-sabatini-domande-frequenti-faq), retrieved 2026-12-13
- [w2] [Assolombarda, Fondo di Garanzia 2026](https://www.assolombarda.it/servizi/credito-finanza-e-incentivi/informazioni/decreto-liquidita-guida-operativa-per-finanziamenti-oltre-a-25-000-euro-garantiti-dal-fondo-di-garanzia), retrieved 2026-12-13
- [w3] 2027 Budget Law press: [ItaliaOggi](https://www.italiaoggi.it/diritto-e-fisco/diritto-e-impresa/credito-stabilizzate-le-garanzie-del-fondo-pmi-sui-5-mln-a-impresa-p0yd76cl), [PLTV](https://www.pltv.it/news-credito/credit-regulations/fondo-di-garanzia-pmi-nel-2027-reintrodotte-le-coperture-graduate), [Portale Impresa](https://portaleimpresa.it/manovra-2027-emendamenti-governo-fondo-garanzia-pmi/), retrieved 2026-12-13
- [w4] [Regione Lombardia, Fondo di Garanzia Lombardia](https://www.regione.lombardia.it/attivita-produttive-imprese/sostegno-alle-imprese/fondo-di-garanzia-lombardia--misura-per-sostenere-l-accesso-al-credito-delle-imprese-e-dei-lavoratori-autonomi-lombardi), retrieved 2026-12-13
- [w5] [EIF, InvestEU Innovation and Digitalisation Capped Guarantee](https://www.eif.org/guarantee-products/all/investeu-innovation-digitalisation-capped-guarantee), retrieved 2026-12-13
- [w6] [Assolombarda, Nuovo iperammortamento](https://www.assolombarda.it/servizi/fisco/guida-agevolazioni-fiscali/sezioni/transizione-5.0/iperammortamento/lagevolazione), retrieved 2026-12-13
- [w7] [normattiva, DL 179/2012 art. 25](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2012-10-18;179~art25), retrieved 2026-12-13
- [w8] [KfW Merkblatt 365, ERP-Förderkredit KMU, Stand 10.12.2025](https://www.kfw.de/PDF/Download-Center/F%C3%B6rderprogramme-%28Inlandsf%C3%B6rderung%29/PDF-Dokumente/6000004842_M_365.pdf), retrieved 2026-12-13. Quotes: projects abroad open to "Tochtergesellschaften deutscher Unternehmen mit Sitz im Ausland"; "maximal 25 Millionen Euro pro Vorhaben"; "Ihren Antrag stellen Sie bei einem Finanzierungspartner Ihrer Wahl vor Beginn des Vorhabens"; purchases "zwischen verbundenen Unternehmen" excluded.

```mandate-board
{
  "title": "Robots-as-a-service into Italy: financing a EUR 30M fleet",
  "stage": "write_up",
  "answer": {
    "lines": [
      "Neither start-up innovativa nor Art. 106: the GmbH is past 60 months, and Art. 106 is the licence of whoever finances customers.",
      "Lead: the Milan Srl's own fleet, financed by KfW's ERP SME loan through your German house bank, up to EUR 25M per project.",
      "Complement: one Italian lessor for customers who prefer to lease, with Sabatini, the Guarantee Fund and super-depreciation.",
      "Year one in Lombardia and Emilia-Romagna; Veneto and Piemonte next; Rome parked."
    ],
    "confidence": "medium",
    "confidence_why": "KfW eligibility is cited; your bank's appetite, the SME test with your owners and the lease-or-service reading are open.",
    "open_question": "Will your house bank file the KfW loan for the Srl, with a GmbH guarantee?",
    "cite": ["c14", "c18", "w8", "c28", "w2", "w6", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "de", "level": "national", "label": "Germany (group)", "country": "DE", "doors": [
        {"id": "kfw-erp", "name": "KfW ERP SME loan (365, or 366 with risk relief)", "institution": "KfW, for the Federal Ministry for Economic Affairs and Energy", "via": "your German house bank", "status": "open", "why": "Funds German companies' subsidiaries abroad; up to EUR 25M per project, up to 100% of eligible costs.", "conditions": ["SME: under 250 staff, up to EUR 50M turnover, group counted", "Apply before the project starts", "No purchases between linked companies", "Bank-standard collateral"], "cite": ["w8"]},
        {"id": "de-bank", "name": "German leasing partner", "institution": "Your current lessor", "status": "shut", "why": "Does not work in Italy (your words).", "cite": ["judgement"]}
      ]},
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eu-backed", "name": "InvestEU innovation and digitalisation guarantee, through a lessor or bank", "institution": "European Investment Fund", "via": "your Italian lessor or bank", "status": "probe", "why": "Leasing companies may apply as intermediaries for SMEs and small mid-caps, until 30 June 2027.", "cite": ["w5"]}
      ]},
      {"id": "it-nat", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "cust-lease", "name": "Customer finance lease with Guarantee Fund, Nuova Sabatini and super-depreciation", "institution": "Italian lessor; Mediocredito Centrale; Ministry of Enterprises", "via": "the customer as lessee", "status": "open", "why": "Each customer brings its own EUR 5M cap, subsidy and tax uplift; the customer carries the cost.", "cite": ["w2", "c28", "w6"]},
        {"id": "fdg", "name": "SME Guarantee Fund on the Srl's own debt", "institution": "Mediocredito Centrale for the Ministry of Enterprises", "via": "your lender files", "status": "open", "why": "EUR 5M guaranteed at 80%: about a fifth of the fleet.", "conditions": ["Loan not approved before the request unless conditional on it"], "cite": ["w2", "c35"]},
        {"id": "sab", "name": "Nuova Sabatini for the Srl's own fleet", "institution": "Ministry of Enterprises", "status": "probe", "why": "Goods must sit at your own Italian site; yours sit at customers'.", "cite": ["w1"]},
        {"id": "sace", "name": "SACE guarantees above the Fund's cap", "institution": "SACE", "status": "park", "why": "Whether SMEs qualify is unverified.", "cite": ["unverified"]},
        {"id": "sui", "name": "Start-up innovativa", "institution": "Business register", "status": "shut", "why": "GmbH past 60 months; a new Srl would exceed the EUR 5M production cap and likely fail the innovation test.", "cite": ["c14", "w7"]},
        {"id": "a106", "name": "Art. 106 lending licence", "institution": "Bank of Italy", "status": "park", "why": "Not needed: your lessor holds it.", "cite": ["c18", "judgement"]}
      ]},
      {"id": "it-lom", "level": "regional", "label": "Lombardia", "country": "IT", "doors": [
        {"id": "fgl", "name": "Fondo di Garanzia Lombardia, line 1A", "institution": "Regione Lombardia, managed by Finlombarda", "via": "loan-guarantee cooperatives", "status": "probe", "why": "Tops up national cover for firms with a site in Lombardia; notice due by mid-February 2027.", "cite": ["w4", "c23"]}
      ]},
      {"id": "it-emr", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [
        {"id": "emr-cust", "name": "Regional support for your customers' investments", "institution": "Regione Emilia-Romagna, financial instruments area", "via": "your customers", "status": "probe", "why": "Mechatronics in its S3; the Srl has no site there.", "cite": ["c25", "c175", "judgement"]}
      ]},
      {"id": "it-ven", "level": "regional", "label": "Veneto", "country": "IT", "doors": [
        {"id": "ven-wave2", "name": "Second wave", "institution": "Regione Veneto", "status": "park", "why": "Smart manufacturing in its S3; when the service team grows.", "cite": ["c24", "judgement"]}
      ]},
      {"id": "it-pie", "level": "regional", "label": "Piemonte", "country": "IT", "doors": [
        {"id": "pie-wave2", "name": "Second wave", "institution": "Regione Piemonte", "status": "park", "why": "Advanced manufacturing in its S3; when the service team grows.", "cite": ["c22", "judgement"]}
      ]},
      {"id": "it-tos", "level": "regional", "label": "Toscana", "country": "IT", "doors": [
        {"id": "tos-later", "name": "Later", "institution": "Regione Toscana", "status": "park", "why": "Weaker fit.", "cite": ["c26", "judgement"]}
      ]},
      {"id": "it-laz", "level": "regional", "label": "Lazio (Rome)", "country": "IT", "doors": [
        {"id": "laz-park", "name": "Parked unless named customers", "institution": "Regione Lazio", "status": "park", "why": "Its S3 does not name manufacturing.", "cite": ["c27"]}
      ]}
    ]
  },
  "hierarchies": [
    {
      "id": "kfw-chain",
      "title": "Lead route: KfW through your house bank",
      "explains": "The federal economy ministry commissions the ERP SME loan; KfW runs it; your house bank files and decides the credit.",
      "nodes": [
        {"id": "bmwe", "label": "Federal Ministry for Economic Affairs and Energy", "kind": "ministry", "cite": ["w8"]},
        {"id": "kfw", "label": "KfW, domestic promotional business", "kind": "institution", "parent": "bmwe", "person": "Melanie Kehr, Board member, as of 2026-11-18 (chart layout): escalation only", "cite": ["c237"]},
        {"id": "erp", "label": "ERP SME loan 365/366", "kind": "programme", "parent": "kfw", "status": "open", "note": "Subsidiaries abroad; EUR 25M per project; apply before starting.", "cite": ["w8"]},
        {"id": "hausbank", "label": "Your house bank, corporate clients", "kind": "channel", "parent": "erp", "target": true, "person": "Your relationship manager", "status": "open", "cite": ["w8"]}
      ],
      "cite": ["w8", "c237"]
    },
    {
      "id": "it-chain",
      "title": "Who runs the Italian money",
      "explains": "The ministry's incentives directorate owns the credit-access schemes; Lombardia and Emilia-Romagna each have a unit for credit and financial instruments.",
      "nodes": [
        {"id": "mimit", "label": "Ministry of Enterprises and Made in Italy", "kind": "ministry", "cite": ["c157"]},
        {"id": "dgiai", "label": "DG Business Incentives", "kind": "division", "parent": "mimit", "note": "Director General Giuseppe Bronzino, as of 2026-12-06", "cite": ["c157"]},
        {"id": "div5", "label": "Division V: access to credit and risk capital", "kind": "unit", "parent": "dgiai", "target": true, "person": "Antonio Cuoco, head of unit, as of 2026-12-06 (register; verify before contacting)", "note": "Ownership of Sabatini to confirm.", "cite": ["c169", "c182", "unverified"]},
        {"id": "mcc", "label": "Mediocredito Centrale (Guarantee Fund manager)", "kind": "institution", "parent": "mimit", "note": "Request comes through your lender.", "cite": ["c144"]},
        {"id": "lom", "label": "Regione Lombardia, DG Economic Development", "kind": "regional_body", "cite": ["c150"]},
        {"id": "lom-unit", "label": "Start-ups, innovation and access to credit", "kind": "unit", "parent": "lom", "target": true, "person": "Gessyca Golia, head, as of 2026-12-06 (chart layout)", "cite": ["c150"]},
        {"id": "emr", "label": "Regione Emilia-Romagna, DG Economic Development", "kind": "regional_body", "note": "Director General Roberto Ricci Mingani, as of 2026-12-06", "cite": ["c174"]},
        {"id": "emr-unit", "label": "Financial instruments area", "kind": "unit", "parent": "emr", "target": true, "person": "Elissa Piantini, head, as of 2026-12-06", "cite": ["c175"]}
      ],
      "cite": ["c150", "c157", "c175", "c182"]
    }
  ],
  "networks": [
    {
      "id": "money-ties",
      "title": "Who backs whom around your fleet",
      "explains": "KfW backs your house bank's loan; the EIF and the Guarantee Fund back the Italian lessor's leases to your customers.",
      "nodes": [
        {"id": "n-bmwe", "label": "Federal Ministry for Economic Affairs and Energy", "kind": "ministry", "cite": ["w8"]},
        {"id": "n-kfw", "label": "KfW", "kind": "bank", "cite": ["w8"]},
        {"id": "n-bank", "label": "Your house bank", "kind": "bank", "cite": ["w8"]},
        {"id": "n-eif", "label": "European Investment Fund", "kind": "institution", "cite": ["w5"]},
        {"id": "n-mcc", "label": "Mediocredito Centrale", "kind": "institution", "cite": ["c144"]},
        {"id": "n-lessor", "label": "Italian lessor", "kind": "bank", "cite": ["judgement"]}
      ],
      "edges": [
        {"from": "n-bmwe", "to": "n-kfw", "kind": "funds", "label": "commissions the ERP loan", "cite": ["w8"]},
        {"from": "n-kfw", "to": "n-bank", "kind": "funds", "label": "refinances the loan", "cite": ["w8"]},
        {"from": "n-eif", "to": "n-lessor", "kind": "funds", "label": "guarantee, if selected", "cite": ["w5"]},
        {"from": "n-mcc", "to": "n-lessor", "kind": "funds", "label": "guarantees customer leases", "cite": ["w2"]}
      ],
      "cite": ["w8", "w5", "w2"]
    }
  ],
  "process_maps": [
    {
      "id": "kfw-process",
      "title": "How the KfW ERP SME loan is obtained",
      "explains": "Your bank files with KfW before any robot is ordered; KfW commits; you draw for up to 36 months.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "client", "name": "Milan Srl and GmbH", "side": "market"},
        {"id": "bank", "name": "Your house bank", "side": "market"},
        {"id": "kfw", "name": "KfW", "side": "public-capital"}
      ],
      "steps": [
        {"id": "apply", "label": "Apply through your house bank", "kind": "document", "actor": "client", "cite": ["w8"], "gates": [{"label": "Before the project starts", "cite": ["w8"]}, {"label": "SME self-declaration, group counted", "cite": ["w8"]}, {"label": "De minimis declaration", "cite": ["w8"]}]},
        {"id": "credit", "label": "Bank checks credit and collateral, sets the price class", "kind": "decision", "actor": "bank", "timing": "weeks (unverified)", "cite": ["w8"], "gates": [{"label": "Bank-standard collateral", "cite": ["w8"]}, {"label": "No purchases between linked companies", "cite": ["w8"]}]},
        {"id": "commit", "label": "KfW commits", "kind": "decision", "actor": "kfw", "cite": ["w8"], "gates": [{"label": "No legal right to the loan", "cite": ["w8"]}]},
        {"id": "draw", "label": "Draw in tranches as robots are bought", "kind": "step", "actor": "client", "timing": "up to 36 months", "cite": ["w8"]}
      ],
      "flow": [{"from": "apply", "to": "credit"}, {"from": "credit", "to": "commit", "label": "bank approves"}, {"from": "commit", "to": "draw"}],
      "leverage": [
        {"id": "lv-bank", "at": "bank", "kind": "door_opener", "label": "Your existing house bank", "why": "It already knows the group's credit.", "how": "Your CFO asks the relationship manager this week.", "side": "market", "cite": ["judgement"]},
        {"id": "lv-start", "at": "apply", "kind": "blocker", "label": "Starting before applying", "why": "It voids the loan.", "how": "No robot orders until the application is filed.", "side": "public-capital", "cite": ["w8"]},
        {"id": "lv-esc", "at": "kfw", "kind": "pressure_point", "label": "KfW domestic promotional business", "why": "Escalation if the bank stalls on a foreign subsidiary.", "how": "Through the bank first; the Board member only as a last resort.", "side": "public-capital", "cite": ["c237"]}
      ],
      "cite": ["w8"]
    }
  ],
  "stakeholders": {
    "institutions": [
      {"id": "s-bank", "name": "Your German house bank", "side": "market", "country": "DE", "units": [{"id": "s-bank-corp", "name": "Corporate clients", "roles": [
        {"id": "rm", "role": "Relationship manager", "priority": "P1", "reach": "Your CFO", "status": "to_approach", "cite": ["w8"]},
        {"id": "bank-promo", "role": "Promotional loans desk", "priority": "P2", "reach": "Forwarded by the relationship manager", "status": "to_approach", "cite": ["judgement"]}
      ]}]},
      {"id": "s-kfw", "name": "KfW", "side": "public-capital", "country": "DE", "units": [{"id": "s-kfw-board", "name": "Domestic promotional business", "roles": [
        {"id": "kehr", "role": "Melanie Kehr, Board member, as of 2026-11-18 (chart layout): escalation only", "priority": "P2", "reach": "Only if the bank stalls", "status": "to_approach", "cite": ["c237"]}
      ]}]},
      {"id": "lessor", "name": "Italian lessor (to choose)", "side": "market", "country": "IT", "units": [{"id": "lessor-vendor", "name": "Vendor-leasing desk", "roles": [
        {"id": "lessor-head", "role": "Head of vendor leasing (no holder published)", "priority": "P1", "reach": "Through your banks' Italian branches", "status": "to_approach", "cite": ["judgement"]},
        {"id": "lessor-agev", "role": "Head of subsidised finance", "priority": "P2", "reach": "Forwarded by the P1", "status": "to_approach", "cite": ["judgement"]}
      ]}]},
      {"id": "mimit-s", "name": "Ministry of Enterprises and Made in Italy", "side": "political", "country": "IT", "units": [{"id": "dgiai-s", "name": "DG Business Incentives", "roles": [
        {"id": "cuoco", "role": "Antonio Cuoco, head of Division V, as of 2026-12-06 (verify before contacting)", "priority": "P1", "reach": "Sabatini question on robots at customer sites", "status": "to_approach", "cite": ["c182"]},
        {"id": "bronzino", "role": "Giuseppe Bronzino, Director General, as of 2026-12-06", "priority": "P2", "reach": "Escalation only", "status": "to_approach", "cite": ["c157"]}
      ]}]},
      {"id": "lom-s", "name": "Regione Lombardia", "side": "public-capital", "country": "IT", "units": [{"id": "lom-credit", "name": "Start-ups, innovation and access to credit", "roles": [
        {"id": "golia", "role": "Gessyca Golia, head, as of 2026-12-06 (chart layout)", "priority": "P1", "reach": "Regional top-up and welcome for the Milan Srl", "status": "to_approach", "cite": ["c150"]},
        {"id": "finlo", "role": "Finlombarda, fund manager", "priority": "P2", "reach": "Once the notice is out", "status": "to_approach", "cite": ["w4"]}
      ]}]},
      {"id": "emr-s", "name": "Regione Emilia-Romagna", "side": "public-capital", "country": "IT", "units": [{"id": "emr-fin", "name": "Financial instruments area", "roles": [
        {"id": "piantini", "role": "Elissa Piantini, head, as of 2026-12-06", "priority": "P1", "reach": "Support for your customers' investments", "status": "to_approach", "cite": ["c175"]},
        {"id": "borioni", "role": "Marco Borioni, head of general, legal affairs and financial instruments, as of 2026-12-06", "priority": "P2", "reach": "Adjacent unit", "status": "to_approach", "cite": ["c176"]}
      ]}]},
      {"id": "eif-s", "name": "European Investment Fund", "side": "public-capital", "country": "EU", "units": [{"id": "eif-g", "name": "Guarantee Services", "roles": [
        {"id": "palermo", "role": "Gianluca Palermo, Head of Guarantee Services, as of 2026-11-18", "priority": "P2", "reach": "Through your chosen lessor, which applies", "status": "to_approach", "cite": ["c180"]}
      ]}]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 30000000, "label": "Robot fleet in Italy over three years"},
    "instruments": [
      {"id": "kfw-loan", "name": "KfW ERP SME loan via house bank", "type": "loan", "amount": 25000000, "terms": "Carries the Srl's fleet cost; cheap because the ERP fund subsidises the rate and terms run up to 20 years", "status": "planned", "cite": ["w8"]},
      {"id": "fdg-cover", "name": "SME Guarantee Fund cover on Italian debt", "type": "guarantee_debt", "terms": "Up to EUR 5M guaranteed at 80%; lowers the price of Italian bank or lessor debt", "status": "probe", "cite": ["w2"]},
      {"id": "cust-lease-f", "name": "Customer finance leases", "type": "customer_side", "terms": "Customer carries the robot's cost, cheap for it with Sabatini, its own guarantee and super-depreciation", "status": "probe", "cite": ["w2", "c28", "w6"]},
      {"id": "eu-cover", "name": "EU guarantee behind the lessor", "type": "guarantee_debt", "terms": "Lets the lessor price customer leases lower", "status": "probe", "cite": ["w5"]},
      {"id": "fgl-cover", "name": "Lombardia top-up cover", "type": "guarantee_debt", "terms": "Raises cover on part of the guaranteed slice; small", "status": "probe", "cite": ["w4"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This week and month", "steps": [
        {"id": "kfw-ask", "label": "CFO asks house bank to file KfW ERP SME loan", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["w8"]},
        {"id": "srl", "label": "Incorporate the Milan Srl", "start": 0, "end": 0.6, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "regina", "label": "Lease or service: Regina with your lawyer", "start": 0, "end": 1, "owner": "us", "status": "active", "cite": ["judgement"]},
        {"id": "tax", "label": "Tax adviser: robots and super-depreciation", "start": 0, "end": 1, "owner": "client", "status": "planned", "cite": ["w6"]},
        {"id": "no-order", "label": "Not yet: robot orders before the KfW application", "start": 0, "end": 1, "owner": "client", "status": "blocked", "depends_on": ["kfw-ask"], "cite": ["w8"]},
        {"id": "no-sui", "label": "Not to do: start-up innovativa registration or Art. 106 filing", "start": 0, "end": 1, "owner": "client", "status": "blocked", "cite": ["w7", "c18"]}
      ]},
      {"id": "quarter", "label": "This quarter", "steps": [
        {"id": "lessor", "label": "Choose an Italian lessor; ask about EU cover", "start": 1, "end": 3, "owner": "client", "status": "planned", "cite": ["w5"]},
        {"id": "kfw-commit", "label": "First KfW tranche committed", "start": 2, "milestone": true, "owner": "institution", "status": "planned", "depends_on": ["kfw-ask"], "cite": ["w8"]},
        {"id": "first-fleet", "label": "First robots ordered and deployed in Lombardia and Emilia-Romagna", "start": 2.5, "end": 6, "owner": "client", "status": "planned", "depends_on": ["kfw-commit", "srl"], "cite": ["judgement"]}
      ]},
      {"id": "later", "label": "Later", "steps": [
        {"id": "wave2", "label": "Veneto and Piemonte", "start": 12, "end": 24, "owner": "client", "status": "planned", "depends_on": ["first-fleet"], "cite": ["c22", "c24", "judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-fdg-2027", "label": "2027 Budget Law: Guarantee Fund cap and graduated cover", "start": 0.5, "milestone": true, "owner": "us", "status": "planned", "cite": ["w3"]},
        {"id": "w-fgl", "label": "Lombardia guarantee fund notice due", "start": "2027-02-16", "milestone": true, "owner": "us", "status": "planned", "cite": ["w4"]},
        {"id": "w-eif-close", "label": "InvestEU innovation and digitalisation call closes", "start": "2027-06-30", "milestone": true, "owner": "us", "status": "planned", "cite": ["w5"]},
        {"id": "w-hyper", "label": "Super-depreciation window closes", "start": "2028-09-30", "milestone": true, "owner": "us", "status": "planned", "cite": ["w6"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "kfw-start", "kind": "deal_breaker", "severity": "high", "title": "Starting before applying voids the KfW loan", "fix": "File through the bank before any order.", "cite": ["w8"]},
    {"id": "sequence", "kind": "deal_breaker", "severity": "high", "title": "Loan approved before the Guarantee Fund request loses the cover", "fix": "Lender files the request first.", "cite": ["c35"]},
    {"id": "linked", "kind": "deal_breaker", "severity": "high", "title": "KfW excludes purchases between linked companies", "fix": "The Srl buys robots from the manufacturer, not the GmbH.", "cite": ["w8"]},
    {"id": "cumulation", "kind": "flag", "severity": "medium", "title": "KfW aid plus Italian aid on the same robots", "fix": "Stay within de minimis or SME investment ceilings.", "cite": ["w8", "c38"]},
    {"id": "sme-test", "kind": "flag", "severity": "medium", "title": "SME test counts linked owners", "fix": "Check your shareholders against 250 staff / EUR 50M.", "cite": ["w8", "judgement"]},
    {"id": "raas-lending", "kind": "flag", "severity": "medium", "title": "Lease or service, and who owns the robot: Regina", "fix": "Settle before contracts are drafted.", "cite": ["judgement"]},
    {"id": "sui-declaration", "kind": "flag", "severity": "high", "title": "Start-up innovativa is a self-declaration", "fix": "Do not register; with Regina.", "cite": ["c17", "w7"]},
    {"id": "fdg-2027", "kind": "flag", "severity": "low", "title": "Guarantee Fund cover may fall to 40-70% in 2027", "fix": "Watch the decree.", "cite": ["w3"]}
  ]
}
```
