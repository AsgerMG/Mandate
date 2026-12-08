---
name: write-brief
description: Write the brief that closes a Mandate client conversation (Wincent or Regina, bench). Use when the plan is agreed or the founder asks to write it up ("put it in a brief", "for our board", "write it up"): one document that wraps up the whole conversation, plus the complete case board at stage write_up.
---

# Write the brief

The brief is the last stage of the consultation arc: the conversation, wrapped up
for a reader who was not in it (the founder's board, an investor, a co-founder).

1. **Re-read the conversation.** Use what the founder told you and decided, in their
   words where it matters; never re-open what was settled. Where a fact changed during
   the conversation, the brief carries the latest one.
2. **Write it in two parts. THE ONE FORMAT** (owner 4 Dec: the briefs were 3,700 words,
   hard to read, and stopped above the units; a client reads page one and decides).
   Plain words, short sentences, no em dashes, no jargon a founder would not use.

   **Page one, at most 450 words, the part a client reads:**
   1. **The answer**: three sentences at most: the best way in, and why.
   2. **Your next three moves**: numbered; each says what, with whom (the person by name,
      their role, the unit) and by when.
   3. **Who to talk to**: a table, one row per main route; the Route cell names the country or
      level first ("Germany: GRW (Saxony)", "EU: Innovation Fund"): | Route | Body > directorate >
      unit (what the unit handles) | Person, role, as of | Why this level |. The chain comes
      from `institution_tree` with a query (each match carries its parents) and the person
      from `stakeholders` (each carries `unit_path`). Name the person wherever the tool
      returns one; "verify before contacting" when the date is over 18 months old or flagged.
      By function only where no holder is published, and say so.
   4. **What to expect on the lead route**: three bullets: the steps, the time, the odds.
   5. **What we need you to decide**: at most three, each with our recommendation.

   **Then "## Detail"** (the reader who wants it): the options weighed (one line each, why
   lead, second, parked or shut); the plan by horizon and what not to do yet; risks and
   flags with their fixes (a regulatory question handed to Regina); the watchlist;
   precedents per main route or "none found"; open questions; an outreach draft only if
   agreed in the conversation; sources (every `[cN]` and `[wN]`).

   Before sending, call `check_brief` {text: the whole brief, kind: "brief", fronts: every country,
   region or option the client named} and fix every problem it returns, then call it again, until it
   says ok. It checks in code what the list below asks; the list stays for what code cannot judge.
   Test page one (proposal 8, the senior critic pass of 6 Dec):
   - **The person sits in the unit that owns the ask** (proposal 11, critic passes of 7 Dec,
     3 cases). For each route row, call `institution_tree` on the unit you name: if a unit BELOW it
     names or handles this product or this applicant type, that unit and its head are the contact and
     the one above is the escalation. Test: no route row names a division, executive committee or
     board when a child unit on the same cited chart owns the ask.
   - **"Unverified" on a deciding front is a task, not a status** (proposal 12, critic passes 7-8 Dec, 3
     cases). A door that would change the answer is parked only with a cited reason (the rule on its own
     page, or a client fact). When the deciding fact is on a public page you can reach (an intermediary list,
     a product sheet, a Land's guarantee bank, a cumulation rule), read it before sending. "Unverified" stays
     only for what no public page holds (a bank's appetite, a decision time), and then names who answers it.
   - **Every claim on its own page** (proposal 13, 3 cases). A citation vouches for the exact claim it is
     attached to, not the topic: each feature written with a page's mark is on that page in substance ("may
     ask for remission" is not "forgivable"); a feature from another page carries that page's mark; one from
     memory is labelled judgement. When the claim rests on the product's generosity, the page's binding limit
     (cap, ceiling, total-loss limit, intensity) goes in with it.
   - **No proxy rule.** A rule that opens or shuts a front is cited from that front's own page (that
     Land, that country, that body). A sibling's rule ("Bavaria's guarantee bank", "probably like
     Italy") may appear only in Detail as "likely, from <sibling>", never in The answer. Test: every
     door status on page one cites a source of the same institution or jurisdiction, or the front
     is researched before sending.
   - **Every front the client named is there.** Each country, level or option the client
     raised has a row in "Who to talk to" or one line saying why it is parked. A front is
     never dropped in silence. The client's HOME country is always a front: what support it
     gives for this move, and what its status (EU or not, an existing entity) opens or closes.
   - **Every number from one consistent rule.** An aid rate and its ceiling come from the same
     area tier and the same size class; say the tier and the size bonus. Two sources that
     describe different tiers are never combined into one figure.
   - **"No holder published" only after looking.** A body is "by function" only after the
     `stakeholders` tool was asked for it and returned no holder; say which body was checked.
   - **The deciding facts are cited, not "unverified".** If a fact decides a move (a deadline,
     an eligibility test), fetch its official page before sending; "unverified" is for side facts.
   - **Count the words.** Page one at most 450; trim it before sending, the detail can carry more.
   - Could the client act this week from page one alone? Does every route end in a unit and,
     where published, a named person?
   Every fact cited or labelled ("judgement", "unverified"), exactly as in the
   conversation. What the client said, wants or decided comes ONLY from the conversation, in
   their words: never infer a wish, a decision or a constraint and attribute it to them (7 Dec:
   a brief said a route was "parked at your lead investor's wish"; the founder never said so).
   Test: could you point to the client's message that says it? If not, it is your judgement:
   label it as yours. Drafts (an email, a meeting request) go in an annex only if they were
   agreed in the conversation.
3. **Close the board**: call the `case-board` skill and append one block with
   `"stage": "write_up"` and every section complete (the visuals included).
