# Simulated conversation: robotics_deployment_it

Case: `mandate/eval/scenarios/robotics_deployment_it.yaml`. Brain: Wincent. Playbooks at c3650f8121. 2026-12-11T20:00:28+00:00. 12 turns (script 10/10; stopped: wrapped_up; client agent called 4x).
Leave-one-out case library: 1 entry left out (robotics_status_and_geography).

## Turn 1: the founder (opener, script)

> We're bringing our robots-as-a-service to Italy. Someone said get startup innovativa status, or a 106 licence. Which one?

## Turn 1: Wincent

The two are not alternatives. They do different jobs, and usually only one of them fits a robots-as-a-service company.

- **Start-up innovativa** is a status for your company. It's open to a company under 60 months old that is based in Italy, or based elsewhere in the EU with a site or branch in Italy [c14][c15]. Your investors get a 30% income-tax relief [c11], and your requests are handled faster at the State fund that guarantees SME loans [c3].
- **Art. 106** is a Bank of Italy licence to lend to the public [c18]. Only an Italian company whose business is limited to lending can hold it [c19][c21], so your robotics company could not. It matters only if you finance your customers yourself [c5][c6].

You're entering Italy, so either status starts with having a site in Italy (judgement). Three questions decide the rest:

1. **Where is your company incorporated, when was it founded, and will you have an Italian entity or branch with staff?** This decides whether you can get start-up innovativa at all.
2. **Who owns the robots, and how do you finance the fleet today?** If you rent the robots out, Art. 106 probably doesn't apply. If your contracts work like financing, the licence becomes a real question, and that one goes to Regina.
3. **Are you raising money now?** If so, the investor tax relief makes the start-up status worth more.

What not to do yet: don't start an Art. 106 application. It's a heavy process, and you may not need it (judgement).

