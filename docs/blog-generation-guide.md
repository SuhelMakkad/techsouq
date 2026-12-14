# Techsouq blog generation guide

Use this guide to research, write, implement, and review future Techsouq articles. Read [AGENTS.md](../AGENTS.md) and the [README](../README.md) first for current repository conventions and development commands. The repository paths and behavior described here were last checked against the source on 2 December 2026, and the cover workflow in section 6 on 3 December 2026. Where the guide and the source differ, the source is right; report the difference.

Apply the [quality bar](#the-quality-bar), Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) to every new article and substantive revision, including scheduled publications. For Techsouq, AEO means giving readers a direct answer they can find and understand quickly. GEO means making that answer, its supporting evidence, and Techsouq's original contribution accessible to search systems that retrieve sources for generated responses, in passages they can reuse accurately. Use the [editorial gate](#editorial-gate) and the [prepublication checklist](#8-review-and-validate-before-delivery) on every run.

## Run order

Work through these steps in order. Each step links to the section that holds its rules.

1. **Preflight.** Read the task's authorizations for revisions, commits, pushes, and deployment. Confirm which independent reviewer the run will use for the [editorial gate](#editorial-gate) and where its working notes and [run report](#run-report) will be kept. For a run expected to publish, confirm how it will verify the production deployment. If the checkout holds uncommitted changes that are not yours, work in a separate git worktree created from the authorized base.
2. **Research.** Check [service fit](#service-fit) before researching each candidate. Compare the [five most recent articles](#vary-the-collection), follow [Research before writing](#1-research-before-writing), and pass the [topic gate](#topic-gate) before drafting.
3. **Brief.** Complete the [article brief](#2-complete-a-short-article-brief).
4. **Draft.** Write the article and build any reader-facing tool, fixture, or graphic it depends on, following sections 3, 5, and 6.
5. **Editorial gate.** Have the independent reviewer run the [editorial gate](#editorial-gate) and the [AEO and GEO checks](#aeo-and-geo-checks). Revise and review again as the gate requires.
6. **Implement and validate.** Add the article to the site following sections 4 and 7, then run the [repository checks](#repository-checks) and the prepublication checklists. Return to the editorial gate if implementation changed the recommendation, evidence, worked example, or artifact output.
7. **Release.** Commit, push, and deploy only as far as the task authorizes.
8. **Verify production.** After an authorized deployment, [verify eligibility for answer engines](#verify-eligibility-for-answer-engines) and [notify Google](#notify-google-after-production-publication).
9. **Report.** End every run with the [run report](#run-report), whatever the outcome.

## The quality bar

Aim for the most useful page available for one specific reader question. Pages that restate familiar advice are easy to replace with a search or an AI summary. A Techsouq article earns a reader's time, and a citation, by resolving a decision that existing answers leave open. Google says distinctive, useful content is likely to influence visibility in Google Search's generative AI features over the long run more than the other suggestions in its guide, and cautions against content that a generative AI model could easily produce. [Google's AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

The bar is enforced at two gates in the [run order](#run-order): the [topic gate](#topic-gate) before drafting, and the [editorial gate](#editorial-gate) with its [AEO and GEO checks](#aeo-and-geo-checks) before implementation polish. A failed gate prevents that candidate from advancing; use the recovery and reporting rules below. Complete all applicable prepublication checks before any authorized release.

Every article must include:

- **A direct answer** to one specific question, stated in the opening.
- **A defensible recommendation:** a default action, the reason to take it, and the condition that changes it. “It depends” is not a recommendation; the factors it depends on, and which way each one points, can be.
- **An original contribution** that the closest Techsouq article and the strongest external resource do not provide, and that a current AI answer does not provide when one is accessible: evidence, analysis, a decision rule, or a usable artifact. See [produce original evidence honestly](#produce-original-evidence-honestly).
- **Insight beyond the obvious:** points a capable reader would not have guessed and that change what they do. Each needs a source, an observed result, or reasoning shown in the article.
- **A next action someone can carry out:** who does what, using which input, what result they should expect, and what to do if it fails.
- **Honest provenance:** every material claim is cited, observed in a test we ran, derived from stated inputs, or labelled as an illustrative assumption.

Apply three tests to the brief and again to the draft:

1. **Commodity test.** Could a capable language model write substantially the same article from general knowledge, without this run's research? If so, the article has no contribution yet.
2. **Consensus test.** Name what this article lets the reader decide or do that the strongest competing answer does not. A missing subheading is a weak gap. A buyer who still cannot tell whether the cheaper proposal meets a requirement has a real one.
3. **Deletion test.** If the page disappeared, what would a founder lose that a search would not replace? Would they bookmark it, share it, or take it into a supplier meeting? [Google's people-first content questions](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

The commodity, consensus, and deletion tests are Techsouq's own editorial tests, informed by Google's guidance.

**Publish only candidates that pass the required gates.** When a candidate fails the topic or editorial gate, narrow the question, obtain the missing evidence, or try another candidate within the task's scope. Unless the task sets a different limit, stop after three failed candidates in one run. Make a substantive revision to an existing article only when the task authorizes it. If the run ends with no authorized candidate passing the editorial requirements, report `skipped: editorial gate` and list the candidates and why each failed. If a required capability is unavailable or an applicable prepublication validation check remains unresolved, report `blocked` and name the blocker. In either case, give the location of any saved draft or say that none was saved. Google's people-first guidance lists extensive automation across many topics and summarizing others without adding much value as warning signs. Its spam policies treat generating many pages without adding value for users as possible scaled content abuse. [People-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [scaled content abuse](https://developers.google.com/search/docs/essentials/spam-policies#scaled-content)

## Audience and editorial goal

Write for founders and business owners in the global English-speaking market who are deciding how to build, buy, improve, or replace a business website or software system. Connect topics to Techsouq's website, web application, and custom software services through the problem being solved.

Every article should help a reader make a specific decision or produce something useful: a cost comparison, a scoped brief, a migration map, an acceptance checklist, or another practical artifact. Search visibility is a goal, but do not promise rankings or invent search volumes, client results, market benchmarks, or delivery estimates.

Before drafting, finish this sentence: “After reading this, a reader facing **[specific situation]** can **[observable action]**, using **[example, tool, or method]**, which the best existing answers do not provide because **[gap]**.” If the answer is only “understand the importance of something,” narrow the topic.

### Service fit

Start with a decision a founder or business owner faces about a project Techsouq could deliver. Check the [current service descriptions](../src/modules/marketing/content/services.ts) and name one primary service for each candidate.

- **Websites** cover decisions such as how to redesign a site without losing enquiries, migrate content, or verify a performance improvement.
- **Web apps** cover decisions such as which workflow a customer portal needs first, who can approve a document, or how a booking system should handle cancellations.
- **Custom software** covers decisions such as when to replace a spreadsheet, connect existing systems, or build an internal tool around a business rule.

**Require a direct connection.** Who owns the decision? What could they hire Techsouq to build or change? How will the answer help them decide whether to proceed, define the work, compare options, or verify the result? Reject a candidate if any answer depends on imagining a future project unrelated to the reader's immediate problem.

Apply this check to supplied topics and scheduled runs alike. A vendor can be central to the question when its capabilities affect the project decision. Routine product support, billing calculations, and day-to-day operations alone fall outside scope. A service link, a sales pitch, or a closing paragraph about custom development cannot establish fit.

| Question to reject | Project question worth researching |
| --- | --- |
| How many Zapier tasks will a replay consume? | When do repeated outages justify replacing a Zap with a custom integration? |
| How do I repair a renewal spreadsheet after a HubSpot merge? | Can the team keep its renewal spreadsheet, or does it need a sync that preserves contract ownership after merges? |
| How do I enable SharePoint file requests? | Can SharePoint meet a client's upload and approval requirements, or does the team need a portal? |

Research the revised question from scratch if it changes the decision. Show when keeping the existing tool wins. A well-supported recommendation to avoid a build can pass.

### Vary the collection

Readers and search systems judge the site as well as the page. Any shape repeated on every run makes the collection read as mass-produced, even when each article is careful. It has happened twice: most of the first 19 articles shared a “This guide…” scope paragraph, a fictional worked example, and a downloadable supplier worksheet, and the next five, published 21–25 November 2026, all had question titles and mostly centered on a test or rehearsal before a purchase.

Treat that as history. Before choosing a topic, compare the five most recent articles by reader decision, buying stage, title construction, opening, evidence type, and main artifact, and write down what they share. Choose a candidate that differs in a way that changes what the reader can do. Reuse a recent form only when it is clearly the best fit, and record why. Renaming a worksheet, rewording an opening, or relabelling the form does not make an article different.

The forms below are prompts for that choice. Combine them when the reader's decision needs it.

| Form | Use it when the reader needs to | Contribution it usually carries |
| --- | --- | --- |
| Decision guide | Choose between options | A decision rule and the threshold at which the answer changes |
| Cost or economics model | Judge whether something is worth paying for | A transparent model, a break-even point, and a sensitivity check |
| Failure walkthrough | Avoid an expensive mistake | A case where a plausible success signal hides a failure |
| Dated comparison | Understand how real products or standards differ | A primary-source comparison against one buyer scenario |
| Reproduced test | Know how something actually behaves | A test we ran, with method, environment, version, date, and results |
| Correction | Stop following advice that misleads in their situation | Evidence showing where common advice fails and what to do instead |
| Supplier rehearsal or acceptance brief | Verify a supplier's work | Observable checks with expected results and a completed specimen |
| Decision-shaping explainer | Use a term correctly with a supplier | A definition tied to what it changes in scope, cost, or risk |

Use variety to choose among candidates that pass [service fit](#service-fit). Balance decisions across planning, budgeting, choosing and briefing a supplier, delivery, acceptance, launch, and improvements after launch. When candidates are otherwise equal, prefer a stage that the five most recent articles do not cover.

## 1. Research before writing

1. Review existing articles and choose a distinct reader question. When a proposed topic would mostly repeat an existing article's answer, choose another question, or improve that article if the task authorizes revisions.
2. Search the main question in natural language and explore follow-ups a reader would ask before acting, such as what changes the recommendation, what it costs, or how to verify success. Inspect relevant results and, where available, featured snippets, related questions, or source links in AI answers. Record useful gaps and map each selected follow-up to a section. Treat observed results as clues to intent. Report search volumes only when a source measures them. Open the underlying source before citing any claim surfaced by an AI answer. [Google's guide to generative AI search and related queries](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
3. **Audit the best existing answers.** For the closest Techsouq article and the strongest external guide or tool you can find, record the query, date, and the relevant passage or behavior. Compare a current AI answer when one is accessible; otherwise record it as unavailable. Record what each answer already lets the reader do, the consequential decision it leaves unresolved, and where it is wrong, outdated, or silent about a condition that changes the answer. The article's contribution must close that gap. AI output and missing search results are not evidence that an answer is novel.
4. **Learn how buyers describe the problem.** Read public community threads, Q&A sites, vendor community forums, product issue trackers, and reviews for recurring pains, misconceptions, and vocabulary. Treat anecdotes as signals about what to explain, not as evidence of how often a problem occurs. Paraphrase rather than quote individuals, and do not identify private people.
5. Find primary sources for consequential claims: official product documentation, original research, standards, or guidance from the responsible organization. Read the relevant sections rather than relying on search snippets or another blog's summary.
6. Recheck information that changes, including prices, product capabilities, platform limits, and search guidance. Record the date checked and the scope of each source. Government procurement guidance can inform a planning method without becoming a requirement for every private business.
7. Plan the original contribution using the methods below, plus a worked example and any visual or interactive artifact that helps the reader complete the task. Decide what the article deliberately leaves out before drafting.

### Produce original evidence honestly

An agent cannot draw on client work it did not do, but it can create evidence. Choose the method the question needs:

- **Reproduce documented behavior** in a sandbox, test mode, or local setup you can actually run, or in a free tier or trial the task authorizes. Record the method, environment, version, date, and results.
- **Compare primary documentation against one buyer scenario.** Read how several real products, standards, or providers handle the same situation and tabulate the differences, with the date checked.
- **Derive a threshold or decision rule** from visible inputs, such as the point at which one option stops being cheaper. Show how sensitive the result is to each input.
- **Build a small synthetic fixture** with expected results, such as sample records, files, or configurations that a reader or supplier can rerun.
- **Analyze public data,** such as an official dataset or published incident reports. Record the query, scope, date, and limitations.
- **Use verified practitioner notes** that the task supplies from Techsouq. Present them as Techsouq's experience only within the words and scope given; never infer or embellish experience.

Support each consequential external factual claim with applicable primary evidence beside it. For original evidence, show the method and result you observed, or a derivation the reader can reproduce from visible inputs. Label assumptions separately; they can illustrate a decision but cannot establish real-world behavior, frequency, or outcomes. Never describe a test you did not run, imply access you did not have, or present a model's output as a measurement. When a test involves a named product, report its documented or observed behavior factually, with the version and date.

**State what a stand-in establishes.** For a mock, simulation, or local fixture that you wrote, state what the test exercised, what the fixture assumed, and what the run returned. The result supports a claim about that stand-in. Support claims about the named product with that product's documentation or a test of the product itself. Carry this scope in the first passage that reports the result and in any passage that presents the finding on its own, and make sure the title, description, and image alt text claim no more.

**Keep what a reviewer needs to rerun the test.** For a test result the recommendation depends on, keep the smallest runnable fixture or the exact manual steps, the environment, and the actual output, and give them to the reviewer with the evidence. Publish the fixture under `public/downloads/`, or give the replay steps in the article, when rerunning the test is part of the reader's task.

**Collect evidence without side effects.** Default to local fixtures, synthetic data, and a vendor's documented test mode or sandbox. Before testing against a real product, identify what the test could trigger, such as charges, customer messages, analytics events, or downstream jobs, and isolate it. Signing up for a service, starting a trial or paid plan, contacting anyone, or changing a production system is a separate action that needs the task's explicit authorization. When no safe test is available, use documentation or a labelled simulation.

A fictional example may demonstrate a rule, but changing the names and numbers in a familiar example is not an original contribution. Prefer a test, comparison, or derivation the reader can reproduce. Where a cheaper, simpler, or no-build option is credible, put it through the same case and state when it wins.

### Research record and sources

Keep a small research record in the working notes. It should distinguish evidence from our interpretation and illustrative assumptions:

| Claim or question | Evidence: source section, test, or derivation | Type | Date checked | Scope, caveat, or assumption |
| --- | --- | --- | --- | --- |
| What does the evidence actually support? | Exact page URL, test method, or calculation; not a search-results page | Cited, observed, derived, or assumed | Actual review date | What it does not establish; what we infer |

Cite sources next to the claims they support with descriptive links. End the article with a short “Sources and further reading” section and an honest sources-checked date. List every source the body cites there; if you add one the body does not cite, say what it adds. A source list is not a substitute for explaining which recommendation a source supports. Paraphrase carefully; avoid reproducing substantial passages, tables, or graphics from other publishers.

Four early articles show the standard and what would lift each one to the best available answer. These upgrades were still open on 2 December 2026; make one only when the task authorizes a substantive revision. Their source lists are useful starting points, not a permanent substitute for checking the documentation again:

| Existing article | What it already earns | What would make it the best answer |
| --- | --- | --- |
| [Business data migration checklist](../src/content/blog/business-data-migration-checklist.mdx) | A wrong-but-valid relationship passes both a count check and an existence check, and the article shows why the business should hold the switch. | A small reproducible fixture with source records, the approved ID map, destination records, and the expected mismatch report. |
| [Custom software vs off-the-shelf](../src/content/blog/custom-software-vs-off-the-shelf-cost.mdx) | Separates cash spending from staff capacity and exposes every assumption. | Lead with the break-even rule: how many released staff hours make the options tie, how to measure them, and a separate cash-budget check. Put a buy-plus-integration option through the same example. |
| [Customer portal MVP scope](../src/content/blog/customer-portal-mvp-scope.mdx) | Follows one complete approval journey, makes permissions explicit, and defines exclusions. | Test whether an existing approval product already handles the job, including a new version published while a client is approving the old one. |
| [Website redesign SEO checklist](../src/content/blog/website-redesign-seo-checklist.mdx) | Turns redirects into keep, move, merge, and remove decisions and separates map validation from live checks. | Take one valuable old URL from inventory through launch, with the expected redirect, canonical, and enquiry outcome, and the hold decision when a critical check fails. |

### Topic gate

**Both conditions must pass before drafting.**

1. **Service fit.** The primary question and planned answer address the [project decision](#service-fit) directly. Record the buyer, service, and specific work the decision affects.
2. **Original contribution.** Name the decision the best existing answers leave unresolved and show how the article will resolve it.

Record why each rejected candidate failed. Reframe the question within the task's scope, obtain missing evidence, or choose another candidate under the [run limit](#the-quality-bar). Search demand and novelty cannot override a failed service fit check.

## 2. Complete a short article brief

Use this template before writing prose. It is a working brief, not extra frontmatter.

```text
Reader and situation:
Primary Techsouq service and the specific work the buyer could commission:
Project decision and how the answer changes what the buyer will do:
Primary question / search intent:
AEO questions and expected answers: record the exact primary question, a rephrasing in the words of a buyer who does not know the technical term, and a scenario question with an explicit decision-changing fact. For each, record the expected action and qualification separately from the question text:
Related search wording, with evidence if available:
Direct answer and the conditions that qualify it:
Recommendation: default action, reason, and the condition that changes it:
Decision-changing follow-up questions and where the article answers them:
Decision or artifact the reader will leave with:

Best existing answers (closest Techsouq article, strongest external resource, AI answer) and what each leaves unresolved:
Original contribution and how we know it (cited, observed, or derived), with any assumption it rests on:
Insights beyond the obvious, with their evidence:
What a wrong decision costs the reader:
Citation targets: one or two passages another writer could cite, and the scope that must travel with them:

Form, buying stage, and the five-article comparison from Vary the collection, including why any reused form is the best fit:
Working title:
Stable kebab-case slug:
Category:
Scope and explicit exclusions:

Evidence: link to the research record and flag any consequential claim still needing support:
Planned tests: what each exercises (the named product or a stand-in), what it could trigger, and where its fixture and output will be kept:
Worked example: the normal case, the case that changes the answer, and labelled assumptions:
Interactive tool, if useful; inputs, outputs, rules, and limits:
Static explanation and example that work without JavaScript:
Cover: the layout from section 6, the headline, and the facts from the worked example it will show:
Other explanatory graphics, if any:

Relevant internal links, including existing articles that should link to this one:
Useful next step and restrained service link:
Validation needed for the content, tool, and graphics:
```

Prefer a specific planning or buying question over a broad trend overview. Interactivity must help the reader apply the method; do not force a quiz, calculator, or score onto a topic that a good table or diagram already explains.

## 3. Write a substantive article

Choose the form from [Vary the collection](#vary-the-collection) and adapt headings to the reader's task. Whatever the form, include these elements; their order and headings are not fixed:

1. **Answer the question in the opening prose.** State the recommendation and the condition most likely to change it. If the answer depends on the reader's situation, give the decision rule and show which option fits each case. Keep the direct answer within the first two paragraphs. One sentence of scope is usually enough there; place detailed exclusions where they matter.
2. **Define the comparison or workflow.** Explain what is in scope, who is involved, and what success means before listing features or costs.
3. **Work through a realistic example.** Show the inputs, reasoning, and result. Include the case that changes the answer, or one where a plausible success signal hides a failure. In a test-led article, name the downstream record or outcome that exposes that false pass, and add a positive control so that a system which rejects everything also fails. Label a fictional business, scenario, or USD amount as illustrative; never imply it is a Techsouq client engagement or an industry average.
4. **Let readers apply it.** Introduce the tool or template, explain each input, and show how to interpret the output. Keep formulas, units, assumptions, and an example result visible in static HTML. When the article promises a checklist, brief, or planner, show a completed specimen the reader can copy or adapt.
5. **Discuss the cases that change the answer.** Cover failure scenarios, uncertainty, exclusions, and tradeoffs relevant to this decision. Explain when a simpler or existing solution is sufficient.
6. **Give a practical next step.** Provide an acceptance check, a question to ask a supplier, or an artifact to take into planning. Link to a relevant Techsouq article and, where helpful, a service section.
7. **Document sources and assumptions.** Make it easy for a reader to verify facts and distinguish them from our original example.

Use plain English, concrete verbs, readable tables, and meaningful headings. Explain technical terms when the reader needs them. There is no required SEO word count: write enough to finish the reader's task without repeating the same advice. Avoid keyword stuffing, unsupported superlatives, invented quotations, and filler FAQs.

Keep financial language precise. Staff hours released are not automatically cash saved; a cost comparison is not a revenue forecast. Use consistent currency and time units, state exclusions, and check every number across the prose, table, graphic, and tool. For security or implementation guidance, describe observable behavior rather than claiming that a checklist guarantees security.

### Write with a point of view

- **Advise like an experienced practitioner.** Say what you would do, why, and when you would do something else. Write for a founder whose time you respect: skip what any business owner already knows.
- **Commit to the recommendation.** Place each condition beside the claim it qualifies, once. Do not soften every sentence with “may,” “can,” or “consider.”
- **Name misleading advice.** Say plainly when common advice, a sales claim, or a popular tool's default misleads in the reader's situation, and show the evidence.
- **Make the stakes concrete.** Explain what goes wrong, who notices, and what it costs to fix later.
- **Vary the opening.** Lead with the answer, a concrete situation, a surprising result, or a costly mistake, whichever reaches the answer fastest. Do not default to the opening, scope paragraph, or closing line of recent articles.

### Make every instruction specific

For each consequential action, name the actor, the input or signal they inspect, the result they should expect, and what they do if it fails. The migration example shows the level: compare the imported project's customer ID with the approved mapping, and hold the switch if they differ. Prefer numbers with units, named standards, products, settings, thresholds, and observable behavior to adjectives. Cut any paragraph whose removal costs the reader no decision, evidence, instruction, or necessary context.

Revise passages that contain these generic patterns:

- An introduction about how fast technology changes, how important the topic is, or what the article will cover.
- Advice that fits any project standing in for an instruction, such as “communicate clearly,” “test thoroughly,” “monitor performance,” “choose the right partner,” or “it depends on your needs.”
- Unranked lists of tips, or balanced pros and cons that never reach a recommendation.
- Filler and inflated vocabulary, such as “in today's digital landscape,” “it's worth noting,” “when it comes to,” “seamless,” “robust,” “leverage,” and “unlock.”
- A conclusion that restates the article instead of giving the next action.
- Sentences recycled from other Techsouq articles, such as an identical scope paragraph or closing worksheet line.

### Make answers easy to find and cite

- **Use headings that describe the question or decision.** Lead each major section with its answer or action, then develop the reasoning. Choose a paragraph for a definition, an ordered list for a sequence, or a table with descriptive headers for a comparison. Use an FAQ only for real questions the main sections leave unanswered.
- **Read key passages in isolation.** Read the opening answer and each section's key paragraph or table as if you landed there directly. Name the product, workflow, or comparison when a pronoun would be ambiguous. Keep conditions, exceptions, units, timeframes, and permissions beside the claims they qualify. Include the substance of any chart or interactive result in visible text.
- **Answer the follow-ups on the same page.** Cover each decision-changing follow-up from the brief in its own section or passage. Create a separate page only for a distinct reader task. Google warns that creating separate pages for query variations primarily to manipulate rankings or generated responses in Google Search violates its scaled content abuse policy. [Google's AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- **Make Techsouq's contribution reproducible and attributable.** Show how to reach a decision using an original worked example, decision table, test, or template with visible inputs and assumptions. State the original finding or rule in a self-contained passage with its basis and scope, separating what an upstream source establishes from what Techsouq derived or recommends. Name a method only when it is distinct and reusable; do not coin branded frameworks or acronyms for their own sake.
- **Keep evidence beside the claim.** For an external statistic, identify the date and population or denominator and link to the original evidence. Attribute quotes to their actual source and use them only when the exact wording adds value. Use one term for one concept throughout, define acronyms once, and name products, standards, and versions precisely. [Bing's guidance on clarity and supporting evidence](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/)

The opening of a migration article can answer whether matching record counts are enough to approve the switch.

> Approve a business data migration after reconciling expected record IDs, verifying required fields and relationships, and testing a critical workflow under a normal staff role. If an open project points to the wrong customer, hold the switch and recheck the affected records after fixing the mapping, even when the totals match.

The [Techsouq migration checklist](../src/content/blog/business-data-migration-checklist.mdx) develops that rule with an illustrative reconciliation in which all 86 projects arrive and one is assigned to the wrong customer.

## 4. Add the article to the current Astro structure

| Purpose | Location |
| --- | --- |
| Article content | `src/content/blog/<slug>.mdx` |
| Frontmatter schema | `src/content.config.ts` |
| Cover design | `src/modules/blog/covers/<slug>.ts` |
| Cover file, written by `pnpm covers` | `src/assets/blog/<slug>.svg` |
| Social preview PNG, written by `pnpm covers` | `public/images/blog/<slug>.png` |
| Cover kit, layouts, and styles | `src/modules/blog/lib/covers/` |
| Downloadable worksheet or test fixture | `public/downloads/` |
| Reusable interactive or explanatory components | `src/modules/blog/components/` |
| Pure calculation, generation, or validation helpers | `src/modules/blog/utils/` |
| Helper tests | `src/modules/blog/utils/__test__/<name>.test.ts` |
| Collection ordering and reading time | `src/modules/blog/lib/posts.ts` |
| Article layout and contents list | `src/modules/blog/pages/detail/components/blog-post.astro` |
| Shared head metadata | `src/common/components/layout/base-head.astro` |

Use kebab-case filenames and PascalCase component identifiers. `@/` maps to `src/common/`; `@/modules/` maps to `src/modules/`. For example, import a blog tool from `@/modules/blog/components/cost-calculator.astro`, not `@/components/cost-calculator.astro`. Keep `src/pages/` as thin route delegates; a normal new article does not need a new route file.

Use this frontmatter shape, replacing all example values and using the actual publication date:

```yaml
---
title: 'A specific question with a useful answer'
description: 'Explain the reader problem and the practical help this article provides.'
pubDate: 2026-10-19
category: 'Product planning'
heroImage: '../../assets/blog/article-slug.svg'
heroImageAlt: 'Describe the actual graphic and the relationship it illustrates.'
socialImage: '/images/blog/article-slug.png'
---
```

The current categories are `Business systems`, `Product planning`, and `Websites & search`. Reuse an appropriate category; add another only when it represents a meaningful editorial grouping. The schema accepts a string rather than enforcing a fixed category list.

The filename supplies the slug, which becomes `/blog/<slug>/`. Do not add a `slug` field to the frontmatter: the content loader would use it in place of the filename. The schema checks only that `socialImage` starts with `/images/blog/`. Both image paths must use the article's slug: `pnpm covers` writes the two files as described in [section 6](#6-create-graphics-that-explain-something), and `pnpm test` fails when either is missing. An `updatedDate` earlier than `pubDate` fails a build that has a configured origin.

The layout supplies the title as the page's `h1`, the Techsouq byline, dates, cover, reading time, and related articles. Start the MDX body with prose and use `##` for main sections and `###` for subsections. The linked contents list is generated from level-two headings. Do not add another `h1`, a duplicate contents list, or a second page layout.

Write data tables as HTML in the pattern the five most recent articles use: `<table role="table" tabIndex={0} aria-label="…">` with a `scope` attribute on each header cell. The article layout makes a top-level table scroll horizontally when it overflows. The explicit role keeps its table semantics, and the tab stop and label let keyboard users reach and scroll it. Link a downloadable file with `<a href="/downloads/<file>" download>`.

When a component is useful, place its import after the frontmatter and render it next to the relevant explanation. This existing component example is appropriate only for a cost-comparison article:

```mdx
import CostCalculator from '@/modules/blog/components/cost-calculator.astro';

## Compare your options

Explain the inputs, assumptions, and worked example here.

<CostCalculator />

Explain how to use the result in a decision here.
```

Keep each prose paragraph on one source line. Do not manually wrap Markdown to a fixed width. Preserve structural newlines for headings, lists, tables, and code blocks.

**Publishing behavior:** every matching Markdown or MDX file in the collection is built as an article. There is no draft flag or future-date scheduling filter. Keep unfinished drafts outside `src/content/blog/`; adding `draft: true` or a future `pubDate` does not hide them. Posts sort by publication date descending, with the ID breaking ties. The homepage shows the first three, and the article layout currently shows the first two other posts as related reading; it does not choose them by topic. Add contextual links in the article body yourself.

## 5. Build useful interactive tools

Use Astro components, native controls, and small TypeScript scripts. Put reusable business rules in pure helpers under `utils/` so they can be tested independently. Follow the existing tools' structure; do not add a UI framework, backend, account requirement, or data collection merely to support an article.

Render reader-provided values as text, for example with `textContent` or a textarea's `value`, rather than interpolating them into HTML. Keep controls and result updates scoped to their component so multiple tools do not interfere with one another.

For each tool, define:

- **Inputs:** clear labels, units, example values, valid ranges, and whether empty and zero have different meanings. Use `fieldset` and `legend` for related controls.
- **Rules:** explicit formulas or deterministic generation logic. Reject invalid or non-finite numeric values and explain what needs fixing. Do not invent readiness scores, accuracy percentages, delivery estimates, or benchmark thresholds.
- **Outputs:** readable results, meaningful labels, an explanation of their limits, and copy or download controls when readers need to reuse the artifact. Preserve manual edits to a generated brief until the reader explicitly regenerates it.
- **Accessibility:** native keyboard operation, visible focus, associated error messages, and appropriate live announcements for updated results. Do not rely on color alone to communicate a difference or error.
- **Fallbacks:** a complete static explanation, worked example, and useful table or diagram without JavaScript. Hide or clearly explain controls that cannot operate without it. Offer selectable text when clipboard access fails, and announce success only after an operation succeeds.
- **Privacy:** keep reader inputs in page memory. Do not add network submission, local storage, analytics capture of inputs, or sensitive-data requirements. Describe the actual behavior accurately.

Choose a tool that fits the task: a calculator for comparing quantities, a guided brief for making scope explicit, or a planner for checking a set of decisions. Explain the boundary of validation. For example, an entered redirect map can reveal duplicate sources or loops, but cannot establish that a deployed server returns the intended HTTP status.

Write meaningful tests for new or changed logic. Cover normal cases, boundary values, invalid inputs, and regressions that would mislead a reader. Test formula arithmetic and units; test blank and zero values separately; test generation with missing optional answers. For CSV exports, cover commas, quotes, line breaks, and spreadsheet formula interpretation where applicable. Test copy and download behavior in a real browser as well as testing the pure helper. Tests use relative `.ts` imports and Node's built-in runner; see the existing `__test__/` files.

## 6. Create graphics that explain something

Every article has a cover. It appears on the blog index, at the top of the article, on the homepage while the article is among the latest three, and as the social preview. One kit draws every cover so that they match the site and each other. Do not draw a cover SVG by hand, copy an older cover, or make one in a design tool or with an image generator.

### What a cover shows

A cover is one small diagram of the article's worked example or main rule: the sequence, comparison, decision, or quantities the article explains. Take every name, number, and unit on it from the article. A reader who sees only the cover should learn which question the article answers and roughly what the answer looks like, and should not be able to take a conclusion from it that the article does not support.

A cover has up to four parts:

- **Headline.** A plain statement or question about the reader's problem, in sentence case, of about 30 characters or fewer. It is not the article title. End a sentence with a full stop or a question mark. A longer headline wraps onto two lines, and a line break in the text sets where.
- **Subtitle (optional).** One plain sentence that names the example or the scope, such as “Both people open v7. Only one saves it first.”
- **Diagram.** One layout from the table below.
- **Note (optional).** One line at the foot for a qualification the article depends on, such as “Illustrative counts, not a forecast.” State here, or in the subtitle, that an example is fictional or illustrative.

### The visual system

Covers sit on the blue field of the homepage hero, with the Techsouq mark at the top right. The headline is set in the display typeface (Roobert when its files are installed, otherwise Figtree) and everything else in Inter. The kit places the mark, sets the type, and takes every colour from the `@theme` tokens in `src/common/styles/global.css`, so a design never names a colour, a font, or a size.

Each card, row, pill, or bar has a tone. Choose it by meaning:

| Tone | Use it for |
| --- | --- |
| White (the default) | Ordinary steps, cases, and panels. |
| Ink | The one step, case, or result the reader should look at first. Use it at most once on a cover. |
| Saffron | What needs attention: a hold, a warning, a conflict, or the path back after a failed check. Use it for one card or for the labels on a path, not both. |
| Glass | Secondary items drawn straight on the field, such as a denied permission or a background outcome. |

Bars follow the same idea with their own fills: brand blue for the measure, a lighter blue for a second measure, ink for something outside the comparison such as an existing reservation, and saffron for the part that breaks a limit.

Keep to these rules:

- Use no kicker labels, category tags, article or step numbers, small capitals, italics, or decorative shapes.
- Use plain words a business owner would use. Prefer two or three words to a sentence inside a card.
- Do not rely on colour alone. A saffron or ink item also says in words what it is.
- Write only characters the site's fonts can draw: Latin letters, digits, and common punctuation, including `×`, `–`, `—`, curly quotes, `…`, `€`, `↑`, and `↓`. The layouts draw arrows, ticks, and crosses as shapes. The kit rejects other characters, such as `→` or `✓`, with a message naming the text.
- The smallest text is 21 units on the 1200 × 630 canvas, which is about 6 pixels tall on a phone's blog card. Treat details and the note as secondary: the headline and the card titles must make the point without them.
- Charts use the example's real data. Bars share one scale that starts at zero.

### Choose a layout

Each layout is one file in `src/modules/blog/lib/covers/`. Its options are documented in that file, and the designs named here show them in use.

| Layout | Use it for | Options | Designs to read |
| --- | --- | --- | --- |
| `flow` | Three or four steps in order. With `arrows: false`, three cases side by side. | Each step has a `title` and may have a `detail`, a large `figure`, an `icon`, and a `tone`. `back` draws a dotted path to an earlier step. `drops` hang a label under one step. `under` ties one bar to every step. `statement` adds a sentence below. | `software-handover-checklist`, `csv-import-requirements`, `website-lead-tracking-plan`, `multilingual-website-launch-plan` |
| `rows` | Two to four cases that each end in an outcome. | Each row has a `title` and may have a `detail`, an `icon`, a `result` after an arrow, and a `status`. | `user-permissions-matrix`, `stripe-payment-link-project-deposits`, `website-performance-budget` |
| `compare` | Two results of the same test, or two versions of the same list. | Each panel has a `heading` and short `lines`. A line can be `quiet` or carry a `flag`. `arrow` shows that one panel produces the other. | `google-forms-iframe-conversion-tracking`, `shopify-engraving-order-export` |
| `branch` | One starting point that leads to three or four outcomes. | `start` and `options`, each with a `title` and a `detail`. | `website-redesign-seo-checklist` |
| `bars` | Quantities on a shared scale: totals, a limit, or a timeline. | Each row has `segments` and may have a `total`. `legend` names the fills, `marker` draws a limit across the bars, and `ticks` name points on a timeline, where a `gap` segment starts a bar late. | `custom-software-vs-off-the-shelf-cost`, `appsheet-user-pass-budget`, `online-booking-availability-requirements` |

If no layout fits, look first for a simpler way to show the idea. Add a layout only when an article's main idea cannot be shown with these. Build it in its own file from the kit's `slab`, `route`, `pill`, `badge`, and `text` helpers, use the classes already in `cover.css`, and add a row to this table.

### Write the design

Save the design as `src/modules/blog/covers/<slug>.ts`, using the article's filename. The site finds it by that name. This is the complete design for the handover checklist:

```ts
import { flow } from '../lib/covers/flow.ts';
import { cover } from '../lib/covers/frame.ts';

export default cover({
  title: 'Prove the handover.',
  subtitle: 'Can your next developer ship a working change?',
  note: 'Accept after the agreed checks pass.',

  body: flow({
    steps: [
      { title: 'Control', detail: 'Business accounts' },
      { title: 'Build', detail: 'Next maintainer', tone: 'ink' },
      { title: 'Verify', detail: 'A working change' },
    ],
    back: { from: 2, to: 0, text: 'Gaps? Close them and repeat.' },
  }),
});
```

The kit sets each piece of text at the largest size that fits and shrinks it only as far as stays readable. When text still does not fit, the command stops with a message that names the text. Shorten the wording, or leave out the note or a detail; do not look for a way to make the type smaller.

### Draw and check the cover

```sh
pnpm covers article-slug
```

The command writes `src/assets/blog/article-slug.svg` and `public/images/blog/article-slug.png`, which are the files the frontmatter names. It opens the cover in a headless browser to confirm that every piece of text fits as measured, then captures the 1200 × 630 social image there, because only a browser draws the site's fonts. It needs Chrome, Chromium, Edge, or Brave; set `CHROME_PATH` if the browser is somewhere unusual. Without a browser it writes the cover file, reports that the social image was not drawn, and exits with an error. Do not make the PNG another way: Sharp and other converters replace the site's fonts with a fallback.

The site draws each cover into the page from its design, so covers follow the page's fonts and theme tokens. The SVG file is a copy for the frontmatter schema and for quick previews, and the PNG is the social image. No page links to the SVG. It carries the colours and layout but not the fonts, because Roobert is licensed and must not be committed, so a preview opened outside the site can use fallback fonts and set text at slightly different widths. Check type and fit in the PNG or on the site. Never edit either by hand. `pnpm test` fails when an article has no design, when a cover file no longer matches its design, or when a social image is missing or the wrong size.

Run `pnpm covers` with no slug to redraw every cover after changing the kit, `cover.css`, or a theme token the covers use. Run `pnpm covers --metrics` after the fonts change, for example when the Roobert files are added: it measures the fonts again and redraws every cover, and reports any text that no longer fits so that it can be shortened.

Write `heroImageAlt` as one or two sentences that state what the cover shows, with the same names and numbers. Screen readers announce it in place of the drawing, and it also describes the social image. Do not write a string of keywords.

Then inspect the result. Open the blog index and the article at desktop and phone widths, and open the PNG. Confirm that the headline and card titles read easily at blog-card size, that nothing is crowded or cut off, and that every fact matches the article and the alt text.

### Video explainers

Create, render and embed an explainer video for every new blog post before publication. Follow the [video authoring guide](blog-explainers.md#design-the-scene-around-the-question). Design each scene around what the reader needs to see. Create an article-specific animation whenever the existing layouts would obscure the explanation. Keep the cover for article cards and social previews, and make the full answer available in the text.

### Other graphics in an article

Add a diagram inside an article only when it explains something the prose, a table, or the cover does not. Build it as an inline SVG in a component under `src/modules/blog/components/`, styled with the site's theme tokens and typefaces, never with copied hex codes. Show responsibilities, decision branches, units, or relationships, and include the failure or request-changes path when it matters. Give the diagram an accessible name or equivalent adjacent text, keep its meaning available without JavaScript, and do not make small embedded text the reader's only source of a conclusion. Follow the same rules as the covers: plain labels, no kickers or numbering, and honest scales.

Use generated or licensed raster imagery only when it adds something a diagram cannot, and verify its rights and visual accuracy. Never present a generated image as evidence of a real client, interface, or result. Reuse the supplied brand assets when a logo is needed.

The cover design and both generated files are part of the article's changes. Keep temporary screenshots and build artifacts out of source commits.

## 7. Use the SEO foundations for answer discovery

Write a distinct, descriptive title and description that match the visible article. Use the reader's wording for the question, and avoid exaggerated or shocking titles. Choose a durable slug and use trailing-slash internal article links, such as `/blog/customer-portal-mvp-scope/`. Link naturally to relevant articles and existing service anchors such as `/#services`. The layout already includes a service link; avoid repeating a sales pitch after every section.

When an existing article raises a question the new article answers, add a contextual link from the existing article as part of the publication. A link-only edit is not a substantive revision and does not change `updatedDate`.

The shared head and article layout generate canonical URLs, social tags, article dates, `BlogPosting` data, and breadcrumbs from the visible content and frontmatter. Do not duplicate these in MDX or add unsupported ratings, FAQs, credentials, or author claims. The author is Techsouq. Use `updatedDate` only for a substantive revision, not to make an unchanged article look fresh.

The sitemap reads publication and revision dates from each rendered article's `BlogPosting` data. Its `<lastmod>` is the latest of `pubDate`, `updatedDate` when present, and the recorded shared metadata correction in `src/modules/blog/utils/article-lastmod.ts`. New posts and substantive revisions get their own dates automatically. Do not advance the shared date for a new post, routine rebuild, typo, or styling change; change it only for a significant change affecting existing article pages and document why. The homepage and blog listing intentionally omit `<lastmod>`. The sitemap index also records the latest modification date among its article entries.

The production origin is controlled by `SITE_URL` in `astro.config.mjs`. An unset variable currently defaults to `https://www.techsouqhq.com`, matching the hosting redirect destination. Keep production overrides aligned with that destination. An explicit empty value disables absolute canonical and social-image URLs, sitemap generation, and the robots sitemap reference. An empty value does not make a public preview private or add `noindex`. Configuration reads the process environment, so use the shell or hosting build settings rather than assuming a `.env` entry is loaded here.

```sh
SITE_URL=https://www.techsouqhq.com pnpm build
```

Use an absolute HTTP(S) origin without credentials, a path, a query, or a fragment. Local builds must not invent a production domain. For intentional local-only metadata verification:

```sh
SITE_URL='' pnpm build
```

With a configured origin, verify the new article appears in the generated sitemap referenced by `/sitemap-index.xml`, and that `/robots.txt` references that sitemap index. Do not hardcode an expected article count. See [Production URLs and search indexing](../README.md#production-urls-and-search-indexing) for deployment and Search Console checks.

### Verify eligibility for answer engines

- **Google Search.** A page can appear as a supporting link in AI Overviews and AI Mode only when it is indexed and eligible for a search snippet, and its site is included in Search generative AI features in Search Console. Inclusion is the default, but a property can inherit an exclusion from its parent property. Verify that the production page returns HTTP 200, Googlebot can crawl it, the HTML and response headers contain no unintended `noindex`, `nosnippet`, or `max-snippet` directive, and no `data-nosnippet` attribute wraps a passage meant to be quoted. Check the index status and the effective Search generative AI control when property access is available; otherwise record them as unknown. Google selects featured snippets automatically. [Google's AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Google's generative AI controls](https://developers.google.com/search/docs/fundamentals/gen-ai-controls), [Search generative AI control](https://support.google.com/webmasters/answer/16908024), [Featured snippets](https://developers.google.com/search/docs/appearance/featured-snippets)
- **ChatGPT Search, Bing, and Perplexity.** Check that production robots rules and any hosting or firewall controls allow the intended search crawlers to fetch the public article. Use `OAI-SearchBot` for ChatGPT Search, `bingbot` for Bing, and `PerplexityBot` for Perplexity. OpenAI configures `GPTBot` training access independently. If access is uncertain, record what you verified and use provider-verified crawl logs or diagnostics when available. Report public HTTP and directive checks, provider-verified crawl access or settings, and actual indexing or citations separately. A successful request that only uses a crawler's user-agent string does not prove the crawler has access; record anything you could not verify as unknown. [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots), [Bing's crawler documentation](https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0), [Perplexity crawler documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)

Check applicable publishing preferences separately from crawl access when investigating missing visibility. For Bing, whether a crawled page can inform generated answers is a page-level preference, and the default is to allow. Microsoft says it will honor new `ai-grounding` directives from 1 February 2027 as it recrawls pages and will stop reading the older `noarchive` and `nocache` values for this purpose after 1 March 2027. During the transition, check for both and for any temporary grounding preference set in Bing Webmaster Tools, and record a setting you cannot inspect as unknown. Report unintended restrictions and identify the setting that governs them. Change a preference only with the owner's authorization. [Microsoft's training and grounding controls](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/)

Keep the existing static MDX, `BlogPosting`, and breadcrumb markup. Skip special AI files such as `llms.txt`, extra schema, and fixed passage lengths as article requirements. Google ignores `llms.txt` in Search and has retired FAQ rich results. Keep useful questions and answers as ordinary visible content. [Google's AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Google Search documentation updates](https://developers.google.com/search/updates)

Research checked 2 December 2026. The 2024 KDD GEO paper found that sourced additions could improve its visibility metrics in controlled experiments, including a Perplexity test with supplied documents. An October 2026 preprint found that how closely pages addressed the query was associated with citations within sites in its sample, while FAQ blocks and structured data had no consistent within-site effect. Use these findings to prioritize relevant evidence and clear answers. Citation selection remains platform- and query-dependent. [KDD GEO study](https://arxiv.org/html/2311.09735v3), [What Drives AI Citations?](https://arxiv.org/abs/2610.15033)

## 8. Review and validate before delivery

### Editorial gate

Run this gate on the complete draft before implementation polish. The author does not score their own article, and an author role-playing a second reviewer does not count.

1. **Confirm a reviewer before drafting.** Use a human who did not write the draft, or a separate agent session started fresh with only the reviewer materials below, such as a new subagent or a separate CLI run. If neither is available, do not publish; report `blocked: independent review unavailable`.
2. **Review in two stages.** First give the reviewer the three AEO question texts, the complete draft, and any reader-facing artifact or prototype. Withhold the brief, research notes, and expected answers. Ask the reviewer to:
   - identify the buyer, the project decision, and the work it affects from the title, opening, and main example, ignoring promotional copy and service links;
   - state the article's answer, recommendation, and original contribution in one sentence each;
   - record the action and qualification they recover for each AEO question and point to the supporting passage;
   - name the first paragraph worth keeping and any passage a reader would not miss;
   - flag generic passages, unsupported claims, and unnecessary hedges.

   Once the reviewer records those responses, compare them with the brief and record any material mismatch. Then give the reviewer the comparators from step 3 of [Research before writing](#1-research-before-writing), the evidence for consequential claims, and the locations of the declared GEO targets. Ask the reviewer to reconstruct each target from its visible passage and evidence, verify the consequential evidence, exercise the artifact or next step without the author's notes, and identify the strongest reason to choose a cheaper or simpler option and the case most likely to make the recommendation fail. Resolve material mismatches before passing the gate.

   **Verify [service fit](#service-fit) separately from the score.** In the second stage, give the reviewer the [current service descriptions](../src/modules/marketing/content/services.ts). Ask them to match the decision they identified to a service and cite the passage that helps the buyer make it. If the project decision is incidental or missing, the draft fails even with a score of 10/10. Return to the [topic gate](#topic-gate) if the question changes.

3. **The reviewer scores each criterion from 0 to 2,** citing the passage, source, or result behind each score. A 0 is absent or misleading, a 1 is present but incomplete, and a 2 is demonstrated by an exact passage, verified result, or usable output. For any score below 2, the reviewer names the correction that would raise it.

   | Criterion | What earns a 2 |
   | --- | --- |
   | Original contribution | The article resolves a decision the strongest competing answer leaves open, using evidence or an artifact that answer lacks. |
   | Decision usefulness | A reader can act now: the recommendation, the condition that changes it, and the next step are clear. |
   | Evidence | Every material claim is cited, observed, or derived in the article; assumptions are labelled; numbers reconcile. |
   | Specificity | Instructions name the actor, input, expected result, and failure action; no generic patterns remain. |
   | Fidelity to the question | The article answers the question the reader asked, at the scope its title and opening promise. |

4. **Require a passing service fit check, at least 9 of 10 overall, and a 2 for both original contribution and evidence.** Every element of the [quality bar](#the-quality-bar) and the [AEO and GEO checks](#aeo-and-geo-checks) must also pass. A tolerated 1 must be a polish issue that leaves the promised decision, its qualification, and the reader's ability to act intact. An unsupported material claim, a fabricated or implied experience, or an example that disagrees with its tool, table, or graphic blocks release regardless of score.
5. **Revise and review again.** Re-review any material change to the recommendation, qualifications, evidence, worked example, or artifact output before release. If any required part of the gate still fails after two revisions, reject the candidate, count it toward the run's candidate limit, and narrow the question or choose another topic. Record the scores, the reviewer's main objections, and what changed in the run report.

### AEO and GEO checks

- **Answer recovery (AEO).** Using only the visible article, the reviewer recovers the expected action and qualification for the primary question, the buyer's nontechnical phrasing from the brief, and the scenario with a decision-changing fact, and points to the passage for each. For the migration article, “All 86 projects arrived. Can we switch?” and “Everything copied across. Is the new system ready to use?” should both recover “not on counts alone: verify identities, relationships, and a critical workflow.” “All 86 arrived, but one points to the wrong customer. Can we switch?” should recover “hold, correct the mapping, and recheck.” Confirm that the title, description, and opening agree with those answers.
- **Citation target (GEO).** The reviewer reconstructs each declared citation target from its visible passage and evidence, including its scope and what Techsouq added beyond the upstream source. If the upstream documentation alone supports the whole answer, strengthen the contribution or tighten the question.

These are editorial tests of whether people and retrieval systems can find and correctly reuse the answer. They have no established ranking effect. An observed AI citation is not required to pass, and a single live AI response is too variable to serve as a release gate. [Study of citation variability across answer engines](https://arxiv.org/abs/2603.08924)

### Repository checks

For an article implementation, run `pnpm covers <slug>` after the last change to the cover design, then run the repository checks from the root:

```sh
pnpm build
pnpm lint
pnpm format:check
pnpm test
```

Use the Node version range in `package.json`. Format the files you changed with Prettier as needed rather than rewriting unrelated files. Start local previews with `pnpm exec astro dev --background`; manage them with the `status`, `logs`, and `stop` subcommands documented in the README.

Apply feature-specific checks only where the feature exists. Record checks for absent features as `not applicable`.

### Content and evidence

- [ ] The editorial gate, answer-recovery check, and citation-target check passed, and their results are recorded.
- [ ] The five-article comparison from [Vary the collection](#vary-the-collection) is recorded, and any reused form has a recorded reason.
- [ ] The opening gives the direct answer with its main qualification. Descriptive headings lead to the relevant follow-up answers, and each key passage or table still makes sense when read on its own.
- [ ] Consequential external claims have applicable primary evidence beside them, original evidence shows its method and result or a reproducible derivation, and assumptions are labelled separately. Volatile claims and the sources-checked date reflect actual research.
- [ ] Each test result carries the scope of what was exercised, and replay material is kept for results the recommendation depends on. Each cited source was opened and supports its claim, any fragment in its link resolves, and the closing source list names every cited document.
- [ ] Fictional scenarios, sample amounts, assumptions, and exclusions are explicit. No fabricated client results, quotes, search volumes, or ranking promises appear.
- [ ] Prose, tables, formulas, diagrams, presets, and generated output agree. An independent calculation confirms worked numeric examples.
- [ ] The next step is useful, internal links are relevant, and the service connection is restrained.

### Rendering and behavior

- [ ] Inspect the article and blog index on desktop and mobile. Check the homepage preview if the article appears among the latest three.
- [ ] The cover comes from `src/modules/blog/covers/<slug>.ts` and was drawn with `pnpm covers`. Its headline and card titles read easily on a phone's blog card, its facts match the article and `heroImageAlt`, and the social PNG shows the same drawing.
- [ ] Confirm the explainer is embedded and [review playback](blog-explainers.md#review-the-exported-article) on desktop and mobile with sound on and off. Browser emulation is sufficient for the mobile check. Verify chapter jumps, captions and the worked result against the article.
- [ ] Check headings, contents links, readable tables, and diagrams. Confirm there is no unintended page-wide horizontal overflow. At a narrow viewport, tab to any table that overflows and scroll to its last column.
- [ ] Use the tool with a keyboard. Check focus, labels, errors, announcements, reset or preset behavior, and editing without unexpected data loss.
- [ ] Exercise normal, empty, zero, invalid, and boundary inputs as applicable. Verify copy and download contents, filenames, escaping, and failure behavior.
- [ ] Reload with JavaScript disabled and confirm the article, worked example, formulas, and explanatory graphics remain useful.

### Generated output and publication

- [ ] Inspect `dist/blog/<slug>/index.html`. Confirm the opening answer, key passages, qualifications, and source links are present in the static article HTML. Check that the title, description, and structured data agree with the visible article.
- [ ] Verify internal URLs and fragments, image paths, descriptive alt text, canonical origin, social-image dimensions, and publication dates. Each visible date must show the same calendar day as its `<time datetime>` value and as `datePublished` or `dateModified`; visible dates are formatted in the build machine's time zone, so a build west of UTC can show the previous day. Confirm the article is included in the configured-domain sitemap with the expected `<lastmod>`; unchanged articles must retain their dates on a rebuild.
- [ ] If changing shared metadata or site configuration, also verify an empty `SITE_URL` and a different valid test origin. Restore a production-configured build before preparing production output.
- [ ] Review the diff for unintended changes, generated output, temporary screenshots, credentials, and unfinished drafts. Report checks actually performed and any remaining limitations.
- [ ] Follow the current task's instructions for committing, pushing, or deploying. Completing an article does not itself authorize publishing it externally.

After an authorized deployment, verify the live article and social image, production canonical, sitemap, and [answer-engine crawl and snippet eligibility](#verify-eligibility-for-answer-engines). Record the AEO and GEO checks performed and flag anything that could only be verified after indexing or with additional access. If the live article is missing or materially wrong, do not submit the sitemap. Report the failure with the release SHA and the evidence, and correct or roll back only within the task's authorization.

### Notify Google after production publication

For each authorized article publication or substantive revision, submit the production sitemap through the [Search Console Sitemaps API](https://developers.google.com/webmaster-tools/v1/sitemaps/submit) after the production deployment is verified. This is the supported discovery request for ordinary blog articles; describe the result as a sitemap submission, not confirmed reindexing. [Google's guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap#submit) explains that submission is a hint and does not guarantee crawling or indexing.

**Authentication setup:** enable the Search Console API in a Google Cloud project and configure an authorized identity with access to the site's verified Search Console property. Requests require an OAuth 2.0 access token with the `https://www.googleapis.com/auth/webmasters` scope; a normal API key alone cannot authorize submission. Configure unattended token renewal once using the supported credential flow, such as OAuth refresh credentials. Keep credentials in the execution environment's secret storage, never in the repository, generated site, task prompt, or logs. See [Google's authorization requirements](https://developers.google.com/webmaster-tools/v1/how-tos/authorizing).

1. Confirm that the pushed commit's production Vercel deployment succeeded, along with any checks the hosting project requires. Tie the deployment to the exact commit SHA. As of 2 December 2026 the repository defines no CI workflow or production-branch setting of its own, so establish which deployment is production from the hosting project. A successful build or push alone is insufficient; do not submit for a preview, failed or unverified deployment, documentation-only change, or unchanged rebuild.
2. Verify the production article returns HTTP 200, has the intended canonical URL, and permits indexing. Check its social image and blog listing entry, then confirm the live sitemap contains the article with the expected `<lastmod>`. Verify `https://www.techsouqhq.com/sitemap-index.xml` and its referenced sitemap are accessible.
3. Using existing authorized credentials, submit `https://www.techsouqhq.com/sitemap-index.xml` with the API's `PUT /webmasters/v3/sites/{siteUrl}/sitemaps/{feedpath}` method, URL-encoding both path parameters and sending no request body. Use the existing verified property: `sc-domain:techsouqhq.com` if that Domain property is configured, or `https://www.techsouqhq.com/` for the matching URL-prefix property. Do not assume a property exists or use an unrelated property.
4. Record the publication SHA, sitemap URL, property, submission time, and actual API result in the run report. Submit once per verified publication; consult the run's existing record before repeating a successful submission. If the earlier outcome is unknown, verify the production release again and then submit. Use bounded retries with backoff for transient failures. A successful API response has an empty body and confirms submission only. The [URL Inspection API](https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect) can read index status; it cannot request indexing.
5. If credentials, property access, or submission are unavailable, report the exact blocker and mark Google notification as skipped or failed separately from the verified publication. Preserve the published article and report any required credential setup; do not claim reindexing or roll back a successful publication because notification failed.

Do not use the [retired sitemap ping endpoint](https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping) or Google's [Indexing API](https://developers.google.com/search/apis/indexing-api/v3/quickstart), which is restricted to eligible job-posting and livestream pages. The existing public sitemap and `robots.txt` discovery remain available without Google credentials.

### Run report

End every run with one report, whatever the outcome. Include it in the final response, and save it with the working notes when the task names a location for them. Cover each item below, or say why it does not apply:

- **Outcome:** what was published or prepared, or `skipped: editorial gate` or `blocked` as defined in [the quality bar](#the-quality-bar). List the candidates considered and what happened to each, with the reason for any rejection.
- **Location:** the article URL, or where a draft was saved, or that none was saved.
- **Service fit.** Name the buyer, the primary service, the project decision, and the reviewer's verdict with its supporting passage.
- **Contribution:** the decision the article resolves, its original contribution, and whether that is cited, observed, or derived. For a test, say what was exercised and where its fixture and output are kept.
- **Collection:** the form, the buying stage, and the five-article comparison, with the reason for any reused form.
- **Review:** who or what reviewed the draft, the gate scores, the reviewer's main objections, and what changed.
- **Checks:** the checks performed, the checks that did not apply, and anything left unverified or unknown.
- **Release:** the commit SHA, the production deployment, and the live verification result, each reported separately.
- **Google notification:** the sitemap URL, property, submission time, and API result, or why submission was skipped or failed.

## 9. Maintain existing articles

Recheck sources when a product, policy, or technical behavior changes. When a run checks a product rule or source that an existing article also relies on, compare that article's claim with what the source now says and note any difference in the run report. For a substantive revision, update `updatedDate`, explain changed assumptions where readers need that context, and synchronize examples, tool rules, tests, and graphics. When a revision changes a fact the cover shows, update the design and `heroImageAlt` and run `pnpm covers <slug>`. Redrawing a cover without changing what it says is not a substantive revision. Keep the original `pubDate`.

Preserve stable URLs. Renaming or removing a published article requires an explicit URL and redirect decision; changing its filename does not create a redirect automatically. Review contextual links when a new article is added, since the automatic related-post selection is chronological rather than editorial.

### Review answer visibility

- Use Search Console URL Inspection to diagnose indexing and the standard Performance report to monitor search clicks and impressions. When data is available, use the dedicated report for page-level impressions, clicks, and click-through rate in AI Overviews and AI Mode, and the Insights report for AI query groups and impression share. A low impression share on a topic Techsouq covers suggests a candidate, which must still pass the topic gate. [Generative AI performance report](https://support.google.com/webmasters/answer/16984139), [Measuring visibility in Google's AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide#measure-visibility-in-generative-ai-features-with-search-console)
- Review cited URLs and their grounding queries in Bing Webmaster Tools when available. Track identifiable ChatGPT and other answer-engine referral visits and relevant business outcomes in existing analytics, if available. Treat impressions, citations, and visits as distinct measures. Record unavailable data as unavailable. Google adds `googsrc=ai-uk` to organic links that UK users follow from its generative AI features, so a count of that parameter covers UK visits only. [Bing AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/), [Identifying Google Search traffic](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic)
- When investigating an article, rerun the brief's main question and relevant follow-ups across comparable dates and settings. Capture each query in at least two separate fresh sessions on each occasion, because a single capture cannot separate run-to-run variation from a change over time. Record the platform, query, locale, date, number of captures, cited URL, whether the answer used the article's original contribution, and whether it preserved the article's qualifications. Treat individual responses as observations. Use recurring gaps or misreadings to guide substantive improvements after checking eligibility and sources. [Study of citation variability across answer engines](https://arxiv.org/abs/2603.08924), [November 2026 preprint on measuring AI search visibility](https://arxiv.org/abs/2611.36697)
- If a Google generative answer materially misrepresents an article, record the query, date, answer, and relevant passage. Correct the page only under the task's authorization for substantive revisions, and send feedback to Google only when the task explicitly authorizes it. [Attribution and factuality in Search generative AI features](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality)

## Reusable request for future generation

Copy this request and replace the bracketed fields. The guide holds the rules; keep the request short so the two cannot drift apart.

```text
Create [number] Techsouq blog article(s) about [topic or reader problem] for founders and business owners in the global English-speaking market.

Read AGENTS.md, README.md, and docs/blog-generation-guide.md first. Follow the guide's run order, quality bar, and applicable validation checklists.

Practitioner notes Techsouq can verify: [notes, or none].
Substantive revisions to existing articles: [authorized, or not authorized].
Topic constraints or exclusions: [details, or none].
Independent reviewer: [a named person, or a fresh agent session the run can start].
Working notes and run report location: [path, or final response only].
Sign-ups, trials, or tests against live accounts: [explicit scope, or not authorized].
Commit, push, and deployment authorization: [explicit scope].

End with the guide's run report.
```
