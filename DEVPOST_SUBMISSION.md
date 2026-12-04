# FormBridge Devpost submission

## Elevator pitch

FormBridge turns dense paper school and benefit forms into a bilingual, plain-language guided review that families can complete offline and print with a separate signing summary. It keeps household answers in the browser and treats legal uncertainty as a boundary, not a copywriting detail.

## Links

- Live demo: <https://aariv.xyz/formbridge/>
- Repository: <https://github.com/draarivpatel-ui/formbridge>

## 60-second judge demo script

**0 to 10 seconds - Judge proof.** Open the live demo and click **Run 30s Judge Demo** above the fold. The real engine loads the fictional bilingual school form, grades the original and plain questions in English and Spanish, prefills the synthetic household profile, confirms the review queue, and returns a live **Proof passed** verdict with 14 of 14 answers confirmed.

**10 to 17 seconds - Form step.** Point to **Definition health** and the **Reading-level audit**, then mention that **Choose JSON file** and **Reload sample** use the same validated definition path.

**17 to 25 seconds - Household step.** Click the **Household** step. The fictional profile is local only. Show **Use fictional example**, **Export profile JSON**, **Replace from JSON**, and the profile coverage count. Nothing is sent to a server.

**25 to 35 seconds - Fill step.** Click **Fill the form from this profile**. Fourteen answers appear, including Nadia Example and the 2011-04-18 birth date. Change **Student date of birth** briefly to `2026-02-30` to show the specific inline calendar-date message, restore `2011-04-18`, then click **Start guided review**.

**35 to 48 seconds - Review step.** Each card shows the original form wording, the plain-language question, why the question is asked, help text, and the editable answer. Click **Confirm and continue** through several answers, use **Go to first unchecked answer**, and press **Español** on one card to show that labels, help, validation, review copy, and print text switch to Spanish. Press **English** to return.

**48 to 56 seconds - Print step.** Finish the confirmation queue with **Confirm and continue**, then click **Prepare print copy**. The print preview shows the clean filled copy plus the separate **What you are signing** page. Point out **Download print JSON** and **Print**.

**56 to 60 seconds - Close.** Point to the offline status pill and **Local only. Nothing is sent to a server.** FormBridge is a preparation aid, not legal advice and not an eligibility decision.

## Inspiration

Paper forms still control access to school enrollment, benefits, and household services. The hardest part is often not knowing the answer; it is decoding what the form is asking, why it is asked, and what the signature means. FormBridge asks whether a small offline tool can carry plain-language help with the form instead of making families search for separate instructions.

## What it does

FormBridge loads a JSON form definition containing original wording, plain-language rewrites, bilingual labels, validation rules, and signing-summary items. It fills supported answers from a saved household profile, validates one answer at a time, and guides the user through review in English or Spanish.

The print flow produces a clean filled copy and a separate page that pairs formal signing statements with plain-language explanations. The bundled school enrollment form and household profile are fictional demonstration material and are clearly labeled that way.

## How we built it

The app is a dependency-free static web application built with HTML, CSS, browser JavaScript modules, and a service worker. A shared deterministic form engine handles schema validation, six field types, bilingual messages, profile mapping, guided review state, reading-level grading, and print payload generation.

Node 22 runs the local server and test harness. The repository includes deterministic `node --test` coverage plus a headless Chrome browser check. The profile is stored only in browser local storage, and the service worker makes the static app available offline after the first successful visit.

## Challenges

The central challenge was avoiding false certainty. A readability score can flag difficult wording, but it cannot certify understanding or legal meaning. A typed demonstration signature can explain a workflow, but a real office may require a handwritten signature. The interface names those limits instead of hiding them.

The print experience was another challenge. A good screen review is not automatically a good paper document, so the print payload has its own layout and a separate signing-summary page.

## Accomplishments

- Built a working offline-capable bilingual prototype with no backend and no package dependencies.
- Added an above-the-fold **Run 30s Judge Demo** button that exercises the real loader, reading grader, profile prefill, and review confirmation path in one click.
- Implemented text, date, currency, yes/no, select, and signature fields with deterministic validation.
- Kept the original question, plain rewrite, reason, help text, and editable answer together during review.
- Added reading-level flags while exposing the heuristic's limits.
- Produced a clean filled print copy and a separate signing-summary page.
- Verified the engine with deterministic tests and the real browser flow with headless Chrome.
- Kept the sample fictional and avoided invented agency partnerships, pilot results, or eligibility claims.

## What we learned

Plain language is product infrastructure. It has to be part of the data model, validation flow, bilingual interface, and print output from the beginning. Offline support also needs honest copy: the first visit must happen online, and a cleared browser cache removes the offline copy.

## What's next

- A visual form-definition editor for schools and community organizations.
- Repeating household-member groups and document checklists.
- Human-reviewed translation workflows.
- Stronger local encryption choices for exported household profiles.
- Accessibility testing with screen-reader users and families completing real paper forms.
- A public library of openly licensed, clearly fictional example definitions.

## Demo media honesty

The repository commits `video/narration.txt` and `video/steps.json` as source material for producing a demo recording. Rendered `.mp4` and `.wav` files are intentionally git-ignored, so this submission does not claim a committed rendered video asset.

## AI assistance disclosure

AI coding assistants were used during development. The author reviewed the implementation, sample data, tests, and submission copy. The app does not use AI at runtime: reading-level flags are deterministic heuristics, and plain-language rewrites are supplied by the form author rather than generated live.

## Local verification

Exact test command declared in `package.json`:

```sh
npm test
```

Optional browser verification command also declared in `package.json`:

```sh
npm run test:browser
```
