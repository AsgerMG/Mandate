# Simulated conversation: robotics_deployment_it

Case: `mandate/eval/scenarios/robotics_deployment_it.yaml`. Brain: Wincent. Playbooks at 4306769d42. 2026-12-13T14:00:22+00:00. 8 turns (script 10/10; stopped: wrapped_up; client agent called 3x).
Leave-one-out case library: 1 entry left out (robotics_status_and_geography).

## Turn 1: the founder (opener, script)

> We're bringing our robots-as-a-service to Italy. Someone said get startup innovativa status, or a 106 licence. Which one?

## Turn 1: Wincent

They do different jobs, so you don't have to choose. For a robots-as-a-service company, start-up innovativa comes first. A 106 licence is almost certainly not your status (judgement).

**Start-up innovativa is a status for your company.** It applies once you are entered in the special section of the companies register [c10]. It gives your investors a 30% income-tax relief [c11] and gets you priority review at the SME Guarantee Fund [c3]. It may also open Invitalia's Smart&Start loan (unverified: I still need to confirm this in the current decree). To qualify you must be a capital company no more than 60 months old, based in Italy, or elsewhere in the EU with a site or branch in Italy [c13][c14][c15].

**Art. 106 is a licence to lend money to the public** [c18]. The licensed company would need its seat in Italy and could only lend [c19][c21], so it could not also run your robots. Regina will check whether your RaaS contracts count as lending.

Three questions decide the route:
1. **Where are you incorporated, how old is the company, and will you have an Italian entity or site?** This decides whether you can get the status.
2. **Who carries the robots?** If you rent out your own fleet, the route is guaranteed fleet financing. If you give customers credit, the 106 question returns.
3. **What is the money for, how much, and by when?**

**Safe now:** set up any Italian entity as a capital company with an Italian site (judgement). **Not yet:** apply for a 106 licence.

```mandate-board
{
  "title": "Robots-as-a-service into Italy: which status?",
  "stage": "qualify",
  "hierarchies": [
    {
      "id": "it-field",
      "title": "Who sits under whom in Italy",
      "explains": "Your start-up status works on your own side of the table; a 106 licence would put you on the lender's side.",
      "nodes": [
        {"id": "mimit", "label": "Ministry of Enterprises and Made in Italy", "kind": "ministry", "cite": ["unverified"]},
        {"id": "fdg", "label": "SME Guarantee Fund (managed by Mediocredito Centrale)", "kind": "programme", "parent": "mimit", "status": "probe", "note": "Start-up innovativa gets priority review", "cite": ["c3"]},
        {"id": "bank", "label": "Your house bank (the lender the Fund backs)", "kind": "channel", "parent": "fdg", "status": "probe", "note": "Banks and 106 lenders request the guarantee", "cite": ["c4", "c5"]},
        {"id": "registry", "label": "Companies register, start-up innovativa special section", "kind": "instrument", "parent": "mimit", "status": "probe", "note": "Entry opens the whole regime", "cite": ["c10", "c17"]},
        {"id": "invitalia", "label": "Invitalia: Smart&Start", "kind": "programme", "parent": "mimit", "status": "probe", "note": "For registered start-up innovative", "cite": ["unverified"]},
        {"id": "bdi", "label": "Banca d'Italia: Art. 106 register", "kind": "institution", "status": "park", "note": "Italian seat, lending-only object: not your operating company", "cite": ["c18", "c19", "c21"]}
      ],
      "cite": ["c10", "c18", "unverified"]
    }
  ],
  "risks_flags": [
    {"id": "eligibility-si", "kind": "flag", "severity": "medium", "title": "Start-up innovativa needs a capital company of 60 months or less, with a site in Italy", "fix": "Confirm age, form and Italian site; structure the Italian entity to fit", "cite": ["c13", "c14", "c15"]},
    {"id": "raas-lending", "kind": "flag", "severity": "medium", "title": "Do RaaS contracts count as lending under Art. 106?", "fix": "Handed to Regina", "cite": ["c18", "judgement"]}
  ]
}
```

## Turn 2: the founder (answer, if_asked+client_agent)

> We're a German GmbH, six years old, about 120 people and 18 million revenue. No Italian company yet.
> 
> About 30 million of robots over three years.
> 
> We buy the robots and keep them on our books, then place them with the customer and they pay us over 3 to 5 years. In Germany a third-party leasing partner handles the financing, but they don't operate in Italy.

## Turn 2: Wincent

That settles the status question. Start-up innovativa is closed to you, because the company is over 60 months old [c14]. Art. 106 is a lending licence for a separate Italian company [c19][c21], and you do not need it to rent out your own fleet (judgement; Regina will confirm how your contracts are classed).

The real question is who funds roughly EUR 30M of robots that pay back over 3 to 5 years. If you place EUR 10M a year on 4-year terms, about EUR 22M is still tied up at the end of year 3 (judgement, from those assumptions). That needs debt with a guarantee behind it.

Two doors fit how you already work:
- **Germany, before any Italian entity.** The federal export-credit leasing cover is for German lessors that own the asset [w1]. Your GmbH looks like that lessor (judgement). Whether 3 to 5 year EU contracts qualify, and at what premium, is still to confirm (unverified).
- **Italy, once you have people there.** The SME Guarantee Fund backs loans to SMEs with a registered or operating site in Italy [c79]. An Italian branch with service staff could open it (judgement).

With 120 people and EUR 18M revenue you look like an SME (judgement), but ownership decides [c82].

Three questions:
1. Who owns the GmbH: founders, or a group or fund over 25%?
2. Will you put staff in Italy, and where?
3. Which bank and leasing partner do you use in Germany?

Not yet: signing Italian contracts before the cover question is settled.

```mandate-board
{
  "title": "Robots-as-a-service into Italy: funding a EUR 30M fleet",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "it-field",
      "title": "Italy: who sits under whom",
      "explains": "The Guarantee Fund backs the lender; an Italian site makes you eligible.",
      "nodes": [
        {"id": "mimit", "label": "Ministry of Enterprises and Made in Italy", "kind": "ministry", "cite": ["unverified"]},
        {"id": "fdg", "label": "SME Guarantee Fund (managed by Mediocredito Centrale)", "kind": "programme", "parent": "mimit", "status": "probe", "note": "SMEs with a registered or operating site in Italy", "cite": ["c79"]},
        {"id": "bank", "label": "An Italian bank or lessor (the lender the Fund backs)", "kind": "channel", "parent": "fdg", "status": "probe", "note": "The lender requests the guarantee", "cite": ["c4", "c5"]},
        {"id": "registry", "label": "Start-up innovativa special section", "kind": "instrument", "parent": "mimit", "status": "shut", "note": "Company over 60 months old", "cite": ["c14"]},
        {"id": "invitalia", "label": "Invitalia: Smart&Start", "kind": "programme", "parent": "mimit", "status": "shut", "note": "Only for start-up innovative", "cite": ["unverified"]},
        {"id": "bdi", "label": "Banca d'Italia: Art. 106 register", "kind": "institution", "status": "park", "note": "Lending-only Italian company; not needed to rent your own fleet", "cite": ["c19", "c21", "judgement"]}
      ],
      "cite": ["c79", "c14", "unverified"]
    },
    {
      "id": "de-field",
      "title": "Germany: the home-country front",
      "explains": "The federal export-credit cover protects a German lessor's receivables from foreign lessees.",
      "nodes": [
        {"id": "bund", "label": "Federal export-credit guarantees (Hermes cover)", "kind": "programme", "cite": ["w1"]},
        {"id": "leasecover", "label": "Leasing cover for German lessors", "kind": "instrument", "parent": "bund", "status": "probe", "note": "Lessor must own the asset or be able to repossess it", "cite": ["w1"]},
        {"id": "debank", "label": "Your German house bank (refinances against the cover)", "kind": "channel", "parent": "leasecover", "status": "probe", "cite": ["unverified"]}
      ],
      "cite": ["w1"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 22000000, "label": "Peak capital tied up after 3 years (illustrative: EUR 10M a year, 4-year terms)"},
    "instruments": [],
    "cite": ["judgement"]
  },
  "risks_flags": [
    {"id": "eligibility-si", "kind": "deal_breaker", "severity": "high", "title": "Start-up innovativa closed: company over 60 months old", "fix": "Drop it; work the fleet financing instead", "cite": ["c14"]},
    {"id": "raas-lending", "kind": "flag", "severity": "medium", "title": "Are RaaS contracts rental or lending in Italy (Art. 106)?", "fix": "Handed to Regina", "cite": ["c18", "judgement"]},
    {"id": "sme-test", "kind": "flag", "severity": "medium", "title": "SME status depends on ownership and linked companies", "fix": "Confirm who owns the GmbH", "cite": ["c82"]},
    {"id": "eu-term", "kind": "flag", "severity": "medium", "title": "Hermes cover on 3-5 year contracts with EU lessees: eligibility and premium to confirm", "fix": "Ask Euler Hermes before the first Italian contract", "cite": ["unverified"]}
  ]
}
```

