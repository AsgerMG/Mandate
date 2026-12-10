# Simulated conversation: train_agritech_es_it

Case: `mandate/eval/scenarios/train_agritech_es_it.yaml`. Brain: Wincent. Playbooks at e0aa6d84e0. 2026-12-10T08:11:05+00:00. 9 turns (script 8/8; stopped: wrapped_up; client agent called 4x).
Leave-one-out case library: 0 entries left out.

## Turn 1: the founder (opener, script)

> We make smart irrigation kit, 25 people in Valencia. We want to scale production and start in Italy. Is there public money for that?

## Turn 1: Wincent

Short answer: probably yes, in Spain and in Italy. Which money fits depends on three facts I don't have yet.

**What we already know:**
- You're a Spanish company in Valencia with about 25 staff, so very likely an SME (judgement: it also depends on turnover and ownership).
- Your activity fits the farming-and-food priorities of several Italian regions, such as Veneto [c5] and Toscana [c7].

**Also worth knowing:** Italy's Nuova Sabatini scheme gives small companies loans and cheaper interest for new production equipment and digital hardware [c1]. Your Italian customers might use it to buy your kit, though I haven't checked whether farms qualify (unverified). It helps you sell. It doesn't pay for your own growth.

**Three questions decide the route:**
1. **What does scaling production mean, in money and place?** A new line in Valencia points to Spanish and Valencian investment money. Stock and working capital point to loans and guarantees. Roughly how much, by when?
2. **How will you enter Italy?** Distributors keep it light. Your own company or staff there opens that region's funding. Which region?
3. **Are you raising equity now or soon?** If so, public loans that match your investors' money usually come first, because the investors have already checked you out.

**Do this whatever you answer:** don't order machinery or start works until we've checked the application rules. Many schemes only pay if you apply first (judgement).

**Don't do this yet:** register an Italian company before we know which region offers the most.

```mandate-board
{
  "title": "Smart irrigation maker, Valencia: scale production and enter Italy",
  "stage": "qualify",
  "hierarchies": [
    {
      "id": "field",
      "title": "The field: who could back which part",
      "explains": "Spain carries the production scale-up; Italy's national scheme backs your customers' purchases; Italian regions with agrifood priorities are the doors if you set up there.",
      "nodes": [
        {"id": "es", "label": "Spain (home: where production scales)", "kind": "institution", "cite": ["judgement"]},
        {"id": "es-nat", "label": "National promotional and innovation bodies", "kind": "institution", "parent": "es", "status": "probe", "note": "To research once the amount and the cost are known.", "cite": ["unverified"]},
        {"id": "es-cv", "label": "Generalitat Valenciana", "kind": "regional_body", "parent": "es", "cite": ["judgement"]},
        {"id": "ivf", "label": "Institut Valencià de Finances (regional finance institute)", "kind": "institution", "parent": "es-cv", "status": "probe", "note": "Runs subsidised SME investment and working-capital lines; current calls to confirm.", "cite": ["unverified"]},
        {"id": "it", "label": "Italy (new market)", "kind": "institution", "cite": ["judgement"]},
        {"id": "sabatini", "label": "Nuova Sabatini: subsidised loans for SMEs buying new equipment and digital hardware", "kind": "instrument", "parent": "it", "status": "probe", "note": "A customer-side lever: Italian buyers of your kit; whether farms qualify is to confirm.", "cite": ["c1"]},
        {"id": "it-reg", "label": "Italian regions with agrifood in their smart specialisation strategy", "kind": "regional_body", "parent": "it", "status": "probe", "note": "Doors open only with an establishment there; region not chosen yet.", "cite": ["judgement"]},
        {"id": "veneto", "label": "Veneto: Smart Agrifood", "kind": "regional_body", "parent": "it-reg", "cite": ["c5"]},
        {"id": "toscana", "label": "Toscana: Smart agrifood", "kind": "regional_body", "parent": "it-reg", "cite": ["c7"]},
        {"id": "er", "label": "Emilia-Romagna: agroalimentare", "kind": "regional_body", "parent": "it-reg", "cite": ["c6"]},
        {"id": "piemonte", "label": "Piemonte: Food", "kind": "regional_body", "parent": "it-reg", "cite": ["c3"]},
        {"id": "lombardia", "label": "Lombardia: Nutrizione", "kind": "regional_body", "parent": "it-reg", "cite": ["c4"]},
        {"id": "eu", "label": "EU layer", "kind": "institution", "status": "probe", "note": "Checked once we know whether there is real R&D or an equity round.", "cite": ["judgement"]}
      ],
      "cite": ["c1", "c3", "c4", "c5", "c6", "c7"]
    }
  ],
  "risks_flags": [
    {"id": "start-before-apply", "kind": "flag", "severity": "high", "title": "Ordering machinery or starting works before applying can cost you the aid", "fix": "Hold orders until we have confirmed each scheme's application rule.", "cite": ["judgement"]},
    {"id": "it-entity-early", "kind": "flag", "severity": "medium", "title": "An Italian company registered in the wrong region opens the wrong doors", "fix": "Choose the region first, then set up there.", "cite": ["judgement"]}
  ]
}
```

Sources:
- [c1] Decreto-legge 69/2013, art. 2 (Nuova Sabatini), on normattiva.it: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2013-06-21;69~art2
- [c3] Regione Piemonte, smart specialisation strategy: https://www.regione.piemonte.it/web/node/13709
- [c4] Regione Lombardia, smart specialisation strategy: https://www.regione.lombardia.it/ricerca-e-innovazione/governance-e-politiche-per-l-ecosistema-di-rei/strategia-di-specializzazione-intelligente
- [c5] Regione Veneto, smart specialisation strategy: https://www.regione.veneto.it/web/attivita-produttive/smart-specialisation-strategy
- [c6] Emilia-Romagna, smart specialisation strategy: https://fesr.regione.emilia-romagna.it/s3
- [c7] Regione Toscana, smart specialisation strategy: https://www.regione.toscana.it/cos-%C3%A8-la-strategia-di-ricerca-e-innovazione-s3
- Valencian regional finance institute's lines, from a search only, not yet read: [DOGV 2024/3460](https://dogv.gva.es/datos/2024/04/25/pdf/2024_3460.pdf), [Valencia Plaza](https://valenciaplaza.com/valenciaplaza/empresas1/carlos-mazon-anuncia-linea-financiacion-ivf-2-pymes-proyectos-inversion-comunitat)

## Turn 2: the founder (answer, if_asked+client_agent)

> About 2.5 million is the line itself, the rest is working capital and the Italian launch.
> 
> Two pilots, Emilia-Romagna is the bigger one with 12 farms, Puglia has 3. No entity yet; we lean to a branch because it is quicker.
> 
> About €2.5M is the new line in our current plant near Valencia. The rest is working capital and the Italy launch, spread over roughly 18 months. Nothing's ordered yet, but the supplier wants a deposit within three months. We haven't decided on equity, and I'd rather not give any away since we've been profitable since last year.

## Turn 2: Wincent

That settles a lot. The new line is a cost in your Valencia plant, so Spain leads. Italy is a smaller launch cost that comes later.

**Watch the supplier deposit.** Under EU subsidy rules, your first binding commitment to order equipment counts as "start of works" [w1]. Subsidised investment money generally needs your application in before that (judgement; to confirm per scheme). Pay the deposit first and the cheap money may be gone. So: apply, get the acknowledgement, then pay. Three months is enough if we start in January.

**For the line:** the Valencian regional finance institute (IVF) lends up to €2M at 2% over up to 10 years for fixed assets. It's for small companies based in the region, first come, first served [w2] (a consultant's summary; I'll read the official terms). If your bank would charge 5% (my assumption), that saves about €60k a year.

**For working capital without equity:** ENISA, Spain's state SME lender, offers loans of €25k to €1.5M whose repayment partly tracks your results. Your own funds must be at least the size of the loan [w3] (secondary source; to confirm).

**For Italy:** a branch is quick, but the Emilia-Romagna and Puglia schemes may require a local site. I'm checking whether a branch counts.

**Two questions:**
1. Which bank do you work with? Public guarantees would reach you through it.
2. Roughly how big is the rest, and how large are your own funds?

```mandate-board
{
  "title": "Smart irrigation maker, Valencia: scale production and enter Italy",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "field",
      "title": "The field: who could back which part",
      "explains": "Spain carries the EUR 2.5M line and working capital; Italy carries the launch around two pilot regions.",
      "nodes": [
        {"id": "es", "label": "Spain (home: the EUR 2.5M line, working capital)", "kind": "institution", "cite": ["judgement"]},
        {"id": "es-nat", "label": "National promotional and innovation bodies", "kind": "institution", "parent": "es", "status": "probe", "note": "Working capital without dilution; guarantees through your bank.", "cite": ["judgement"]},
        {"id": "enisa", "label": "ENISA participative loan (EUR 25k to 1.5M; own funds at least equal to the loan)", "kind": "instrument", "parent": "es-nat", "status": "probe", "note": "Non-dilutive, fits 'no equity'; terms to confirm on the official page.", "cite": ["w3"]},
        {"id": "es-cv", "label": "Generalitat Valenciana", "kind": "regional_body", "parent": "es", "cite": ["judgement"]},
        {"id": "ivf", "label": "Institut Valencià de Finances", "kind": "institution", "parent": "es-cv", "status": "open", "cite": ["w2"]},
        {"id": "ivf-inv", "label": "PYME Inversion line: fixed assets, up to EUR 2M at 2%, up to 10 years", "kind": "instrument", "parent": "ivf", "status": "open", "note": "SME established in the region; first come, first served. Apply before the deposit.", "cite": ["w2"]},
        {"id": "it", "label": "Italy (launch: pilots in Emilia-Romagna, 12 farms; Puglia, 3)", "kind": "institution", "cite": ["judgement"]},
        {"id": "sabatini", "label": "Nuova Sabatini: subsidised loans for SMEs buying new equipment and digital hardware", "kind": "instrument", "parent": "it", "status": "probe", "note": "Customer-side lever for your Italian farms; whether farms qualify is to confirm.", "cite": ["c1"]},
        {"id": "er", "label": "Emilia-Romagna: agroalimentare in its smart specialisation strategy", "kind": "regional_body", "parent": "it", "status": "probe", "note": "Lead pilot region; does a branch count as a local unit? Checking.", "cite": ["c6"]},
        {"id": "puglia", "label": "Puglia", "kind": "regional_body", "parent": "it", "status": "probe", "note": "Second pilot; strategy and branch rule to check.", "cite": ["unverified"]},
        {"id": "eu", "label": "EU layer", "kind": "institution", "status": "park", "note": "No equity round and no R&D ask stated; revisit if either appears.", "cite": ["judgement"]}
      ],
      "cite": ["w2", "w3", "c1", "c6"]
    }
  ],
  "risks_flags": [
    {"id": "start-before-apply", "kind": "deal_breaker", "severity": "high", "title": "The supplier deposit can count as start of works and void the aid for the line", "fix": "File the IVF application (and any other investment aid) and get the acknowledgement before signing the deposit; target January.", "cite": ["w1", "judgement"]},
    {"id": "it-entity-early", "kind": "flag", "severity": "medium", "title": "A branch may not count as a local unit for Italian regional calls", "fix": "Check each region's rule before registering; branch vs. srl decided on what it opens.", "cite": ["unverified"]},
    {"id": "enisa-own-funds", "kind": "flag", "severity": "medium", "title": "ENISA asks own funds at least equal to the loan", "fix": "Size the ask against your equity on the balance sheet.", "cite": ["w3"]}
  ]
}
```