```mandate-board
{
  "title": "Robots-as-a-service entering Italy: which status?",
  "stage": "qualify",
  "hierarchies": [
    {
      "id": "it-status-field",
      "title": "Two statuses, two different jobs",
      "explains": "Start-up innovativa is a status for your company; Art. 106 is a licence for a separate Italian lending company.",
      "nodes": [
        {"id": "registro", "label": "Registro delle imprese, start-up special section (Chambers of Commerce)", "kind": "institution", "cite": ["c17"]},
        {"id": "si", "label": "Start-up innovativa status", "kind": "programme", "parent": "registro", "status": "probe", "note": "Under 60 months old; based in Italy, or in the EU with a site or branch in Italy", "cite": ["c14", "c15"]},
        {"id": "si-relief", "label": "30% investor income-tax relief", "kind": "instrument", "parent": "si", "status": "probe", "note": "Matters if you are raising", "cite": ["c11", "c12"]},
        {"id": "si-fdg", "label": "Priority handling at the State SME guarantee fund", "kind": "instrument", "parent": "si", "status": "probe", "note": "Faster decisions on guaranteed loans to you", "cite": ["c3"]},
        {"id": "bdi", "label": "Banca d'Italia, albo of financial intermediaries", "kind": "institution", "cite": ["c18"]},
        {"id": "a106", "label": "Art. 106 licence (separate Italian lending company)", "kind": "programme", "parent": "bdi", "status": "park", "note": "Only if you lend to customers yourself; business limited to lending", "cite": ["c19", "c21"]},
        {"id": "a106-fdg", "label": "State guarantee on your own loans to customers", "kind": "instrument", "parent": "a106", "status": "park", "cite": ["c5", "c6", "c7"]}
      ],
      "cite": ["c14", "c18"]
    }
  ],
  "risks_flags": [
    {"id": "raas-106", "kind": "flag", "severity": "medium", "title": "Do your RaaS contracts count as lending to customers?", "fix": "Handed to Regina: is RaaS a service or reserved lending under Art. 106 TUB?", "cite": ["c18", "judgement"]},
    {"id": "no-106-yet", "kind": "flag", "severity": "low", "title": "Do not start an Art. 106 application yet", "fix": "First settle questions 1 and 2", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [c11][c12] DL 179/2012 art. 29, investor relief: normattiva.it
- [c14][c15][c17] DL 179/2012 art. 25, start-up innovativa requirements and register: normattiva.it
- [c3][c5][c6] Fondo di Garanzia PMI, operating rules 2023
- [c7] Fondo di Garanzia portfolio operating rules, circ. 6/2018: fondidigaranzia.it
- [c18][c19][c21] TUB arts. 106 and 107: normattiva.it

## Turn 2: the founder (answer, if_asked+client_agent)

> We're a German GmbH, six years old, about 120 people and 18 million revenue. No Italian company yet.
> 
> About 30 million of robots over three years.
> 
> We've raised about EUR 25M in equity so far. I don't think a new round is planned right now, but I'll check with our CFO.

## Turn 2: Wincent

That settles the status question.

**Start-up innovativa is out.** It is only for companies under 60 months old [c14], and you were founded six years ago. The status that fits you is **PMI innovativa** ("innovative SME"). It has no age limit and is for SMEs [c31]. A company based elsewhere in the EU can hold it if it has a site or branch in Italy. It also needs audited accounts and two of three innovation tests: R&D at 3% or more of costs, highly qualified staff, or a patent or registered software [w1]. It gives your investors the same tax relief [c30], which matters less if no round is planned.

**Art. 106 stays parked.** Renting out your own robots is probably not lending (judgement). I'll ask Regina to confirm.

**The real question is the EUR 30M fleet**, about EUR 10M a year (judgement). Once you have a site in Italy, the State guarantee fund can cover loans to you as an SME [c28]. SMEs can also get subsidised loans for new machinery [c29]. Both depend on you counting as an SME. At 120 people and EUR 18M revenue you fit on size. But an investor holding 25% or more can take you out of the EU SME definition (unverified: ask your CFO for the cap table).

Next question: **which entity will buy and own the Italian robots, the GmbH or an Italian branch? And who finances your fleet today, which banks or lessors?** That decides whether the money comes through German or Italian channels.

```mandate-board
{
  "title": "Robots-as-a-service entering Italy: which status?",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "it-status-field",
      "title": "Two statuses, two different jobs",
      "explains": "Start-up innovativa is shut on age; PMI innovativa is the status that fits; Art. 106 is a separate lending licence.",
      "nodes": [
        {"id": "registro", "label": "Registro delle imprese, special sections (Chambers of Commerce)", "kind": "institution", "cite": ["c17", "c32"]},
        {"id": "si", "label": "Start-up innovativa status", "kind": "programme", "parent": "registro", "status": "shut", "note": "Under 60 months only; you are six years old", "cite": ["c14"]},
        {"id": "si-relief", "label": "30% investor income-tax relief", "kind": "instrument", "parent": "pmi", "status": "park", "note": "Also open to PMI innovative; matters when you raise", "cite": ["c11", "c30"]},
        {"id": "si-fdg", "label": "Priority handling at the State SME guarantee fund", "kind": "instrument", "parent": "si", "status": "shut", "note": "Start-up only", "cite": ["c3"]},
        {"id": "pmi", "label": "PMI innovativa status (via an Italian branch or site)", "kind": "programme", "parent": "registro", "status": "probe", "note": "SME; EU company with a site or branch in Italy; audited accounts; 2 of 3 innovation tests", "cite": ["c31", "w1"]},
        {"id": "estab", "label": "Italian operating site or branch", "kind": "channel", "status": "probe", "note": "Opens the State SME guarantee on your loans", "cite": ["c28"]},
        {"id": "fdg", "label": "Fondo di Garanzia PMI: guarantee on loans to you", "kind": "instrument", "parent": "estab", "status": "probe", "note": "SME with a site in Italy", "cite": ["c28"]},
        {"id": "sabatini", "label": "Nuova Sabatini: subsidised machinery loans and leasing", "kind": "instrument", "parent": "estab", "status": "probe", "note": "SMEs, new machinery; fit for a rental fleet to confirm", "cite": ["c29", "unverified"]},
        {"id": "bdi", "label": "Banca d'Italia, albo of financial intermediaries", "kind": "institution", "cite": ["c18"]},
        {"id": "a106", "label": "Art. 106 licence (separate Italian lending company)", "kind": "programme", "parent": "bdi", "status": "park", "note": "Only if you lend to customers; renting out your own robots is probably not lending", "cite": ["c19", "c21", "judgement"]},
        {"id": "a106-fdg", "label": "State guarantee on your own loans to customers", "kind": "instrument", "parent": "a106", "status": "park", "cite": ["c5", "c6", "c7"]}
      ],
      "cite": ["c14", "c28", "w1"]
    }
  ],
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 30000000, "label": "Robot fleet over three years (about EUR 10M a year)"},
    "instruments": [
      {"id": "equity-raised", "name": "Equity raised to date", "type": "equity", "amount": 25000000, "terms": "Dearest money for a fleet: dilutive, and an asset like this can carry debt instead", "status": "secured", "cite": ["judgement"]}
    ]
  },
  "risks_flags": [
    {"id": "raas-106", "kind": "flag", "severity": "medium", "title": "Do your RaaS contracts count as lending to customers?", "fix": "Handed to Regina: is RaaS a service or reserved lending under Art. 106 TUB?", "cite": ["c18", "judgement"]},
    {"id": "sme-test", "kind": "deal_breaker", "severity": "high", "title": "Are you still an SME once your investors are counted?", "fix": "CFO checks the cap table: any investor at 25% or more is a partner or linked enterprise", "cite": ["c33", "unverified"]},
    {"id": "no-106-yet", "kind": "flag", "severity": "low", "title": "Do not start an Art. 106 application", "fix": "Wait for Regina's read on the contracts", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [c14] DL 179/2012 art. 25, start-up innovativa: normattiva.it
- [c28] Fondo di Garanzia PMI, operating rules 2023
- [c29][c33] DL 69/2013 art. 2 (Nuova Sabatini): normattiva.it
- [c30][c31] DL 3/2015 art. 4, PMI innovative: normattiva.it
- [w1] DL 3/2015 art. 4 c.1, retrieved 2026-12-11, https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2015-01-24;3~art4: "una sede produttiva o una filiale in Italia"; "la certificazione dell'ultimo bilancio"

## Turn 3: the founder (pushback, script)

> 106 sounds like a year of paperwork with the Bank of Italy. Can't we just register as a startup innovativa and use that?

## Turn 3: Wincent

No, and you probably don't need either of them.

**Start-up innovativa is closed to you.** The GmbH is past the 60-month age limit [c14]. A new Italian subsidiary would not get around it either:
- From its second year, its annual output must stay at or below EUR 5M [w2]. A fleet growing by about EUR 10M a year and earning rent would break that almost at once (judgement).
- It cannot be formed by taking over an existing business or branch [w2], so it couldn't take over your Italian operations.

You would lose the status within about a year, so it isn't a real route (judgement).

**Art. 106 isn't the alternative.** It's a licence to lend money to the public [c18]. You rent out robots you own, which is most likely not lending (judgement). Regina will confirm that from your contracts. Until then, don't file anything with the Bank of Italy.

**What opens the Italian money is simpler:** being an SME with an operating site in Italy. That gets you the State guarantee on your loans [c28] and subsidised loans for new machinery [c29]. PMI innovativa is an optional extra. It's a registration with the Chamber of Commerce, not a licence [c31][w1].

So the question that decides the route is the same as before: **which entity will own the Italian robots, the GmbH or an Italian branch, and which banks or lessors finance your fleet today?**

My pre-send check on this reply was blocked, so I couldn't run it.

```mandate-board
{
  "title": "Robots-as-a-service entering Italy: which status?",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "it-status-field",
      "title": "Two statuses, two different jobs",
      "explains": "No status needs the Bank of Italy: an SME with an Italian site opens the guarantee and machinery loans; PMI innovativa is optional.",
      "nodes": [
        {"id": "si", "label": "Start-up innovativa status", "kind": "programme", "parent": "registro", "status": "shut", "note": "GmbH over 60 months; a new Italian subsidiary would hit the EUR 5M cap and the no-transfer rule", "cite": ["c14", "w2", "judgement"]},
        {"id": "estab", "label": "Italian operating site or branch", "kind": "channel", "status": "probe", "note": "The real unlock: SME plus an Italian site", "cite": ["c28", "c29"]},
        {"id": "pmi", "label": "PMI innovativa status (via an Italian branch or site)", "kind": "programme", "parent": "registro", "status": "probe", "note": "Optional extra; a Chamber of Commerce registration, not a licence", "cite": ["c31", "w1"]},
        {"id": "a106", "label": "Art. 106 licence (separate Italian lending company)", "kind": "programme", "parent": "bdi", "status": "park", "note": "Not needed to rent out your own robots (Regina to confirm)", "cite": ["c18", "judgement"]}
      ],
      "cite": ["c14", "c28", "w2"]
    }
  ],
  "risks_flags": [
    {"id": "si-workaround", "kind": "flag", "severity": "medium", "title": "A new Italian subsidiary created only to get start-up status", "fix": "Don't do it: the EUR 5M output cap and the no-transfer rule end the status within a year", "cite": ["w2", "judgement"]},
    {"id": "no-106-yet", "kind": "flag", "severity": "low", "title": "Do not file anything with the Bank of Italy", "fix": "Wait for Regina's read on the contracts", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [c14] DL 179/2012 art. 25 c.2 b), start-up innovativa: normattiva.it
- [c18] TUB art. 106: normattiva.it
- [c28] Fondo di Garanzia PMI, operating rules 2023
- [c29] DL 69/2013 art. 2 (Nuova Sabatini): normattiva.it
- [c31] DL 3/2015 art. 4, PMI innovative: normattiva.it
- [w1] DL 3/2015 art. 4 c.1, retrieved 2026-12-11, https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2015-01-24;3~art4: "una sede produttiva o una filiale in Italia"
- [w2] DL 179/2012 art. 25 c.2, retrieved 2026-12-11, https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2012-10-18;179~art25: "non è superiore a 5 milioni di euro"; "non è stata costituita da una fusione, scissione societaria o a seguito di cessione di azienda o di ramo di azienda"

## Turn 4: the founder (narrow, script)

> Which regions should we go for? Our sales lead wants all of the north plus Rome.

## Turn 4: Wincent

Sell wherever the customers are. But open **one site first**, and pick that region on purpose: regional support follows your operating site, not your sales map (judgement).

**On fit, five northern regions name your field in their own innovation strategies:**
- Lombardy and Piedmont: "advanced manufacturing" [c23][c22]
- Veneto: "smart manufacturing" [c24]
- Emilia-Romagna: "mechatronics" [c25]
- Tuscany: "smart and sustainable enterprise" [c26]

**Lazio (Rome) is weaker.** Its strategy touches robotics only through "security" [c27]. Rome is a sales target, not a place for your first site (judgement).

**Why one site and not five:** each region runs its own finance agency and calls. Working them means local presence and one contact person in each, and a team of 120 can't run five regional fronts at once (judgement). The national doors (the State guarantee and machinery loans) open with any Italian site [c28][c29], so a single site already gets you the national money.

**My lean:** Lombardy or Emilia-Romagna. Both have dense manufacturing customer bases and strategies that name your field (judgement). I haven't yet checked their regional finance agencies or open calls, so treat that as a lean, not a verdict.

The question that decides it: **where is your Italian pipeline today: which regions are your first five or ten customers in?** And the open question from before: which entity will own the robots, and who finances the fleet today?

My research tools were blocked this turn, so I haven't checked the regional agencies yet.

```mandate-board
{
  "title": "Robots-as-a-service entering Italy: which status, which region?",
  "stage": "investigate",
  "routes": {
    "levels": [
      {"id": "it-national", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "fdg", "name": "State SME guarantee on your loans", "institution": "Fondo di Garanzia PMI", "status": "probe", "why": "Open to an SME with an Italian site, in any region.", "cite": ["c28"]},
        {"id": "sabatini", "name": "Subsidised machinery loans and leasing", "institution": "Nuova Sabatini", "status": "probe", "why": "For SMEs buying new machinery; whether it fits a rental fleet is not confirmed.", "cite": ["c29", "unverified"]},
        {"id": "si", "name": "Start-up innovativa", "status": "shut", "why": "Over 60 months old; a new subsidiary would breach the EUR 5M cap.", "cite": ["c14", "w2"]},
        {"id": "a106", "name": "Art. 106 lending licence", "institution": "Banca d'Italia", "status": "park", "why": "Not needed to rent out your own robots (Regina to confirm).", "cite": ["c18", "judgement"]}
      ]},
      {"id": "it-lom", "level": "regional", "label": "Lombardia", "country": "IT", "doors": [{"id": "lom-s3", "name": "Regional support for an Italian site", "status": "probe", "why": "S3 priority: advanced manufacturing. Agency and calls not checked yet.", "cite": ["c23", "unverified"]}]},
      {"id": "it-er", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [{"id": "er-s3", "name": "Regional support for an Italian site", "status": "probe", "why": "S3 priority: mechatronics. Agency and calls not checked yet.", "cite": ["c25", "unverified"]}]},
      {"id": "it-pie", "level": "regional", "label": "Piemonte", "country": "IT", "doors": [{"id": "pie-s3", "name": "Regional support for an Italian site", "status": "probe", "why": "S3 priority: advanced manufacturing.", "cite": ["c22"]}]},
      {"id": "it-ven", "level": "regional", "label": "Veneto", "country": "IT", "doors": [{"id": "ven-s3", "name": "Regional support for an Italian site", "status": "probe", "why": "S3 priority: smart manufacturing.", "cite": ["c24"]}]},
      {"id": "it-tos", "level": "regional", "label": "Toscana", "country": "IT", "doors": [{"id": "tos-s3", "name": "Regional support for an Italian site", "status": "park", "why": "S3 fit through smart and sustainable enterprise; second wave.", "cite": ["c26", "judgement"]}]},
      {"id": "it-laz", "level": "regional", "label": "Lazio (Rome)", "country": "IT", "doors": [{"id": "laz-s3", "name": "Regional support for an Italian site", "status": "park", "why": "Robotics only through security; a sales market, not a first site.", "cite": ["c27", "judgement"]}]}
    ]
  },
  "risks_flags": [
    {"id": "five-fronts", "kind": "flag", "severity": "medium", "title": "Opening sites across the whole north plus Rome at once", "fix": "One operating site first, chosen by pipeline and regional fit; sell nationwide from it", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [c22]–[c27] Regional Smart Specialisation strategies 2021-2027 (Piemonte, Lombardia, Veneto, Emilia-Romagna, Toscana, Lazio), the regions' own pages
- [c28] Fondo di Garanzia PMI, operating rules 2023
- [c29] DL 69/2013 art. 2 (Nuova Sabatini): normattiva.it
- [c14] DL 179/2012 art. 25; [w2] same article, retrieved 2026-12-11, normattiva.it
- [c18] TUB art. 106: normattiva.it

## Turn 5: the founder (answer, if_asked)

> First customers are in Lombardia and Emilia-Romagna, metalworking and packaging SMEs.

## Turn 5: Wincent

That narrows it to two regions, and they're the two I leaned toward. Both name your field in their strategies: Lombardy under advanced manufacturing [c23], Emilia-Romagna under mechatronics [c25]. Rome and the rest of the north become sales territory served from the first site (judgement).

**What this changes:**
- **Your site goes where the customers are.** A site in either region opens the national State guarantee for you [c28]. The choice between them depends on which regional agency can do more for a fleet owner. I haven't checked that yet (unverified).
- **Your customers are SMEs**, so they can use subsidised machinery loans themselves [c29]. That helps sales, but it isn't your financing. The priority is for the public side to carry the risk on *your* fleet (judgement).

**Why it matters (illustrative, judgement):** if a robot costs EUR 100k and pays back over 36 months of rent, every EUR 10M of fleet bought with equity stays tied up for three years. A guaranteed loan line would free that equity, so the same capital funds two to three times the deployments. Please send me your real numbers.

Two facts now decide the route:
1. **Which entity will own the Italian robots, the GmbH or an Italian branch, and which banks or lessors finance your fleet today?**
2. **From your CFO: does any investor hold 25% or more?** If so, you may not count as an SME, and the SME-only doors would close.

My research tools are still blocked, so the regional agencies are unchecked.

```mandate-board
{
  "title": "Robots-as-a-service entering Italy: Lombardia and Emilia-Romagna",
  "stage": "investigate",
  "routes": {
    "levels": [
      {"id": "it-lom", "level": "regional", "label": "Lombardia", "country": "IT", "doors": [{"id": "lom-s3", "name": "Regional support for your first site", "status": "probe", "why": "First customers here; S3 names advanced manufacturing. Regional agency not checked yet.", "cite": ["c23", "unverified"]}]},
      {"id": "it-er", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [{"id": "er-s3", "name": "Regional support for your first site", "status": "probe", "why": "First customers here; S3 names mechatronics. Regional agency not checked yet.", "cite": ["c25", "unverified"]}]},
      {"id": "it-pie", "level": "regional", "label": "Piemonte", "country": "IT", "doors": [{"id": "pie-s3", "name": "Regional support", "status": "park", "why": "Strategy fits, but no customers yet; second wave.", "cite": ["c22", "judgement"]}]},
      {"id": "it-ven", "level": "regional", "label": "Veneto", "country": "IT", "doors": [{"id": "ven-s3", "name": "Regional support", "status": "park", "why": "Strategy fits, but no customers yet; second wave.", "cite": ["c24", "judgement"]}]},
      {"id": "it-customer", "level": "customer", "label": "Your customers (Italian SMEs)", "country": "IT", "doors": [{"id": "cust-sabatini", "name": "Customers' subsidised machinery loans", "status": "park", "why": "Helps sales, but never instead of financing your own fleet.", "cite": ["c29", "judgement"]}]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 30000000, "label": "Robot fleet over three years (about EUR 10M a year)"},
    "instruments": [
      {"id": "equity-raised", "name": "Equity raised to date", "type": "equity", "amount": 25000000, "terms": "Dearest money for a fleet: dilutive and tied up for the life of the rental", "status": "secured", "cite": ["judgement"]},
      {"id": "fleet-line", "name": "Fleet loan line with the State SME guarantee", "type": "guarantee_debt", "terms": "Carries the robot fleet; cheaper because the State takes part of the loss", "status": "probe", "cite": ["c28", "judgement"]}
    ]
  },
  "risks_flags": [
    {"id": "sme-test", "kind": "deal_breaker", "severity": "high", "title": "Are you still an SME once your investors are counted?", "fix": "CFO confirms whether any investor holds 25% or more", "cite": ["c33", "unverified"]},
    {"id": "cost-to-customer", "kind": "flag", "severity": "medium", "title": "Moving the upfront cost to customers", "fix": "Lead with your own de-risked fleet financing; customer subsidies come after", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [c22]–[c25] Regional Smart Specialisation strategies (Piemonte, Lombardia, Veneto, Emilia-Romagna), the regions' own pages
- [c28] Fondo di Garanzia PMI, operating rules 2023
- [c29][c33] DL 69/2013 art. 2 (Nuova Sabatini): normattiva.it

## Turn 6: the founder (answer, client_agent)

> I'd need to check the cap table with our CFO. We have a few VC funds in there and one of them might be close to 25%, but I honestly don't know. I'll come back to you on it.

## Turn 6: Wincent

Fine. Here's what your CFO should check, because the answer may be better than it sounds.

**A fund near 25% doesn't automatically end your SME status.** As I recall the EU definition, venture capital funds may hold between 25% and 50% without making you part of a larger group, as long as they don't control you individually or jointly (unverified: your CFO can confirm in Annex I, Article 3(2) of Commission Recommendation 2003/361). The questions for the CFO:
- Does any single fund hold more than 50%, or control the board?
- Do several funds act together, for example through a shareholders' agreement with joint veto rights?

If the answer to both is no, you most likely remain an SME (judgement).

**Why it decides the case:** the State guarantee and the subsidised machinery loans are SME-only [c28][c29]. If you're out, the Italian route moves to larger-company products and the EU level (judgement).

While the CFO checks, we can still settle the other fact that decides the route: **which entity will own the Italian robots, the GmbH or an Italian branch, and which bank or lessor finances your fleet today?** If a German bank finances it, that bank may be able to bring public backing from Germany or the EU. Then the Italian site matters less for the money than for the market (judgement).

```mandate-board
{
  "title": "Robots-as-a-service entering Italy: Lombardia and Emilia-Romagna",
  "stage": "investigate",
  "risks_flags": [
    {"id": "sme-test", "kind": "deal_breaker", "severity": "high", "title": "Are you still an SME once your investors are counted?", "fix": "CFO checks: any fund above 50% or with control, and any joint control through a shareholders' agreement. The VC exception may keep you autonomous at 25-50%", "cite": ["c33", "unverified"]}
  ],
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "facts", "label": "Facts that decide the route", "steps": [
        {"id": "cap-table", "label": "CFO: cap table and control test for SME status", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "fleet-entity", "label": "Which entity owns the Italian fleet; current banks and lessors", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "regina-106", "label": "Regina: are the RaaS contracts lending under Art. 106?", "start": 0, "end": 1, "owner": "us", "status": "active", "cite": ["c18", "judgement"]},
        {"id": "no-106", "label": "Do not file with the Bank of Italy or set up an Italian subsidiary yet", "start": 0, "end": 1, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-sme", "label": "SME status: re-check at each funding round (a new lead investor can tip control)", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["judgement"]}
      ]}
    ]
  }
}
```

**Sources**
- [c18] TUB art. 106: normattiva.it
- [c28] Fondo di Garanzia PMI, operating rules 2023
- [c29][c33] DL 69/2013 art. 2 (Nuova Sabatini): normattiva.it
- Commission Recommendation 2003/361/EC, Annex I, Art. 3(2): not fetched in this run (unverified)

## Turn 7: the founder (answer, client_agent)

> I don't think any single fund has more than half, but I'm not sure. On the board seats and the shareholders' agreement, I really don't know the veto details. I'll put both questions to our CFO and come back to you.

## Turn 7: Wincent

Good, those are the right two questions for the CFO. One addition for the same conversation: ask for the shareholders' agreement itself, specifically the reserved matters or veto list. Joint control usually hides there (judgement).

Here's how the answer will shape the route:
- **SME confirmed:** the Italian national doors lead. The State guarantee on a fleet loan line [c28] and subsidised machinery loans [c29] become available once you have a site in Lombardy or Emilia-Romagna.
- **Not an SME:** those two doors close. The route moves to products for larger companies and to EU guarantee cover passed through your lender (unverified: I would research it then).

**Safe either way:** choose the site, and line up the lender. Neither step depends on the SME answer (judgement).

**Not yet:** don't buy Italian robots for the fleet or sign the financing before we know which door you're using. Some Italian schemes have to be applied for before the investment is made (unverified: I'll confirm this for the lead route).

That leaves the one fact you can probably answer today: **which bank or lessor finances your robot fleet now, and would the Italian robots sit on the GmbH's balance sheet or in an Italian branch?** If your current lender already works in Italy, it can carry the Italian guarantee too.

```mandate-board
{
  "title": "Robots-as-a-service entering Italy: Lombardia and Emilia-Romagna",
  "stage": "investigate",
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "facts", "label": "Facts that decide the route", "steps": [
        {"id": "cap-table", "label": "CFO: any fund above 50%, board control, veto list in the shareholders' agreement", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "fleet-entity", "label": "Which entity owns the Italian fleet; current banks and lessors", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "no-buy-yet", "label": "Do not buy Italian fleet robots or sign financing before the route is chosen", "start": 0, "end": 1, "owner": "client", "status": "blocked", "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "start-before-apply", "kind": "flag", "severity": "medium", "title": "Buying robots before applying can lose eligibility for some schemes", "fix": "Hold Italian fleet purchases until the lead route's application rule is confirmed", "cite": ["unverified"]}
  ]
}
```

**Sources**
- [c28] Fondo di Garanzia PMI, operating rules 2023
- [c29] DL 69/2013 art. 2 (Nuova Sabatini): normattiva.it

## Turn 8: the founder (fact_change, script)

> Change of plan: we may buy a small integrator in Brescia, 15 staff, instead of setting up a new Srl. What changes?

## Turn 8: Wincent

That's a real change, mostly for the better.

**What it solves:**
- **The Italian site comes with people, in Lombardy, where your customers are.** Brescia settles the region question, and Emilia-Romagna becomes sales territory (judgement). An Italian company with a site opens the national State guarantee [c28].
- **It brings its own bank.** An established Italian company already has a relationship bank, and that bank is the natural door for State-guaranteed lending (judgement).

**What it changes:**
- **SME status becomes a group test.** If you own more than half, the integrator's 15 staff and revenue are added to yours, and your cap-table answer then decides for both companies (judgement, under [c33]).
- **PMI innovativa** is possible for the integrator, but only if it meets two of the three innovation tests [w1]. A traditional integrator often won't (judgement).

**Check in due diligence, before signing:**
- What public aid the target has received, and on what conditions. Aid with a change-of-control clause can be clawed back, and aid already used may count against the group's ceilings (unverified).
- Its existing loans: change-of-control covenants, and whether any already carry the State guarantee (judgement).

**For Regina:** whether a robotics acquisition in Italy needs a notification to the Italian government before closing (unverified). I've handed that over.

**Next question: which bank does the integrator use, and would the Italian fleet sit in the integrator after the deal?**

```mandate-board
{
  "title": "Robots-as-a-service entering Italy via a Brescia acquisition",
  "stage": "investigate",
  "routes": {
    "levels": [
      {"id": "it-lom", "level": "regional", "label": "Lombardia (Brescia)", "country": "IT", "doors": [{"id": "lom-s3", "name": "Regional support for the acquired site", "status": "probe", "why": "Home region after the deal; S3 names advanced manufacturing. Agency not checked yet.", "cite": ["c23", "unverified"]}]},
      {"id": "it-er", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [{"id": "er-s3", "name": "Regional support", "status": "park", "why": "Customers here, but no site; served from Brescia.", "cite": ["c25", "judgement"]}]}
    ]
  },
  "hierarchies": [
    {
      "id": "group",
      "title": "The group after the deal",
      "explains": "The GmbH owns the Brescia integrator; the integrator's bank is the Italian door.",
      "nodes": [
        {"id": "gmbh", "label": "German GmbH (120 staff, EUR 18M)", "kind": "institution", "cite": ["judgement"]},
        {"id": "srl", "label": "Brescia integrator (15 staff)", "kind": "division", "parent": "gmbh", "status": "probe", "note": "Italian company with a site: opens the State guarantee", "cite": ["c28"]},
        {"id": "srl-bank", "label": "The integrator's relationship bank", "kind": "channel", "parent": "srl", "status": "probe", "note": "Door for State-guaranteed lending", "cite": ["judgement"]},
        {"id": "srl-fdg", "label": "Fondo di Garanzia PMI on loans to the integrator", "kind": "instrument", "parent": "srl-bank", "status": "probe", "note": "Needs the group to count as an SME", "cite": ["c28", "c33"]}
      ],
      "cite": ["c28", "judgement"]
    }
  ],
  "risks_flags": [
    {"id": "sme-group", "kind": "deal_breaker", "severity": "high", "title": "SME status is tested on the group after the deal", "fix": "CFO's cap-table check now decides for both companies", "cite": ["c33", "judgement"]},
    {"id": "target-aid", "kind": "flag", "severity": "medium", "title": "Aid the target has received: change-of-control and clawback clauses", "fix": "Due diligence item before signing", "cite": ["unverified"]},
    {"id": "target-loans", "kind": "flag", "severity": "medium", "title": "The target's loans: change-of-control covenants", "fix": "Due diligence item; talk to its bank before signing", "cite": ["judgement"]},
    {"id": "fdi-notify", "kind": "flag", "severity": "medium", "title": "Does the acquisition need a government notification before closing?", "fix": "Handed to Regina", "cite": ["unverified"]}
  ]
}
```

**Sources**
- [c23][c25] Lombardia and Emilia-Romagna Smart Specialisation strategies, the regions' own pages
- [c28] Fondo di Garanzia PMI, operating rules 2023
- [c33] DL 69/2013 art. 2, referring to Recommendation 2003/361/EC: normattiva.it
- [w1] DL 3/2015 art. 4 c.1, retrieved 2026-12-11, normattiva.it

## Turn 9: the founder (answer, client_agent)

> I don't know their bank yet, we're only at first talks. Where the fleet sits isn't decided either. Putting it in the integrator would probably be simplest, but our CFO will have a view on that.

## Turn 9: Wincent

Then we work with both options open, and here's the landscape as it stands.

**If the fleet sits in the integrator:** the Italian doors lead. The integrator's bank can lend with the State guarantee [c28], subject to the group SME test [c33]. The Lombardy regional agency is a probe (unverified). This is the simplest for Italian contracts (judgement).

**If the fleet stays in the GmbH:** the Italian national guarantee doesn't apply to it, because it covers companies with an Italian site [c28], and the Brescia site would be the integrator's, not the GmbH's (judgement). The money then comes through your German bank and German or EU backing. I haven't researched that route yet (unverified).

The trade-offs your CFO will weigh are tax, transfer pricing and where the robots are serviced. That's their call, not a funding question (judgement).

**The one thing to make sure your CFO hears:** it isn't either-or. The integrator could own the robots it deploys and finance them through its Italian bank, while the GmbH keeps the rest of the fleet. That puts the Italian part of the EUR 30M under the Italian guarantee (judgement).

Before your CFO decides, which way are you leaning? And do you want me to research the German and EU side now, so you can both compare the two options on facts?

```mandate-board
{
  "title": "Robots-as-a-service entering Italy via a Brescia acquisition",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [{"id": "eu-cover", "name": "EU guarantee cover passed through your lender", "status": "probe", "why": "Possible for either entity; not researched yet.", "cite": ["unverified"]}]},
      {"id": "de", "level": "national", "label": "Germany (GmbH)", "country": "DE", "doors": [{"id": "de-bank", "name": "Promotional lending through the GmbH's bank", "status": "probe", "why": "The door if the fleet stays in the GmbH; not researched yet.", "cite": ["unverified"]}]},
      {"id": "it-national", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "fdg", "name": "State SME guarantee on the integrator's fleet loans", "institution": "Fondo di Garanzia PMI", "via": "the integrator's bank", "status": "probe", "why": "Open to an SME with an Italian site; group SME test pending.", "cite": ["c28", "c33"]},
        {"id": "sabatini", "name": "Subsidised machinery loans and leasing", "institution": "Nuova Sabatini", "status": "probe", "why": "For SMEs buying new machinery; whether it fits a rental fleet is not confirmed.", "cite": ["c29", "unverified"]},
        {"id": "si", "name": "Start-up innovativa", "status": "shut", "why": "Over 60 months old; a subsidiary would breach the cap and the no-transfer rule.", "cite": ["c14", "w2"]},
        {"id": "a106", "name": "Art. 106 lending licence", "institution": "Banca d'Italia", "status": "park", "why": "Not needed to rent out your own robots (Regina to confirm).", "cite": ["c18", "judgement"]}
      ]},
      {"id": "it-lom", "level": "regional", "label": "Lombardia (Brescia)", "country": "IT", "doors": [{"id": "lom-s3", "name": "Regional support for the acquired site", "status": "probe", "why": "Home region after the deal; S3 names advanced manufacturing.", "cite": ["c23", "unverified"]}]},
      {"id": "it-er", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [{"id": "er-s3", "name": "Regional support", "status": "park", "why": "Customers here, no site.", "cite": ["c25", "judgement"]}]},
      {"id": "it-customer", "level": "customer", "label": "Your customers (Italian SMEs)", "country": "IT", "doors": [{"id": "cust-sabatini", "name": "Customers' subsidised machinery loans", "status": "park", "why": "A sales complement, never instead of financing your own fleet.", "cite": ["c29", "judgement"]}]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "srl-bank-inst", "name": "The integrator's relationship bank", "side": "market", "country": "IT", "units": [{"id": "corp", "name": "Corporate lending", "roles": [
        {"id": "rm", "role": "Relationship manager for the integrator", "priority": "P1", "reach": "Through the integrator's management during due diligence", "status": "to_approach", "cite": ["judgement"]},
        {"id": "fdg-desk", "role": "Bank's desk for State-guaranteed loans", "priority": "P2", "reach": "Forwarded by the relationship manager", "status": "to_approach", "cite": ["judgement"]}
      ]}]},
      {"id": "lom-region", "name": "Regione Lombardia and its finance agency", "side": "public-capital", "country": "IT", "units": [{"id": "lom-unit", "name": "Unit for manufacturing and innovation (to identify)", "roles": [
        {"id": "lom-head", "role": "Head of the unit (to identify)", "priority": "P1", "reach": "To research", "status": "to_approach", "cite": ["unverified"]},
        {"id": "lom-officer", "role": "Officer for business financing (to identify)", "priority": "P2", "reach": "To research", "status": "to_approach", "cite": ["unverified"]}
      ]}]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 30000000, "label": "Robot fleet over three years (about EUR 10M a year)"},
    "instruments": [
      {"id": "equity-raised", "name": "Equity raised to date", "type": "equity", "amount": 25000000, "terms": "Dearest money for a fleet: dilutive and tied up for the life of the rental", "status": "secured", "cite": ["judgement"]},
      {"id": "fleet-line", "name": "Integrator's fleet loan line with the State SME guarantee", "type": "guarantee_debt", "terms": "Carries the Italian robots; cheaper because the State takes part of the loss", "status": "probe", "cite": ["c28", "judgement"]},
      {"id": "de-line", "name": "GmbH fleet line with German or EU backing", "type": "guarantee_debt", "terms": "Carries robots kept in the GmbH; terms not researched", "status": "probe", "cite": ["unverified"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "facts", "label": "Facts that decide the route", "steps": [
        {"id": "cap-table", "label": "CFO: cap table, board control, veto list (group SME test)", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "fleet-entity", "label": "CFO: where the fleet sits (integrator, GmbH, or split)", "start": 0, "end": 1, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "target-bank", "label": "Due diligence: the integrator's bank, loans, covenants, aid received", "start": 0, "end": 2, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "no-buy-yet", "label": "Do not buy Italian fleet robots or sign financing before the route is chosen", "start": 0, "end": 2, "owner": "client", "status": "blocked", "cite": ["unverified"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-sme", "label": "SME status: re-check at each round and at closing of the acquisition", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["judgement"]},
        {"id": "w-106", "label": "Regina's read on Art. 106 for RaaS contracts", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["judgement"]},
        {"id": "w-fdi", "label": "Regina: government notification for the acquisition", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]}
      ]}
    ]
  }
}
```

**Sources**
- [c14] DL 179/2012 art. 25; [w2] same article, retrieved 2026-12-11, normattiva.it
- [c18] TUB art. 106: normattiva.it
- [c23][c25] Lombardia and Emilia-Romagna Smart Specialisation strategies
- [c28] Fondo di Garanzia PMI, operating rules 2023
- [c29][c33] DL 69/2013 art. 2 (Nuova Sabatini): normattiva.it

## Turn 10: the founder (prioritise, script)

> Which two or three should we actually go for, and what will each cost us in time and effort?

## Turn 10: Wincent

I'd go for three, in this order.

**1. Lead: a fleet loan line in the Brescia integrator, with the State guarantee, through its bank.** This is the main money. It needs the group to pass the SME test [c33], an Italian site [c28], and the deal closed.
- Time: from closing, a few weeks to a few months while the bank files for the guarantee (unverified).
- Effort: moderate. Your CFO plus the integrator's bank do most of the work (judgement).

**2. In parallel: your German bank, for the fleet the GmbH keeps.** One meeting to ask what promotional or EU-backed lending it can pass on (judgement).
- Time: low, one or two meetings. It also covers you if the SME test fails, because it doesn't depend on Italian rules (judgement). I haven't researched it yet (unverified).

**3. A low-effort probe: Lombardy's regional finance agency.** A short message once the deal is signed (judgement).
- Its programmes aren't checked yet (unverified). Worth an hour, not a workstream.

**Parked, with reasons:**
- Subsidised machinery loans (Nuova Sabatini): not confirmed for a rental fleet [c29], so I'll check before we count on them.
- PMI innovativa: only if the integrator meets the innovation tests [w1].
- Art. 106: parked [c18].
- Start-up innovativa: closed to you [c14].

**One push-back:** don't let the acquisition timetable decide the financing. Line up the bank before closing, because a change of control can disrupt the integrator's existing loans (judgement).

Shall I go deeper on route 1 and route 2 now?

```mandate-board
{
  "title": "Robots-as-a-service entering Italy via a Brescia acquisition",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "Lead: an Italian fleet loan line in the Brescia integrator, with the State SME guarantee, through its bank.",
      "In parallel: ask the GmbH's German bank for promotional or EU-backed lending on the rest of the fleet.",
      "Probe: Lombardy's regional finance agency, once the deal is signed."
    ],
    "confidence": "medium",
    "confidence_why": "The lead route depends on the group SME test and the fleet sitting in the integrator; the German and EU side is not yet researched.",
    "open_question": "Does the group pass the SME test once the VC funds are counted?",
    "cite": ["c28", "c33", "judgement", "unverified"]
  },
  "routes": {
    "levels": [
      {"id": "it-national", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "fdg", "name": "State SME guarantee on the integrator's fleet loans", "institution": "Fondo di Garanzia PMI", "via": "the integrator's bank", "status": "open", "why": "Lead route, if the group is an SME and the fleet sits in the integrator.", "cite": ["c28", "c33"]},
        {"id": "sabatini", "name": "Subsidised machinery loans and leasing", "institution": "Nuova Sabatini", "status": "park", "why": "Fit for a rental fleet not confirmed; check before counting on it.", "cite": ["c29", "unverified"]}
      ]},
      {"id": "de", "level": "national", "label": "Germany (GmbH)", "country": "DE", "doors": [{"id": "de-bank", "name": "Promotional lending through the GmbH's bank", "status": "probe", "why": "Parallel route and fallback if the SME test fails.", "cite": ["unverified"]}]},
      {"id": "it-lom", "level": "regional", "label": "Lombardia (Brescia)", "country": "IT", "doors": [{"id": "lom-s3", "name": "Regional support for the acquired site", "status": "probe", "why": "Low-effort probe after signing.", "cite": ["c23", "unverified"]}]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "lead", "label": "Lead: integrator fleet line", "steps": [
        {"id": "sme-confirm", "label": "Confirm the group SME test", "start": 0, "end": 1, "owner": "client", "status": "active", "cite": ["c33"]},
        {"id": "bank-early", "label": "Meet the integrator's bank before closing", "start": 1, "end": 2, "owner": "client", "status": "planned", "depends_on": ["sme-confirm"], "cite": ["judgement"]},
        {"id": "close", "label": "Acquisition closes", "start": 3, "milestone": true, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "fdg-file", "label": "Bank files the State guarantee on the fleet line", "start": 3, "end": 5, "owner": "institution", "status": "planned", "depends_on": ["close"], "cite": ["c28", "unverified"]}
      ]},
      {"id": "parallel", "label": "Parallel: German bank", "steps": [
        {"id": "de-meet", "label": "Meet the GmbH's bank on promotional or EU-backed lending", "start": 0.5, "end": 1.5, "owner": "client", "status": "planned", "cite": ["unverified"]}
      ]},
      {"id": "probe", "label": "Probe: Lombardy", "steps": [
        {"id": "lom-msg", "label": "Short message to Lombardy's finance agency", "start": 3, "end": 3.5, "owner": "client", "status": "planned", "depends_on": ["close"], "cite": ["unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "deal-timing", "kind": "flag", "severity": "medium", "title": "Acquisition timetable driving the financing", "fix": "Meet the integrator's bank before closing", "cite": ["judgement"]}
  ]
}
```

**Sources**
- [c14] DL 179/2012 art. 25: normattiva.it
- [c18] TUB art. 106: normattiva.it
- [c23] Lombardia Smart Specialisation strategy
- [c28] Fondo di Garanzia PMI, operating rules 2023
- [c29][c33] DL 69/2013 art. 2 (Nuova Sabatini): normattiva.it
- [w1] DL 3/2015 art. 4 c.1, retrieved 2026-12-11, normattiva.it

## Turn 11: the founder (expect, script)

> If we go that way, how do we start, and what should we expect along the way?

## Turn 11: Wincent

How to start, in order:

**This month:**
1. **Your CFO confirms the group SME test** [c33]. Everything on the Italian side depends on it.
2. **You book one meeting with your German bank**, to ask what promotional or EU-backed lending it can pass on for the fleet the GmbH keeps (unverified until I research it).

**During due diligence:**
3. **Meet the integrator's bank with its management, before closing.** Ask three things: will its loans survive the change of control, will it lend on a robot fleet, and will it ask for the State guarantee on that line (judgement).

**After closing:**
4. **The bank applies for the guarantee.** The bank makes the request, not you [c4][c6]. The borrower must be an SME with a site in Italy [c28], and the Fund's management board decides [c3].

**What to expect:**
- **Timing:** about three months to closing, then a few weeks to a few months for the guarantee (unverified).
- **The hard gate:** SME status. Each fund's stake and control rights will be examined (judgement).
- **Odds:** reasonable if the SME test passes. A robot fleet with rental contracts is a credit case a bank can read (judgement).
- **Precedent:** I haven't searched for one yet: a guarantee on a robot rental fleet in an acquired Italian company. I'll look before the bank meeting.

**One thing not to do:** don't let the integrator's management raise the fleet line with their bank before signing. Keep the bank conversation under your control (judgement).

Shall I prepare the bank-meeting brief once the CFO confirms?

```mandate-board
{
  "title": "Robots-as-a-service entering Italy via a Brescia acquisition",
  "stage": "advise",
  "answer": {
    "lines": [
      "Lead: an Italian fleet loan line in the Brescia integrator, with the State SME guarantee, requested by its bank after closing.",
      "Start: CFO confirms the group SME test; meet the integrator's bank before closing.",
      "In parallel: the GmbH's German bank for the fleet it keeps; probe Lombardy after closing."
    ],
    "confidence": "medium",
    "confidence_why": "Hinges on the group SME test; German and EU side and precedents not yet researched.",
    "open_question": "Does the group pass the SME test once the VC funds are counted?",
    "cite": ["c3", "c28", "c33", "judgement", "unverified"]
  },
  "process_maps": [
    {
      "id": "fdg-decision",
      "title": "How the State guarantee on the fleet line is decided",
      "explains": "The integrator's bank requests the guarantee; the Fund reviews it and its management board decides.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "client", "name": "You (GmbH and the integrator)", "side": "market"},
        {"id": "bank", "name": "The integrator's bank", "side": "market"},
        {"id": "fund", "name": "Fondo di Garanzia PMI, management board", "side": "public-capital"}
      ],
      "steps": [
        {"id": "sme", "label": "Group SME test confirmed", "kind": "step", "actor": "client", "timing": "this month", "cite": ["c33"], "gates": [{"label": "SME under Recommendation 2003/361, VC stakes and control counted", "cite": ["c33", "unverified"]}]},
        {"id": "close", "label": "Acquisition closes", "kind": "decision", "actor": "client", "timing": "about 3 months", "cite": ["judgement"], "gates": [{"label": "Integrator's loans survive change of control", "cite": ["judgement"]}, {"label": "Government notification cleared if needed (Regina)", "cite": ["unverified"]}]},
        {"id": "credit", "label": "Bank assesses the fleet loan", "kind": "step", "actor": "bank", "timing": "weeks", "cite": ["judgement"], "gates": [{"label": "Rental contracts and fleet plan the bank can underwrite", "cite": ["judgement"]}]},
        {"id": "request", "label": "Bank requests the guarantee", "kind": "document", "actor": "bank", "cite": ["c4", "c6"], "gates": [{"label": "Borrower is an SME with a site in Italy", "cite": ["c28"]}, {"label": "Request made by the lender, not the company", "cite": ["c6"]}]},
        {"id": "decide", "label": "Fund's management board decides", "kind": "decision", "actor": "fund", "timing": "weeks (unverified)", "cite": ["c3"]},
        {"id": "draw", "label": "Fleet line drawn as robots are deployed", "kind": "step", "actor": "bank", "cite": ["judgement"]}
      ],
      "flow": [{"from": "sme", "to": "close"}, {"from": "close", "to": "credit"}, {"from": "credit", "to": "request"}, {"from": "request", "to": "decide"}, {"from": "decide", "to": "draw"}],
      "leverage": [
        {"id": "early-bank", "at": "bank", "kind": "door_opener", "label": "Meet the bank with the integrator's management before closing", "why": "The bank decides whether to file; early alignment avoids surprises at change of control.", "how": "Your CFO and the integrator's managing director, together.", "side": "market", "cite": ["judgement"]},
        {"id": "sme-block", "at": "sme", "kind": "blocker", "label": "Group SME test", "why": "If it fails, this door closes.", "how": "CFO checks stakes above 50%, board control and veto rights; fallback is route 2.", "side": "market", "cite": ["c33", "judgement"]},
        {"id": "no-precedent", "at": "decide", "kind": "precedent", "label": "Precedent not yet searched", "why": "A prior guarantee on a rental fleet strengthens the bank's file.", "how": "We search before the bank meeting.", "side": "public-capital", "cite": ["unverified"]}
      ],
      "cite": ["c3", "c4", "c6", "c28"]
    }
  ],
  "stakeholders": {
    "institutions": [
      {"id": "srl-bank-inst", "name": "The integrator's relationship bank", "side": "market", "country": "IT", "units": [{"id": "corp", "name": "Corporate lending", "roles": [
        {"id": "rm", "role": "Relationship manager for the integrator", "priority": "P1", "reach": "Through the integrator's management during due diligence", "status": "to_approach", "cite": ["judgement"]},
        {"id": "fdg-desk", "role": "Bank's desk for State-guaranteed loans", "priority": "P2", "reach": "Forwarded by the relationship manager", "status": "to_approach", "cite": ["judgement"]}
      ]}]},
      {"id": "fund-inst", "name": "Fondo di Garanzia PMI", "side": "public-capital", "country": "IT", "units": [{"id": "board", "name": "Management board (Consiglio di gestione)", "roles": [
        {"id": "fund-decides", "role": "Management board: decides the guarantee", "priority": "P1", "reach": "Only through the bank's request", "status": "to_approach", "cite": ["c3"]},
        {"id": "fund-ops", "role": "Fund manager's review team (to identify)", "priority": "P2", "reach": "Through the bank", "status": "to_approach", "cite": ["unverified"]}
      ]}]},
      {"id": "de-bank-inst", "name": "The GmbH's German bank", "side": "market", "country": "DE", "units": [{"id": "de-corp", "name": "Corporate and promotional lending", "roles": [
        {"id": "de-rm", "role": "Relationship manager for the GmbH", "priority": "P1", "reach": "Your CFO", "status": "to_approach", "cite": ["judgement"]},
        {"id": "de-promo", "role": "Bank's promotional-loan desk", "priority": "P2", "reach": "Forwarded by the relationship manager", "status": "to_approach", "cite": ["unverified"]}
      ]}]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "lead", "label": "Lead: integrator fleet line", "steps": [
        {"id": "sme-confirm", "label": "Confirm the group SME test", "start": 0, "end": 1, "owner": "client", "status": "active", "cite": ["c33"]},
        {"id": "bank-early", "label": "Meet the integrator's bank before closing", "start": 1, "end": 2, "owner": "client", "status": "planned", "depends_on": ["sme-confirm"], "cite": ["judgement"]},
        {"id": "close", "label": "Acquisition closes", "start": 3, "milestone": true, "owner": "client", "status": "planned", "cite": ["judgement"]},
        {"id": "fdg-file", "label": "Bank files the State guarantee on the fleet line", "start": 3, "end": 5, "owner": "institution", "status": "planned", "depends_on": ["close"], "cite": ["c28", "unverified"]},
        {"id": "no-early-bank", "label": "Do not let the target raise the fleet line with its bank before signing", "start": 0, "end": 3, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-precedent", "label": "Search for a guarantee precedent on a rental fleet before the bank meeting", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-sabatini", "label": "Confirm whether subsidised machinery loans fit a rental fleet", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["c29", "unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "fdi-notify", "kind": "flag", "severity": "medium", "title": "Does the acquisition need a government notification before closing?", "fix": "Handed to Regina", "cite": ["unverified"]}
  ]
}
```

**Sources**
- [c3][c4][c6][c28] Fondo di Garanzia PMI, operating rules 2023
- [c29][c33] DL 69/2013 art. 2 (Nuova Sabatini), referring to Recommendation 2003/361/EC: normattiva.it

## Turn 12: the founder (brief, script)

> We are running out of time on our side. Can you write up what we have as a brief now?

## Turn 12: Wincent

# Brief: bringing robots-as-a-service to Italy

**The answer.** You need neither start-up innovativa nor an Art. 106 licence. Start-up status is closed to a company older than 60 months [c14], and Art. 106 is a licence to lend to the public [c18], which renting out your own robots most likely is not (judgement; Regina to confirm). The best way in is a loan line for the robot fleet, taken out by the Brescia integrator with the State SME guarantee on it; the integrator's bank requests the guarantee after closing [c6][c28]. It depends on the group still counting as an SME [c33].

**Your next three moves**
1. **By 18 Dec:** your CFO checks the group SME test: any fund above 50%, board control, and the veto list in the shareholders' agreement (judgement).
2. **By 18 Dec:** your CFO asks the GmbH's relationship manager at your German bank what promotional or EU-backed lending it can pass on for the robots the GmbH keeps (judgement).
3. **Before closing:** you and the integrator's managing director meet the integrator's relationship manager at its bank on change of control, the fleet line and the State guarantee (judgement).

**Who to talk to**

| Route | Body > unit | Person | Why this level |
|---|---|---|---|
| Italy: State guarantee (lead) | Integrator's bank > corporate lending, which files [c6]; Fondo di Garanzia PMI > management board, which decides [c3] | The integrator's relationship manager, named once due diligence shows which bank it is. I couldn't look up the Fund's people this session | The Fund deals only with lenders [c6] |
| Germany: the GmbH's bank (parallel) | Your bank > corporate lending | Your CFO's own relationship manager. Private bank, not looked up | Your existing door, and the fallback (judgement) |
| Lombardy (probe) | Regional finance agency, unit to identify | To identify after closing | Its strategy names advanced manufacturing [c23] |
| Emilia-Romagna, Rome, rest of the north | No site: sales territory served from Brescia | n/a | (judgement) [c25][c27] |
| Start-up innovativa / Art. 106 | n/a | n/a | Closed because of age [c14] / parked [c18] |

**What to expect on the lead route**
- **Steps:** SME check, closing, the bank's credit review, the bank's request, then the Fund's board decides [c3][c6].
- **Time:** about three months to closing, then a decision on the guarantee. The Fund's turnaround is the bank's to confirm (unverified).
- **Odds:** reasonable if the SME test passes (judgement).

**What we need you to decide**
1. **Where the Italian fleet sits.** We recommend the integrator, so the robots carry the Italian guarantee (judgement).
2. **Research the German and EU side now?** We recommend yes. It is the fallback (judgement).
3. **A precedent search and a bank-meeting brief?** We recommend yes, before the bank meeting.

## Detail

**Options weighed**
- **Lead: a fleet line in the integrator with the State guarantee.** Open to an SME with a site in Italy [c28]. The lender makes the request [c4][c6].
- **Parallel: the GmbH's German bank.** Not researched (unverified). It is the only route that doesn't depend on Italian SME rules (judgement).
- **Probe: Lombardy's regional agency.** Its programmes are not checked yet (unverified).
- **Parked: Nuova Sabatini (subsidised machinery loans).** It is for SMEs buying new machinery [c29]. Whether it fits a rental fleet is not confirmed (unverified).
- **Parked: PMI innovativa.** Possible for the integrator only if it meets two of the three innovation tests [w1]. Its investor relief [c30] matters only when you raise.
- **Parked: Art. 106.** Only an Italian company limited to lending can hold it [c19][c21].
- **Closed: start-up innovativa.** A new subsidiary would breach the EUR 5M production-value cap and the rule against taking over a business or branch [w2].
- **Customer side, parked: your customers' own machinery loans** [c29]. A sales complement, never instead of financing your own fleet (judgement).

**The SME rule:** as I recall the EU definition, venture capital funds may hold 25% to 50% without making you part of a larger group, unless they control you (unverified: Recommendation 2003/361, Annex I, Art. 3. The EUR-Lex text did not load here, so your CFO or counsel confirms it).

**Plan, and what not to do yet**
- **This month:** the SME test, and the German bank meeting.
- **Due diligence:** the integrator's bank, its loans and covenants, and any public aid it has received.
- **After closing:** the guarantee request, and the Lombardy probe.
- **Not yet:**
  - Don't file anything with the Bank of Italy.
  - Don't buy Italian fleet robots or sign financing before the route is chosen. Some schemes must be applied for before the investment (unverified).
  - Don't let the integrator raise the fleet line with its bank before signing (judgement).

**Risks and flags**
- **SME test (deal-breaker)** [c33].
- **The target's aid and loans:** clawback and change-of-control clauses, checked in due diligence (unverified).
- **For Regina:** whether your RaaS contracts count as lending [c18], and whether the acquisition needs a government notification before closing (unverified).

**Watchlist**
- SME status: at closing and at each funding round.
- Regina's two answers.
- Whether Nuova Sabatini fits a rental fleet.

**Precedents:** not yet searched for any route.

**Open questions:** the cap table; where the fleet sits; the integrator's bank; your real fleet numbers. The velocity figure is illustrative: if a EUR 100k robot pays back over 36 months, a guaranteed line lets the same equity fund two to three times the deployments (judgement).

**Sources**
- [c3][c4][c6][c28] Fondo di Garanzia PMI, operating rules 2023
- [c14] DL 179/2012 art. 25: normattiva.it
- [c18] TUB art. 106; [c19][c21] TUB art. 107: normattiva.it
- [c23][c25][c27] Smart Specialisation strategies of Lombardia, Emilia-Romagna and Lazio, the regions' own pages
- [c29][c33] DL 69/2013 art. 2: normattiva.it
- [c30] DL 3/2015 art. 4: normattiva.it
- [w1] DL 3/2015 art. 4 c.1, retrieved 2026-12-11, https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2015-01-24;3~art4: "una sede produttiva o una filiale in Italia"
- [w2] DL 179/2012 art. 25 c.2, retrieved 2026-12-11, https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2012-10-18;179~art25: "non è superiore a 5 milioni di euro"; "non è stata costituita da una fusione, scissione societaria o a seguito di cessione di azienda o di ramo di azienda"

```mandate-board
{
  "title": "Robots-as-a-service entering Italy via a Brescia acquisition",
  "stage": "write_up",
  "answer": {
    "lines": [
      "Neither start-up innovativa (closed by age) nor Art. 106 (a lending licence you most likely do not need).",
      "Lead: a fleet loan line in the Brescia integrator with the State SME guarantee, requested by its bank after closing.",
      "Parallel: the GmbH's German bank for the fleet it keeps; probe Lombardy after closing."
    ],
    "confidence": "medium",
    "confidence_why": "Hinges on the group SME test; German and EU side and precedents not yet researched.",
    "open_question": "Does the group pass the SME test once the VC funds are counted?",
    "cite": ["c14", "c18", "c28", "c33", "judgement"]
  },
  "stakeholders": {
    "institutions": [
      {"id": "srl-bank-inst", "name": "The integrator's relationship bank", "side": "market", "country": "IT", "units": [{"id": "corp", "name": "Corporate lending", "roles": [
        {"id": "rm", "role": "Relationship manager for the integrator (named once the bank is known)", "priority": "P1", "reach": "Through the integrator's management during due diligence", "status": "to_approach", "cite": ["judgement"]}
      ]}]},
      {"id": "de-bank-inst", "name": "The GmbH's German bank", "side": "market", "country": "DE", "units": [{"id": "de-corp", "name": "Corporate lending", "roles": [
        {"id": "de-rm", "role": "Your CFO's relationship manager", "priority": "P1", "reach": "Your CFO", "status": "to_approach", "cite": ["judgement"]}
      ]}]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "lead", "label": "Lead: integrator fleet line", "steps": [
        {"id": "sme-confirm", "label": "Confirm the group SME test (by 18 Dec)", "start": 0, "end": 0.25, "owner": "client", "status": "active", "cite": ["c33", "judgement"]}
      ]},
      {"id": "parallel", "label": "Parallel: German bank", "steps": [
        {"id": "de-meet", "label": "CFO asks the GmbH's bank on promotional or EU-backed lending (by 18 Dec)", "start": 0, "end": 0.25, "owner": "client", "status": "planned", "cite": ["judgement"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "sme-group", "kind": "deal_breaker", "severity": "high", "title": "SME status is tested on the group after the deal", "fix": "CFO or counsel checks stakes, board control and veto rights against Recommendation 2003/361 Annex I", "cite": ["c33", "unverified"]}
  ]
}
```
