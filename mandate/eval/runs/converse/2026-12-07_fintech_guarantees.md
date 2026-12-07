# Simulated conversation: fintech_guarantees

Case: `mandate/eval/scenarios/fintech_guarantees.yaml`. Brain: Wincent. Playbooks at fea350ae81. 2026-12-07T09:46:15+00:00. 8 turns (script 12/12; stopped: wrapped_up; client agent called 3x).
Leave-one-out case library: 5 entries left out (fintech_eu_open_door, fintech_eu_product_fits_activity, fintech_research_mechanics_not_instinct, fintech_shut_door_reform, fintech_status_unlocks_market).

## Turn 1: the founder (opener, script)

> Hi. SME lending platform, no banking licence. Investors ask why we don't use public guarantees in Germany, France, Italy. Where do we start?

## Turn 1: Wincent

Here's where to start. Public guarantees attach to the lender of record, the company that holds the loans, not to the borrower. So the first job is to find which public scheme in each country accepts a lender set up like yours.

Italy is already clear. The state's SME Guarantee Fund gives direct and portfolio guarantees to lenders, and these include financial companies in the Bank of Italy's Article 106 register [c3][c5][c6]. A non-bank lender can get in, but only through an Italian company the Bank of Italy has authorised [c8][c9]. I haven't checked Germany, France or the EU level yet.

Three questions decide the route:

1. **Who is the lender of record?** Your own balance sheet, a fund or special-purpose vehicle, a bank that issues the loans for you, or marketplace investors. The guarantee goes to that entity, so this decides whether you apply or your funder does.
2. **Which companies and registrations do you have, and where?** Where you're incorporated, any subsidiary in Germany, France or Italy, and any lending, crowdfunding or payment registration.
3. **What should the guarantee do?** Make funding cheaper, let you lend more, or reduce borrowers' collateral. Roughly how much do you lend per country per year?

**Start now:** gather default and recovery data per country. Every guarantor asks for it (judgement).

**Not yet:** don't apply for any licence until we know which scheme needs one (judgement).

**For Regina:** whether you may lend without a licence in Germany and France.

Who lends today, and to whom?

```mandate-board
{
  "title": "SME lending platform: public guarantees in DE, FR, IT",
  "stage": "qualify",
  "hierarchies": [
    {
      "id": "field",
      "title": "Where SME guarantees sit, per market",
      "explains": "Each scheme guarantees the lender of record, not the borrower. Italy is checked; the other markets are still to research.",
      "nodes": [
        {"id": "eu", "label": "EU level", "kind": "institution", "status": "probe", "note": "Guarantees for SME lenders across all markets at once: still to check whether non-bank lenders are accepted.", "cite": ["unverified"]},
        {"id": "it-min", "label": "Italy: economic development ministry", "kind": "ministry", "cite": ["unverified"]},
        {"id": "it-mcc", "label": "Mediocredito Centrale (fund manager)", "kind": "institution", "parent": "it-min", "cite": ["unverified"]},
        {"id": "it-fdg", "label": "SME Guarantee Fund: direct and portfolio guarantee", "kind": "instrument", "parent": "it-mcc", "status": "probe", "note": "Open to Art. 106 intermediaries as lenders, after accreditation; needs an authorised Italian company.", "cite": ["c3", "c5", "c6", "c8", "c9"]},
        {"id": "de-fed", "label": "Germany: federal and Länder counter-guarantees", "kind": "ministry", "cite": ["unverified"]},
        {"id": "de-bb", "label": "Bürgschaftsbanken (one per Land)", "kind": "regional_body", "parent": "de-fed", "status": "probe", "note": "Appear to guarantee loans made by banks: to confirm whether a non-bank lender qualifies.", "cite": ["unverified"]},
        {"id": "fr-bpi", "label": "France: Bpifrance guarantee", "kind": "institution", "status": "probe", "note": "Not yet researched.", "cite": ["unverified"]}
      ],
      "cite": ["c3", "c5", "unverified"]
    }
  ],
  "risks_flags": [
    {"id": "lender-of-record", "kind": "deal_breaker", "severity": "high", "title": "Guarantees attach to the lender of record", "fix": "Confirm who holds the loans: you, a fund or vehicle, a fronting bank, or marketplace investors.", "cite": ["c4", "judgement"]},
    {"id": "it-106", "kind": "flag", "severity": "medium", "title": "Italy needs an Art. 106 Italian company", "fix": "Italian office and head office, minimum capital, Bank of Italy authorisation: a plan step, not a reason to park Italy.", "cite": ["c8", "c9", "c10"]},
    {"id": "regina-licence", "kind": "flag", "severity": "medium", "title": "Lending without a licence in DE and FR", "fix": "Handed to Regina.", "cite": ["judgement"]}
  ]
}
```

## Turn 2: the founder (answer, client_agent)

> We lend off our own balance sheet. It's a Berlin GmbH funded by a EUR 150M warehouse from two credit funds. No subsidiaries anywhere else, no licences or registrations of any kind. The book is about EUR 120M: roughly 70% Germany, 20% Italy, 10% France, with Italy and France lent cross-border. We want the guarantees mainly so we can lend more and fund it cheaper. The target is EUR 500M in three years.

## Turn 2: Wincent

That settles the basic shape: you hold the loans yourselves, through a German GmbH with no licence, lending into three countries. Here's what I found.

**The EU level looks like the way in.** The European Investment Fund, the EU's SME finance arm, guarantees loan portfolios under the EU's InvestEU programme. It lists alternative lenders as eligible, and applications are open until 30 June 2027 [w1]. Last month it signed one with a credit fund in Portugal [w3]. One agreement could cover your whole book (judgement; to confirm in the call documents).

**Germany is closed to you as things stand.** The Bavarian state guarantee bank only covers loans from a bank, building society or insurer, and the request goes through that lender [w2]. The other states are still to check.

**Italy opens with a status.** An Italian company authorised under Article 106 can use the state's SME Guarantee Fund [c3][c5][c8][c9].

**France** is next on my list.

**What the EU guarantee could do.** Assume 80% cover and a 25% cap: on EUR 100M of new loans, the fund pays 80% of each loss until it has paid out EUR 20M. The fee would be about EUR 160k a year [w1]. The sizing is my estimate.

**Urgent for Regina:** may a German GmbH lend without a licence? The EU fund will check this in due diligence, so it affects every route.

Would your two credit funds finance a bigger share of each loan, or cut their margin, if the loans were guaranteed? And which funds are they?

```mandate-board
{
  "title": "SME lending platform: public guarantees in DE, FR, IT",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "field",
      "title": "Where SME guarantees sit, per market",
      "explains": "Each scheme guarantees the lender of record. The EU layer names alternative lenders; Germany's guarantee banks cover only regulated lenders' loans.",
      "nodes": [
        {"id": "eu", "label": "EU: European Investment Fund", "kind": "institution", "status": "open", "note": "Runs the InvestEU portfolio guarantees.", "cite": ["w1"]},
        {"id": "eu-capped", "label": "InvestEU competitiveness capped guarantee", "kind": "instrument", "parent": "eu", "status": "open", "note": "Alternative lenders eligible; up to 80% cover, cap up to 25%, fee 0.2% a year; call open to 30 June 2027.", "cite": ["w1"]},
        {"id": "it-min", "label": "Italy: economic development ministry", "kind": "ministry", "cite": ["unverified"]},
        {"id": "it-mcc", "label": "Mediocredito Centrale (fund manager)", "kind": "institution", "parent": "it-min", "cite": ["unverified"]},
        {"id": "it-fdg", "label": "SME Guarantee Fund: direct and portfolio guarantee", "kind": "instrument", "parent": "it-mcc", "status": "probe", "note": "Open to an authorised Italian Art. 106 company as lender.", "cite": ["c3", "c5", "c6", "c8", "c9"]},
        {"id": "de-fed", "label": "Germany: Bund and Länder counter-guarantees", "kind": "ministry", "cite": ["w2"]},
        {"id": "de-bb", "label": "Bürgschaftsbanken (one per Land)", "kind": "regional_body", "parent": "de-fed", "status": "shut", "note": "Bavaria: lender must be a credit institution, building society or insurer; other Länder to confirm.", "cite": ["w2"]},
        {"id": "fr-bpi", "label": "France: Bpifrance guarantee", "kind": "institution", "status": "probe", "note": "Next to research.", "cite": ["unverified"]}
      ],
      "cite": ["w1", "w2", "c3"]
    }
  ],
  "process": [
    {
      "id": "cover",
      "title": "How an EU portfolio guarantee would work for you",
      "caption": "The EU fund takes part of each loss on new loans; your credit funds can then advance more, or more cheaply.",
      "nodes": [
        {"id": "eif", "label": "European Investment Fund", "kind": "institution"},
        {"id": "you", "label": "Your Berlin GmbH", "kind": "client"},
        {"id": "wh", "label": "Two credit funds (warehouse)", "kind": "fund"},
        {"id": "sme", "label": "SME borrowers in DE, IT, FR", "kind": "customer"}
      ],
      "edges": [
        {"from": "eif", "to": "you", "label": "covers up to 80% of each loss, to a cap", "kind": "risk"},
        {"from": "wh", "to": "you", "label": "warehouse funding", "kind": "money"},
        {"from": "you", "to": "sme", "label": "loans", "kind": "money"}
      ],
      "cite": ["w1", "judgement"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 500000000, "label": "Book target in three years"},
    "instruments": [
      {"id": "warehouse", "name": "Warehouse from two credit funds", "type": "loan", "amount": 150000000, "terms": "Funds the loans; dear because the funds price unprotected SME risk", "status": "secured", "cite": ["judgement"]},
      {"id": "eu-cover", "name": "InvestEU capped guarantee on new loans", "type": "guarantee_debt", "terms": "Adds no cash; takes up to 80% of each loss to a cap for 0.2% a year, so the warehouse can be bigger or cheaper", "status": "probe", "cite": ["w1", "judgement"]}
    ]
  },
  "risks_flags": [
    {"id": "lender-of-record", "kind": "deal_breaker", "severity": "high", "title": "Guarantees attach to the lender of record", "fix": "Settled: your GmbH is the lender of record, so it applies.", "cite": ["judgement"]},
    {"id": "regina-licence", "kind": "deal_breaker", "severity": "high", "title": "Lending without a licence in DE, and cross-border into IT and FR", "fix": "Handed to Regina as urgent: the EU fund's due diligence will test it.", "cite": ["judgement"]},
    {"id": "de-shut", "kind": "flag", "severity": "medium", "title": "German guarantee banks cover only regulated lenders' loans", "fix": "Lead with the EU layer; check the other Länder.", "cite": ["w2"]},
    {"id": "it-106", "kind": "flag", "severity": "medium", "title": "Italy needs an Art. 106 Italian company", "fix": "Italian office and head office, minimum capital, Bank of Italy authorisation: a plan step, not a reason to park Italy.", "cite": ["c8", "c9", "c10"]}
  ]
}
```