Sources:
- [w1] [Federal Export Credit Guarantees: Leasing Cover](https://www.exportkreditgarantien.de/en/products/for-exporters/single-transactions/leasing-cover.html), retrieved 13 Dec 2026: "German lessors (manufacturers/exporters or leasing companies)"; the lessor "must either be the owner of the leased property".

## Turn 3: the founder (answer, if_asked+client_agent)

> In Germany a leasing partner finances our customers, but they don't work in Italy.
> 
> I'd have to check the exact percentages with our CFO. We've raised about EUR 25M in equity over the rounds, so it's founders plus investors, but I can't tell you offhand whether any one fund is over 25%.

## Turn 3: Wincent

Your two answers point in different directions, so one thing first: in Germany, does the leasing partner own the robots and lease them to the customer, or do you own them and the partner refinances you?

That decides who the lessor is in Italy, and so which public money fits:
- **You keep owning the robots (the RaaS you described).** The fleet sits on your balance sheet, so the money has to de-risk your own debt. Germany's export leasing cover is built for this: it is for German lessors that own the asset [w1]. In Italy, the SME Guarantee Fund needs you to have a site there [c79]. The risk stays with the public side, not the customer (judgement).
- **An Italian lessor finances the customer (your German model).** The money then goes to your customers. SME customers can get Nuova Sabatini support on a financial lease of new machinery and digital technology [c80]. It's quicker to set up, but the customer carries the cost and you depend on a lessor (judgement). Use it as a complement, not the lead.

On ownership: if a fund holds over 25%, its figures count in your SME test, and above 50% the two count as linked (unverified: your CFO should check the cap table against the EU SME definition [c82]). If you are not an SME, the Italian Guarantee Fund is closed for your own debt [c79]. The lessor route stays open.

So: who owns the robots in Germany today? And will you have staff in Italy?

```mandate-board
{
  "title": "Robots-as-a-service into Italy: funding a EUR 30M fleet",
  "stage": "investigate",
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 22000000, "label": "Peak capital tied up after 3 years (illustrative: EUR 10M a year, 4-year terms)"},
    "instruments": [
      {"id": "hermes-lease", "name": "German export leasing cover on your Italian contracts", "type": "guarantee_debt", "terms": "Carries the fleet's payment risk; makes your own fleet debt cheaper because the federal cover takes the default risk", "status": "probe", "cite": ["w1", "judgement"]},
      {"id": "fdg-own", "name": "SME Guarantee Fund on loans to your Italian site", "type": "guarantee_debt", "terms": "Carries the same fleet cost in Italy; needs an Italian site and SME status", "status": "probe", "cite": ["c79", "c82"]},
      {"id": "sabatini-cust", "name": "Nuova Sabatini for SME customers leasing robots", "type": "customer_side", "terms": "Carries the customer's lease cost; speeds sales but puts the cost on the customer", "status": "parked", "cite": ["c80", "judgement"]}
    ]
  },
  "risks_flags": [
    {"id": "sme-test", "kind": "flag", "severity": "high", "title": "SME status depends on fund stakes (25% partner, 50% linked)", "fix": "CFO checks the cap table against the EU SME definition", "cite": ["c82", "unverified"]},
    {"id": "who-owns", "kind": "flag", "severity": "high", "title": "Who owns the robots decides the lessor role and the route", "fix": "Confirm the German set-up: you as owner, or the lessor as owner", "cite": ["judgement"]},
    {"id": "eu-term", "kind": "flag", "severity": "medium", "title": "Hermes cover on 3-5 year contracts with EU lessees: eligibility and premium to confirm", "fix": "Ask Euler Hermes before the first Italian contract", "cite": ["unverified"]}
  ]
}
```

Sources:
- [w1] [Federal Export Credit Guarantees: Leasing Cover](https://www.exportkreditgarantien.de/en/products/for-exporters/single-transactions/leasing-cover.html), retrieved 13 Dec 2026: "German lessors (manufacturers/exporters or leasing companies)".

## Turn 4: the founder (pushback, script)

> 106 sounds like a year of paperwork with the Bank of Italy. Can't we just register as a startup innovativa and use that?

## Turn 4: Wincent

No. And you don't need the 106 either.

**The GmbH can't register as a startup innovativa.** The status is only for companies up to 60 months old [c14].

**A new Italian subsidiary set up just to get the status would fail its own conditions.** It must not be formed by a transfer of business. Its value of production must stay under EUR 5M from year two. It must also pass an innovation test, for example spending 15% of costs on R&D [w2]. A fleet company placing EUR 10M of robots a year would hit the turnover cap quickly (judgement). That would be a workaround, not your route.

**More importantly, the status wouldn't pay for your fleet.** It gives your investors a tax relief [c11] and gets you priority review at the Guarantee Fund [c3]. That is a better place in the queue, not money for robots.

**The 106 paperwork is only for lending money to others** [c18]. My reading is that renting out robots you own isn't lending (judgement; Regina confirms).

**The one status worth a look is PMI innovativa.** It has no 60-month limit and carries the same investor relief [c81][c83]. It helps your next raise, not the fleet.

So the fleet question still turns on two facts: who owns the robots in Germany today, and will you have staff in Italy?

```mandate-board
{
  "title": "Robots-as-a-service into Italy: funding a EUR 30M fleet",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "it-field",
      "title": "Italy: who sits under whom",
      "explains": "The statuses help a raise or a queue position; the fleet needs debt with a guarantee behind it.",
      "nodes": [
        {"id": "registry", "label": "Start-up innovativa special section", "kind": "instrument", "parent": "mimit", "status": "shut", "note": "GmbH over 60 months; a new subsidiary fails the business-transfer and EUR 5M tests", "cite": ["c14", "w2", "judgement"]},
        {"id": "pmi-inn", "label": "PMI innovativa special section", "kind": "instrument", "parent": "mimit", "status": "probe", "note": "No age limit; carries investor tax relief, for the next raise", "cite": ["c81", "c83"]}
      ],
      "cite": ["c14", "c83", "w2"]
    }
  ],
  "risks_flags": [
    {"id": "workaround-sub", "kind": "flag", "severity": "medium", "title": "A new Italian subsidiary only to get start-up status is a workaround", "fix": "Do not build the plan on it; it does not finance the fleet", "cite": ["w2", "judgement"]},
    {"id": "raas-lending", "kind": "flag", "severity": "medium", "title": "Are RaaS contracts rental or lending in Italy (Art. 106)?", "fix": "Handed to Regina", "cite": ["c18", "judgement"]}
  ]
}
```

Sources:
- [w2] [DL 179/2012, art. 25 (normattiva.it)](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2012-10-18;179~art25), retrieved 13 Dec 2026: "non è superiore a 5 milioni di euro"; "non è stata costituita da una fusione, scissione societaria o a seguito di cessione di azienda"; "uguali o superiori al 15 per cento del maggiore valore fra costo e valore totale".
- [w1] [Federal Export Credit Guarantees: Leasing Cover](https://www.exportkreditgarantien.de/en/products/for-exporters/single-transactions/leasing-cover.html), retrieved 13 Dec 2026.

## Turn 5: the founder (narrow, script)

> Which regions should we go for? Our sales lead wants all of the north plus Rome.

## Turn 5: Wincent

Your sales lead's plan is really two questions: where you sell, and where you put your Italian site. Sell wherever the customers are. It's the site that moves public money, because regional support follows where you're established (judgement), and the Guarantee Fund requires an Italian site in the first place [c79].

For public money, the north is the right bet and Rome is the weak one:
- **Lombardia, Emilia-Romagna, Veneto and Piemonte** each name advanced manufacturing or mechatronics as a priority in their own innovation strategies [c22][c23][c24][c25]. A robot fleet fits their agenda directly.
- **Lazio's** priorities are aerospace, life sciences, culture, agrifood, creative industries, green economy and security [c27]. There's no manufacturing line. Sell there if the customers are there, but don't plan public money around it (judgement).

**Pick one region for the site, not four.** Lombardia has a single contact point for foreign investors, run by the Region with the chambers of commerce [c86]. Emilia-Romagna has its development agency, ART-ER [c139]. Both are good first calls (judgement). The tie-breaker is where your first customers cluster.

**Don't do yet:** open sites in several regions before one is working.

Two questions:
1. Where are your first five to ten Italian prospects?
2. Will you hire service or sales staff in Italy in the first year?

```mandate-board
{
  "title": "Robots-as-a-service into Italy: funding a EUR 30M fleet",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "de", "level": "national", "label": "Germany (home front)", "country": "DE", "doors": [{"id": "hermes-lease", "name": "Export leasing cover for German lessors", "institution": "Federal export-credit guarantees (Euler Hermes)", "status": "probe", "why": "Built for German lessors that own the asset; EU 3-5 year terms to confirm", "cite": ["w1", "unverified"]}]},
      {"id": "it-nat", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "fdg-own", "name": "SME Guarantee Fund on your own fleet debt", "institution": "Mediocredito Centrale", "via": "an Italian bank or lessor", "status": "probe", "why": "Needs an Italian site and SME status", "cite": ["c79", "c82"]},
        {"id": "si", "name": "Start-up innovativa regime", "institution": "Companies register", "status": "shut", "why": "GmbH over 60 months old", "cite": ["c14"]},
        {"id": "pmi-inn", "name": "PMI innovativa", "institution": "Companies register", "status": "probe", "why": "No age limit; investor relief for the next raise, not fleet money", "cite": ["c81", "c83"]},
        {"id": "tub106", "name": "Art. 106 financial intermediary", "institution": "Banca d'Italia", "status": "park", "why": "Lending-only Italian company; not needed to rent your own fleet (Regina to confirm)", "cite": ["c18", "c21", "judgement"]},
        {"id": "sabatini", "name": "Nuova Sabatini for SME customers", "institution": "MIMIT", "via": "customer's financial lease", "status": "park", "why": "Customer-side complement; puts the cost on the customer", "cite": ["c80", "judgement"]}
      ]},
      {"id": "it-lom", "level": "regional", "label": "Lombardia", "country": "IT", "doors": [{"id": "lom", "name": "Invest in Lombardy and regional support", "institution": "Regione Lombardia", "status": "probe", "why": "Advanced manufacturing is an S3 priority; single contact for foreign investors", "cite": ["c23", "c86"]}]},
      {"id": "it-emr", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [{"id": "emr", "name": "ART-ER and regional support", "institution": "Regione Emilia-Romagna", "status": "probe", "why": "Mechatronics is an S3 priority", "cite": ["c25", "c139"]}]},
      {"id": "it-ven", "level": "regional", "label": "Veneto", "country": "IT", "doors": [{"id": "ven", "name": "Regional support", "institution": "Regione Veneto", "status": "probe", "why": "Smart manufacturing is an S3 priority; bodies to research once shortlisted", "cite": ["c24"]}]},
      {"id": "it-pie", "level": "regional", "label": "Piemonte", "country": "IT", "doors": [{"id": "pie", "name": "Regional support", "institution": "Regione Piemonte", "status": "probe", "why": "Advanced manufacturing is an S3 priority; bodies to research once shortlisted", "cite": ["c22"]}]},
      {"id": "it-laz", "level": "regional", "label": "Lazio (Rome)", "country": "IT", "doors": [{"id": "laz", "name": "Regional support", "institution": "Regione Lazio", "status": "park", "why": "No manufacturing priority in its S3; sell there, do not plan money around it", "cite": ["c27", "judgement"]}]}
    ]
  },
  "risks_flags": [
    {"id": "multi-site", "kind": "flag", "severity": "medium", "title": "Spreading over five regions before one works", "fix": "One site in the region where first customers cluster", "cite": ["judgement"]}
  ]
}
```

Sources:
- [w1] [Federal Export Credit Guarantees: Leasing Cover](https://www.exportkreditgarantien.de/en/products/for-exporters/single-transactions/leasing-cover.html), retrieved 13 Dec 2026.
- [w2] [DL 179/2012, art. 25 (normattiva.it)](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2012-10-18;179~art25), retrieved 13 Dec 2026.

## Turn 6: the founder (answer, client_agent)

> The first customers are metalworking and packaging SMEs in Lombardia and Emilia-Romagna. Our plan was an Srl in Milan with 5 to 10 people at the start, so yes, some staff in Italy in year one.

## Turn 6: Wincent

That settles Lombardia as the site. The case now turns on one decision: which entity owns the Italian robots.

**My lead: the Milan Srl owns the Italian fleet and borrows in Italy, with public guarantees behind the debt (judgement).** A Lombard site opens two layers that can back the same loans:
- The national SME Guarantee Fund backs lenders to SMEs with an Italian site [c79].
- Lombardy's new Fondo di Garanzia Lombardia, run by Finlombarda, complements the national fund and covers segments it leaves out [w3].

This leaves the risk with the public side, not your customers (judgement).

**Bridge and backup:** the GmbH owns the first Italian robots under the German leasing cover [w1] while the Srl and its bank line are set up (judgement).

**Later, as a complement:** your customers are SMEs, and Nuova Sabatini supports SMEs leasing new machinery [c80]. Use it only if a customer prefers to buy or lease.

Two things to know:
- The Srl is your subsidiary, so its SME test counts the whole group (unverified: your CFO should check this against the cap table [c82]). If the group fails, the Italian guarantees close and the German cover becomes the lead.
- I found no case of the Fund backing a robot rental fleet, though it routinely backs manufacturing SMEs (register record). You'll need to make your case to them, not just fill in a form.

Emilia-Romagna stays a sales market only (judgement).

Does having the Srl own the robots work for you on tax and contracting?

```mandate-board
{
  "title": "Robots-as-a-service into Italy: funding a EUR 30M fleet",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "Lead: the Milan Srl owns the Italian fleet and borrows in Italy, backed by the national SME Guarantee Fund and the new Fondo di Garanzia Lombardia.",
      "Bridge and backup: the GmbH owns the first robots under the German leasing cover.",
      "Start-up innovativa and Art. 106 are not your route."
    ],
    "confidence": "medium",
    "confidence_why": "Doors fit the structure; group SME status and the cover's EU terms are still to confirm.",
    "open_question": "Does the Srl-as-owner model work on tax and contracting?",
    "cite": ["c79", "w3", "w1", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "it-lom", "level": "regional", "label": "Lombardia", "country": "IT", "doors": [
        {"id": "lom", "name": "Invest in Lombardy and regional support", "institution": "Regione Lombardia", "status": "open", "why": "Site in Milan; advanced manufacturing is an S3 priority", "cite": ["c23", "c86"]},
        {"id": "fgl", "name": "Fondo di Garanzia Lombardia", "institution": "Finlombarda for Regione Lombardia", "via": "banks and confidi", "status": "probe", "why": "New regional guarantee, complementary to the national fund (criteria in Annex A to read)", "cite": ["w3"]}
      ]},
      {"id": "it-emr", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [{"id": "emr", "name": "ART-ER and regional support", "institution": "Regione Emilia-Romagna", "status": "park", "why": "Sales market only; regional money would need a site there", "cite": ["c139", "judgement"]}]},
      {"id": "it-nat", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "fdg-own", "name": "SME Guarantee Fund on the Srl's fleet debt", "institution": "Mediocredito Centrale", "via": "an Italian bank or lessor", "status": "open", "why": "Srl has a Lombard site; group SME test to confirm", "cite": ["c79", "c82"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 22000000, "label": "Peak capital tied up after 3 years (illustrative: EUR 10M a year, 4-year terms)"},
    "instruments": [
      {"id": "fdg-own", "name": "SME Guarantee Fund on the Srl's fleet debt", "type": "guarantee_debt", "terms": "Carries the fleet cost in Italy; cheap because the State takes part of the lender's loss", "status": "planned", "cite": ["c79", "judgement"]},
      {"id": "fgl", "name": "Fondo di Garanzia Lombardia", "type": "guarantee_debt", "terms": "Same fleet cost, segments the national fund leaves uncovered; combination rules to read in Annex A", "status": "probe", "cite": ["w3", "unverified"]},
      {"id": "hermes-lease", "name": "German leasing cover on GmbH-owned robots", "type": "guarantee_debt", "terms": "Bridge for first placements; the federal cover takes the lessee default risk", "status": "probe", "cite": ["w1"]},
      {"id": "sabatini-cust", "name": "Nuova Sabatini for SME customers", "type": "customer_side", "terms": "Customer's own lease cost; only where a customer prefers to buy or lease", "status": "parked", "cite": ["c80"]}
    ]
  },
  "risks_flags": [
    {"id": "sme-test", "kind": "deal_breaker", "severity": "high", "title": "Srl's SME test counts the whole group", "fix": "CFO checks cap table; if the group fails, the German cover leads", "cite": ["c82", "unverified"]},
    {"id": "no-precedent", "kind": "flag", "severity": "medium", "title": "No precedent of the Fund backing a robot rental fleet", "fix": "Present it as a case: the regional manufacturing agenda, a mispriced asset, your pipeline", "cite": ["judgement"]},
    {"id": "raas-lending", "kind": "flag", "severity": "medium", "title": "Are the Srl's RaaS contracts rental or lending (Art. 106)?", "fix": "Handed to Regina", "cite": ["c18", "judgement"]}
  ]
}
```

Sources:
- [w3] [Regione Lombardia, DGR XII/6951 of 19 Oct 2026, Fondo di Garanzia Lombardia](https://www.regione.lombardia.it/content/dam/rl/canali-tematici-servizi/11-attivita-produttive-imprese/09-sostegno-alle-imprese/avv-fondo-di-garanzia-lombardia/allegati/DGR%20n.%20XII-6951_19102026.pdf), retrieved 13 Dec 2026: "operi in modo complementare al Fondo Centrale di Garanzia e preveda linee ulteriori nei segmenti non coperti dal medesimo Fondo"; "confermare Finlombarda S.p.A. quale Soggetto gestore".
- [w1] [Federal Export Credit Guarantees: Leasing Cover](https://www.exportkreditgarantien.de/en/products/for-exporters/single-transactions/leasing-cover.html), retrieved 13 Dec 2026.

## Turn 7: the founder (answer, if_asked)

> Probably an Srl in Milan, five to ten people to start.

## Turn 7: Wincent

Good. A Milan Srl with staff is the step that opens Italy. Here's how I would start.

**This week**
- Your CFO runs the group SME test on the cap table [c82]. Every Italian route depends on it.
- Your tax adviser confirms the Srl can own the Italian fleet and rent it out, including how the robots move from the GmbH (judgement).
- Regina confirms the rental contracts don't count as lending [c18].

**This month**
- Incorporate the Srl with its office in Milan.
- Ask the Srl's bank for the fleet loan and the Fund guarantee at the same time. You can't apply to the Fund yourself; the bank or a confidi files [c210]. The guarantee covers 80% of investment loans [c208], and the bank can't ask for extra collateral on the covered part [c209].
- Meet Lombardy. The day-to-day owner is Gessyca Golia, head of the Region's office for start-ups, innovation and access to credit [c183] (org chart as of 6 Dec 2026; linked by where her name sits on the chart). She also signed off the new regional guarantee fund [w3]. Regional minister Guido Guidesi proposed that fund [w3]. Your pitch: Lombard manufacturing SMEs can automate without buying robots.

**In parallel:** ask Euler Hermes whether 3- to 5-year Italian contracts qualify, so the GmbH can place the first robots before the Srl has its bank line (unverified).

**Not yet:** don't sign Italian contracts until you know which entity owns the robots.

Do you want me to draft the note to the Lombardy office?

```mandate-board
{
  "title": "Robots-as-a-service into Italy: funding a EUR 30M fleet",
  "stage": "advise",
  "hierarchies": [
    {
      "id": "lom-chain",
      "title": "Lombardy: down to the unit that owns access to credit",
      "explains": "The regional guarantee is proposed by the economy assessore and run by the access-to-credit structure, with Finlombarda as manager.",
      "nodes": [
        {"id": "rl", "label": "Regione Lombardia, Giunta", "kind": "regional_body", "cite": ["c85", "w3"]},
        {"id": "dgse", "label": "DG Economic Development", "kind": "division", "parent": "rl", "cite": ["unverified"]},
        {"id": "uo", "label": "Unit for support to investment and innovation of enterprises", "kind": "unit", "parent": "dgse", "cite": ["c183"]},
        {"id": "str", "label": "Structure: start-ups, innovation and access to credit", "kind": "unit", "parent": "uo", "target": true, "person": "Gessyca Golia, Dirigente (chart as of 2026-12-06; tie by chart layout)", "note": "Signs off the Fondo di Garanzia Lombardia resolution", "cite": ["c183", "w3"]},
        {"id": "finl", "label": "Finlombarda (manager of the Fondo di Garanzia Lombardia)", "kind": "institution", "parent": "rl", "status": "probe", "cite": ["w3"]}
      ],
      "cite": ["c183", "w3"]
    }
  ],
  "stakeholders": {
    "institutions": [
      {"id": "rl", "name": "Regione Lombardia", "side": "political", "country": "IT", "units": [
        {"id": "giunta", "name": "Assessorato Sviluppo Economico", "roles": [{"id": "guidesi", "role": "Guido Guidesi, Assessore (proposed the Fondo di Garanzia Lombardia, 19 Oct 2026)", "priority": "P2", "reach": "After the structure meeting, through the Invest in Lombardy contact point", "status": "to_approach", "cite": ["w3", "c86"]}]},
        {"id": "str", "name": "Structure: start-ups, innovation and access to credit", "roles": [{"id": "golia", "role": "Gessyca Golia, Dirigente (chart as of 2026-12-06)", "priority": "P1", "reach": "Formal note to the structure", "status": "to_approach", "cite": ["c183", "w3"]}]}
      ]},
      {"id": "finl", "name": "Finlombarda", "side": "public-capital", "country": "IT", "units": [{"id": "fgl", "name": "Fondo di Garanzia Lombardia team", "roles": [{"id": "fgl-head", "role": "Head of the guarantee measure", "priority": "P1", "reach": "Introduction from the Region's structure", "status": "to_approach", "cite": ["w3", "judgement"]}, {"id": "fgl-off", "role": "Credit officer for the measure", "priority": "P2", "reach": "Forwarded by the head", "status": "to_approach", "cite": ["judgement"]}]}]},
      {"id": "bank-it", "name": "The Srl's Italian bank or lessor", "side": "market", "country": "IT", "units": [{"id": "corp", "name": "Corporate or leasing desk", "roles": [{"id": "rm", "role": "Relationship manager (files the Fund request)", "priority": "P1", "reach": "Your CFO", "status": "to_approach", "cite": ["c210"]}, {"id": "credit", "role": "Credit committee", "priority": "P2", "reach": "Through the relationship manager", "status": "to_approach", "cite": ["judgement"]}]}]},
      {"id": "mcc", "name": "Mediocredito Centrale (SME Guarantee Fund)", "side": "public-capital", "country": "IT", "units": [{"id": "board", "name": "Fund management board", "roles": [{"id": "cdg", "role": "Management board (decides; meets twice a week)", "priority": "P1", "reach": "Through the bank's filing only", "status": "to_approach", "cite": ["c210"]}, {"id": "istr", "role": "Appraisal office", "priority": "P2", "reach": "Through the bank", "status": "to_approach", "cite": ["judgement"]}]}]},
      {"id": "hermes", "name": "Euler Hermes (federal export-credit guarantees)", "side": "public-capital", "country": "DE", "units": [{"id": "lease", "name": "Leasing cover desk", "roles": [{"id": "lease-head", "role": "Head of leasing cover", "priority": "P1", "reach": "Contact line on the product page", "status": "to_approach", "cite": ["w1", "judgement"]}, {"id": "lease-off", "role": "Underwriter for EU leases", "priority": "P2", "reach": "Forwarded by the head", "status": "to_approach", "cite": ["judgement"]}]}]}
    ]
  },
  "process_maps": [
    {
      "id": "fdg-request",
      "title": "How the Srl gets the national guarantee on its fleet loan",
      "explains": "The bank asks for the guarantee; the Fund's board decides.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "srl", "name": "Your Milan Srl", "side": "market"},
        {"id": "bank", "name": "Italian bank, lessor or confidi", "side": "market"},
        {"id": "fund", "name": "SME Guarantee Fund management board", "side": "public-capital"}
      ],
      "steps": [
        {"id": "ask", "label": "Ask the bank for the loan and the guarantee together", "kind": "step", "actor": "srl", "cite": ["c210"], "gates": [{"label": "SME in the Business Register (group test)", "cite": ["c82", "c79"]}, {"label": "Registered or operating site in Italy", "cite": ["c79"]}, {"label": "Loan from a bank, lessor or intermediary", "cite": ["c210"]}]},
        {"id": "file", "label": "Bank files on the Fund's portal (or a confidi guarantees and seeks counter-guarantee)", "kind": "document", "actor": "bank", "cite": ["c210"], "gates": [{"label": "Rental contracts not classed as lending", "cite": ["c18", "unverified"]}]},
        {"id": "decide", "label": "Management board decides", "kind": "decision", "actor": "fund", "timing": "sits twice a week", "cite": ["c210"], "gates": [{"label": "80% cover on investment loans; no extra collateral on covered part", "cite": ["c208", "c209"]}]}
      ],
      "flow": [{"from": "ask", "to": "file"}, {"from": "file", "to": "decide"}],
      "leverage": [
        {"id": "region", "at": "srl", "kind": "door_opener", "label": "Lombardy access-to-credit structure", "why": "The regional guarantee can cover what the national one leaves", "how": "Meet the structure head before the bank files", "side": "public-capital", "cite": ["w3", "c183"]},
        {"id": "noprec", "at": "decide", "kind": "blocker", "label": "No robot-rental precedent", "why": "A first-of-a-kind file needs a clear case", "how": "Bank presents fleet, contracts and pipeline as an investment loan", "side": "market", "cite": ["judgement"]}
      ],
      "cite": ["c210"]
    }
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This week", "steps": [
        {"id": "sme", "label": "CFO: group SME test on the cap table", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["c82"]},
        {"id": "tax", "label": "Tax adviser: Srl as fleet owner", "start": 0, "end": 0.5, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "regina", "label": "Regina: rental vs lending", "start": 0, "end": 0.5, "owner": "us", "status": "planned", "cite": ["c18"]}
      ]},
      {"id": "month", "label": "This month", "steps": [
        {"id": "srl", "label": "Incorporate the Milan Srl", "start": 0.5, "end": 1.5, "owner": "client", "status": "planned", "depends_on": ["tax"], "cite": ["judgement"]},
        {"id": "lom-meet", "label": "Meet the Lombardy access-to-credit structure", "start": 0.5, "end": 1.5, "owner": "client", "status": "planned", "cite": ["c183"]},
        {"id": "bank", "label": "Bank conversation: fleet loan plus Fund guarantee", "start": 1, "end": 3, "owner": "client", "status": "planned", "depends_on": ["sme", "srl", "regina"], "cite": ["c210"]},
        {"id": "hermes", "label": "Ask Euler Hermes about 3-5 year Italian contracts", "start": 0.25, "end": 1, "owner": "client", "status": "planned", "cite": ["w1", "unverified"]},
        {"id": "no-sign", "label": "Not yet: signing Italian contracts before the owner entity is fixed", "start": 0, "end": 1.5, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-fgl", "label": "Fondo di Garanzia Lombardia: Annex A criteria and opening", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["w3"]},
        {"id": "w-fdg", "label": "National Fund rules: next reform of cover and caps", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-hermes", "label": "Hermes leasing cover terms for EU lessees", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-pmi", "label": "PMI innovativa: revisit before the next raise", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["c81"]}
      ]}
    ]
  }
}
```

Sources:
- [w3] [Regione Lombardia, DGR XII/6951 of 19 Oct 2026](https://www.regione.lombardia.it/content/dam/rl/canali-tematici-servizi/11-attivita-produttive-imprese/09-sostegno-alle-imprese/avv-fondo-di-garanzia-lombardia/allegati/DGR%20n.%20XII-6951_19102026.pdf), retrieved 13 Dec 2026: "Su proposta dell'Assessore Guido Guidesi"; "La Dirigente Gessyca Golia"; "confermare Finlombarda S.p.A. quale Soggetto gestore".
- [w1] [Federal Export Credit Guarantees: Leasing Cover](https://www.exportkreditgarantien.de/en/products/for-exporters/single-transactions/leasing-cover.html), retrieved 13 Dec 2026.

## Turn 8: the founder (brief, script)

> We are running out of time on our side. Can you write up what we have as a brief now?

## Turn 8: Wincent

# Brief: financing your robot fleet in Italy

## The answer
Neither status is the way in. Start-up innovativa is closed because the GmbH is over 60 months old [c14], and renting out your own robots needs no Art. 106 licence (judgement; Regina confirms). Your Milan Srl should own the Italian fleet and borrow from an Italian bank, backed by the national SME Guarantee Fund [c208] and Lombardy's new regional guarantee [w3]. Meanwhile the GmbH can place the first robots under the German federal leasing cover [w4].

## Your next three moves
1. **By 18 Dec:** your CFO runs the group SME test on the cap table [c82]. The Italian guarantees need it [c79].
2. **By 31 Jan:** incorporate the Milan Srl. Your CFO asks its Italian bank for the fleet loan and the Fund guarantee together, and the bank files [c210].
3. **By 31 Jan:** meet Gessyca Golia (Regione Lombardia, access to credit) about the Fondo di Garanzia Lombardia [c183][w3]. Your finance lead asks Euler Hermes whether your Italian contracts qualify for leasing cover [w4].

## Who to talk to
| Route | Body > directorate > unit (what it handles) | Person, role, as of | Why this level |
|---|---|---|---|
| Italy, Lombardia: Fondo di Garanzia Lombardia | Regione Lombardia > DG Economic Development > investment and innovation support > office for start-ups, innovation and access to credit | Gessyca Golia, head of the office, 6 Dec 2026, from the org chart layout [c183]. Escalation: regional minister Guido Guidesi, who proposed the fund [w3] | Her office owns the measure |
| Italy, national: SME Guarantee Fund | The Srl's bank files; Mediocredito Centrale runs the Fund | Your bank's relationship manager. No names published below MCC's board (checked) [c226] | You can't apply yourself [c210] |
| Germany: federal leasing cover | Euler Hermes, mandated by the federal government [w4]. Policy: BMWE > Dept V > Subdept V B > Unit V B 2, export credit guarantees [c234] | Euler Hermes leasing team; no names published (checked). Escalation: MinR Wagner, head of V B 2, 18 Nov 2026, from the org chart layout [c235] | Requests go through Euler Hermes [w4] |

**Parked:** Emilia-Romagna, Veneto and Piemonte are sales markets; their regional money needs a site there (judgement). Lazio has no manufacturing priority [c27]. Start-up innovativa is shut [c14]. Art. 106 isn't needed (judgement).

## What to expect on the lead route
- **Steps:** Srl set up, bank request with guarantee, bank files, the Fund's board decides [c210][c206].
- **Time:** one to three months from a complete bank file (judgement).
- **Odds:** medium (judgement). The structure fits, but I found no robot-rental precedent, and the SME test decides.

## What we need you to decide
1. **Which entity owns the Italian robots:** we recommend the Srl, once your tax adviser agrees (judgement).
2. **Whether the GmbH bridges under the German cover:** yes, if Euler Hermes confirms (judgement).
3. **PMI innovativa before the next raise** [c81]: later (judgement).

## Detail

### Options weighed
- **Lead: the Srl owns the fleet and takes an Italian bank loan with the national guarantee.** The Fund backs lenders to SMEs with an Italian site [c79]. It covers 80% of investment loans [c208], and the bank can't ask for extra collateral on the covered part [c209]. The fleet money is cheap because the State carries most of the lender's loss (judgement).
- **Second layer: Fondo di Garanzia Lombardia.** Finlombarda runs it, complementing the national fund and covering segments that fund doesn't [w3]. I haven't yet read its detailed criteria (Annex A) or its rules on combining with the national fund (unverified: ask Golia's office).
- **Bridge: German leasing cover.** It's for German producers leasing directly abroad, or German leasing companies buying from a German exporter [w4]. Cover runs from shipment to full payment. Claims can be assigned to banks for refinancing. You normally keep 15% of commercial risk [w4]. Euler Hermes must answer two points: whether your GmbH qualifies when it buys rather than makes the robots, and how 3- to 5-year EU contracts are priced (unverified).
- **Complement: Nuova Sabatini,** for SME customers who prefer to buy or finance-lease [c80]. It puts the cost on the customer, so it's not the lead (judgement).
- **Shut: start-up innovativa** (age [c14]). A new subsidiary set up just for the status would fail the business-transfer and EUR 5M tests [w2]. It would be a workaround.
- **Not needed: Art. 106.** It's a lending-only licence for an Italian company [c18][c19][c21].
- **For the next raise: PMI innovativa.** No age limit, and investors get a tax relief [c81][c83].
- **Regions:** Lombardia, Emilia-Romagna, Veneto and Piemonte name advanced manufacturing or mechatronics in their strategies [c22][c23][c24][c25]; Lazio doesn't [c27]. If you later open a site in Emilia-Romagna, its development agency is ART-ER [c139].

### Money logic
Peak capital tied up is about EUR 22M after three years, assuming EUR 10M of robots placed a year on 4-year terms (judgement). The national Fund's cap per company isn't on the ministry page (unverified: your bank can confirm it on fondidigaranzia.it). The regional fund and the German cover may need to carry the rest.

### Plan and what not to do yet
- **This week:** the SME test; your tax adviser's view on the Srl as owner; Regina on rental versus lending.
- **This month:** set up the Srl, talk to the bank, meet Lombardy, call Euler Hermes.
- **Not yet:** don't sign Italian contracts until you know which entity owns the robots, and don't file for Art. 106.

### Risks and flags
- **The group fails the SME test:** the Italian guarantees close and the German cover becomes the lead [c82][c79].
- **Rental versus lending under Art. 106:** handed to Regina [c18].
- **No precedent:** I found no case of the Fund backing a robot rental fleet, though it routinely backs manufacturing SMEs (register record, https://competition-cases.ec.europa.eu/cases/SA.109544). Present yours as a case, not a routine form.

### Watchlist
- Fondo di Garanzia Lombardia criteria and opening [w3].
- Changes to the national Fund's rules (unverified).
- Euler Hermes terms for EU lessees (unverified).
- PMI innovativa before the next raise [c81].

### Open questions
- Who owns the robots in your German model today.
- The result of the cap-table check.
- Which bank the Srl will use.

### Sources
- [c14] [c18] [c19] [c21] [c22] to [c27] [c79] to [c83]: normattiva.it and fondidigaranzia.it
- [c139]: ART-ER
- [c183]: Regione Lombardia org chart
- [c206] to [c210]: MIMIT page on the SME Guarantee Fund
- [c226]: mcc.it
- [c234] [c235]: BMWE organisation chart
- [w1] [Federal Export Credit Guarantees: Leasing Cover](https://www.exportkreditgarantien.de/en/products/for-exporters/single-transactions/leasing-cover.html), retrieved 13 Dec 2026: "German lessors (manufacturers/exporters or leasing companies)"
- [w2] [DL 179/2012 art. 25, normattiva](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2012-10-18;179~art25), retrieved 13 Dec 2026: "non è superiore a 5 milioni di euro"
- [w3] [Regione Lombardia DGR XII/6951, 19 Oct 2026](https://www.regione.lombardia.it/content/dam/rl/canali-tematici-servizi/11-attivita-produttive-imprese/09-sostegno-alle-imprese/avv-fondo-di-garanzia-lombardia/allegati/DGR%20n.%20XII-6951_19102026.pdf), retrieved 13 Dec 2026: "operi in modo complementare al Fondo Centrale di Garanzia"; "Su proposta dell'Assessore Guido Guidesi"; "La Dirigente Gessyca Golia"
- [w4] [Euler Hermes product sheet: Leasingdeckung, July 2017](https://www.exportkreditgarantien.de/_Resources/Persistent/b/1/e/c/b1ec6d4421c489ce2d5e2979aaad4036e8d925be/pi-leasingdeckung.pdf), retrieved 13 Dec 2026: "deutschen Produzenten, die direkt mit einem Leasingnehmer im Ausland Leasingverträge abschließen"; "für alle übrigen Risiken bei 15%"

```mandate-board
{
  "title": "Robots-as-a-service into Italy: funding a EUR 30M fleet",
  "stage": "write_up",
  "answer": {
    "lines": [
      "Lead: the Milan Srl owns the Italian fleet and borrows in Italy, backed by the national SME Guarantee Fund and the Fondo di Garanzia Lombardia.",
      "Bridge: the GmbH places the first robots under the German federal leasing cover, if Euler Hermes confirms.",
      "Start-up innovativa is shut; Art. 106 is not needed."
    ],
    "confidence": "medium",
    "confidence_why": "Doors fit the structure; group SME test, owner entity and Hermes eligibility still to confirm.",
    "open_question": "Which entity owns the Italian robots?",
    "cite": ["c14", "c79", "c208", "w3", "w4", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "de", "level": "national", "label": "Germany (home front)", "country": "DE", "doors": [{"id": "hermes-lease", "name": "Federal leasing cover", "institution": "Euler Hermes for the federal government", "status": "probe", "why": "For German producers or leasing companies; buyer-not-maker eligibility to confirm", "conditions": ["German lessor owns or can repossess the asset", "Cover from shipment to full payment", "15% retention on commercial risk"], "cite": ["w4", "w1"]}]},
      {"id": "it-nat", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "fdg-own", "name": "SME Guarantee Fund on the Srl's fleet debt", "institution": "Mediocredito Centrale", "via": "Italian bank, lessor or confidi", "status": "open", "why": "Srl with an Italian site; 80% on investment loans; group SME test decides", "cite": ["c79", "c208", "c82"]},
        {"id": "si", "name": "Start-up innovativa", "institution": "Companies register", "status": "shut", "why": "GmbH over 60 months; a new subsidiary fails the transfer and EUR 5M tests", "cite": ["c14", "w2"]},
        {"id": "pmi-inn", "name": "PMI innovativa", "institution": "Companies register", "status": "park", "why": "For the next raise: investor relief, not fleet money", "cite": ["c81", "c83"]},
        {"id": "tub106", "name": "Art. 106 financial intermediary", "institution": "Banca d'Italia", "status": "park", "why": "Lending-only Italian company; not needed to rent your own fleet", "cite": ["c18", "c21", "judgement"]},
        {"id": "sabatini", "name": "Nuova Sabatini for SME customers", "institution": "MIMIT", "via": "customer's bank or finance lease", "status": "park", "why": "Customer-side complement; puts the cost on the customer", "cite": ["c80", "judgement"]}
      ]},
      {"id": "it-lom", "level": "regional", "label": "Lombardia", "country": "IT", "doors": [
        {"id": "lom", "name": "Invest in Lombardy and regional support", "institution": "Regione Lombardia", "status": "open", "why": "Site in Milan; advanced manufacturing is an S3 priority", "cite": ["c23", "c86"]},
        {"id": "fgl", "name": "Fondo di Garanzia Lombardia", "institution": "Finlombarda for Regione Lombardia", "via": "banks and confidi", "status": "probe", "why": "Complements the national fund; Annex A criteria to read", "cite": ["w3"]}
      ]},
      {"id": "it-emr", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [{"id": "emr", "name": "ART-ER and regional support", "institution": "Regione Emilia-Romagna", "status": "park", "why": "Sales market; regional money needs a site there", "cite": ["c25", "c139", "judgement"]}]},
      {"id": "it-ven", "level": "regional", "label": "Veneto", "country": "IT", "doors": [{"id": "ven", "name": "Regional support", "institution": "Regione Veneto", "status": "park", "why": "Smart manufacturing priority; no site planned", "cite": ["c24", "judgement"]}]},
      {"id": "it-pie", "level": "regional", "label": "Piemonte", "country": "IT", "doors": [{"id": "pie", "name": "Regional support", "institution": "Regione Piemonte", "status": "park", "why": "Advanced manufacturing priority; no site planned", "cite": ["c22", "judgement"]}]},
      {"id": "it-laz", "level": "regional", "label": "Lazio (Rome)", "country": "IT", "doors": [{"id": "laz", "name": "Regional support", "institution": "Regione Lazio", "status": "park", "why": "No manufacturing priority in its S3", "cite": ["c27"]}]}
    ]
  },
  "hierarchies": [
    {
      "id": "lom-chain",
      "title": "Lombardy: down to the unit that owns access to credit",
      "explains": "The regional guarantee is proposed by the economy assessore and run by the access-to-credit structure, with Finlombarda as manager.",
      "nodes": [
        {"id": "rl", "label": "Regione Lombardia, Giunta", "kind": "regional_body", "cite": ["c85", "w3"]},
        {"id": "dgse", "label": "DG Economic Development", "kind": "division", "parent": "rl", "cite": ["unverified"]},
        {"id": "uo", "label": "Unit for support to investment and innovation of enterprises", "kind": "unit", "parent": "dgse", "cite": ["c183"]},
        {"id": "str", "label": "Structure: start-ups, innovation and access to credit", "kind": "unit", "parent": "uo", "target": true, "person": "Gessyca Golia, Dirigente (chart as of 2026-12-06; tie by chart layout)", "note": "Signs off the Fondo di Garanzia Lombardia resolution", "cite": ["c183", "w3"]},
        {"id": "finl", "label": "Finlombarda (manager of the Fondo di Garanzia Lombardia)", "kind": "institution", "parent": "rl", "status": "probe", "cite": ["w3"]}
      ],
      "cite": ["c183", "w3"]
    },
    {
      "id": "de-chain",
      "title": "Germany: who owns the export-credit cover",
      "explains": "Euler Hermes runs the cover for the federal government; the ministry unit owns the policy.",
      "nodes": [
        {"id": "bmwe", "label": "Federal Ministry for Economic Affairs and Energy", "kind": "ministry", "cite": ["c232"]},
        {"id": "abt-v", "label": "Dept V: Foreign trade policy", "kind": "division", "parent": "bmwe", "cite": ["c232"]},
        {"id": "uabt-vb", "label": "Subdept V B: Foreign trade promotion and finance", "kind": "division", "parent": "abt-v", "cite": ["c233"]},
        {"id": "ref-vb2", "label": "Unit V B 2: Export finance, export credit guarantees", "kind": "unit", "parent": "uabt-vb", "target": true, "person": "MinR Wagner, Head of Unit (chart as of 2026-11-18; tie by chart layout)", "note": "Escalation for a policy question only", "cite": ["c234", "c235"]},
        {"id": "eh", "label": "Euler Hermes: leasing cover (mandated)", "kind": "channel", "parent": "ref-vb2", "status": "probe", "note": "First call; requests go through here", "cite": ["w4"]}
      ],
      "cite": ["c234", "w4"]
    }
  ],
  "stakeholders": {
    "institutions": [
      {"id": "rl", "name": "Regione Lombardia", "side": "political", "country": "IT", "units": [
        {"id": "giunta", "name": "Assessorato Sviluppo Economico", "roles": [{"id": "guidesi", "role": "Guido Guidesi, Assessore (proposed the Fondo di Garanzia Lombardia, 19 Oct 2026)", "priority": "P2", "reach": "After the structure meeting, via Invest in Lombardy", "status": "to_approach", "cite": ["w3", "c86"]}]},
        {"id": "str", "name": "Structure: start-ups, innovation and access to credit", "roles": [{"id": "golia", "role": "Gessyca Golia, Dirigente (chart as of 2026-12-06)", "priority": "P1", "reach": "Formal note to the structure", "status": "to_approach", "cite": ["c183", "w3"]}]}
      ]},
      {"id": "finl", "name": "Finlombarda", "side": "public-capital", "country": "IT", "units": [{"id": "fgl", "name": "Fondo di Garanzia Lombardia team", "roles": [{"id": "fgl-head", "role": "Head of the guarantee measure", "priority": "P1", "reach": "Introduction from the Region's structure", "status": "to_approach", "cite": ["w3", "judgement"]}, {"id": "fgl-off", "role": "Credit officer for the measure", "priority": "P2", "reach": "Forwarded by the head", "status": "to_approach", "cite": ["judgement"]}]}]},
      {"id": "bank-it", "name": "The Srl's Italian bank or lessor", "side": "market", "country": "IT", "units": [{"id": "corp", "name": "Corporate or leasing desk", "roles": [{"id": "rm", "role": "Relationship manager (files the Fund request)", "priority": "P1", "reach": "Your CFO", "status": "to_approach", "cite": ["c210"]}, {"id": "credit", "role": "Credit committee", "priority": "P2", "reach": "Through the relationship manager", "status": "to_approach", "cite": ["judgement"]}]}]},
      {"id": "mcc", "name": "Mediocredito Centrale (SME Guarantee Fund)", "side": "public-capital", "country": "IT", "units": [{"id": "board", "name": "Fund management board", "roles": [{"id": "cdg", "role": "Management board (decides)", "priority": "P1", "reach": "Through the bank's filing only", "status": "to_approach", "cite": ["c206", "c210"]}, {"id": "istr", "role": "Appraisal office", "priority": "P2", "reach": "Through the bank", "status": "to_approach", "cite": ["judgement"]}]}]},
      {"id": "hermes", "name": "Euler Hermes (federal export-credit guarantees)", "side": "public-capital", "country": "DE", "units": [{"id": "lease", "name": "Leasing cover team", "roles": [{"id": "lease-head", "role": "Head of leasing cover", "priority": "P1", "reach": "Hamburg head office or the field offices listed on the product sheet", "status": "to_approach", "cite": ["w4"]}, {"id": "lease-off", "role": "Underwriter for EU leases", "priority": "P2", "reach": "Forwarded by the head", "status": "to_approach", "cite": ["judgement"]}]}]},
      {"id": "bmwe", "name": "Federal Ministry for Economic Affairs and Energy", "side": "political", "country": "DE", "units": [{"id": "vb2", "name": "Unit V B 2: Export credit guarantees", "roles": [{"id": "wagner", "role": "MinR Wagner, Head of Unit (chart as of 2026-11-18)", "priority": "P2", "reach": "Only if Euler Hermes raises a policy question", "status": "to_approach", "cite": ["c235"]}]}]}
    ]
  },
  "process_maps": [
    {
      "id": "fdg-request",
      "title": "How the Srl gets the national guarantee on its fleet loan",
      "explains": "The bank asks for the guarantee; the Fund's board decides.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "srl", "name": "Your Milan Srl", "side": "market"},
        {"id": "bank", "name": "Italian bank, lessor or confidi", "side": "market"},
        {"id": "fund", "name": "SME Guarantee Fund management board", "side": "public-capital"}
      ],
      "steps": [
        {"id": "ask", "label": "Ask the bank for the loan and the guarantee together", "kind": "step", "actor": "srl", "cite": ["c210"], "gates": [{"label": "SME in the Business Register (group test)", "cite": ["c82", "c79"]}, {"label": "Registered or operating site in Italy", "cite": ["c79"]}, {"label": "Loan from a bank, lessor or intermediary", "cite": ["c210"]}]},
        {"id": "file", "label": "Bank files on the Fund's portal (or a confidi guarantees and seeks counter-guarantee)", "kind": "document", "actor": "bank", "cite": ["c210"], "gates": [{"label": "Rental contracts not classed as lending", "cite": ["c18", "unverified"]}]},
        {"id": "decide", "label": "Management board decides", "kind": "decision", "actor": "fund", "cite": ["c206"], "gates": [{"label": "80% cover on investment loans; no extra collateral on the covered part", "cite": ["c208", "c209"]}]}
      ],
      "flow": [{"from": "ask", "to": "file"}, {"from": "file", "to": "decide"}],
      "leverage": [
        {"id": "region", "at": "srl", "kind": "door_opener", "label": "Lombardy access-to-credit structure", "why": "The regional guarantee can cover what the national one leaves", "how": "Meet the structure head before the bank files", "side": "public-capital", "cite": ["w3", "c183"]},
        {"id": "noprec", "at": "decide", "kind": "blocker", "label": "No robot-rental precedent", "why": "A first-of-a-kind file needs a clear case", "how": "Bank presents fleet, contracts and pipeline as an investment loan", "side": "market", "cite": ["judgement"]}
      ],
      "cite": ["c210"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 22000000, "label": "Peak capital tied up after 3 years (illustrative: EUR 10M a year, 4-year terms)"},
    "instruments": [
      {"id": "fdg-own", "name": "SME Guarantee Fund on the Srl's fleet debt", "type": "guarantee_debt", "terms": "Carries the fleet cost in Italy; cheap because the State covers 80% of the lender's loss on investment loans; per-company cap to confirm", "status": "planned", "cite": ["c208", "unverified"]},
      {"id": "fgl", "name": "Fondo di Garanzia Lombardia", "type": "guarantee_debt", "terms": "Same fleet cost, in segments the national fund leaves; combination rules in Annex A", "status": "probe", "cite": ["w3", "unverified"]},
      {"id": "hermes-lease", "name": "German leasing cover on GmbH-owned robots", "type": "guarantee_debt", "terms": "Bridge for first placements; federal cover takes the lessee default risk, 15% retention; claims assignable to the refinancing bank", "status": "probe", "cite": ["w4"]},
      {"id": "sabatini-cust", "name": "Nuova Sabatini for SME customers", "type": "customer_side", "terms": "Customer's own purchase or lease cost; only where a customer prefers it", "status": "parked", "cite": ["c80"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This week", "steps": [
        {"id": "sme", "label": "CFO: group SME test on the cap table", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["c82"]},
        {"id": "tax", "label": "Tax adviser: Srl as fleet owner", "start": 0, "end": 0.5, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "regina", "label": "Regina: rental vs lending", "start": 0, "end": 0.5, "owner": "us", "status": "planned", "cite": ["c18"]}
      ]},
      {"id": "month", "label": "By end of January", "steps": [
        {"id": "srl", "label": "Incorporate the Milan Srl", "start": 0.5, "end": 1.5, "owner": "client", "status": "planned", "depends_on": ["tax"], "cite": ["judgement"]},
        {"id": "lom-meet", "label": "Meet the Lombardy access-to-credit structure", "start": 0.5, "end": 1.5, "owner": "client", "status": "planned", "cite": ["c183"]},
        {"id": "bank", "label": "Bank: fleet loan plus Fund guarantee", "start": 1, "end": 3, "owner": "client", "status": "planned", "depends_on": ["sme", "srl", "regina"], "cite": ["c210"]},
        {"id": "hermes", "label": "Euler Hermes: eligibility and pricing for Italian contracts", "start": 0.25, "end": 1, "owner": "client", "status": "planned", "cite": ["w4", "unverified"]},
        {"id": "no-sign", "label": "Not yet: signing Italian contracts before the owner entity is fixed; no Art. 106 filing", "start": 0, "end": 1.5, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-fgl", "label": "Fondo di Garanzia Lombardia: Annex A criteria and opening", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["w3"]},
        {"id": "w-fdg", "label": "National Fund rules and per-company cap", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-hermes", "label": "Hermes leasing cover terms for EU lessees", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["w4", "unverified"]},
        {"id": "w-pmi", "label": "PMI innovativa: revisit before the next raise", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["c81"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "sme-test", "kind": "deal_breaker", "severity": "high", "title": "Srl's SME test counts the whole group", "fix": "CFO checks the cap table; if the group fails, the German cover leads", "cite": ["c82", "c79"]},
    {"id": "who-owns", "kind": "flag", "severity": "high", "title": "Owner entity of the Italian robots not yet fixed", "fix": "Tax adviser confirms the Srl as owner", "cite": ["judgement"]},
    {"id": "raas-lending", "kind": "flag", "severity": "medium", "title": "Are RaaS contracts rental or lending (Art. 106)?", "fix": "Handed to Regina", "cite": ["c18"]},
    {"id": "hermes-elig", "kind": "flag", "severity": "medium", "title": "Hermes leasing cover is for German producers or leasing companies; you buy your robots", "fix": "Ask Euler Hermes before the first Italian contract", "cite": ["w4"]},
    {"id": "no-precedent", "kind": "flag", "severity": "medium", "title": "No precedent of the Fund backing a robot rental fleet", "fix": "Present it as a case: regional manufacturing agenda, mispriced asset, your pipeline", "cite": ["judgement"]},
    {"id": "workaround-sub", "kind": "flag", "severity": "low", "title": "A subsidiary only for start-up status is a workaround", "fix": "Do not build the plan on it", "cite": ["w2"]}
  ]
}
```