Sources:
- [c1] Decreto-legge 69/2013, art. 2 (Nuova Sabatini), on normattiva.it: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2013-06-21;69~art2
- [c6] Emilia-Romagna, smart specialisation strategy: https://fesr.regione.emilia-romagna.it/s3
- [w1] Lexxion, "Start of Works", read 10 Dec 2026. It says the definition in Article 2(23) of the EU's 2014 General Block Exemption Regulation makes "start of works" occur on "the first legally binding commitment to order equipment". It's a legal commentary; the regulation itself is still to be read on EUR-Lex. https://lexxion.eu/?p=68688
- [w2] Leyton, summary of the IVF PYME Inversión line, read 10 Dec 2026: "hasta 2 millones de euros", "financiación al 2%", "plazos de hasta 10 años", for SMEs with a seat, branch or establishment in the Comunitat Valenciana. It's a consultant's summary; the official terms are still to be read. https://leyton.com/es/insights/white-papers/prestamos-bonificados-ivf-pyme-inversion-comunidad-valenciana/
- [w3] ENISA Crecimiento summary sheets, read 10 Dec 2026: "mínimo 25.000 € - máximo 1.500.000 €", and own funds at least equal to the loan. These are secondary sources; the official ENISA page is still to be read. https://www.extremaduraavante.es/wp-content/uploads/2025/09/F_ENISA-STARTUPS-Y-PYMES.pdf

## Turn 3: the founder (answer, if_asked+client_agent)

> A Spanish national bank. We had one regional innovation grant in 2022, nothing else public.
> 
> Our main bank is one of the big Spanish national banks. The rest is about €1.5M, working capital plus the Italy launch. I don't know our own funds offhand, so I'll get the number from our finance person. We're on about €5M revenue and have been profitable since last year.

## Turn 3: Wincent

€5M revenue and profitable makes you a strong borrower. So the play is cheaper, longer debt with public backing behind it, not just grants (judgement). Two findings change the picture.

**1. Your bank is the way in for the €1.5M.** The IVF, the Valencian regional finance institute, backs Afín SGR, the region's mutual guarantee society [w5]. Several national banks run dedicated lines for SMEs that Afín guarantees; CaixaBank's goes up to €100M [w6]. If your bank is one of them, getting a guarantee on the €1.5M is a short step. If not, ICO, the state's lending agency, also runs its lines through banks [w4].

**2. Italy depends on what the branch does.** Emilia-Romagna has required companies to register a local unit with the regional chamber of commerce where the productive work happens. An earlier call excluded units that were only sales offices or warehouses [w7]. A sales-only branch may open nothing there. A branch that installs and services the 12 pilot farms might.

Our records show no past case of the IVF backing a company like yours. I'll check the deals it publishes.

**Don't do yet:** register the branch before we know what it will do.

**Two questions:**
1. Which bank, by name? That decides whether the guarantee route is direct.
2. What will the Italian presence do, and with how many people: sales only, or installation and service on the farms?

```mandate-board
{
  "title": "Smart irrigation maker, Valencia: scale production and enter Italy",
  "stage": "investigate",
  "hierarchies": [
    {
      "id": "field",
      "title": "The field: who could back which part",
      "explains": "Spain carries the EUR 2.5M line and EUR 1.5M working capital and launch; the regional guarantee society works through your bank; Italy's regional doors depend on what the branch does.",
      "nodes": [
        {"id": "es", "label": "Spain (home: EUR 2.5M line, EUR 1.5M working capital and launch)", "kind": "institution", "cite": ["judgement"]},
        {"id": "es-nat", "label": "National promotional and innovation bodies", "kind": "institution", "parent": "es", "status": "probe", "cite": ["judgement"]},
        {"id": "ico", "label": "ICO lines, applied for directly at your bank", "kind": "instrument", "parent": "es-nat", "status": "probe", "note": "Fallback if your bank has no regional guarantee line.", "cite": ["w4"]},
        {"id": "enisa", "label": "ENISA participative loan (EUR 25k to 1.5M; own funds at least equal to the loan)", "kind": "instrument", "parent": "es-nat", "status": "probe", "note": "Non-dilutive; waits on your own-funds figure.", "cite": ["w3"]},
        {"id": "es-cv", "label": "Generalitat Valenciana", "kind": "regional_body", "parent": "es", "cite": ["judgement"]},
        {"id": "ivf", "label": "Institut Valencià de Finances", "kind": "institution", "parent": "es-cv", "status": "open", "cite": ["w2"]},
        {"id": "ivf-inv", "label": "PYME Inversion line: fixed assets, up to EUR 2M at 2%, up to 10 years", "kind": "instrument", "parent": "ivf", "status": "open", "note": "For the line; apply before the supplier deposit.", "cite": ["w2"]},
        {"id": "afin", "label": "Afin SGR (regional mutual guarantee society; the institute is its protector partner)", "kind": "institution", "parent": "ivf", "status": "probe", "note": "Guarantees your bank loan for working capital and the rest of the line.", "cite": ["w5"]},
        {"id": "bank", "label": "Your national bank: does it run an Afin-guaranteed line?", "kind": "channel", "parent": "afin", "status": "probe", "note": "CaixaBank runs one up to EUR 100M; yours to confirm.", "cite": ["w6"]},
        {"id": "it", "label": "Italy (launch: pilots in Emilia-Romagna, 12 farms; Puglia, 3)", "kind": "institution", "cite": ["judgement"]},
        {"id": "sabatini", "label": "Nuova Sabatini: subsidised loans for SMEs buying new equipment and digital hardware", "kind": "instrument", "parent": "it", "status": "probe", "note": "Customer-side lever for your Italian farms; farm eligibility to confirm.", "cite": ["c1"]},
        {"id": "er", "label": "Emilia-Romagna: agroalimentare in its smart specialisation strategy", "kind": "regional_body", "parent": "it", "status": "probe", "note": "Calls have required a unit registered with the regional chamber doing productive activity; sales-only offices excluded in an earlier call.", "cite": ["c6", "w7"]},
        {"id": "puglia", "label": "Puglia", "kind": "regional_body", "parent": "it", "status": "probe", "note": "Second pilot; strategy and unit rule to check.", "cite": ["unverified"]},
        {"id": "eu", "label": "EU layer", "kind": "institution", "status": "park", "note": "No equity round and no R&D ask; revisit if either appears.", "cite": ["judgement"]}
      ],
      "cite": ["w2", "w3", "w4", "w5", "w6", "w7", "c1", "c6"]
    }
  ],
  "risks_flags": [
    {"id": "start-before-apply", "kind": "deal_breaker", "severity": "high", "title": "The supplier deposit can count as start of works and void the aid for the line", "fix": "File the IVF application and get the acknowledgement before signing the deposit; target January.", "cite": ["w1", "judgement"]},
    {"id": "it-entity-early", "kind": "flag", "severity": "high", "title": "A sales-only branch may not count as a local unit for Emilia-Romagna calls", "fix": "Decide what the Italian unit does (installation, service) before registering it with the chamber.", "cite": ["w7"]},
    {"id": "enisa-own-funds", "kind": "flag", "severity": "medium", "title": "ENISA asks own funds at least equal to the loan", "fix": "Finance lead to send the own-funds figure.", "cite": ["w3"]},
    {"id": "grant-2022", "kind": "flag", "severity": "low", "title": "The 2022 regional grant may carry conditions (asset retention, aid cumulation)", "fix": "Send us the grant resolution so we check it against the new aid.", "cite": ["judgement"]}
  ]
}
```

Sources:
- [c1] Decreto-legge 69/2013, art. 2 (Nuova Sabatini), on normattiva.it: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2013-06-21;69~art2
- [c6] Emilia-Romagna, smart specialisation strategy: https://fesr.regione.emilia-romagna.it/s3
- [w1] Lexxion, "Start of Works", read 10 Dec 2026: start of works occurs on "the first legally binding commitment to order equipment" (a legal commentary on Article 2(23) of the EU block exemption regulation; the regulation itself is still to be read). https://lexxion.eu/?p=68688
- [w2] Leyton, summary of the IVF PYME Inversión line, read 10 Dec 2026: "hasta 2 millones de euros", "financiación al 2%", "plazos de hasta 10 años" (a consultant's summary; official terms still to be read). https://leyton.com/es/insights/white-papers/prestamos-bonificados-ivf-pyme-inversion-comunidad-valenciana/
- [w3] ENISA summary sheet, read 10 Dec 2026: "mínimo 25.000 € - máximo 1.500.000 €" (secondary source). https://www.extremaduraavante.es/wp-content/uploads/2025/09/F_ENISA-STARTUPS-Y-PYMES.pdf
- [w4] ICO Empresas y Emprendedores, read 10 Dec 2026: "En las entidades de crédito directamente." https://www.ico.es/ico-empresas-y-emprendedores
- [w5] Valencia Plaza, "El IVF inyecta 22,5 millones en la SGR", read 10 Dec 2026: the IVF as "socio protector de Afín SGR" (a news source). https://valenciaplaza.com/valenciaplaza/el-ivf-inyecta-22-5-millones-en-la-sgr-para-reforzar-su-solvencia
- [w6] CaixaBank press release, read 10 Dec 2026: CaixaBank and Afín SGR expand their line up to €100M for SMEs and the self-employed in the Comunitat Valenciana. https://www.caixabank.com/es/actualidad/noticias/caixabank-y-afin-sgr-renuevan-su-convenio-y-amplian-hasta-100-millones-de-euros-la-linea-de-financiacion-para-pymes-y-autonomos-de-la-comunidad-valenciana
- [w7] Emilia-Romagna export-promotion calls, from a search summary, read 10 Dec 2026: a local unit registered with an Emilia-Romagna chamber where the productive activity takes place; units that are only commercial offices or warehouses were excluded (2018 call). The 2026-2027 call is still to be read. https://bur.regione.emilia-romagna.it/area-bollettini/bollettini-in-lavorazione/n-163-del-07-06-2018-parte-seconda.2018-06-07.8170323045/por-fesr-2014-2020-att-3-4-1-approvazione-bando-per-progetti-di-promozione-dellexport-e-per-la-partecipazione-a-eventi-fieristici-2018-2019-e-identificazione-delle-risorse-per-il-bando-di-cui-alla-delibera-di-giunta-regionale-n-718-2018/bando-progetti-promozione-expo.2018-06-07.1528371849

## Turn 4: the founder (answer, client_agent)

> I'd rather not name the bank on here, but it's one of the big Spanish national ones and I can check if they're on that Afín line. In Italy the distributors run both pilots for now: 12 farms in Emilia-Romagna, 3 in Puglia. We haven't decided what the branch would do yet, probably just a couple of people at first. That's a guess.

## Turn 4: Wincent

Good. With distributors running both pilots, Italy is for now a sales launch, not a local investment. That moves most of the Italy money to the Spanish side. The board shows every option; three groups fit you.

**1. The €2.5M line.** The IVF, the Valencian regional finance institute, lends up to €2M at 2% for fixed assets [w2]. The last €0.5M would be a bank loan, possibly guaranteed by Afín SGR, the regional guarantee society [w5]. That's the cheapest money for equipment you'll use for years (judgement).

**2. €1.5M for working capital and the launch.** Your options:
- a bank credit line with an Afín guarantee, if your bank has an Afín line [w6]
- an ICO loan through your bank [w4]
- an ENISA loan whose repayment partly tracks your results: it behaves like equity without diluting you [w3]
- COFIDES, the state fund for Spanish firms going abroad, which has financed set-ups abroad from €75k to €5M [w9] (older figures; to confirm)

**3. Italy itself.** Regional funding has to wait until a branch does productive work there [w7]. Meanwhile Nuova Sabatini may help your distributors' farms buy [c1] (farm eligibility to confirm).

**What you didn't ask:** you can't stack unlimited subsidised loans on the same cost. Each scheme's subsidy counts against EU ceilings (judgement; I'll check per scheme).