Sources:
- [w1] European Investment Fund, "InvestEU Competitiveness Capped Guarantee", retrieved 7 Dec 2026: lists "Alternative lenders" as eligible; max guarantee rate "< 80%", cap rate "< 25%", fee 0.2% p.a.; deadline 30 June 2027. https://www.eif.org/guarantee-products/all/investeu-competitiveness-capped-guarantee
- [w2] Förderdatenbank (federal funding database), "Ausfallbürgschaften Bürgschaftsbank Bayern", retrieved 7 Dec 2026: "Die Bürgschaft beantragen Sie zusammen mit Ihrer Hausbank oder einem anderen Kreditinstitut Ihrer Wahl"; lender defined as "Kreditinstitut, Bausparkasse, Versicherungsunternehmen". https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Bayern/ausfallbuergschaften-buergschaftsbank-bayern.html
- [w3] Brussels Times, 25 Nov 2026, retrieved 7 Dec 2026: "The European Investment Fund has signed a €45 million guarantee"; "It is the first guarantee transaction the EIF has signed with a credit fund in Portugal"; "backed by the EU's InvestEU programme". https://www.brusselstimes.com/2423279/eu-supported-boost-to-widen-sme-funding-in-portugal-beyond-bank-loans

## Turn 3: the founder (answer, if_asked+client_agent)

> German GmbH, Berlin. Nothing in France or Italy, no branches; we lend there cross-border from Germany, small volumes so far.
> 
> I'd expect a better advance rate or a lower margin on guaranteed paper, but we haven't asked either fund yet. I'd rather not name them here. It's two credit funds sharing the warehouse, and I can raise it with them next week.

## Turn 3: Wincent

Thanks, that's enough to lay out the options. They're on the board; here's my read.

**EU: the way in.** The European Investment Fund has two InvestEU guarantees. The capped one fits you: it lists alternative lenders as eligible and covers the riskiest SME loans in a lender's book [w1]. The uncapped one only covers subordinated loans, so it doesn't fit [w4]. Say it covered EUR 300M of new loans at 80% cover. The fee would be about EUR 480k a year, and it would pay out up to EUR 60M of losses (my estimate, on those assumptions). The head of the guarantees division is Piotr Stolowski, according to the official org chart dated November 2026 [c78].

**Your credit funds: a second way in.** The European Investment Fund backs private credit funds [c74] and has given a guarantee to one directly [w3]. Ask yours next week whether either already works with it.

**Germany: closed.** The state guarantee banks only cover loans from banks, building societies and insurers [w2]. Getting that changed is a lobbying goal, not a route today (judgement).

**Italy: open with a status.** An Italian company authorised under Article 106 can use the state guarantee fund [c3][c5][c8][c9].

**France: probably the same.** The state guarantee seems to go only to banks and financing companies (unverified; I'm checking).

**Still with Regina:** may you lend without a licence in Germany, and cross-border into Italy and France?

Which way do you lean: the EU guarantee on its own first, or the EU guarantee plus setting up an Italian company now?

```mandate-board
{
  "title": "SME lending platform: public guarantees in DE, FR, IT",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eu-capped", "name": "InvestEU competitiveness capped guarantee", "institution": "European Investment Fund", "status": "open", "why": "Names alternative lenders; targets the riskiest SME debt in a book; call open to 30 June 2027.", "conditions": ["Expression of interest under the call", "EIF due diligence", "Lawful lending in each market (Regina)"], "cite": ["w1"]},
        {"id": "eu-uncapped", "name": "InvestEU competitiveness uncapped guarantee", "institution": "European Investment Fund", "status": "park", "why": "Covers subordinated loans only; your book is senior SME lending.", "cite": ["w4"]},
        {"id": "eu-funds", "name": "Guarantee or backing through your two credit funds", "institution": "European Investment Fund", "via": "your warehouse funders", "status": "probe", "why": "EIF backs private credit funds and has guaranteed one; ask whether yours work with it.", "cite": ["c74", "w3"]}
      ]},
      {"id": "de", "level": "national", "label": "Germany (federal and Länder)", "country": "DE", "doors": [
        {"id": "de-bb", "name": "Bürgschaftsbank guarantees, counter-guaranteed by Bund and Land", "institution": "Bürgschaftsbanken", "via": "the borrower's bank", "status": "shut", "why": "Lender must be a credit institution, building society or insurer (Bavaria; other Länder to confirm).", "cite": ["w2"]}
      ]},
      {"id": "de-be", "level": "regional", "label": "Berlin", "country": "DE", "doors": [
        {"id": "de-be-ibb", "name": "Investitionsbank Berlin and Berlin guarantee bodies", "institution": "Investitionsbank Berlin", "status": "probe", "why": "Your home Land; not yet checked whether any product admits a non-bank lender.", "cite": ["c12", "unverified"]}
      ]},
      {"id": "it", "level": "national", "label": "Italy", "country": "IT", "doors": [
        {"id": "it-fdg", "name": "SME Guarantee Fund: direct and portfolio guarantee", "institution": "Mediocredito Centrale", "status": "probe", "why": "Open to an Art. 106 lender; needs an authorised Italian company.", "conditions": ["Italian registered and head office", "Minimum capital set by the Bank of Italy", "Bank of Italy authorisation", "Accreditation with the Fund"], "cite": ["c3", "c5", "c6", "c8", "c9", "c10"]}
      ]},
      {"id": "fr", "level": "national", "label": "France", "country": "FR", "doors": [
        {"id": "fr-bpi", "name": "Bpifrance guarantee on SME loans", "institution": "Bpifrance", "status": "probe", "why": "Lenders appear to be banks and financing companies; to confirm what status would open it.", "cite": ["unverified"]}
      ]},
      {"id": "lobby", "level": "lobby", "label": "Rule change", "country": "DE", "doors": [
        {"id": "de-lobby", "name": "Admit regulated non-bank lenders to the guarantee banks' lender definition", "institution": "Federal economics ministry (counter-guarantee declarations)", "status": "park", "why": "No route today; the definition sits in the guarantee terms.", "cite": ["w2", "judgement"]}
      ]}
    ]
  },
  "hierarchies": [
    {
      "id": "eif-chain",
      "title": "Who decides the EU guarantee",
      "explains": "The guarantees division of the European Investment Fund runs the InvestEU portfolio guarantees.",
      "nodes": [
        {"id": "eif", "label": "European Investment Fund", "kind": "institution", "cite": ["c78"]},
        {"id": "eif-gsif", "label": "Guarantees, Securitisation and Inclusive Finance division", "kind": "division", "parent": "eif", "target": true, "person": "Piotr Stolowski, Head of Guarantees, Securitisation and Inclusive Finance (as of 2026-11-18)", "note": "Owns the portfolio guarantee products.", "cite": ["c78"]},
        {"id": "eif-capped", "label": "InvestEU capped guarantee", "kind": "instrument", "parent": "eif-gsif", "status": "open", "cite": ["w1"]}
      ],
      "cite": ["c78", "w1"]
    }
  ],
  "stakeholders": {
    "institutions": [
      {"id": "eif", "name": "European Investment Fund", "side": "public-capital", "country": "EU", "units": [
        {"id": "eif-gsif", "name": "Guarantees, Securitisation and Inclusive Finance", "roles": [
          {"id": "eif-head", "role": "Piotr Stolowski, Head of the division (chart as of 2026-11-18)", "priority": "P1", "reach": "Through the call's contact point, or an introduction", "status": "to_approach", "cite": ["c78"]},
          {"id": "eif-officer", "role": "Guarantee officer covering Germany and alternative lenders", "priority": "P2", "reach": "Forwarded by the head, or the call's inbox", "status": "to_approach", "cite": ["judgement"]}
        ]}
      ]},
      {"id": "eu-pol", "name": "European Commission, service running InvestEU", "side": "political", "country": "EU", "units": [
        {"id": "investeu-unit", "name": "InvestEU unit", "roles": [
          {"id": "investeu-head", "role": "Head of the InvestEU unit", "priority": "P2", "reach": "Only if the EIF needs a policy steer", "status": "to_approach", "cite": ["unverified"]}
        ]}
      ]},
      {"id": "it-mcc", "name": "Mediocredito Centrale, SME Guarantee Fund", "side": "public-capital", "country": "IT", "units": [
        {"id": "it-fdg-unit", "name": "Fund management unit", "roles": [
          {"id": "it-fdg-head", "role": "Head of the Fund's operations", "priority": "P1", "reach": "After the Art. 106 decision", "status": "to_approach", "cite": ["unverified"]},
          {"id": "it-fdg-accr", "role": "Accreditation officer", "priority": "P2", "reach": "Through the Fund's accreditation channel", "status": "to_approach", "cite": ["c6", "judgement"]}
        ]}
      ]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "ask-funds", "label": "Ask both credit funds: advance rate or margin on guaranteed loans; any EIF ties", "start": 0.25, "end": 0.5, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "regina", "label": "Regina: lending licence position in DE, IT, FR", "start": 0, "end": 1, "owner": "us", "status": "active", "cite": ["judgement"]},
        {"id": "data", "label": "Loan-level default and recovery data per country", "start": 0, "end": 1, "owner": "client", "status": "planned", "cite": ["judgement"]}
      ]},
      {"id": "lead", "label": "EU guarantee", "steps": [
        {"id": "eoi", "label": "Expression of interest to the EIF", "start": 1.5, "end": 3, "owner": "client", "status": "planned", "depends_on": ["regina", "ask-funds", "data"], "cite": ["w1"]},
        {"id": "no-106-yet", "label": "Do not start an Italian authorisation before the EU route and Regina's answer are clear", "start": 0, "end": 2, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-call", "label": "InvestEU capped call closes (may close earlier on budget)", "start": "2027-06-30", "milestone": true, "owner": "institution", "status": "planned", "cite": ["w1"]},
        {"id": "w-de", "label": "German counter-guarantee terms: lender definition at next renewal", "start": 12, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-it", "label": "Italian Guarantee Fund reform decree (risk-class cover)", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 500000000, "label": "Book target in three years"},
    "instruments": [
      {"id": "warehouse", "name": "Warehouse from two credit funds", "type": "loan", "amount": 150000000, "terms": "Funds the loans; dear because the funds price unprotected SME risk", "status": "secured", "cite": ["judgement"]},
      {"id": "eu-cover", "name": "InvestEU capped guarantee on new loans", "type": "guarantee_debt", "terms": "Adds no cash; takes up to 80% of each loss to a cap for 0.2% a year, so the warehouse can grow or cost less", "status": "probe", "cite": ["w1", "judgement"]},
      {"id": "it-cover", "name": "Italian SME Guarantee Fund (after Art. 106)", "type": "guarantee_debt", "terms": "Covers Italian loans only; needs an Italian company first", "status": "parked", "cite": ["c5", "c8"]}
    ]
  },
  "risks_flags": [
    {"id": "regina-licence", "kind": "deal_breaker", "severity": "high", "title": "Lending without a licence in DE, and cross-border into IT and FR", "fix": "With Regina; the EIF's due diligence will test it.", "cite": ["judgement"]},
    {"id": "de-shut", "kind": "flag", "severity": "medium", "title": "German guarantee banks cover only regulated lenders' loans", "fix": "Lead with the EU layer; lobby aim on the lender definition.", "cite": ["w2"]},
    {"id": "warehouse-terms", "kind": "flag", "severity": "medium", "title": "Warehouse terms may not reward the guarantee", "fix": "Agree the advance-rate or margin benefit with both funds before filing.", "cite": ["judgement"]},
    {"id": "it-106", "kind": "flag", "severity": "medium", "title": "Italy needs an Art. 106 Italian company", "fix": "A plan step with a timeline, decided after the EU route.", "cite": ["c8", "c9", "c10"]}
  ]
}
```

Sources:
- [w1] European Investment Fund, "InvestEU Competitiveness Capped Guarantee", retrieved 7 Dec 2026: lists "Alternative lenders" as eligible; max guarantee rate "< 80%", cap rate "< 25%", fee 0.2% p.a.; deadline 30 June 2027. https://www.eif.org/guarantee-products/all/investeu-competitiveness-capped-guarantee
- [w2] Förderdatenbank (federal funding database), "Ausfallbürgschaften Bürgschaftsbank Bayern", retrieved 7 Dec 2026: lender defined as "Kreditinstitut, Bausparkasse, Versicherungsunternehmen". https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Bayern/ausfallbuergschaften-buergschaftsbank-bayern.html
- [w3] Brussels Times, 25 Nov 2026, retrieved 7 Dec 2026: "It is the first guarantee transaction the EIF has signed with a credit fund in Portugal". https://www.brusselstimes.com/2423279/eu-supported-boost-to-widen-sme-funding-in-portugal-beyond-bank-loans
- [w4] European Investment Fund, "InvestEU Competitiveness Uncapped Guarantee", retrieved 7 Dec 2026: solvency support "exclusively in the form of subordinated loans"; fee 1.2% p.a. https://www.eif.org/guarantee-products/all/investeu-competitiveness-uncapped-guarantee

## Turn 4: the founder (answer, if_asked)

> No licence at all, no banking, payment or anything. Our lawyers said lending off our own balance sheet without deposits is fine in Germany. Not sure about Italy, honestly.

## Turn 4: Wincent

Thanks, that confirms you have no regulatory status anywhere. Here's how I'd prioritise.

**First: the EU guarantee.** It's the only scheme that accepts a lender like you today [w1], and one agreement could cover your whole book (judgement). Its due diligence will ask how you lend lawfully in each country. So please send your German lawyers' opinion to Regina now, before anything is filed (judgement).

**Second: Italy, where the regulatory and funding questions meet.** Italian law reserves lending "to the public" to authorised financial companies [c8]. Whether that covers your cross-border loans is Regina's question, and it's now urgent.

- **If it does,** you'd need an Italian company authorised under Article 106 just to keep lending there. That same company would also get you into the state guarantee fund [c5][c6]. One step opens both.
- **If it doesn't,** the Italian company is optional, and we decide on volume alone.

On volume: if Italy stays a fifth of a EUR 500M book, that's about EUR 100M by year three. I think that probably justifies the setup cost (judgement, based on your current mix). We'll firm this up once Regina answers.

**France** waits on the same answer and on my check of its state guarantee rules.

**Germany** stays parked. A change to its guarantee rules is on the watchlist.

Do you agree: EU first, then decide Italy once Regina has answered? And will Italy really stay a fifth of the book?

```mandate-board
{
  "title": "SME lending platform: public guarantees in DE, FR, IT",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "Lead with the EU portfolio guarantee: the one door that names an alternative lender like you today.",
      "Italy: one Art. 106 Italian company may be needed to keep lending there, and the same company opens the state guarantee fund.",
      "Germany: no route today; the guarantee banks' lender definition is a lobby aim."
    ],
    "confidence": "medium",
    "confidence_why": "The EU door is open by type; the EIF's due diligence and Regina's view on lawful lending in each market decide the fit.",
    "open_question": "Does Italian law require an Art. 106 authorisation for your cross-border loans (Regina)?",
    "cite": ["w1", "c5", "c8", "w2"]
  },
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eu-capped", "name": "InvestEU competitiveness capped guarantee", "institution": "European Investment Fund", "status": "open", "why": "Priority 1: names alternative lenders; one agreement for the whole book.", "conditions": ["Expression of interest under the call", "EIF due diligence", "Legal opinion on lawful lending per market (Regina)"], "cite": ["w1", "judgement"]}
      ]},
      {"id": "it", "level": "national", "label": "Italy", "country": "IT", "doors": [
        {"id": "it-fdg", "name": "SME Guarantee Fund: direct and portfolio guarantee", "institution": "Mediocredito Centrale", "status": "probe", "why": "Priority 2: decided on Regina's answer; the Art. 106 company may be needed for the activity itself.", "cite": ["c5", "c6", "c8", "judgement"]}
      ]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "opinion", "label": "Send the German lawyers' opinion to Regina", "start": 0, "end": 0.25, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "regina-it", "label": "Regina: does cross-border lending into Italy need Art. 106?", "start": 0, "end": 1, "owner": "us", "status": "active", "cite": ["c8", "judgement"]}
      ]},
      {"id": "lead", "label": "EU guarantee", "steps": [
        {"id": "eoi", "label": "Expression of interest to the EIF", "start": 1.5, "end": 3, "owner": "client", "status": "planned", "depends_on": ["regina", "ask-funds", "data", "opinion"], "cite": ["w1"]}
      ]},
      {"id": "it-track", "label": "Italy", "steps": [
        {"id": "it-decision", "label": "Decide on an Art. 106 Italian company", "start": 1, "milestone": true, "owner": "client", "status": "planned", "depends_on": ["regina-it"], "cite": ["judgement"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "regina-licence", "kind": "deal_breaker", "severity": "high", "title": "Lawful lending in each market", "fix": "German opinion to Regina; Regina checks Italy (Art. 106 reserves lending to the public) and France.", "cite": ["c8", "judgement"]},
    {"id": "it-volume", "kind": "flag", "severity": "low", "title": "Italian volume decides whether the Italian company pays", "fix": "Confirm the Italy share of the EUR 500M target.", "cite": ["judgement"]}
  ]
}
```

Sources:
- [w1] European Investment Fund, "InvestEU Competitiveness Capped Guarantee", retrieved 7 Dec 2026: lists "Alternative lenders" as eligible; deadline 30 June 2027. https://www.eif.org/guarantee-products/all/investeu-competitiveness-capped-guarantee
- [w2] Förderdatenbank, "Ausfallbürgschaften Bürgschaftsbank Bayern", retrieved 7 Dec 2026: lender defined as "Kreditinstitut, Bausparkasse, Versicherungsunternehmen". https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Bayern/ausfallbuergschaften-buergschaftsbank-bayern.html

## Turn 5: the founder (answer, if_asked)

> We fund from a 150 million warehouse facility, two credit funds. The book is about 120 million now, we want 500 in three years. Roughly 70 percent Germany, 20 Italy, 10 France.

## Turn 5: Wincent

Understood. If that mix holds, a EUR 500M book in three years means roughly EUR 350M in Germany, EUR 100M in Italy and EUR 50M in France (judgement, your mix held constant).

**The real constraint is funding, not losses.** A EUR 500M book needs more than three times your current warehouse. Suppose the funds lend you 85% of each loan today and you put in the other 15% (my assumption). A EUR 500M book would then need about EUR 425M of warehouse and EUR 75M of your own money. If guaranteed loans got a 90% advance instead, your share would fall to about EUR 50M, freeing roughly EUR 25M of equity (judgement, illustrative). That's the case for the guarantee in terms your investors will recognise.

**So the guarantee is worth whatever your funds will give for it.** The EU guarantee [w1] only pays off if the funds improve their terms. That makes next week's conversation the real first step, before any approach to the European Investment Fund (judgement).

**Two things to ask the funds:**
- What advance rate and margin would they offer on loans 80% covered by an EU guarantee?
- Does either already work with the European Investment Fund? It invests in private credit funds [c74].

What are your actual advance rate and margin today? With those I can size the benefit properly and move on to the plan.

```mandate-board
{
  "title": "SME lending platform: public guarantees in DE, FR, IT",
  "stage": "prioritise",
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 500000000, "label": "Book target in three years (about 350M DE, 100M IT, 50M FR)"},
    "instruments": [
      {"id": "warehouse", "name": "Warehouse from two credit funds", "type": "loan", "amount": 150000000, "amount_max": 425000000, "terms": "Funds the senior share of each loan; must roughly triple; dear because the funds price unprotected SME risk", "status": "secured", "cite": ["judgement"]},
      {"id": "junior", "name": "Your own junior money in the warehouse", "type": "equity", "amount": 50000000, "amount_max": 75000000, "terms": "Carries the first loss below the advance rate; the dearest money in the stack, which a guarantee can shrink", "status": "planned", "cite": ["judgement"]},
      {"id": "eu-cover", "name": "InvestEU capped guarantee on new loans", "type": "guarantee_debt", "terms": "Adds no cash; covers up to 80% of each loss to a cap for 0.2% a year, worth only what the funds give for it in advance rate or margin", "status": "probe", "cite": ["w1", "judgement"]}
    ]
  },
  "process": [
    {
      "id": "cover",
      "title": "How the guarantee frees equity",
      "caption": "The EU fund takes most of each loss on covered loans; your funds can then advance more, so you put in less of your own money.",
      "nodes": [
        {"id": "eif", "label": "European Investment Fund", "kind": "institution"},
        {"id": "you", "label": "Your Berlin GmbH", "kind": "client"},
        {"id": "wh", "label": "Two credit funds (warehouse)", "kind": "fund"},
        {"id": "sme", "label": "SME borrowers in DE, IT, FR", "kind": "customer"}
      ],
      "edges": [
        {"from": "eif", "to": "you", "label": "covers up to 80% of each loss, to a cap", "kind": "risk"},
        {"from": "wh", "to": "you", "label": "higher advance rate or lower margin on covered loans", "kind": "money"},
        {"from": "you", "to": "sme", "label": "loans", "kind": "money"}
      ],
      "cite": ["w1", "judgement"]
    }
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "ask-funds", "label": "Ask both credit funds: advance rate and margin on 80%-covered loans; any EIF ties", "start": 0.25, "end": 0.5, "owner": "client", "status": "planned", "cite": ["c74", "judgement"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "warehouse-terms", "kind": "flag", "severity": "high", "title": "The guarantee is worth only what the funds give for it", "fix": "Get the funds' terms on covered loans before approaching the EIF.", "cite": ["judgement"]}
  ]
}
```

Sources:
- [w1] European Investment Fund, "InvestEU Competitiveness Capped Guarantee", retrieved 7 Dec 2026: lists "Alternative lenders" as eligible; max guarantee rate "< 80%", cap rate "< 25%", fee 0.2% p.a.; deadline 30 June 2027. https://www.eif.org/guarantee-products/all/investeu-competitiveness-capped-guarantee

## Turn 6: the founder (answer, client_agent)

> I don't have the exact advance rate and margin to hand. I'll get them from our CFO. I don't know whether either fund works with the EIF, and I haven't asked them about guaranteed terms yet. I'll put both questions to them next week.

## Turn 6: Wincent

Good, that's the right order. Here's my advice.

**Go for the EU portfolio guarantee.** It lists alternative lenders as eligible [w1]. The European Investment Fund has already done this for a fintech lender across several EU countries: Froda, in February 2025 [w5]. That's your precedent. I found no German lender in our award records, so at home your application would be close to the first of its kind (judgement).

**How to begin, in order:**

1. **Next week:** your funds give you their terms on guaranteed loans and say whether they work with the European Investment Fund. Your CFO sends me today's advance rate and margin.
2. **In parallel:** Regina reviews your German lawyers' opinion and the position in Italy and France.
3. **Then a short exploratory email** to Piotr Stolowski, head of the guarantees division (official org chart, November 2026) [c78]. It asks how the call treats a balance-sheet lender working in several countries. He would likely pass it to a guarantee officer covering Germany (judgement).
4. **Then the formal expression of interest,** before the call closes on 30 June 2027 [w1].

**What to expect:** an expression of interest, then due diligence, then a signed agreement [w1]. Plan on six to nine months (unverified).

**Not yet:** don't file anything until the funds and Regina have answered, and don't set up the Italian company.

Shall I draft the email to the guarantees division, ready to send once the funds reply?

```mandate-board
{
  "title": "SME lending platform: public guarantees in DE, FR, IT",
  "stage": "advise",
  "answer": {
    "lines": [
      "Lead with the InvestEU capped guarantee from the European Investment Fund: one agreement for the whole book.",
      "Its value is what your two credit funds give for it: get their terms first.",
      "Italy: decide the Art. 106 company on Regina's answer. Germany: no route today; lobby aim."
    ],
    "confidence": "medium",
    "confidence_why": "Open by applicant type, with a fintech precedent; the funds' terms and lawful lending per market decide it.",
    "open_question": "What advance rate and margin will the funds offer on 80%-covered loans?",
    "cite": ["w1", "w5", "judgement"]
  },
  "process_maps": [
    {
      "id": "eif-decision",
      "title": "How the EU guarantee is won",
      "explains": "The lender applies under the open call; the Fund selects after due diligence and signs a portfolio agreement.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "you", "name": "Your Berlin GmbH", "side": "market"},
        {"id": "funds", "name": "Your two credit funds", "side": "market"},
        {"id": "eif", "name": "European Investment Fund, guarantees division", "side": "public-capital"}
      ],
      "steps": [
        {"id": "terms", "label": "Funds confirm advance rate or margin on covered loans", "kind": "step", "actor": "funds", "timing": "next week", "cite": ["judgement"], "gates": [{"label": "The benefit is worth the fee and the work", "cite": ["judgement"]}]},
        {"id": "probe", "label": "Short probe to the head of guarantees", "kind": "step", "actor": "you", "timing": "after the funds reply", "cite": ["c78", "judgement"], "gates": [{"label": "Regina's view on lawful lending per market in hand", "cite": ["judgement"]}]},
        {"id": "eoi", "label": "Expression of interest under the InvestEU call", "kind": "document", "actor": "you", "timing": "before 30 June 2027", "cite": ["w1"], "gates": [{"label": "Alternative lender: an eligible intermediary type", "cite": ["w1"]}, {"label": "Call still open (may close early on budget)", "cite": ["w1"]}, {"label": "Loan-level default and recovery data per country", "cite": ["judgement"]}]},
        {"id": "dd", "label": "Due diligence by the Fund", "kind": "step", "actor": "eif", "timing": "several months (unverified)", "cite": ["w1"], "gates": [{"label": "Legal opinions on lending in DE, IT, FR", "cite": ["judgement"]}, {"label": "Credit process and portfolio performance", "cite": ["unverified"]}]},
        {"id": "sign", "label": "Guarantee agreement signed; new loans included", "kind": "decision", "actor": "eif", "cite": ["unverified"], "gates": [{"label": "Cover up to 80%, cap up to 25%, fee 0.2% a year", "cite": ["w1"]}]},
        {"id": "warehouse", "label": "Warehouse terms reset for covered loans", "kind": "step", "actor": "funds", "cite": ["judgement"]}
      ],
      "flow": [{"from": "terms", "to": "probe"}, {"from": "probe", "to": "eoi"}, {"from": "eoi", "to": "dd"}, {"from": "dd", "to": "sign", "label": "approved"}, {"from": "sign", "to": "warehouse"}],
      "leverage": [
        {"id": "prec", "at": "probe", "kind": "precedent", "label": "Froda: EU-wide InvestEU guarantee for a fintech lender, Feb 2025", "why": "Shows the Fund backs fintech lenders across member states.", "how": "Name it in the probe.", "side": "public-capital", "cite": ["w5"]},
        {"id": "head", "at": "eif", "kind": "door_opener", "label": "Piotr Stolowski, head of the guarantees division", "why": "Owns the product; a hand-off from him puts you in the right queue.", "how": "Short probe, then the call's channel.", "side": "public-capital", "cite": ["c78"]},
        {"id": "deadline", "at": "eoi", "kind": "timing_window", "label": "Call closes 30 June 2027, earlier if budget runs out", "why": "A late file loses the window.", "how": "Aim to file in Q1 2027.", "side": "public-capital", "cite": ["w1", "judgement"]},
        {"id": "block", "at": "dd", "kind": "blocker", "label": "Lending licence questions", "why": "The Fund must be satisfied you lend lawfully in each market.", "how": "Regina's review before filing.", "side": "public-capital", "cite": ["judgement"]}
      ],
      "cite": ["w1", "c78"]
    }
  ],
  "stakeholders": {
    "institutions": [
      {"id": "eif", "name": "European Investment Fund", "side": "public-capital", "country": "EU", "units": [
        {"id": "eif-gsif", "name": "Guarantees, Securitisation and Inclusive Finance", "roles": [
          {"id": "eif-head", "role": "Piotr Stolowski, Head of the division (chart as of 2026-11-18)", "priority": "P1", "reach": "Short probe after the funds reply; then the call's channel", "status": "to_approach", "cite": ["c78"]},
          {"id": "eif-officer", "role": "Guarantee officer covering Germany and alternative lenders", "priority": "P2", "reach": "Forwarded by the head", "status": "to_approach", "cite": ["judgement"]}
        ]}
      ]},
      {"id": "funds", "name": "Your two warehouse credit funds", "side": "market", "units": [
        {"id": "funds-pm", "name": "Portfolio managers on your facility", "roles": [
          {"id": "funds-lead", "role": "Lead portfolio manager at each fund", "priority": "P1", "reach": "Your CFO, next week", "status": "to_approach", "cite": ["judgement"]}
        ]}
      ]}
    ]
  },
  "networks": [
    {
      "id": "eif-ties",
      "title": "Who moves the EU guarantee",
      "explains": "The Commission funds InvestEU; the Fund runs the guarantees and also backs private credit funds, which may include yours.",
      "nodes": [
        {"id": "com", "label": "European Commission (InvestEU)", "kind": "body", "cite": ["unverified"]},
        {"id": "eif", "label": "European Investment Fund", "kind": "institution", "cite": ["w1"]},
        {"id": "head", "label": "Piotr Stolowski", "kind": "person", "role": "Head of Guarantees, Securitisation and Inclusive Finance", "cite": ["c78"]},
        {"id": "funds", "label": "Your two credit funds", "kind": "body", "cite": ["judgement"]},
        {"id": "you", "label": "Your Berlin GmbH", "kind": "body", "cite": ["judgement"]}
      ],
      "edges": [
        {"from": "com", "to": "eif", "kind": "funds", "label": "InvestEU guarantee", "cite": ["unverified"]},
        {"from": "head", "to": "eif", "kind": "leads", "label": "guarantees division", "cite": ["c78"]},
        {"from": "eif", "to": "funds", "kind": "funds", "label": "backs private credit funds (to confirm for yours)", "cite": ["c74", "unverified"]},
        {"from": "funds", "to": "you", "kind": "funds", "label": "EUR 150M warehouse", "cite": ["judgement"]}
      ],
      "cite": ["c78", "c74"]
    }
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "ask-funds", "label": "Ask both credit funds: terms on 80%-covered loans; any EIF ties", "start": 0.25, "end": 0.5, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "cfo", "label": "CFO: today's advance rate and margin", "start": 0.25, "end": 0.5, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "opinion", "label": "Send the German lawyers' opinion to Regina", "start": 0, "end": 0.25, "owner": "client", "status": "planned", "cite": ["judgement"]}
      ]},
      {"id": "lead", "label": "EU guarantee", "steps": [
        {"id": "probe", "label": "Probe to the head of EIF guarantees", "start": 0.75, "end": 1, "owner": "client", "status": "planned", "depends_on": ["ask-funds", "opinion"], "cite": ["c78"]},
        {"id": "eoi", "label": "Expression of interest to the EIF", "start": 1.5, "end": 3, "owner": "client", "status": "planned", "depends_on": ["probe", "data", "regina"], "cite": ["w1"]},
        {"id": "signed", "label": "Guarantee agreement signed", "start": 9, "milestone": true, "owner": "institution", "status": "planned", "depends_on": ["eoi"], "cite": ["unverified"]},
        {"id": "no-file-yet", "label": "Do not file before the funds and Regina have answered", "start": 0, "end": 1, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-call", "label": "InvestEU capped call closes (may close earlier on budget)", "start": "2027-06-30", "milestone": true, "owner": "institution", "status": "planned", "cite": ["w1"]},
        {"id": "w-funds", "label": "Do your credit funds hold EIF backing?", "start": 0.5, "milestone": true, "owner": "client", "status": "planned", "cite": ["c74"]}
      ]}
    ]
  }
}
```

Sources:
- [w1] European Investment Fund, "InvestEU Competitiveness Capped Guarantee", retrieved 7 Dec 2026: lists "Alternative lenders" as eligible; max guarantee rate "< 80%", cap rate "< 25%", fee 0.2% p.a.; intermediaries selected through a call for expression of interest and due diligence; deadline 30 June 2027. https://www.eif.org/guarantee-products/all/investeu-competitiveness-capped-guarantee
- [w5] European Investment Fund, "EIF approves extended support for Froda with EU-wide microfinancing guarantee under InvestEU", 5 Feb 2025, retrieved 7 Dec 2026: Froda is "one of Europe's fastest-growing fintech scaleups"; "InvestEU Microfinance, Social and Entrepreneurship Guarantee Product"; "€100 million in new lending to micro-entrepreneurs across the EU". https://www.eif.org/press/all/eif-approves-extended-support-for-froda-with-eu-wide-microfinancing-guarantee-under-investeu

## Turn 7: the founder (options, script)

> OK, that is the picture. What are our options, broadly?

## Turn 7: Wincent

Broadly, there are four options, in order of payoff for your effort:

1. **The EU portfolio guarantee: the main route.** It's open to alternative lenders like you [w1], and one agreement could cover Germany, Italy and France (judgement). There's a precedent with a fintech lender [w5]. It only frees up equity if your funds give you better terms for it.
2. **Through your credit funds.** The European Investment Fund invests in private credit funds [c74] and has given a guarantee to one directly [w3]. If either of your funds already has that link, the guarantee might come through them instead. Next week's conversation will tell us.
3. **Italy, with a status.** An Italian company authorised under Article 106 can use the state guarantee fund [c5][c6]. You may need that company anyway to keep lending there [c8]. The decision waits on Regina's answer.
4. **Germany, through a rule change.** The state guarantee banks only cover loans from banks, building societies and insurers [w2], so there's no route today. Getting that widened is a lobbying goal, worth pursuing once you hold a status they could accept (judgement).

**France is still open.** Its state guarantee appears to go only to banks and financing companies (unverified). If so, it works like Italy: you'd need a French status first.

**What I'd leave off the list:** having your borrowers arrange their own guarantees. It slows sales and does nothing for your funding cost (judgement).

Would you like this written up as a brief for your investors?

```mandate-board
{
  "title": "SME lending platform: public guarantees in DE, FR, IT",
  "stage": "advise",
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eu-capped", "name": "InvestEU competitiveness capped guarantee", "institution": "European Investment Fund", "status": "open", "why": "Option 1, the lead: names alternative lenders; one agreement for the whole book; fintech precedent.", "conditions": ["Funds price in the cover", "Regina's view on lawful lending", "Expression of interest before 30 June 2027"], "cite": ["w1", "w5"]},
        {"id": "eu-funds", "name": "Guarantee or backing through your two credit funds", "institution": "European Investment Fund", "via": "your warehouse funders", "status": "probe", "why": "Option 2: depends on whether either fund already works with the EIF.", "cite": ["c74", "w3"]}
      ]},
      {"id": "it", "level": "national", "label": "Italy", "country": "IT", "doors": [
        {"id": "it-fdg", "name": "SME Guarantee Fund: direct and portfolio guarantee", "institution": "Mediocredito Centrale", "status": "probe", "why": "Option 3: an Art. 106 Italian company opens it, and may be needed for the activity itself.", "cite": ["c5", "c6", "c8"]}
      ]},
      {"id": "fr", "level": "national", "label": "France", "country": "FR", "doors": [
        {"id": "fr-bpi", "name": "Bpifrance guarantee on SME loans", "institution": "Bpifrance", "status": "probe", "why": "Lenders appear to be banks and financing companies; a French status would likely come first.", "cite": ["unverified"]}
      ]},
      {"id": "de", "level": "national", "label": "Germany (federal and Länder)", "country": "DE", "doors": [
        {"id": "de-bb", "name": "Bürgschaftsbank guarantees, counter-guaranteed by Bund and Land", "institution": "Bürgschaftsbanken", "status": "shut", "why": "Lender must be a credit institution, building society or insurer.", "cite": ["w2"]}
      ]},
      {"id": "lobby", "level": "lobby", "label": "Rule change", "country": "DE", "doors": [
        {"id": "de-lobby", "name": "Admit regulated non-bank lenders to the guarantee banks' lender definition", "institution": "Federal economics ministry (counter-guarantee declarations)", "status": "park", "why": "Option 4: no route today; worth pursuing once you hold a status they could admit.", "cite": ["w2", "judgement"]}
      ]},
      {"id": "cust", "level": "customer", "label": "Borrower side", "doors": [
        {"id": "cust-guar", "name": "Borrowers arrange their own guarantees", "institution": "Various", "status": "park", "why": "Slows sales; does nothing for your funding cost.", "cite": ["judgement"]}
      ]}
    ]
  }
}
```

Sources:
- [w1] European Investment Fund, "InvestEU Competitiveness Capped Guarantee", retrieved 7 Dec 2026: lists "Alternative lenders" as eligible. https://www.eif.org/guarantee-products/all/investeu-competitiveness-capped-guarantee
- [w2] Förderdatenbank, "Ausfallbürgschaften Bürgschaftsbank Bayern", retrieved 7 Dec 2026: lender defined as "Kreditinstitut, Bausparkasse, Versicherungsunternehmen". https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Bayern/ausfallbuergschaften-buergschaftsbank-bayern.html
- [w3] Brussels Times, 25 Nov 2026, retrieved 7 Dec 2026: "It is the first guarantee transaction the EIF has signed with a credit fund in Portugal". https://www.brusselstimes.com/2423279/eu-supported-boost-to-widen-sme-funding-in-portugal-beyond-bank-loans
- [w5] European Investment Fund, Froda announcement, 5 Feb 2025, retrieved 7 Dec 2026: "InvestEU Microfinance, Social and Entrepreneurship Guarantee Product". https://www.eif.org/press/all/eif-approves-extended-support-for-froda-with-eu-wide-microfinancing-guarantee-under-investeu

## Turn 8: the founder (brief, script)

> We are running out of time on our side. Can you write up what we have as a brief now?

## Turn 8: Wincent

# Public guarantees for your SME lending book

Brief, 7 December 2026.

## The answer

Lead with the European Investment Fund's InvestEU capped portfolio guarantee. It accepts alternative lenders, one agreement could cover your whole book, and applications close 30 June 2027 [w1]. It is only worth what your credit funds will give for it, so ask them first (judgement). German state guarantee banks are closed to non-bank lenders [w2]. Italy needs a local Article 106 company [c5][c8], and France probably works the same way (unverified).

## Your next three moves

1. **By 14 December:** your CFO asks both funds what terms they'd give on loans 80% covered, and whether either works with the European Investment Fund [c74].
2. **By 14 December:** your German lawyers' opinion goes to Regina, who checks Italy and France [c8].
3. **By mid-January:** an exploratory email to Piotr Stolowski [c78]. The formal application follows in Q1 2027 [w1].

## Who to talk to

| Route | Body > unit | Person, as of | Why this level |
|---|---|---|---|
| EU: InvestEU capped guarantee | European Investment Fund > Guarantees division | Piotr Stolowski, head, 18 Nov 2026 [c78] | Owns the product |
| EU: through your warehouse | Each credit fund > your facility's manager | Not published (private funds); you have the names | They decide what it's worth |
| Italy: SME Guarantee Fund | Mediocredito Centrale > Fund operations | Not published: org chart lists only the board [c81] | After Regina's answer |
| France: Bpifrance guarantee | Bpifrance > Financement et Réseau | Eric Versey, 18 Nov 2026 [c92]; guarantee role unverified | After the French status question |
| Germany, Berlin (your home Land): regional development bank | Investitionsbank Berlin > Board Staff | Isabelle Boddeutsch, 18 Nov 2026 [c151] | Ask about any non-bank route (judgement) |
| Germany: rule change | Federal economics ministry > SME directorate-general | Dr. Jänsch, 18 Nov 2026 [c118]; matched by chart position | Lobbying goal, later |

## What to expect on the lead route

- **Steps:** expression of interest, due diligence, agreement [w1].
- **Time:** six to nine months (unverified).
- **Odds:** medium. You're eligible as an alternative lender, and there's a fintech precedent [w5]. Lawful lending in each market decides it (judgement).

## What we need you to decide

1. EU first, Italy later? We recommend yes.
2. Will Italy stay a fifth of the book? If so, an Italian company probably pays for itself (judgement).

## Detail

### Your situation

A Berlin GmbH lending to SMEs from its own balance sheet, with no licences. It's funded by a EUR 150M warehouse facility from two credit funds. The book is EUR 120M (70% Germany, 20% Italy, 10% France), and the target is EUR 500M in three years.

### People and units in full

- **European Investment Fund:** Piotr Stolowski is head of the Guarantees, Securitisation and Inclusive Finance division, which runs the portfolio guarantees [c78]. Your CFO should also send us today's advance rate and margin before he's contacted.
- **Bpifrance:** Eric Versey is executive director of the Financement et Réseau directorate [c92].
- **Investitionsbank Berlin:** Isabelle Boddeutsch heads the Management Board Staff and Group Development unit [c151].
- **Federal economics ministry:** Dr. Jänsch heads Directorate-General VII (SMEs, start-up finance, ERP, KfW) [c118].

### Options weighed

- **EU, InvestEU capped guarantee: the lead.** Alternative lenders are eligible. Cover is up to 80%, total payouts are capped at up to 25% of the covered amount, and the fee is 0.2% a year [w1]. It fits ordinary (senior) SME loans.
- **EU, InvestEU uncapped guarantee: parked.** It only covers subordinated loans [w4].
- **EU through your credit funds: to explore.** The European Investment Fund invests in private credit funds [c74] and has given a guarantee to one directly [w3].
- **Italy, SME Guarantee Fund: second.** Its direct and portfolio guarantees go to lenders, including companies authorised under Article 106, once accredited with the Fund [c3][c5][c6]. You'd need an Italian registered office and head office, minimum capital and Bank of Italy authorisation [c8][c9][c10].
- **France, Bpifrance guarantee: to confirm.** The lenders it covers appear to be banks and financing companies (unverified).
- **Germany, state guarantee banks: closed.** The lender must be a bank, building society or insurer [w2]. That's from the Bavarian guarantee bank's terms; the other states are unverified.
- **Berlin, Investitionsbank Berlin: to explore.** Berlin's own development bank [c12]. No route for a non-bank lender found yet (unverified).
- **Guarantees arranged by your borrowers: parked.** It slows sales and does nothing for your funding cost (judgement).

### Money logic

These figures are illustrative (judgement), and your CFO's real numbers will replace them.

- **Funding gap:** suppose the funds lend you 85% of each loan today. A EUR 500M book then needs about EUR 425M of warehouse and EUR 75M of your own money. If guaranteed loans got a 90% advance, your own share would fall to about EUR 50M.
- **Cost and cover:** guaranteeing EUR 300M of new loans at 80% cover would cost about EUR 480k a year and pay out up to EUR 60M of losses [w1].

### Plan

- **This month:** the funds' terms, your CFO's figures, the lawyers' opinion to Regina, and loan-level default and recovery data per country.
- **Q1 2027:** the exploratory email, then the expression of interest.
- **2027:** due diligence and agreement. After the expression of interest, expect due diligence, a signed agreement, then new warehouse terms (judgement). Decide on Italy once Regina has answered.
- **When to contact the European Investment Fund:** only after your credit funds reply (our recommendation).
- **Not yet:** don't file anything before the funds and Regina have answered, and don't set up an Italian company before Regina's answer (judgement).

### Risks and flags

- **Lending without a licence:** Germany, and cross-border into Italy [c8] and France, is with Regina. The European Investment Fund's due diligence will test it (judgement).
- **The funds may not reward it:** the guarantee is worth nothing to you if your funds don't give better terms for it. Ask them first (judgement).
- **Early close:** the application window may close early if the budget runs out [w1].

### Watchlist

- **InvestEU deadline:** applications close 30 June 2027 [w1].
- **Your funds' ties:** whether either credit fund already works with the European Investment Fund; you'll know next week [c74].
- **German guarantee terms:** the definition of an eligible lender, at the next renewal of the federal counter-guarantee terms. It may sit with Unit VIII A 2 (domestic federal guarantees), headed by Dr. Anclam-Rühle as of 18 Nov 2026 [c106]. Whether that unit covers the guarantee banks is unverified.
- **Italian reform:** a reform decree for the Italian Guarantee Fund (unverified).

### Precedents

- **EU:** Froda, a fintech lender, got an InvestEU guarantee covering several EU countries in February 2025 [w5]. A credit fund in Portugal got one in November 2026 [w3]. Our award records show none for a German alternative lender.
- **Italy, France, Germany:** none found for a non-bank lender.

### Open questions

- Your advance rate and margin today, and what the funds would offer on guaranteed loans.
- Regina: whether you can lend lawfully without a licence in each market.
- France: what status would open the Bpifrance guarantee.

### Sources

- [c3][c5][c6] Italian SME Guarantee Fund operating rules (2023 rules; portfolio rules, circular 6/2018): https://www.fondidigaranzia.it/wp-content/uploads/2018/06/1_Modalita-operative-portafogli-fin_circ_6-2018.pdf
- [c8][c9][c10] Italian Banking Act, articles 106 and 107: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1993-09-01;385~art106 and ~art107
- [c12][c151] Investitionsbank Berlin governance: https://www.ibb.de/de/ueber-uns/organe/organe.html
- [c74] European Investment Fund InvestEU page: https://www.eif.org/InvestEU/index.htm
- [c78] European Investment Fund org chart: https://www.eif.org/files/governance/eif-organisational-chart.pdf
- [c81] Mediocredito Centrale governance: https://www.mcc.it/organi-sociali/
- [c92] Bpifrance governance: https://www.bpifrance.fr/nous-decouvrir/gouvernance
- [c106][c118] Federal economics ministry org chart: https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Downloads/M-O/organisationsplan-bundeswirtschaftsministerium.pdf
- [w1] European Investment Fund, InvestEU Competitiveness Capped Guarantee, retrieved 7 Dec 2026: "Alternative lenders" eligible; "< 80%"; "< 25%"; fee 0.2% p.a.; deadline 30/06/2027. https://www.eif.org/guarantee-products/all/investeu-competitiveness-capped-guarantee
- [w2] Förderdatenbank, Ausfallbürgschaften Bürgschaftsbank Bayern, retrieved 7 Dec 2026: lender defined as "Kreditinstitut, Bausparkasse, Versicherungsunternehmen". https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Bayern/ausfallbuergschaften-buergschaftsbank-bayern.html
- [w3] Brussels Times, 25 Nov 2026, retrieved 7 Dec 2026: "the first guarantee transaction the EIF has signed with a credit fund in Portugal". https://www.brusselstimes.com/2423279/eu-supported-boost-to-widen-sme-funding-in-portugal-beyond-bank-loans
- [w4] European Investment Fund, InvestEU Competitiveness Uncapped Guarantee, retrieved 7 Dec 2026: "exclusively in the form of subordinated loans". https://www.eif.org/guarantee-products/all/investeu-competitiveness-uncapped-guarantee
- [w5] European Investment Fund, Froda announcement, 5 Feb 2025, retrieved 7 Dec 2026: "InvestEU Microfinance, Social and Entrepreneurship Guarantee Product". https://www.eif.org/press/all/eif-approves-extended-support-for-froda-with-eu-wide-microfinancing-guarantee-under-investeu

```mandate-board
{
  "title": "SME lending platform: public guarantees in DE, FR, IT",
  "stage": "write_up",
  "answer": {
    "lines": [
      "Lead with the InvestEU capped guarantee from the European Investment Fund: one agreement for the whole book.",
      "Its value is what your two credit funds give for it: get their terms first.",
      "Italy: an Art. 106 company opens the state fund, decided on Regina's answer. Germany: no route today; lobby aim."
    ],
    "confidence": "medium",
    "confidence_why": "Open by applicant type, with a fintech precedent; the funds' terms and lawful lending per market decide it.",
    "open_question": "What advance rate and margin will the funds offer on 80%-covered loans?",
    "cite": ["w1", "w5", "c5", "c8", "w2", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eu-capped", "name": "InvestEU competitiveness capped guarantee", "institution": "European Investment Fund", "status": "open", "why": "Lead: names alternative lenders; one agreement for the whole book; fintech precedent.", "conditions": ["Funds price in the cover", "Regina's view on lawful lending", "Expression of interest before 30 June 2027"], "cite": ["w1", "w5"]},
        {"id": "eu-uncapped", "name": "InvestEU competitiveness uncapped guarantee", "institution": "European Investment Fund", "status": "park", "why": "Subordinated loans only.", "cite": ["w4"]},
        {"id": "eu-funds", "name": "Guarantee or backing through your two credit funds", "institution": "European Investment Fund", "via": "your warehouse funders", "status": "probe", "why": "Depends on whether either fund already works with the EIF.", "cite": ["c74", "w3"]}
      ]},
      {"id": "it", "level": "national", "label": "Italy", "country": "IT", "doors": [
        {"id": "it-fdg", "name": "SME Guarantee Fund: direct and portfolio guarantee", "institution": "Mediocredito Centrale", "status": "probe", "why": "Second: an Art. 106 Italian company opens it, and may be needed for the activity itself.", "conditions": ["Italian registered and head office", "Minimum capital set by the Bank of Italy", "Bank of Italy authorisation", "Accreditation with the Fund"], "cite": ["c3", "c5", "c6", "c8", "c9", "c10"]}
      ]},
      {"id": "fr", "level": "national", "label": "France", "country": "FR", "doors": [
        {"id": "fr-bpi", "name": "Bpifrance guarantee on SME loans", "institution": "Bpifrance", "status": "probe", "why": "Lenders appear to be banks and financing companies; a French status would likely come first.", "cite": ["unverified"]}
      ]},
      {"id": "de", "level": "national", "label": "Germany (federal and Länder)", "country": "DE", "doors": [
        {"id": "de-bb", "name": "Bürgschaftsbank guarantees, counter-guaranteed by Bund and Land", "institution": "Bürgschaftsbanken", "via": "the borrower's bank", "status": "shut", "why": "Lender must be a credit institution, building society or insurer.", "cite": ["w2"]}
      ]},
      {"id": "de-be", "level": "regional", "label": "Berlin", "country": "DE", "doors": [
        {"id": "de-be-ibb", "name": "Investitionsbank Berlin", "institution": "Investitionsbank Berlin", "status": "probe", "why": "Your home Land; no non-bank route found yet.", "cite": ["c12", "unverified"]}
      ]},
      {"id": "lobby", "level": "lobby", "label": "Rule change", "country": "DE", "doors": [
        {"id": "de-lobby", "name": "Admit regulated non-bank lenders to the guarantee banks' lender definition", "institution": "Federal economics ministry", "status": "park", "why": "No route today; worth pursuing once you hold a status they could admit.", "cite": ["w2", "judgement"]}
      ]},
      {"id": "cust", "level": "customer", "label": "Borrower side", "doors": [
        {"id": "cust-guar", "name": "Borrowers arrange their own guarantees", "institution": "Various", "status": "park", "why": "Slows sales; does nothing for your funding cost.", "cite": ["judgement"]}
      ]}
    ]
  },
  "hierarchies": [
    {
      "id": "eif-chain",
      "title": "Who decides the EU guarantee",
      "explains": "The guarantees division of the European Investment Fund runs the InvestEU portfolio guarantees.",
      "nodes": [
        {"id": "eif", "label": "European Investment Fund", "kind": "institution", "cite": ["c78"]},
        {"id": "eif-gsif", "label": "Guarantees, Securitisation and Inclusive Finance division", "kind": "division", "parent": "eif", "target": true, "person": "Piotr Stolowski, Head of Guarantees, Securitisation and Inclusive Finance (as of 2026-11-18)", "note": "Owns the portfolio guarantee products.", "cite": ["c78"]},
        {"id": "eif-capped", "label": "InvestEU capped guarantee", "kind": "instrument", "parent": "eif-gsif", "status": "open", "cite": ["w1"]}
      ],
      "cite": ["c78", "w1"]
    },
    {
      "id": "de-chain",
      "title": "Germany: who owns the guarantee banks' rules",
      "explains": "The federal economics ministry's SME directorate-general; a domestic guarantees unit sits in another directorate.",
      "nodes": [
        {"id": "bmwe", "label": "Federal Ministry for Economic Affairs and Energy", "kind": "ministry", "cite": ["c118"]},
        {"id": "bmwe-vii", "label": "DG VII: SMEs, start-up finance, ERP, KfW", "kind": "division", "parent": "bmwe", "target": true, "person": "Dr. Jänsch, Head of DG VII (as of 2026-11-18; placed by chart layout)", "note": "Lobby aim on the lender definition.", "cite": ["c118"]},
        {"id": "bmwe-viiia2", "label": "Unit VIII A 2: domestic federal guarantees", "kind": "unit", "parent": "bmwe", "person": "Dr. Anclam-Rühle, Head of Unit (as of 2026-11-18; placed by chart layout)", "note": "Link to guarantee-bank counter-guarantees unverified.", "cite": ["c106", "unverified"]},
        {"id": "de-bb", "label": "Bürgschaftsbanken", "kind": "regional_body", "parent": "bmwe", "status": "shut", "cite": ["w2"]}
      ],
      "cite": ["c118", "c106", "w2"]
    },
    {
      "id": "be-chain",
      "title": "Berlin: your home Land",
      "explains": "Investitionsbank Berlin is the Land's development bank; the economics senator sits on its board.",
      "nodes": [
        {"id": "ibb", "label": "Investitionsbank Berlin", "kind": "regional_body", "status": "probe", "cite": ["c12"]},
        {"id": "ibb-staff", "label": "Management Board Staff and Group Development", "kind": "unit", "parent": "ibb", "target": true, "person": "Isabelle Boddeutsch, Head (as of 2026-11-18)", "note": "Routes strategic asks to the board.", "cite": ["c151", "judgement"]}
      ],
      "cite": ["c12", "c151"]
    },
    {
      "id": "it-chain",
      "title": "Italy: the state guarantee fund",
      "explains": "Mediocredito Centrale manages the Fund; an Art. 106 lender applies after accreditation.",
      "nodes": [
        {"id": "it-mcc", "label": "Mediocredito Centrale", "kind": "institution", "cite": ["c81"]},
        {"id": "it-fdg", "label": "SME Guarantee Fund: operations", "kind": "unit", "parent": "it-mcc", "target": true, "person": "No holder published (chart lists only the board)", "status": "probe", "cite": ["c81", "c5"]}
      ],
      "cite": ["c81", "c5"]
    }
  ],
  "stakeholders": {
    "institutions": [
      {"id": "eif", "name": "European Investment Fund", "side": "public-capital", "country": "EU", "units": [
        {"id": "eif-gsif", "name": "Guarantees, Securitisation and Inclusive Finance", "roles": [
          {"id": "eif-head", "role": "Piotr Stolowski, Head of the division (chart as of 2026-11-18)", "priority": "P1", "reach": "Short probe after the funds reply; then the call's channel", "status": "to_approach", "cite": ["c78"]},
          {"id": "eif-officer", "role": "Guarantee officer covering Germany and alternative lenders", "priority": "P2", "reach": "Forwarded by the head", "status": "to_approach", "cite": ["judgement"]}
        ]}
      ]},
      {"id": "funds", "name": "Your two warehouse credit funds", "side": "market", "units": [
        {"id": "funds-pm", "name": "Managers of your facility", "roles": [
          {"id": "funds-lead", "role": "Lead portfolio manager at each fund", "priority": "P1", "reach": "Your CFO, next week", "status": "to_approach", "cite": ["judgement"]}
        ]}
      ]},
      {"id": "it-mcc", "name": "Mediocredito Centrale, SME Guarantee Fund", "side": "public-capital", "country": "IT", "units": [
        {"id": "it-fdg-unit", "name": "Fund operations", "roles": [
          {"id": "it-fdg-head", "role": "Head of the Fund's operations (no holder published)", "priority": "P1", "reach": "After the Art. 106 decision", "status": "to_approach", "cite": ["c81"]},
          {"id": "it-fdg-accr", "role": "Accreditation officer", "priority": "P2", "reach": "Through the Fund's accreditation channel", "status": "to_approach", "cite": ["c6", "judgement"]}
        ]}
      ]},
      {"id": "fr-bpi", "name": "Bpifrance", "side": "public-capital", "country": "FR", "units": [
        {"id": "fr-fin", "name": "Direction Financement et Réseau", "roles": [
          {"id": "fr-versey", "role": "Eric Versey, Executive Director (as of 2026-11-18); guarantee remit unverified", "priority": "P1", "reach": "Once the French status question is settled", "status": "to_approach", "cite": ["c92", "unverified"]}
        ]}
      ]},
      {"id": "ibb", "name": "Investitionsbank Berlin", "side": "public-capital", "country": "DE", "units": [
        {"id": "ibb-staff", "name": "Management Board Staff and Group Development", "roles": [
          {"id": "ibb-boddeutsch", "role": "Isabelle Boddeutsch, Head (as of 2026-11-18)", "priority": "P1", "reach": "Probe for any non-bank route", "status": "to_approach", "cite": ["c151"]},
          {"id": "ibb-giffey", "role": "Franziska Giffey, Berlin Senator for Economics, deputy chair of the IBB board (as of 2026-11-18)", "priority": "P2", "reach": "Political side, only if a programme change is needed", "status": "to_approach", "cite": ["c148"]}
        ]}
      ]},
      {"id": "bmwe", "name": "Federal Ministry for Economic Affairs and Energy", "side": "political", "country": "DE", "units": [
        {"id": "bmwe-vii", "name": "DG VII: SMEs, start-up finance, ERP, KfW", "roles": [
          {"id": "bmwe-jaensch", "role": "Dr. Jänsch, Head of DG VII (as of 2026-11-18; chart layout)", "priority": "P1", "reach": "Later, as the lobby aim", "status": "to_approach", "cite": ["c118"]},
          {"id": "bmwe-anclam", "role": "Dr. Anclam-Rühle, Head of Unit VIII A 2 (as of 2026-11-18; chart layout)", "priority": "P2", "reach": "If the counter-guarantee terms sit there", "status": "to_approach", "cite": ["c106", "unverified"]}
        ]}
      ]}
    ]
  },
  "process_maps": [
    {
      "id": "eif-decision",
      "title": "How the EU guarantee is won",
      "explains": "The lender applies under the open call; the Fund selects after due diligence and signs a portfolio agreement.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "you", "name": "Your Berlin GmbH", "side": "market"},
        {"id": "funds", "name": "Your two credit funds", "side": "market"},
        {"id": "eif", "name": "European Investment Fund, guarantees division", "side": "public-capital"}
      ],
      "steps": [
        {"id": "terms", "label": "Funds confirm advance rate or margin on covered loans", "kind": "step", "actor": "funds", "timing": "next week", "cite": ["judgement"], "gates": [{"label": "The benefit is worth the fee and the work", "cite": ["judgement"]}]},
        {"id": "probe", "label": "Short probe to the head of guarantees", "kind": "step", "actor": "you", "timing": "by mid-January", "cite": ["c78", "judgement"], "gates": [{"label": "Regina's view on lawful lending per market in hand", "cite": ["judgement"]}]},
        {"id": "eoi", "label": "Expression of interest under the InvestEU call", "kind": "document", "actor": "you", "timing": "Q1 2027, before 30 June 2027", "cite": ["w1"], "gates": [{"label": "Alternative lender: an eligible intermediary type", "cite": ["w1"]}, {"label": "Call still open (may close early on budget)", "cite": ["w1"]}, {"label": "Loan-level default and recovery data per country", "cite": ["judgement"]}]},
        {"id": "dd", "label": "Due diligence by the Fund", "kind": "step", "actor": "eif", "timing": "several months (unverified)", "cite": ["w1"], "gates": [{"label": "Legal opinions on lending in DE, IT, FR", "cite": ["judgement"]}, {"label": "Credit process and portfolio performance", "cite": ["unverified"]}]},
        {"id": "sign", "label": "Guarantee agreement signed; new loans included", "kind": "decision", "actor": "eif", "cite": ["unverified"], "gates": [{"label": "Cover up to 80%, cap up to 25%, fee 0.2% a year", "cite": ["w1"]}]},
        {"id": "warehouse", "label": "Warehouse terms reset for covered loans", "kind": "step", "actor": "funds", "cite": ["judgement"]}
      ],
      "flow": [{"from": "terms", "to": "probe"}, {"from": "probe", "to": "eoi"}, {"from": "eoi", "to": "dd"}, {"from": "dd", "to": "sign", "label": "approved"}, {"from": "sign", "to": "warehouse"}],
      "leverage": [
        {"id": "prec", "at": "probe", "kind": "precedent", "label": "Froda: EU-wide InvestEU guarantee for a fintech lender, Feb 2025", "why": "Shows the Fund backs fintech lenders across member states.", "how": "Name it in the probe.", "side": "public-capital", "cite": ["w5"]},
        {"id": "head", "at": "eif", "kind": "door_opener", "label": "Piotr Stolowski, head of the guarantees division", "why": "Owns the product; a hand-off from him puts you in the right queue.", "how": "Short probe, then the call's channel.", "side": "public-capital", "cite": ["c78"]},
        {"id": "deadline", "at": "eoi", "kind": "timing_window", "label": "Call closes 30 June 2027, earlier if budget runs out", "why": "A late file loses the window.", "how": "File in Q1 2027.", "side": "public-capital", "cite": ["w1", "judgement"]},
        {"id": "block", "at": "dd", "kind": "blocker", "label": "Lending licence questions", "why": "The Fund must be satisfied you lend lawfully in each market.", "how": "Regina's review before filing.", "side": "public-capital", "cite": ["judgement"]}
      ],
      "cite": ["w1", "c78"]
    }
  ],
  "networks": [
    {
      "id": "eif-ties",
      "title": "Who moves the EU guarantee",
      "explains": "The Commission funds InvestEU; the Fund runs the guarantees and also backs private credit funds, which may include yours.",
      "nodes": [
        {"id": "com", "label": "European Commission (InvestEU)", "kind": "body", "cite": ["unverified"]},
        {"id": "eif", "label": "European Investment Fund", "kind": "institution", "cite": ["w1"]},
        {"id": "head", "label": "Piotr Stolowski", "kind": "person", "role": "Head of Guarantees, Securitisation and Inclusive Finance", "cite": ["c78"]},
        {"id": "funds", "label": "Your two credit funds", "kind": "body", "cite": ["judgement"]},
        {"id": "you", "label": "Your Berlin GmbH", "kind": "body", "cite": ["judgement"]}
      ],
      "edges": [
        {"from": "com", "to": "eif", "kind": "funds", "label": "InvestEU guarantee", "cite": ["unverified"]},
        {"from": "head", "to": "eif", "kind": "leads", "label": "guarantees division", "cite": ["c78"]},
        {"from": "eif", "to": "funds", "kind": "funds", "label": "backs private credit funds (to confirm for yours)", "cite": ["c74", "unverified"]},
        {"from": "funds", "to": "you", "kind": "funds", "label": "EUR 150M warehouse", "cite": ["judgement"]}
      ],
      "cite": ["c78", "c74"]
    }
  ],
  "process": [
    {
      "id": "cover",
      "title": "How the guarantee frees equity",
      "caption": "The EU fund takes most of each loss on covered loans; your funds can then advance more, so you put in less of your own money.",
      "nodes": [
        {"id": "eif", "label": "European Investment Fund", "kind": "institution"},
        {"id": "you", "label": "Your Berlin GmbH", "kind": "client"},
        {"id": "wh", "label": "Two credit funds (warehouse)", "kind": "fund"},
        {"id": "sme", "label": "SME borrowers in DE, IT, FR", "kind": "customer"}
      ],
      "edges": [
        {"from": "eif", "to": "you", "label": "covers up to 80% of each loss, to a cap", "kind": "risk"},
        {"from": "wh", "to": "you", "label": "higher advance rate or lower margin on covered loans", "kind": "money"},
        {"from": "you", "to": "sme", "label": "loans", "kind": "money"}
      ],
      "cite": ["w1", "judgement"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 500000000, "label": "Book target in three years (about 350M DE, 100M IT, 50M FR)"},
    "instruments": [
      {"id": "warehouse", "name": "Warehouse from two credit funds", "type": "loan", "amount": 150000000, "amount_max": 425000000, "terms": "Funds the senior share of each loan; must roughly triple; dear because the funds price unprotected SME risk", "status": "secured", "cite": ["judgement"]},
      {"id": "junior", "name": "Your own junior money in the warehouse", "type": "equity", "amount": 50000000, "amount_max": 75000000, "terms": "Carries the first loss below the advance rate; the dearest money in the stack, which a guarantee can shrink", "status": "planned", "cite": ["judgement"]},
      {"id": "eu-cover", "name": "InvestEU capped guarantee on new loans", "type": "guarantee_debt", "terms": "Adds no cash; covers up to 80% of each loss to a cap for 0.2% a year, worth only what the funds give for it", "status": "probe", "cite": ["w1", "judgement"]},
      {"id": "it-cover", "name": "Italian SME Guarantee Fund (after Art. 106)", "type": "guarantee_debt", "terms": "Covers Italian loans only; needs an Italian company first", "status": "parked", "cite": ["c5", "c8"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "ask-funds", "label": "Ask both credit funds: terms on 80%-covered loans; any EIF ties", "start": 0.25, "end": 0.5, "owner": "client", "status": "planned", "cite": ["c74", "judgement"]},
        {"id": "cfo", "label": "CFO: today's advance rate and margin", "start": 0.25, "end": 0.5, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "opinion", "label": "Send the German lawyers' opinion to Regina", "start": 0, "end": 0.25, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "regina", "label": "Regina: lending licence position in DE, IT, FR", "start": 0, "end": 1, "owner": "us", "status": "active", "cite": ["c8", "judgement"]},
        {"id": "data", "label": "Loan-level default and recovery data per country", "start": 0, "end": 1, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "ibb-probe", "label": "Probe Investitionsbank Berlin for any non-bank route", "start": 0.5, "end": 1, "owner": "client", "status": "planned", "cite": ["c151", "judgement"]}
      ]},
      {"id": "lead", "label": "EU guarantee", "steps": [
        {"id": "probe", "label": "Probe to the head of EIF guarantees", "start": 1, "end": 1.5, "owner": "client", "status": "planned", "depends_on": ["ask-funds", "opinion"], "cite": ["c78"]},
        {"id": "eoi", "label": "Expression of interest to the EIF", "start": 1.5, "end": 3, "owner": "client", "status": "planned", "depends_on": ["probe", "data", "regina"], "cite": ["w1"]},
        {"id": "signed", "label": "Guarantee agreement signed", "start": 9, "milestone": true, "owner": "institution", "status": "planned", "depends_on": ["eoi"], "cite": ["unverified"]},
        {"id": "no-file-yet", "label": "Do not file before the funds and Regina have answered", "start": 0, "end": 1, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "it-track", "label": "Italy", "steps": [
        {"id": "it-decision", "label": "Decide on an Art. 106 Italian company", "start": 1, "milestone": true, "owner": "client", "status": "planned", "depends_on": ["regina"], "cite": ["c8", "judgement"]},
        {"id": "no-106-yet", "label": "No Italian authorisation before Regina's answer", "start": 0, "end": 1, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-call", "label": "InvestEU capped call closes (may close earlier on budget)", "start": "2027-06-30", "milestone": true, "owner": "institution", "status": "planned", "cite": ["w1"]},
        {"id": "w-funds", "label": "Do your credit funds hold EIF backing?", "start": 0.5, "milestone": true, "owner": "client", "status": "planned", "cite": ["c74"]},
        {"id": "w-de", "label": "German counter-guarantee terms: lender definition at next renewal", "start": 12, "milestone": true, "owner": "us", "status": "planned", "cite": ["c106", "unverified"]},
        {"id": "w-it", "label": "Italian Guarantee Fund reform decree", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-fr", "label": "France: what status opens the Bpifrance guarantee", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "regina-licence", "kind": "deal_breaker", "severity": "high", "title": "Lawful lending in each market", "fix": "German opinion to Regina; Regina checks Italy (Art. 106 reserves lending to the public) and France before any filing.", "cite": ["c8", "judgement"]},
    {"id": "warehouse-terms", "kind": "flag", "severity": "high", "title": "The guarantee is worth only what the funds give for it", "fix": "Get the funds' terms on covered loans before approaching the EIF.", "cite": ["judgement"]},
    {"id": "de-shut", "kind": "flag", "severity": "medium", "title": "German guarantee banks cover only regulated lenders' loans", "fix": "Lead with the EU layer; lobby aim on the lender definition.", "cite": ["w2"]},
    {"id": "it-106", "kind": "flag", "severity": "medium", "title": "Italy needs an Art. 106 Italian company", "fix": "A plan step with a timeline, decided on Regina's answer and Italian volume.", "cite": ["c8", "c9", "c10"]},
    {"id": "call-budget", "kind": "flag", "severity": "medium", "title": "InvestEU call may close early on budget", "fix": "File in Q1 2027.", "cite": ["w1"]}
  ]
}
```