**Which way do you lean for the €1.5M:** the simplest guaranteed bank line, or the cheaper but heavier ENISA and COFIDES? Your own-funds figure still decides ENISA.

```mandate-board
{
  "title": "Smart irrigation maker, Valencia: scale production and enter Italy",
  "stage": "options",
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eu-direct", "name": "EU direct programmes", "institution": "EU", "status": "park", "why": "No R&D project or equity round stated; EU guarantees reach you through your bank, not directly.", "cite": ["judgement"]}
      ]},
      {"id": "es-nat", "level": "national", "label": "Spain, national", "country": "ES", "doors": [
        {"id": "ico", "name": "ICO lines", "institution": "ICO", "via": "your bank", "status": "probe", "why": "Applied for directly at your bank; fallback for working capital.", "cite": ["w4"]},
        {"id": "enisa", "name": "ENISA participative loan", "institution": "ENISA", "status": "probe", "why": "EUR 25k to 1.5M, non-dilutive; own funds at least equal to the loan.", "conditions": ["Own funds >= loan", "Co-financing of the project"], "cite": ["w3"]},
        {"id": "cofides", "name": "COFIDES FONPYME (Spanish firms investing abroad)", "institution": "COFIDES", "status": "probe", "why": "Has financed set-ups abroad from EUR 75k to 5M; fits the Italy branch once it exists; current terms to confirm.", "cite": ["w9"]}
      ]},
      {"id": "es-cv", "level": "regional", "label": "Comunitat Valenciana", "country": "ES", "doors": [
        {"id": "ivf-inv", "name": "IVF PYME Inversion", "institution": "Institut Valencià de Finances", "status": "open", "why": "Fixed assets, up to EUR 2M at 2%, up to 10 years; SME established in the region.", "conditions": ["Apply before the supplier deposit", "First come, first served"], "cite": ["w2", "w1"]},
        {"id": "afin", "name": "Afin SGR guarantee on a bank loan", "institution": "Afin SGR (IVF protector partner)", "via": "your bank", "status": "probe", "why": "Several national banks run Afin-guaranteed lines; yours to confirm.", "cite": ["w5", "w6"]}
      ]},
      {"id": "it-nat", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "sabatini", "name": "Nuova Sabatini", "institution": "Italian state (MIMIT)", "status": "probe", "why": "Subsidised loans for SMEs buying new equipment and digital hardware: your farm customers, not you.", "cite": ["c1"]}
      ]},
      {"id": "it-er", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [
        {"id": "er-calls", "name": "Regional business calls", "institution": "Regione Emilia-Romagna", "status": "park", "why": "Calls have required a registered unit doing productive activity; distributors run the pilot today.", "cite": ["w7", "c6"]}
      ]},
      {"id": "it-pu", "level": "regional", "label": "Puglia", "country": "IT", "doors": [
        {"id": "pu-calls", "name": "Regional business calls", "institution": "Regione Puglia", "status": "park", "why": "Three pilot farms through a distributor; no unit; strategy fit to confirm.", "cite": ["unverified"]}
      ]},
      {"id": "cust", "level": "customer", "label": "Customer side", "doors": [
        {"id": "cust-it", "name": "Farm purchase support in Italy", "institution": "Italian state", "status": "probe", "why": "Speeds sales after your own financing; never instead of it.", "cite": ["c1", "judgement"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "ivf", "name": "Institut Valencià de Finances", "side": "public-capital", "country": "ES", "units": [{"id": "ivf-biz", "name": "Business financing area (PYME lines)", "roles": [
        {"id": "ivf-head", "role": "Head of the business financing area", "priority": "P1", "reach": "IVF switchboard or your bank's relationship manager", "status": "to_approach", "cite": ["unverified"]},
        {"id": "ivf-dg", "role": "Director general, Enrique Montes Estelles (appointed 2023; signed IVF notices in 2026; verify before contacting)", "priority": "P2", "reach": "Escalation only; not the first call", "status": "to_approach", "cite": ["w8"]}
      ]}]},
      {"id": "afin", "name": "Afin SGR", "side": "public-capital", "country": "ES", "units": [{"id": "afin-risk", "name": "Risk and guarantees", "roles": [
        {"id": "afin-p1", "role": "Head of risk / guarantee approvals", "priority": "P1", "reach": "Through your bank, or Afin's office in Valencia", "status": "to_approach", "cite": ["unverified"]},
        {"id": "bank-rm", "role": "Your bank's SME relationship manager", "priority": "P2", "reach": "Your finance lead", "status": "to_approach", "cite": ["judgement"]}
      ]}]},
      {"id": "enisa", "name": "ENISA", "side": "public-capital", "country": "ES", "units": [{"id": "enisa-inv", "name": "Investment analysis", "roles": [
        {"id": "enisa-p1", "role": "Head of the growth (Crecimiento) line", "priority": "P1", "reach": "Online application, then the assigned analyst", "status": "to_approach", "cite": ["unverified"]},
        {"id": "enisa-p2", "role": "Assigned investment analyst", "priority": "P2", "reach": "After filing", "status": "to_approach", "cite": ["judgement"]}
      ]}]},
      {"id": "gva", "name": "Generalitat Valenciana, finance department", "side": "political", "country": "ES", "units": [{"id": "gva-fin", "name": "Regional secretariat over the IVF", "roles": [
        {"id": "gva-p1", "role": "Regional secretary responsible for business finance", "priority": "P1", "reach": "Only if the IVF line runs out of funds or stalls", "status": "to_approach", "cite": ["unverified"]}
      ]}]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 4000000, "label": "Need over about 18 months: EUR 2.5M line, EUR 1.5M working capital and Italy launch"},
    "instruments": [
      {"id": "ivf-inv", "name": "IVF PYME Inversion", "type": "loan", "amount": 2000000, "terms": "Carries the line's fixed assets; cheap: 2% fixed, up to 10 years, matched to the asset's life", "status": "probe", "cite": ["w2"]},
      {"id": "bank-rest", "name": "Bank loan, rest of the line", "type": "loan", "amount": 500000, "terms": "Carries the rest of the line; dearer, unless Afin guarantees it", "status": "probe", "cite": ["judgement"]},
      {"id": "afin", "name": "Afin guarantee on bank loans", "type": "guarantee_debt", "terms": "Adds no cash; makes the bank line larger and cheaper because the public side takes part of the loss", "status": "probe", "cite": ["w5", "w6"]},
      {"id": "wc", "name": "Working capital and launch: guaranteed bank line, ICO, or ENISA", "type": "loan", "amount": 1500000, "terms": "Carries stock and the Italy launch; ENISA is quasi-equity without dilution, priced on results; a guaranteed bank line is simpler", "status": "probe", "cite": ["w3", "w4", "w6"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "bank-check", "label": "Ask your bank whether it runs an Afin-guaranteed line", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["w6"]},
        {"id": "own-funds", "label": "Finance lead sends own funds and the 2022 grant resolution", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]}
      ]},
      {"id": "line", "label": "The line", "steps": [
        {"id": "ivf-file", "label": "File IVF PYME Inversion application", "start": 1, "end": 1.5, "owner": "client", "status": "planned", "cite": ["w2"]},
        {"id": "deposit", "label": "Sign the supplier deposit only after the application is acknowledged", "start": 2, "milestone": true, "owner": "client", "status": "blocked", "depends_on": ["ivf-file"], "cite": ["w1"]}
      ]},
      {"id": "italy", "label": "Italy", "steps": [
        {"id": "branch", "label": "Do not register the branch until its role (sales vs. installation and service) is decided", "start": 3, "end": 6, "owner": "client", "status": "blocked", "cite": ["w7"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-ivf", "label": "IVF PYME Inversion: funds run out first come, first served; 2026 window closes 31 Dec 2026, 2027 edition to watch", "start": 0.7, "milestone": true, "owner": "us", "status": "planned", "cite": ["unverified"]},
        {"id": "w-er", "label": "Emilia-Romagna calls: local-unit rule in the next call", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["w7"]},
        {"id": "w-sabatini", "label": "Nuova Sabatini funding and whether farms qualify", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["c1", "unverified"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "start-before-apply", "kind": "deal_breaker", "severity": "high", "title": "The supplier deposit can count as start of works and void the aid for the line", "fix": "File the IVF application and get the acknowledgement before signing the deposit.", "cite": ["w1", "judgement"]},
    {"id": "it-entity-early", "kind": "flag", "severity": "high", "title": "A sales-only branch may not count as a local unit for Emilia-Romagna calls", "fix": "Decide the branch's role first.", "cite": ["w7"]},
    {"id": "cumulation", "kind": "flag", "severity": "medium", "title": "Subsidised loans on the same cost count against EU aid ceilings", "fix": "We check each scheme's aid basis before stacking.", "cite": ["judgement"]},
    {"id": "enisa-own-funds", "kind": "flag", "severity": "medium", "title": "ENISA asks own funds at least equal to the loan", "fix": "Own-funds figure from the finance lead.", "cite": ["w3"]},
    {"id": "grant-2022", "kind": "flag", "severity": "low", "title": "The 2022 regional grant may carry retention or cumulation conditions", "fix": "Send the grant resolution.", "cite": ["judgement"]}
  ]
}
```

Sources:
- [c1] Decreto-legge 69/2013, art. 2 (Nuova Sabatini): https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2013-06-21;69~art2
- [c6] Emilia-Romagna, smart specialisation strategy: https://fesr.regione.emilia-romagna.it/s3
- [w1] Lexxion, "Start of Works", read 10 Dec 2026 (commentary on the EU block exemption regulation, Art. 2(23)): https://lexxion.eu/?p=68688
- [w2] Leyton, IVF PYME Inversión summary, read 10 Dec 2026 (a consultant's summary): https://leyton.com/es/insights/white-papers/prestamos-bonificados-ivf-pyme-inversion-comunidad-valenciana/
- [w3] ENISA summary sheet, read 10 Dec 2026 (secondary source): https://www.extremaduraavante.es/wp-content/uploads/2025/09/F_ENISA-STARTUPS-Y-PYMES.pdf
- [w4] ICO Empresas y Emprendedores, read 10 Dec 2026: "En las entidades de crédito directamente." https://www.ico.es/ico-empresas-y-emprendedores
- [w5] Valencia Plaza, the IVF as "socio protector de Afín SGR", read 10 Dec 2026: https://valenciaplaza.com/valenciaplaza/el-ivf-inyecta-22-5-millones-en-la-sgr-para-reforzar-su-solvencia
- [w6] CaixaBank press release on its €100M line with Afín SGR, read 10 Dec 2026: https://www.caixabank.com/es/actualidad/noticias/caixabank-y-afin-sgr-renuevan-su-convenio-y-amplian-hasta-100-millones-de-euros-la-linea-de-financiacion-para-pymes-y-autonomos-de-la-comunidad-valenciana
- [w7] Emilia-Romagna 2018 export-promotion call, from a search summary, read 10 Dec 2026: a local unit doing productive activity; commercial-only offices excluded. https://bur.regione.emilia-romagna.it/area-bollettini/bollettini-in-lavorazione/n-163-del-07-06-2018-parte-seconda.2018-06-07.8170323045/por-fesr-2014-2020-att-3-4-1-approvazione-bando-per-progetti-di-promozione-dellexport-e-per-la-partecipazione-a-eventi-fieristici-2018-2019-e-identificazione-delle-risorse-per-il-bando-di-cui-alla-delibera-di-giunta-regionale-n-718-2018/bando-progetti-promozione-expo.2018-06-07.1528371849
- [w8] Valencia Plaza, "Mazón nombra ... a Enrique Montes en el IVF", from a search result, read 10 Dec 2026 (verify before contacting): https://valenciaplaza.com/valenciaplaza/noticia29334
- [w9] AFI, FONPYME: "a minimum of 75,000 euros and a maximum of 5 million euros per operation", from a search summary, read 10 Dec 2026 (older source; current terms to confirm on cofides.es): https://media.afi.es/afiinsights/libre/PDFS/EmpresaGlobal/2014/0910_1411793.pdf

## Turn 5: the founder (options, script)

> OK, that is the picture. What are our options, broadly?

## Turn 5: Wincent

There are three ways to put the €4M together. The new production line is financed the same way in all of them.

**In every option:** up to €2M of the line comes from the IVF, the Valencian regional finance institute, at 2% [w2]. File before you pay the supplier deposit [w1].

**Option A, simple.** The other €2M comes as one bank facility, guaranteed by Afín SGR, the regional guarantee society, if your bank has an Afín line [w6]. One relationship, weeks rather than months, moderate cost (judgement).

**Option B, cheapest and most patient money.** The €1.5M comes from ENISA, the state SME lender. Repayment flexes with your results and it doesn't dilute you [w3]. Add COFIDES, the state fund for Spanish firms going abroad, for the Italy branch once it exists [w9]. More paperwork and two more due-diligence reviews. ENISA caps the loan at your own funds [w3].

**Option C, fastest.** An ICO loan through your bank [w4], with no regional guarantee. Least effort, dearest money (judgement).

**Italy is the same in all three.** Sell through the distributors now. Nuova Sabatini may help their farms buy your kit [c1] (whether farms qualify is to confirm). Decide the branch's role later; that decides whether Italian regional funding opens [w7].

My instinct is a mix of A and B. That depends on your own funds and on whether your bank has an Afín line.

**What matters more to you over the next 18 months: speed and simplicity, or the lowest cost of money?**

```mandate-board
{
  "title": "Smart irrigation maker, Valencia: scale production and enter Italy",
  "stage": "options",
  "process": [
    {
      "id": "options",
      "title": "Three ways to assemble the EUR 4M",
      "caption": "The line is the same in every option; the EUR 1.5M and the rest of the line differ.",
      "nodes": [
        {"id": "client", "label": "You (Valencia)", "kind": "client"},
        {"id": "ivf", "label": "IVF: up to EUR 2M at 2% for the line", "kind": "institution"},
        {"id": "bank", "label": "Your bank (A: Afin-guaranteed; C: ICO)", "kind": "bank"},
        {"id": "afin", "label": "Afin SGR guarantee", "kind": "institution"},
        {"id": "enisa", "label": "ENISA participative loan (B)", "kind": "institution"},
        {"id": "cofides", "label": "COFIDES for the Italy branch (B, later)", "kind": "institution"},
        {"id": "dist", "label": "Italian distributors and farms", "kind": "customer"}
      ],
      "edges": [
        {"from": "ivf", "to": "client", "label": "line, 2%", "kind": "money"},
        {"from": "afin", "to": "bank", "label": "covers part of the loss", "kind": "risk"},
        {"from": "bank", "to": "client", "label": "rest of line and working capital", "kind": "money"},
        {"from": "enisa", "to": "client", "label": "EUR 1.5M, no dilution", "kind": "money"},
        {"from": "cofides", "to": "client", "label": "branch set-up", "kind": "money"},
        {"from": "client", "to": "dist", "label": "kit; farms may use Nuova Sabatini", "kind": "asset"}
      ],
      "cite": ["w2", "w3", "w4", "w6", "w9", "c1"]
    }
  ]
}
```

Sources:
- [c1] Decreto-legge 69/2013, art. 2 (Nuova Sabatini): https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2013-06-21;69~art2
- [w1] Lexxion, "Start of Works", read 10 Dec 2026: https://lexxion.eu/?p=68688
- [w2] Leyton, IVF PYME Inversión summary, read 10 Dec 2026: https://leyton.com/es/insights/white-papers/prestamos-bonificados-ivf-pyme-inversion-comunidad-valenciana/
- [w3] ENISA summary sheet, read 10 Dec 2026: https://www.extremaduraavante.es/wp-content/uploads/2025/09/F_ENISA-STARTUPS-Y-PYMES.pdf
- [w4] ICO Empresas y Emprendedores, read 10 Dec 2026: https://www.ico.es/ico-empresas-y-emprendedores
- [w6] CaixaBank press release on its line with Afín SGR, read 10 Dec 2026: https://www.caixabank.com/es/actualidad/noticias/caixabank-y-afin-sgr-renuevan-su-convenio-y-amplian-hasta-100-millones-de-euros-la-linea-de-financiacion-para-pymes-y-autonomos-de-la-comunidad-valenciana
- [w7] Emilia-Romagna 2018 export-promotion call (local-unit rule), read 10 Dec 2026: https://bur.regione.emilia-romagna.it/area-bollettini/bollettini-in-lavorazione/n-163-del-07-06-2018-parte-seconda.2018-06-07.8170323045/por-fesr-2014-2020-att-3-4-1-approvazione-bando-per-progetti-di-promozione-dellexport-e-per-la-partecipazione-a-eventi-fieristici-2018-2019-e-identificazione-delle-risorse-per-il-bando-di-cui-alla-delibera-di-giunta-regionale-n-718-2018/bando-progetti-promozione-expo.2018-06-07.1528371849
- [w9] AFI on FONPYME (older source; to confirm on cofides.es), read 10 Dec 2026: https://media.afi.es/afiinsights/libre/PDFS/EmpresaGlobal/2014/0910_1411793.pdf

## Turn 6: the founder (answer, client_agent)

> Speed and simplicity. The supplier deposit is due in three months and I don't want a small team buried in due diligence. I'll pay a bit more for that, as long as it isn't crazy.

## Turn 6: Wincent

Then Option A leads, with one push-back.

**The plan:**
- **For the line:** up to €2M from the IVF, the Valencian regional finance institute, at 2% [w2].
- **For the other €2M:** one bank facility, guaranteed by Afín SGR, the regional guarantee society, if your bank has an Afín line [w6]. If it doesn't, the fallback is an ICO loan through the same bank [w4].
- **On the shelf:** ENISA and COFIDES. They come back only if the bank won't lend you enough.

**The push-back:** don't drop the IVF to save paperwork. It's one application. If your bank would otherwise charge 5%, it saves about €60k a year on €2M (judgement, illustrative). That's the best-paid hour your team will spend this quarter.

**On cost:** an Afín guarantee mostly gets you a bigger loan and a yes from the bank, not a lower price. Its fee roughly cancels out the interest it saves (unverified; ask the bank for both numbers). The €2M facility should cost at most about a point more than a plain loan. Not crazy (judgement).

**Timing works** if the IVF application goes in during January. You pay the deposit after the IVF confirms receipt [w1].

Our records hold no past case of the IVF or Afín backing a company like yours. Your bank will know its own Afín deals.

**One question:** this week, can your finance person ask the bank two things? Does it have an Afín line, and will it lend alongside the IVF loan?

```mandate-board
{
  "title": "Smart irrigation maker, Valencia: scale production and enter Italy",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "The line: IVF PYME Inversion, up to EUR 2M at 2%, filed in January before the supplier deposit.",
      "The other EUR 2M: one bank facility, guaranteed by Afin SGR if your bank is on its line; ICO through the same bank as fallback.",
      "Italy: sell through distributors now; decide the branch role later. ENISA and COFIDES on the shelf."
    ],
    "confidence": "medium",
    "confidence_why": "Fit is clear; the IVF's official terms and your bank's Afin line are still to confirm.",
    "open_question": "Is your bank on the Afin line, and will it carry the IVF loan alongside its own?",
    "cite": ["w2", "w4", "w6", "w1", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "es-nat", "level": "national", "label": "Spain, national", "country": "ES", "doors": [
        {"id": "ico", "name": "ICO lines", "institution": "ICO", "via": "your bank", "status": "probe", "why": "Fallback if your bank has no Afin line.", "cite": ["w4"]},
        {"id": "enisa", "name": "ENISA participative loan", "institution": "ENISA", "status": "park", "why": "Cheaper but heavier due diligence; back only if the bank caps you.", "cite": ["w3", "judgement"]},
        {"id": "cofides", "name": "COFIDES FONPYME", "institution": "COFIDES", "status": "park", "why": "Only once an Italian branch exists; heavier process.", "cite": ["w9", "judgement"]}
      ]},
      {"id": "es-cv", "level": "regional", "label": "Comunitat Valenciana", "country": "ES", "doors": [
        {"id": "ivf-inv", "name": "IVF PYME Inversion", "institution": "Institut Valencià de Finances", "status": "open", "why": "Lead for the line: one application, the cheapest money.", "conditions": ["Apply before the supplier deposit", "First come, first served"], "cite": ["w2", "w1"]},
        {"id": "afin", "name": "Afin SGR guarantee on a bank loan", "institution": "Afin SGR (IVF protector partner)", "via": "your bank", "status": "open", "why": "Lead for the other EUR 2M if your bank is on the line.", "cite": ["w5", "w6"]}
      ]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 4000000, "label": "Need over about 18 months"},
    "instruments": [
      {"id": "ivf-inv", "name": "IVF PYME Inversion", "type": "loan", "amount": 2000000, "terms": "Carries the line's fixed assets; cheapest money: 2% fixed, up to 10 years", "status": "planned", "cite": ["w2"]},
      {"id": "bank-fac", "name": "Bank facility: rest of the line, working capital, Italy launch", "type": "loan", "amount": 2000000, "terms": "Carries everything else; dearer than the IVF, but one relationship and fast", "status": "probe", "cite": ["judgement"]},
      {"id": "afin", "name": "Afin guarantee on the bank facility", "type": "guarantee_debt", "terms": "Adds no cash; buys size and approval; its fee roughly offsets the rate it saves", "status": "probe", "cite": ["w6", "unverified"]},
      {"id": "wc", "name": "ENISA (shelved)", "type": "loan", "amount": 1500000, "terms": "Cheap quasi-equity without dilution, but heavy due diligence; only if the bank caps you", "status": "parked", "cite": ["w3"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "bank-check", "label": "Ask your bank: on the Afin line? will it carry the IVF loan alongside?", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["w6"]},
        {"id": "own-funds", "label": "Send the 2022 grant resolution (own funds no longer decisive)", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]}
      ]},
      {"id": "line", "label": "The line", "steps": [
        {"id": "ivf-file", "label": "File the IVF PYME Inversion application", "start": 1, "end": 1.5, "owner": "client", "status": "planned", "cite": ["w2"]},
        {"id": "deposit", "label": "Sign the supplier deposit only after the IVF acknowledgement", "start": 2, "milestone": true, "owner": "client", "status": "blocked", "depends_on": ["ivf-file"], "cite": ["w1"]}
      ]},
      {"id": "bank", "label": "Bank facility", "steps": [
        {"id": "bank-file", "label": "Bank files the facility with Afin guarantee (or ICO)", "start": 0.5, "end": 2, "owner": "client", "status": "planned", "depends_on": ["bank-check"], "cite": ["w6", "w4"]}
      ]}
    ]
  }
}
```

Sources:
- [w1] Lexxion, "Start of Works", read 10 Dec 2026: https://lexxion.eu/?p=68688
- [w2] Leyton, IVF PYME Inversión summary, read 10 Dec 2026: https://leyton.com/es/insights/white-papers/prestamos-bonificados-ivf-pyme-inversion-comunidad-valenciana/
- [w3] ENISA summary sheet, read 10 Dec 2026: https://www.extremaduraavante.es/wp-content/uploads/2025/09/F_ENISA-STARTUPS-Y-PYMES.pdf
- [w4] ICO Empresas y Emprendedores, read 10 Dec 2026: https://www.ico.es/ico-empresas-y-emprendedores
- [w5] Valencia Plaza, the IVF as "socio protector de Afín SGR", read 10 Dec 2026: https://valenciaplaza.com/valenciaplaza/el-ivf-inyecta-22-5-millones-en-la-sgr-para-reforzar-su-solvencia
- [w6] CaixaBank press release on its line with Afín SGR, read 10 Dec 2026: https://www.caixabank.com/es/actualidad/noticias/caixabank-y-afin-sgr-renuevan-su-convenio-y-amplian-hasta-100-millones-de-euros-la-linea-de-financiacion-para-pymes-y-autonomos-de-la-comunidad-valenciana
- [w9] AFI on FONPYME, read 10 Dec 2026: https://media.afi.es/afiinsights/libre/PDFS/EmpresaGlobal/2014/0910_1411793.pdf

## Turn 7: the founder (pushback, script)

> Honestly, Italy feels like a lot of paperwork. Can we not just do it all from Spain?

## Turn 7: Wincent

Yes, for now. It's the right call (judgement). Your distributors run both pilots, so the Italy launch can be financed from Spain. The bank facility covers the launch costs, and you don't need to file anything in Italy.

**What you give up:** Italian regional money. Emilia-Romagna has required companies to register a local unit there doing productive work [w7]. With no Italian unit, those schemes stay closed. At your size that's a small loss next to the time you save.

**What you keep, at no cost to you:** Nuova Sabatini is for your customers, not for you [c1]. Your distributors and their farms do that paperwork; you just mention it when you sell (whether farms qualify is to confirm).

**Before you put people in Italy:** staff working there, even if employed from Spain, can create Italian tax and employment obligations. That's a question for Regina, our regulatory colleague, and I've flagged it to her.

**So Italy is one trigger, not a project.** The day you need your own people on Italian farms to install or service kit, we look at the branch again, and with it the Italian regional funding.

**Roughly when do you expect that:** after the Emilia-Romagna pilot converts, or later?

```mandate-board
{
  "title": "Smart irrigation maker, Valencia: scale production and enter Italy",
  "stage": "prioritise",
  "answer": {
    "lines": [
      "The line: IVF PYME Inversion, up to EUR 2M at 2%, filed in January before the supplier deposit.",
      "The other EUR 2M, including the Italy launch: one Spanish bank facility, Afin-guaranteed if your bank is on its line; ICO as fallback.",
      "Italy run from Spain through distributors; the branch, and Italy's regional doors, wait for the day you need your own people on farms."
    ],
    "confidence": "medium",
    "confidence_why": "Fit is clear; the IVF's official terms and your bank's Afin line are still to confirm.",
    "open_question": "Is your bank on the Afin line, and will it carry the IVF loan alongside its own?",
    "cite": ["w2", "w4", "w6", "w7", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "it-er", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [
        {"id": "er-calls", "name": "Regional business calls", "institution": "Regione Emilia-Romagna", "status": "park", "why": "Needs a registered unit doing productive work; you are running Italy from Spain by choice.", "cite": ["w7"]}
      ]},
      {"id": "cust", "level": "customer", "label": "Customer side", "doors": [
        {"id": "cust-it", "name": "Nuova Sabatini for your distributors' farms", "institution": "Italian state", "status": "probe", "why": "Their paperwork, your sales argument; farm eligibility to confirm.", "cite": ["c1", "unverified"]}
      ]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "italy", "label": "Italy", "steps": [
        {"id": "branch", "label": "No branch for now: sell through distributors, financed from Spain", "start": 0, "end": 6, "owner": "client", "status": "blocked", "cite": ["judgement"]},
        {"id": "it-trigger", "label": "Trigger: own people needed on Italian farms; revisit branch and regional doors", "start": 6, "milestone": true, "owner": "us", "status": "planned", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-it-staff", "label": "Regina: Italian tax and employment exposure of staff working in Italy", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["judgement"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "it-staff", "kind": "flag", "severity": "medium", "title": "Staff working in Italy can create Italian tax and employment obligations", "fix": "Handed to Regina before anyone is placed in Italy.", "cite": ["judgement"]},
    {"id": "it-entity-early", "kind": "flag", "severity": "low", "title": "No Italian unit means Italian regional money stays closed", "fix": "Accepted for now; reopen at the trigger.", "cite": ["w7"]}
  ]
}
```

Sources:
- [c1] Decreto-legge 69/2013, art. 2 (Nuova Sabatini): https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2013-06-21;69~art2
- [w7] Emilia-Romagna 2018 export-promotion call (local-unit rule), read 10 Dec 2026: https://bur.regione.emilia-romagna.it/area-bollettini/bollettini-in-lavorazione/n-163-del-07-06-2018-parte-seconda.2018-06-07.8170323045/por-fesr-2014-2020-att-3-4-1-approvazione-bando-per-progetti-di-promozione-dellexport-e-per-la-partecipazione-a-eventi-fieristici-2018-2019-e-identificazione-delle-risorse-per-il-bando-di-cui-alla-delibera-di-giunta-regionale-n-718-2018/bando-progetti-promozione-expo.2018-06-07.1528371849

## Turn 8: the founder (fact_change, script)

> Update - the Emilia-Romagna distributor wants to sign a three-year deal if we have local installers.

## Turn 8: Wincent

Good news, and it's the trigger we set. There are two ways to give the distributor local installers, and they carry very different paperwork.

**1. Certified partner installers.** You train and certify Italian installation firms, or the distributor's own technicians, under contract. You still run Italy from Spain, with no Italian company, and the Spanish bank facility pays for training and kit (judgement). By far the lightest.

**2. Your own installers.** That means a branch with a couple of people in Emilia-Romagna, which reopens the region's funding. Be realistic about what it offers, though. The region's main incentive for incoming companies, its agreements for setting up and growing there, expects programmes that include industrial research and experimental development [w10]. A small installation crew probably doesn't fit (judgement). The useful door is free: Invest in Emilia-Romagna, the region's desk for incoming companies, run by its agency ART-ER. It helps with sites, partners and support [w11].

**Don't do yet:** hire anyone in Italy before Regina has checked the tax and employment side. Your own staff there is exactly the risk I flagged.

**Worth telling your bank:** a three-year deal starting with 12 farms is a sound reason for it to size the facility (judgement).

**Two questions:**
1. Would you rather own the installers or certify partners?
2. Roughly what is the three-year deal worth in revenue?

```mandate-board
{
  "title": "Smart irrigation maker, Valencia: scale production and enter Italy",
  "stage": "prioritise",
  "routes": {
    "levels": [
      {"id": "it-er", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [
        {"id": "er-calls", "name": "Regional business calls", "institution": "Regione Emilia-Romagna", "status": "park", "why": "Needs a registered unit doing productive work; only with own installers.", "cite": ["w7"]},
        {"id": "er-accordi", "name": "Settlement and development agreements (art. 6, regional law 14/2014)", "institution": "Regione Emilia-Romagna", "status": "park", "why": "Programmes must include industrial research and experimental development; a small installation crew likely does not fit.", "cite": ["w10", "judgement"]},
        {"id": "er-desk", "name": "Invest in Emilia-Romagna desk", "institution": "ART-ER (regional agency)", "status": "probe", "why": "Free help for incoming companies: sites, partners, support; useful only with own installers.", "cite": ["w11"]}
      ]}
    ]
  },
  "stakeholders": {
    "institutions": [
      {"id": "art-er", "name": "ART-ER, Invest in Emilia-Romagna", "side": "public-capital", "country": "IT", "units": [{"id": "art-er-desk", "name": "Invest in Emilia-Romagna contact point", "roles": [
        {"id": "art-er-p1", "role": "Head of the investment attraction desk", "priority": "P1", "reach": "The contact form on the Invest in Emilia-Romagna site", "status": "to_approach", "cite": ["w11", "unverified"]},
        {"id": "art-er-p2", "role": "Account manager for incoming companies", "priority": "P2", "reach": "Assigned after the first contact", "status": "to_approach", "cite": ["judgement"]}
      ]}]},
      {"id": "rer-pol", "name": "Regione Emilia-Romagna, economic development department", "side": "political", "country": "IT", "units": [{"id": "rer-attr", "name": "Investment attraction (owner of the art. 6 agreements)", "roles": [
        {"id": "rer-p1", "role": "Head of the investment attraction unit", "priority": "P1", "reach": "Through ART-ER, only if a larger programme appears", "status": "to_approach", "cite": ["unverified"]}
      ]}]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "italy", "label": "Italy", "steps": [
        {"id": "it-decide", "label": "Decide: certified partner installers or own installers", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]},
        {"id": "it-hire", "label": "Do not hire in Italy before Regina's tax and employment check", "start": 0.5, "end": 2, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-er-accordi", "label": "Emilia-Romagna: next settlement and development agreements call (2025 call published Dec 2025)", "start": 12, "milestone": true, "owner": "us", "status": "planned", "cite": ["w10"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "it-staff", "kind": "flag", "severity": "high", "title": "Own installers in Italy create Italian tax and employment exposure", "fix": "Regina checks before any hire; partner installers avoid it.", "cite": ["judgement"]}
  ]
}
```

Sources:
- [w7] Emilia-Romagna 2018 export-promotion call (local-unit rule), read 10 Dec 2026: https://bur.regione.emilia-romagna.it/area-bollettini/bollettini-in-lavorazione/n-163-del-07-06-2018-parte-seconda.2018-06-07.8170323045/por-fesr-2014-2020-att-3-4-1-approvazione-bando-per-progetti-di-promozione-dellexport-e-per-la-partecipazione-a-eventi-fieristici-2018-2019-e-identificazione-delle-risorse-per-il-bando-di-cui-alla-delibera-di-giunta-regionale-n-718-2018/bando-progetti-promozione-expo.2018-06-07.1528371849
- [w10] Emilia-Romagna, settlement and development agreements, Bando 2025 (art. 6, regional law 14/2014), BUR no. 312 of 16 Dec 2025, from a search summary, read 10 Dec 2026. Per Italpress, it is open to companies already in the region and those settling there, with programmes including "almeno un intervento di ricerca industriale e sviluppo sperimentale". https://bur.regione.emilia-romagna.it/area-bollettini/n-312-del-16-12-2025-parte-seconda/pr-fesr-2021-2027-attrazione-degli-investimenti-in-emilia-romagna-accordi-regionali-di-insediamento-e-sviluppo-delle-imprese-bando-2025-in-attuazione-dellart-6-l-r-n-14-2014-e-l-r-n-2-2023/pr-fesr-2021-2027-attrazione-d-2025-12-10-1765362680
- [w11] Regione Emilia-Romagna, "Promoting investment in Emilia-Romagna", from a search summary, read 10 Dec 2026: ART-ER runs the contact point and provides "information, networking opportunities and tailored support services". https://www.regione.emilia-romagna.it/en/promoting-investment-in-emilia-romagna

## Turn 9: the founder (brief, script)

> We are running out of time on our side. Can you write up what we have as a brief now?

## Turn 9: Wincent

# Brief: financing the new line and the Italy launch

## The answer
Finance most of the €2.5M line with the IVF's SME investment loan: up to €2M at 1.75% fixed, over 4 to 10 years [w12]. Put the other €2M into one facility at your bank, guaranteed by Afín SGR if your bank has an Afín line [w5][w6], with an ICO loan as fallback [w4]. **Urgent:** the IVF's 2026 window closes on 31 December 2026, or earlier if the budget runs out [w13].

## Your next three moves
1. **By 19 December:** your finance lead files the IVF PYME Inversión application online [w13]. Ask the IVF in writing whether paying the supplier deposit after filing keeps the project eligible [w1].
2. **This week:** your finance lead asks the bank's relationship manager: does it have an Afín line, will it lend alongside the IVF loan, and what are the rate and fee with and without the guarantee?
3. **Before Christmas:** decide who installs in Emilia-Romagna. If it's your own people, Regina checks the Italian tax and employment side first.

## Who to talk to
| Route | Body > unit | Person, role, as of | Why this level |
|---|---|---|---|
| Spain, Comunitat Valenciana: IVF loan | Generalitat Valenciana > IVF > SME lending | Lending desk, online. Escalation: Enrique Montes Estellés, director general since 2023 [w8]; verify before contacting | The desk decides a standard application |
| Spain, Comunitat Valenciana: Afín SGR guarantee | Generalitat Valenciana > IVF (backs Afín) > Afín SGR, through your bank | By role only; no Spanish org chart in our database, none published found | Your bank applies |
| Spain, national: ICO fallback | Your bank > SME lending | Your relationship manager | Applied for at the bank [w4] |
| Spain, Comunitat Valenciana: INPYME grant 2027 | Generalitat Valenciana > industry department > Directorate-General for Industry [w14] | By role only; no Spanish org chart in our database, none published found | It runs the grant |
| Italy, Emilia-Romagna: only with own installers | Regione Emilia-Romagna > ART-ER > Invest in Emilia-Romagna desk [w11] | Desk via contact form. Escalation: Roberto Righetti, director, as of 6 Dec 2026 [c15]; name inferred from chart position | Free help for incoming companies |

**Parked:** Puglia (3 farms, no local unit). EU programmes (no R&D or equity round). Italian regional grants (need a local productive unit [w7]).

## What to expect on the lead route
- **Steps:** online application, credit review, offer, signing (judgement).
- **Time:** weeks for a profitable SME (unverified).
- **Odds:** good on fit [w12]. The risk is the budget running out [w13].

## What we need you to decide
1. **File the IVF application this month.** We recommend yes: no 2027 edition has been announced (unverified).
2. **Installers:** we recommend certified partners for year one, run from Spain (judgement).
3. **INPYME grant in 2027:** we recommend applying if your sector fits. It pays up to €200k [w14].

## Detail

**What changed since our last conversation.** The IVF's official pages corrected three points: the window closes on 31 December 2026, so you must file this month, not in January; the rate is 1.75%, not 2%; and you apply directly to the IVF online, not through your bank [w12][w13].

### Options weighed
- **Lead, the line: IVF PYME Inversión.** Loans of €200k to €2M, at 1.75% fixed, over 4 to 10 years with up to 3 years before repayments start. The maximum depends on your turnover. It covers machinery and other fixed assets for SMEs with a site in the Comunitat Valenciana [w12][w13]. If a bank would charge 5%, that's about €65k less interest in the first year on €2M (judgement, illustrative).
- **Lead, the rest (about €2M):** the last €0.5M of the line plus €1.5M for working capital and the Italy launch, as one bank facility. The IVF is one of Afín SGR's backers [w5]. Several national banks run lines that Afín guarantees; CaixaBank's goes up to €100M [w6]. The guarantee mostly gets you a bigger loan and a yes from the bank. Its fee roughly cancels out the interest it saves (unverified).
- **Fallback:** an ICO loan through the same bank [w4]. Fastest, dearest (judgement).
- **Worth checking: INPYME**, the regional grant for SME investment in industry. It pays 30% of eligible costs (40% in priority towns), up to €200k. All aid of this type you receive over three years must stay under €300k. The 2026 window ran from 16 February to 10 March 2026, and costs paid from 1 January of the call year counted [w14]. Whether irrigation kit falls under one of its sectors (metal-mechanical, plastics) is to confirm (judgement).
- **Set aside because you chose speed:** ENISA, a loan whose repayment flexes with results: €25k to €1.5M, with own funds at least the size of the loan [w3]. COFIDES, the state fund for Spanish firms investing abroad [w9]. These come back only if the bank won't lend enough.
- **Customer side, Italy:** Nuova Sabatini gives Italian SMEs cheaper loans for new equipment and digital hardware [c1]. Your distributors' farms may use it (whether farms qualify is unverified). It helps you sell; it doesn't finance you.
- **Parked, Italian regional funding:** Emilia-Romagna has required a local unit doing productive work; sales-only offices were excluded [w7]. Its agreements for companies setting up there expect industrial research programmes [w10]. If you hire your own installers, the region's incentives unit is the Settore Incentivi ed innovazione sociale, headed by Cristina Maselli as of 6 Dec 2026 [c73]. That this unit owns your request is my judgement.
- **Parked:** Puglia (no local unit). EU programmes (judgement).

### Plan
- **This month:** file with the IVF; put the questions to your bank; decide on installers; send us the 2022 grant decision, since it may count towards the same aid ceilings (judgement).
- **January to March:** set up the bank facility with Afín or ICO. Pay the supplier deposit only after the IVF answers on eligibility [w1]. Watch for the INPYME 2027 call.
- **Later:** hire your own Italian installers only after Regina has cleared the tax and employment side.
- **Not yet:** don't sign the deposit before filing. Don't register an Italian branch.

### Risks and flags
- **Paying the deposit before filing** can count as starting the project and void the aid [w1]. Fix: file first.
- **The IVF budget may run out before 31 December** [w13]. Fix: file now.
- **Combining the IVF loan and an INPYME grant on the same machines** may hit EU aid ceilings (judgement). Fix: we check both first.
- **Staff in Italy** create tax and employment risk. Handed to Regina.

### Watchlist
- IVF PYME Inversión closes 31 December 2026; a 2027 edition is possible but unannounced (unverified).
- INPYME 2027 call: early 2027 if it follows the 2026 pattern (unverified).
- Emilia-Romagna's agreements for incoming companies: the last call was published in December 2025 [w10].
- Nuova Sabatini: funding, and whether farms qualify [c1].

### Precedents
Our records show no past case of the IVF backing a company like yours. We haven't checked Afín's. Your bank knows its own Afín deals.

### Open questions
- Does your bank have an Afín line?
- What are your own funds (only matters if ENISA comes back)?
- What is the three-year Italian deal worth in revenue?

```mandate-board
{
  "title": "Smart irrigation maker, Valencia: scale production and enter Italy",
  "stage": "write_up",
  "answer": {
    "lines": [
      "The line: IVF PYME Inversion, up to EUR 2M at 1.75% fixed, filed before 31 December 2026 and before the supplier deposit.",
      "The other EUR 2M: one bank facility, Afin-guaranteed if your bank is on its line; ICO as fallback.",
      "Italy run from Spain through distributors and certified partner installers; branch and Italian regional doors wait."
    ],
    "confidence": "medium",
    "confidence_why": "Fit on the IVF line is confirmed on its official page; your bank's Afin line and the IVF budget left are open.",
    "open_question": "Is your bank on the Afin line, and will it lend alongside the IVF loan?",
    "cite": ["w12", "w13", "w5", "w6", "w4", "judgement"]
  },
  "routes": {
    "levels": [
      {"id": "eu", "level": "eu", "label": "EU", "doors": [
        {"id": "eu-direct", "name": "EU direct programmes", "institution": "EU", "status": "park", "why": "No R&D project or equity round.", "cite": ["judgement"]}
      ]},
      {"id": "es-nat", "level": "national", "label": "Spain, national", "country": "ES", "doors": [
        {"id": "ico", "name": "ICO lines", "institution": "ICO", "via": "your bank", "status": "probe", "why": "Fallback for the EUR 2M facility.", "cite": ["w4"]},
        {"id": "enisa", "name": "ENISA participative loan", "institution": "ENISA", "status": "park", "why": "Heavier due diligence; only if the bank caps you.", "cite": ["w3"]},
        {"id": "cofides", "name": "COFIDES FONPYME", "institution": "COFIDES", "status": "park", "why": "Only with an Italian branch.", "cite": ["w9"]}
      ]},
      {"id": "es-cv", "level": "regional", "label": "Comunitat Valenciana", "country": "ES", "doors": [
        {"id": "ivf-inv", "name": "IVF PYME Inversion 2026", "institution": "Institut Valencià de Finances", "status": "open", "why": "EUR 200k to 2M at 1.75% fixed for fixed assets; closes 31 Dec 2026 or when budget runs out.", "conditions": ["SME with an establishment in the region", "Max set by business volume", "File before the deposit"], "cite": ["w12", "w13", "w1"]},
        {"id": "afin", "name": "Afin SGR guarantee on the bank facility", "institution": "Afin SGR (IVF protector partner)", "via": "your bank", "status": "open", "why": "Lead for the other EUR 2M if your bank is on the line.", "cite": ["w5", "w6"]},
        {"id": "inpyme", "name": "INPYME grant (2027 call)", "institution": "Directorate-General for Industry", "status": "probe", "why": "30% grant up to EUR 200k; 2026 window closed; sector fit to confirm.", "cite": ["w14"]}
      ]},
      {"id": "it-nat", "level": "national", "label": "Italy, national", "country": "IT", "doors": [
        {"id": "sabatini", "name": "Nuova Sabatini", "institution": "Italian state (MIMIT)", "status": "probe", "why": "Customer side: your distributors' farms.", "cite": ["c1"]}
      ]},
      {"id": "it-er", "level": "regional", "label": "Emilia-Romagna", "country": "IT", "doors": [
        {"id": "er-calls", "name": "Regional business calls", "institution": "Regione Emilia-Romagna", "status": "park", "why": "Need a productive local unit.", "cite": ["w7"]},
        {"id": "er-accordi", "name": "Settlement and development agreements", "institution": "Regione Emilia-Romagna", "status": "park", "why": "Expect industrial research programmes.", "cite": ["w10"]},
        {"id": "er-desk", "name": "Invest in Emilia-Romagna desk", "institution": "ART-ER", "status": "probe", "why": "Only if you hire own installers.", "cite": ["w11"]}
      ]},
      {"id": "it-pu", "level": "regional", "label": "Puglia", "country": "IT", "doors": [
        {"id": "pu-calls", "name": "Regional business calls", "institution": "Regione Puglia", "status": "park", "why": "Three farms through a distributor; no unit.", "cite": ["judgement"]}
      ]},
      {"id": "cust", "level": "customer", "label": "Customer side", "doors": [
        {"id": "cust-it", "name": "Nuova Sabatini for farms", "institution": "Italian state", "status": "probe", "why": "Sales argument; farm eligibility unverified.", "cite": ["c1", "unverified"]}
      ]}
    ]
  },
  "hierarchies": [
    {
      "id": "chain-ivf",
      "title": "Lead route: who decides the IVF loan",
      "explains": "The Generalitat's finance institute runs the loan line and backs the guarantee society your bank uses.",
      "nodes": [
        {"id": "gva", "label": "Generalitat Valenciana", "kind": "regional_body", "cite": ["w8"]},
        {"id": "ivf", "label": "Institut Valencià de Finances", "kind": "institution", "parent": "gva", "cite": ["w12"], "person": "Enrique Montes Estelles, director general, appointed 2023 (verify before contacting)"},
        {"id": "ivf-credit", "label": "Credit activity: SME loan lines", "kind": "unit", "parent": "ivf", "status": "open", "target": true, "note": "Receives the PYME Inversion application through the e-office.", "cite": ["w13"]},
        {"id": "afin", "label": "Afin SGR (IVF is protector partner)", "kind": "institution", "parent": "ivf", "status": "open", "note": "Guarantees your bank's facility.", "cite": ["w5"]},
        {"id": "bank", "label": "Your bank, SME lending", "kind": "channel", "parent": "afin", "status": "probe", "cite": ["w6"]}
      ],
      "cite": ["w5", "w6", "w8", "w12", "w13"]
    },
    {
      "id": "chain-er",
      "title": "Italy, only with own installers: Emilia-Romagna",
      "explains": "The region's agency is the first door; the incentives unit is the escalation for a larger programme.",
      "nodes": [
        {"id": "rer", "label": "Regione Emilia-Romagna, DG Economic Development", "kind": "regional_body", "cite": ["c69"], "person": "Roberto Ricci Mingani, director general, as of 6 Dec 2026 (chart layout)"},
        {"id": "rer-inc", "label": "Settore Incentivi ed innovazione sociale", "kind": "unit", "parent": "rer", "status": "park", "note": "Regional incentives (judgement that it owns this ask).", "cite": ["c73"], "person": "Cristina Maselli, head, as of 6 Dec 2026"},
        {"id": "arter", "label": "ART-ER: Invest in Emilia-Romagna desk", "kind": "unit", "parent": "rer", "status": "probe", "target": true, "note": "Free help for incoming companies.", "cite": ["w11", "c15"], "person": "Roberto Righetti, director, as of 6 Dec 2026 (chart layout)"}
      ],
      "cite": ["c15", "c69", "c73", "w11"]
    }
  ],
  "networks": [
    {
      "id": "guarantee-web",
      "title": "Who backs the guarantee on your bank facility",
      "explains": "The IVF backs Afin; national banks run lines for Afin-guaranteed SMEs; your bank files.",
      "nodes": [
        {"id": "gva", "label": "Generalitat Valenciana", "kind": "body", "cite": ["w5"]},
        {"id": "ivf", "label": "IVF", "kind": "institution", "cite": ["w5"]},
        {"id": "afin", "label": "Afin SGR", "kind": "institution", "cite": ["w5"]},
        {"id": "caixa", "label": "CaixaBank (example line, EUR 100M)", "kind": "bank", "cite": ["w6"]},
        {"id": "yourbank", "label": "Your bank", "kind": "bank", "cite": ["judgement"]}
      ],
      "edges": [
        {"from": "gva", "to": "ivf", "kind": "oversees", "cite": ["w5"]},
        {"from": "ivf", "to": "afin", "kind": "funds", "label": "protector partner", "cite": ["w5"]},
        {"from": "caixa", "to": "afin", "kind": "works_with", "label": "line for Afin-guaranteed SMEs", "cite": ["w6"]},
        {"from": "yourbank", "to": "afin", "kind": "works_with", "label": "to confirm", "cite": ["unverified"]}
      ],
      "cite": ["w5", "w6"]
    }
  ],
  "process_maps": [
    {
      "id": "ivf-process",
      "title": "IVF PYME Inversion: from filing to signing",
      "explains": "You file online; the IVF reviews credit and offers; the deposit waits for filing.",
      "kind": "funding_decision",
      "illustrative": false,
      "actors": [
        {"id": "client", "name": "Your finance lead", "side": "market"},
        {"id": "ivf", "name": "IVF credit activity", "side": "public-capital"},
        {"id": "supplier", "name": "Line supplier", "side": "market"}
      ],
      "steps": [
        {"id": "file", "label": "File on the IVF e-office", "kind": "document", "actor": "client", "timing": "by 19 Dec 2026", "cite": ["w13"], "gates": [{"label": "SME with an establishment in the Comunitat Valenciana", "cite": ["w13"]}, {"label": "At least two years of activity", "cite": ["w13"]}, {"label": "Fixed-asset project, EUR 200k to 2M", "cite": ["w12"]}, {"label": "Before 31 Dec 2026 and before budget runs out", "cite": ["w13"]}]},
        {"id": "deposit", "label": "Supplier deposit", "kind": "deadline", "actor": "supplier", "timing": "within three months, after filing", "cite": ["w1"], "gates": [{"label": "IVF confirms a deposit after filing keeps eligibility", "cite": ["w1", "unverified"]}]},
        {"id": "review", "label": "Credit review", "kind": "step", "actor": "ivf", "timing": "weeks (unverified)", "cite": ["judgement"], "gates": [{"label": "Maximum set by business volume", "cite": ["w12"]}]},
        {"id": "offer", "label": "Offer and signing: 1.75% fixed, 4 to 10 years, up to 3 years grace", "kind": "decision", "actor": "ivf", "cite": ["w12"]}
      ],
      "flow": [{"from": "file", "to": "review"}, {"from": "file", "to": "deposit", "label": "only after filing"}, {"from": "review", "to": "offer"}],
      "leverage": [
        {"id": "lev-time", "at": "file", "kind": "timing_window", "label": "Window closes 31 Dec 2026 or earlier", "why": "First come, first served on a limited budget.", "how": "File this month.", "side": "public-capital", "cite": ["w13"]},
        {"id": "lev-block", "at": "deposit", "kind": "blocker", "label": "Deposit before filing", "why": "Can count as start of works.", "how": "Hold the deposit until filed and confirmed.", "side": "market", "cite": ["w1"]}
      ],
      "cite": ["w12", "w13", "w1"]
    }
  ],
  "stakeholders": {
    "institutions": [
      {"id": "ivf", "name": "Institut Valencià de Finances", "side": "public-capital", "country": "ES", "units": [{"id": "ivf-biz", "name": "Credit activity (SME loans)", "roles": [
        {"id": "ivf-head", "role": "Lending desk via the e-office", "priority": "P1", "reach": "IVF e-office and contact page", "status": "to_approach", "cite": ["w13"]},
        {"id": "ivf-dg", "role": "Enrique Montes Estelles, director general (appointed 2023; verify before contacting)", "priority": "P2", "reach": "Escalation only", "status": "to_approach", "cite": ["w8"]}
      ]}]},
      {"id": "afin", "name": "Afin SGR", "side": "public-capital", "country": "ES", "units": [{"id": "afin-risk", "name": "Guarantee approvals", "roles": [
        {"id": "afin-p1", "role": "Head of guarantee approvals (no holder published found)", "priority": "P1", "reach": "Through your bank", "status": "to_approach", "cite": ["unverified"]},
        {"id": "bank-rm", "role": "Your bank's SME relationship manager", "priority": "P2", "reach": "Your finance lead", "status": "to_approach", "cite": ["judgement"]}
      ]}]},
      {"id": "dgi", "name": "Generalitat Valenciana, Directorate-General for Industry", "side": "political", "country": "ES", "units": [{"id": "dgi-u", "name": "INPYME grant", "roles": [
        {"id": "dgi-p1", "role": "Director general for industry (no holder published found)", "priority": "P1", "reach": "Only once the 2027 call is out", "status": "to_approach", "cite": ["w14"]}
      ]}]},
      {"id": "arter", "name": "ART-ER (Emilia-Romagna)", "side": "public-capital", "country": "IT", "units": [{"id": "arter-desk", "name": "Invest in Emilia-Romagna desk", "roles": [
        {"id": "arter-p1", "role": "Desk, via its contact form", "priority": "P1", "reach": "Only with own installers", "status": "to_approach", "cite": ["w11"]},
        {"id": "arter-p2", "role": "Roberto Righetti, director, as of 6 Dec 2026 (chart layout)", "priority": "P2", "reach": "Escalation", "status": "to_approach", "cite": ["c15"]}
      ]}]},
      {"id": "rer", "name": "Regione Emilia-Romagna, DG Economic Development", "side": "political", "country": "IT", "units": [{"id": "rer-inc", "name": "Settore Incentivi ed innovazione sociale", "roles": [
        {"id": "rer-p1", "role": "Cristina Maselli, head, as of 6 Dec 2026", "priority": "P1", "reach": "Through ART-ER, only for a larger programme", "status": "to_approach", "cite": ["c73"]},
        {"id": "rer-p2", "role": "Roberto Ricci Mingani, director general, as of 6 Dec 2026 (chart layout)", "priority": "P2", "reach": "Escalation only", "status": "to_approach", "cite": ["c69"]}
      ]}]}
    ]
  },
  "funding_stack": {
    "currency": "EUR",
    "need": {"amount": 4000000, "label": "EUR 2.5M line plus EUR 1.5M working capital and Italy launch, about 18 months"},
    "instruments": [
      {"id": "ivf-inv", "name": "IVF PYME Inversion", "type": "loan", "amount": 200000, "amount_max": 2000000, "terms": "Carries the line's machinery; cheapest money: 1.75% fixed, 4 to 10 years, matched to the asset's life", "status": "planned", "cite": ["w12"]},
      {"id": "bank-fac", "name": "Bank facility: rest of line, working capital, Italy launch", "type": "loan", "amount": 2000000, "terms": "Carries everything else; dearer, but one relationship and fast", "status": "probe", "cite": ["judgement"]},
      {"id": "afin", "name": "Afin guarantee on the facility", "type": "guarantee_debt", "terms": "No cash; buys size and approval; fee roughly offsets the rate saved", "status": "probe", "cite": ["w5", "w6", "unverified"]},
      {"id": "inpyme", "name": "INPYME grant (2027 call)", "type": "grant", "amount_max": 200000, "terms": "Would carry 30% of the machinery cost; free money but competitive and capped by de minimis; cumulation with IVF to check", "status": "probe", "cite": ["w14"]},
      {"id": "wc", "name": "ENISA (shelved)", "type": "loan", "amount": 1500000, "terms": "Quasi-equity without dilution; heavy due diligence", "status": "parked", "cite": ["w3"]},
      {"id": "sab", "name": "Nuova Sabatini (farms)", "type": "customer_side", "terms": "Carries your customers' purchase, not your costs", "status": "probe", "cite": ["c1"]}
    ]
  },
  "roadmap": {
    "origin": "2026-12",
    "tracks": [
      {"id": "now", "label": "This month", "steps": [
        {"id": "ivf-file", "label": "File IVF PYME Inversion (by 19 Dec)", "start": 0, "end": 0.3, "owner": "client", "status": "active", "cite": ["w13"]},
        {"id": "bank-check", "label": "Bank: Afin line? alongside IVF? rate and fee?", "start": 0, "end": 0.3, "owner": "client", "status": "active", "cite": ["w6"]},
        {"id": "it-decide", "label": "Decide installers: certified partners recommended", "start": 0, "end": 0.5, "owner": "client", "status": "active", "cite": ["judgement"]}
      ]},
      {"id": "line", "label": "The line", "steps": [
        {"id": "deposit", "label": "Supplier deposit, only after filing and IVF confirmation", "start": 2, "milestone": true, "owner": "client", "status": "blocked", "depends_on": ["ivf-file"], "cite": ["w1"]},
        {"id": "ivf-sign", "label": "IVF offer and signing", "start": 2.5, "milestone": true, "owner": "institution", "status": "planned", "depends_on": ["ivf-file"], "cite": ["judgement"]}
      ]},
      {"id": "bank", "label": "Bank facility", "steps": [
        {"id": "bank-file", "label": "Bank files facility with Afin guarantee (or ICO)", "start": 0.5, "end": 3, "owner": "client", "status": "planned", "depends_on": ["bank-check"], "cite": ["w6", "w4"]}
      ]},
      {"id": "italy", "label": "Italy", "steps": [
        {"id": "it-hire", "label": "No Italian hires or branch before Regina's check", "start": 0.5, "end": 6, "owner": "client", "status": "blocked", "cite": ["judgement"]}
      ]},
      {"id": "watch", "label": "Watchlist", "steps": [
        {"id": "w-ivf", "label": "IVF PYME Inversion closes 31 Dec 2026; 2027 edition?", "start": "2026-12-31", "milestone": true, "owner": "us", "status": "planned", "cite": ["w13"]},
        {"id": "w-inpyme", "label": "INPYME 2027 call (2026 ran Feb-Mar)", "start": 2, "milestone": true, "owner": "us", "status": "planned", "cite": ["w14"]},
        {"id": "w-er", "label": "Emilia-Romagna settlement agreements, next call", "start": 12, "milestone": true, "owner": "us", "status": "planned", "cite": ["w10"]},
        {"id": "w-sab", "label": "Nuova Sabatini funding and farm eligibility", "start": 3, "milestone": true, "owner": "us", "status": "planned", "cite": ["c1"]},
        {"id": "w-regina", "label": "Regina: Italian tax and employment for own staff", "start": 1, "milestone": true, "owner": "us", "status": "planned", "cite": ["judgement"]}
      ]}
    ]
  },
  "risks_flags": [
    {"id": "start-before-apply", "kind": "deal_breaker", "severity": "high", "title": "Deposit before filing can be start of works and void the aid", "fix": "File first; get the IVF's written answer.", "cite": ["w1"]},
    {"id": "ivf-budget", "kind": "deal_breaker", "severity": "high", "title": "IVF window closes 31 Dec 2026 or when the budget runs out", "fix": "File this month.", "cite": ["w13"]},
    {"id": "cumulation", "kind": "flag", "severity": "medium", "title": "IVF loan plus INPYME grant on the same machines may hit aid ceilings", "fix": "We check both aid bases before INPYME; include the 2022 grant.", "cite": ["w14", "judgement"]},
    {"id": "it-staff", "kind": "flag", "severity": "high", "title": "Own staff in Italy: tax and employment exposure", "fix": "Handed to Regina; partner installers avoid it.", "cite": ["judgement"]},
    {"id": "it-entity-early", "kind": "flag", "severity": "low", "title": "No Italian unit means Italian regional money stays closed", "fix": "Accepted; reopen if own installers.", "cite": ["w7"]}
  ]
}
```

Sources:
- [c1] Decreto-legge 69/2013, art. 2 (Nuova Sabatini), normattiva.it: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2013-06-21;69~art2
- [c15] ART-ER governance, "Roberto Righetti - Direttore", as of 6 Dec 2026: https://www.art-er.it/governance
- [c69] [c73] Regione Emilia-Romagna org chart as of 1 Sep 2026: "Ricci Mingani Roberto … DIREZIONE GENERALE SVILUPPO ECONOMICO, CULTURA E TURISMO"; "Maselli Cristina … Settore Incentivi ed innovazione sociale". https://trasparenza.regione.emilia-romagna.it/organizzazione/uffici/organigramma_complessivo_aggiornato_al_1_settembre_2026.pdf/@@download/file
- [w1] Lexxion, "Start of Works" (commentary on Art. 2(23) of the EU's 2014 block exemption regulation), read 10 Dec 2026: https://lexxion.eu/?p=68688
- [w3] ENISA summary sheet (secondary source), read 10 Dec 2026: https://www.extremaduraavante.es/wp-content/uploads/2025/09/F_ENISA-STARTUPS-Y-PYMES.pdf
- [w4] ICO Empresas y Emprendedores, read 10 Dec 2026: "En las entidades de crédito directamente." https://www.ico.es/ico-empresas-y-emprendedores
- [w5] IVF, Afín SGR page, read 10 Dec 2026: "AFÍN SGR es la sociedad de garantía recíproca de la Comunitat Valenciana"; the IVF as "socio protector". https://www.ivf.gva.es/es/afin-sgr
- [w6] CaixaBank press release on its €100M line with Afín SGR, read 10 Dec 2026: https://www.caixabank.com/es/actualidad/noticias/caixabank-y-afin-sgr-renuevan-su-convenio-y-amplian-hasta-100-millones-de-euros-la-linea-de-financiacion-para-pymes-y-autonomos-de-la-comunidad-valenciana
- [w7] Emilia-Romagna 2018 export-promotion call (local-unit rule), from a search summary, read 10 Dec 2026: https://bur.regione.emilia-romagna.it/area-bollettini/bollettini-in-lavorazione/n-163-del-07-06-2018-parte-seconda.2018-06-07.8170323045/por-fesr-2014-2020-att-3-4-1-approvazione-bando-per-progetti-di-promozione-dellexport-e-per-la-partecipazione-a-eventi-fieristici-2018-2019-e-identificazione-delle-risorse-per-il-bando-di-cui-alla-delibera-di-giunta-regionale-n-718-2018/bando-progetti-promozione-expo.2018-06-07.1528371849
- [w8] Valencia Plaza, "Mazón nombra … a Enrique Montes en el IVF" (news source; verify before contacting), read 10 Dec 2026: https://valenciaplaza.com/valenciaplaza/noticia29334
- [w9] AFI on FONPYME, €75k to €5M per operation (older source), read 10 Dec 2026: https://media.afi.es/afiinsights/libre/PDFS/EmpresaGlobal/2014/0910_1411793.pdf
- [w10] Emilia-Romagna agreements for companies setting up or growing there, Bando 2025, BUR no. 312 of 16 Dec 2025, read 10 Dec 2026: https://bur.regione.emilia-romagna.it/area-bollettini/n-312-del-16-12-2025-parte-seconda/pr-fesr-2021-2027-attrazione-degli-investimenti-in-emilia-romagna-accordi-regionali-di-insediamento-e-sviluppo-delle-imprese-bando-2025-in-attuazione-dellart-6-l-r-n-14-2014-e-l-r-n-2-2023/pr-fesr-2021-2027-attrazione-d-2025-12-10-1765362680
- [w11] Regione Emilia-Romagna, "Promoting investment in Emilia-Romagna" (ART-ER contact point), read 10 Dec 2026: https://www.regione.emilia-romagna.it/en/promoting-investment-in-emilia-romagna
- [w12] IVF, Línea Bonificada IVF Pyme Inversión 2026 (official), read 10 Dec 2026: "Importe mínimo de 200.000 euros y máximo de 2.000.000 euros"; "Tipo de interés fijo del 1,75%"; "Plazos: de 4 a 10 años (posibilidad de carencia de hasta 3 años)". https://prestamos.ivf.es/prestamos/linea-bonificada-ivf-pyme-inversion-2026
- [w13] Generalitat e-office, the same line (official), read 10 Dec 2026: "Se podrán presentar solicitudes hasta que se agote la dotación presupuestaria prevista o hasta 31 de diciembre de 2026"; "La solicitud de financiación se cumplimentará en la sede electrónica del IVF". https://sede.gva.es/en/detall-tramit?id_proc=G107437
- [w14] Generalitat e-office, INPYME 2026 (official), read 10 Dec 2026: 30% or 40% of eligible costs, maximum €200,000 per SME, de minimis €300,000 over three years; window 16 February to 10 March 2026; Dirección General de Industria. https://sede.gva.es/en/detall-tramit?id_proc=18295
