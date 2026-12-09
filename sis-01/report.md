# SIS #01 — Software Engineering Fundamentals, With an AI in the Loop

<!--
  This is the only file you write your report in. README.md tells you what goes where.

  Rules the checker relies on:
  - Do not delete, rename or renumber the ## headings, the ### headings, or the **Label:** words.
  - Replace every template marker. None may be left when you submit.
  - Comments like this one are ignored by the word counter. Delete them or leave them.
-->

**Topic:** 1.3

<!-- Exactly one of 1.1 … 1.10, e.g.  **Topic:** 1.4  -->

---

## 1. Scenario

<!-- 100–150 words, labels included. One small scenario, used in every prompt and in your
     whole answer. Anything fictional is labelled in Assumptions. -->

**Question:** How can software engineering methods reduce the total cost of a small system over its whole life, and is fast (AI-assisted) code generation always cheaper?

**Users:** KBTU undergraduate students who want to know their current course grade, and the course coordinator who enters the grading rules.

**Problem:** Students calculate their weighted course grade by hand from attestation and exam scores, make mistakes, and misjudge how much they need on the final exam.

**Constraints:** (1) two student developers, one semester, no budget; (2) the grading rules (weights, pass thresholds, courses) can change every academic year.

**Risk:** a calculation error tells a student they are safe when they are not, so they under-prepare and fail the course.

**Assumptions:** the "MarkCheck" web app is fictional; the two-developer team is fictional; the weighting 30% attestation 1, 30% attestation 2, 40% final exam is an assumed example, not an official KBTU rule.

## 2. Analysis

<!-- 350–400 words. Your answer to the question, the trade-offs, and how it applies to your
     scenario. Explain at least two engineering decisions and why they fit the scenario. -->

Engineering methods reduce MarkCheck's total cost mainly by making the later, longer phase cheaper, not by making the first version faster. Two costs must be kept apart: the developers' time (constraint 1: two students, one semester, no budget) and the harm to users, where a false "you are safe" result can mean a failed course. Fast, unchecked code looks cheaper only if the second cost is ignored.

For custom software, Sommerville reports that maintenance usually costs more than development (verification row 1). MarkCheck will change every academic year (constraint 2), and change costs money because finished work has to be redone (verification row 2). I assume a three-year life (fictional) and a one-page handover note, because the two developers will move on.

**Decision 1 — one validated rules file.** All weights and pass thresholds live in one versioned file, read by one calculation function. A rule change means editing that file, visible in Git history. I rejected a coordinator editing screen: it needs a server, login and a database that one semester cannot pay for, and a typo there could itself produce the dangerous false result. The file is checked on load: weights must add up to 100% and thresholds must be in range, otherwise the app refuses to calculate. Trade-off: the coordinator depends on a developer for each yearly update.

**Decision 2 — tests aimed at the risk, with answers from the coordinator.** Tests cover worked examples, scores exactly at the pass threshold, rounding, missing scores and wrong scales (a score out of 30 typed as a percentage). The expected answers come from the coordinator, so a developer's misreading of a rule is not copied into the tests. Running tests is cheap; writing them and updating each year's expected values is not, so that time is planned. Trade-off: fewer features in the first semester.

**Decision 3 — no stored data.** Everything is calculated in the browser and no grades are saved, which removes hosting, security and personal-data costs. The "minimum final score needed" is shown as "at least X", rounded upward, with the rules version.

Is AI code generation always cheaper? No. It can shorten the writing of interface boilerplate, but it does not shorten reading, testing and maintaining the code, where most of a custom system's cost lies. If the same AI writes the code and its tests, both can share one wrong reading of a rule.

## 3. Review

<!-- 250–300 words. What Prompt B's critique said and what you did with it; your two source
     checks and your two substantive revisions, each with a reason. Point at the rows of the
     tables in section 9 ("verification row 2", "change-log row 1"). -->

Prompt B (exchange B2) raised fifteen points. I accepted ten (1, 2, 3, 4, 6, 7, 8, 10, 13, 15), qualified four and rejected one. The decisions were proposed by the assistant and accepted by me without change; AI_USAGE.md says so.

The qualified points: the lifetime is unknown, so I assume three years instead of claiming one (5); re-running tests is cheap but maintaining them is not (9); AI does save time on boilerplate (11); a coordinator spreadsheet is a fair alternative, but it checks neither inputs nor rules, so MarkCheck stays, kept small (12). I rejected point 14 on substance: it said my five ideas were not visible, but they were in Prompt A; the reviewer only saw the draft.

Source checks. Row 1: the draft said maintenance is "a large share" of cost; Sommerville ch. 9 says maintenance usually exceeds development, but only for custom systems — qualified. Row 2: the draft said separating rules from code makes updates cheaper; Sommerville 2.3 supports only that change causes rework, so the design benefit is labelled as my reasoning — qualified. I removed every cost multiplier (point 15) because no source I checked gives one.

Revisions. Change-log row 1: the coordinator "settings table" became one validated rules file, because of constraint 1 and the typo risk. Row 2: "tests re-run at almost no cost" became a planned cost, with expected answers from the coordinator. Row 3: "much of the cost comes after release" is now limited to custom software, with an assumed lifetime.

Known fail W6: my reflection is my own answers translated, and I did not pad it to 150 words.

## 4. Conclusion

<!-- 100–150 words. Your recommendation for the scenario and its main limitation. -->

I recommend building MarkCheck small: one validated rules file, test cases whose answers come from the coordinator, and calculation in the browser with no stored grades. Time saved on features goes into tests and the handover note. This answers the question: engineering methods lower the total cost by making the yearly rule changes cheap and by preventing the false "you are safe" result, and AI-generated code is not automatically cheaper, because review, testing and maintenance remain.

The main limitation is evidence. Sommerville supports only that maintenance dominates the cost of custom systems and that change causes rework; the claim that the rules file pays off is my reasoning, with no real numbers. The real KBTU grading rules were not checked, so the 30/30/40 weighting stays fictional.

## 5. Reflection

<!-- 150–200 words. NOT part of the main total. Written by you, not by the assistant:
     what helped, what you changed, what you learned. Specific beats flattering. -->

AI helped me understand the topic faster, find ideas and prepare the structure of the project. It also helped me by explaining difficult points in simple words.

I decided not to accept all AI answers without checking. I understood that some decisions have to be checked independently and changed if they do not fit the project.

I understood that developing a program is not only writing code. Planning, testing, checking the results and further updating the application are also important.

<!-- Translated from Muhammad's own answers in Russian by Claude, without adding content. Under 150 words: declared as known fail W6. -->

## 6. References

<!-- Full references, one per line, each starting with "- ". Only sources you actually opened.
     Every URL used in the verification table must also appear here. Example:
     - Sommerville, I. (2016). Software Engineering, 10th ed., Global Edition. Pearson. Ch. 1.
-->

- Sommerville, I. (2016). *Software Engineering*, 10th ed. Pearson. Chapter 9 "Software evolution", Key Points. O'Reilly online edition: https://oreilly.com/library/view/software-engineering-10th/9780137586691/xhtml/fileP7000495926000000000000000001E66.xhtml (accessed 2026-12-09).
- Sommerville, I. (2016). *Software Engineering*, 10th ed. Pearson. Section 2.3 "Coping with change". O'Reilly online edition: https://www.oreilly.com/library/view/software-engineering-10th/9780137586691/xhtml/fileP70004959260000000000000000006C0.xhtml (accessed 2026-12-09).

## 7. Appendix A — Initial outline

<!-- Written BEFORE you run Prompt A. Five points, your own words, numbered. These are the
     "five points" you paste into Prompt A. -->

1. Cheap and fast development can cost more later: if a program is built quickly without proper checking, errors appear in the future, and fixing them takes more time and money.
2. Over time the grade calculation rules, the grading system, the subjects and the university requirements can change, so the app has to be updated regularly.
3. Tests are needed to check that the app works correctly and to find errors, for example so that a student gets the correct result when grades are calculated.
4. If AI writes code in minutes, it is not always cheaper: AI helps to write code faster, but a person still has to check it, fix errors and test the program.
5. The most dangerous failure is that a student gets wrong information about their grades and misjudges their chances of passing the course or the exam.

## 8. Appendix B — AI exchanges

<!-- Complete prompts and complete responses, as text — never screenshots. Paste each inside
     the fenced block that follows its label. If a response itself contains ``` lines, open
     and close that block with ~~~~ instead. You may add B4, B5 … after B3 if you ran more. -->

### B1 — Draft (Prompt A)

- **Tool:** Claude (claude.ai session; each prompt was sent to a fresh Claude sub-session that saw only that prompt)
- **Model:** Claude Opus 5.5
- **Date:** 2026-12-09
- **Purpose:** contextual draft

<!-- Model: the exact model with its version, as the tool shows it (e.g. "GPT-5 Thinking",
     "Claude Sonnet 4.5"). If the tool does not show it, write: not displayed
     Date: YYYY-MM-DD -->

**Prompt:**

```text
Act as a software engineering tutor. Help me analyze topic 1.3 Software engineering and cost: How can software engineering methods reduce the total cost of a small system over its whole life, and is fast (AI-assisted) code generation always cheaper? for a first-year-level university assignment.

My scenario is Users: KBTU undergraduate students who want to know their current course grade, and the course coordinator who enters the grading rules. Problem: students calculate their weighted course grade by hand from attestation and exam scores, make mistakes, and misjudge how much they need on the final exam. Constraints: (1) two student developers, one semester, no budget; (2) the grading rules (weights, pass thresholds, courses) can change every academic year. Risk: a calculation error tells a student they are safe when they are not, so they under-prepare and fail the course. Assumptions (fictional): the "MarkCheck" web app, the two-developer team, and the weighting 30% attestation 1, 30% attestation 2, 40% final exam are fictional examples, not official KBTU rules. My initial ideas are 1. Cheap and fast development can cost more later: if a program is built quickly without proper checking, errors appear in the future, and fixing them takes more time and money. 2. Over time the grade calculation rules, the grading system, the subjects and the university requirements can change, so the app has to be updated regularly. 3. Tests are needed to check that the app works correctly and to find errors, for example so that a student gets the correct result when grades are calculated. 4. If AI writes code in minutes, it is not always cheaper: AI helps to write code faster, but a person still has to check it, fix errors and test the program. 5. The most dangerous failure is that a student gets wrong information about their grades and misjudges their chances of passing the course or the exam. Draft a 400–500 word explanation using these details.

Separate facts from assumptions. Explain trade-offs and identify claims I should verify. Do not invent quotations, references or page numbers.
```

**Response:**

```text
Here is a draft built from your scenario and your five ideas. After it come notes on facts vs. assumptions, the trade-offs, and the claims you should check.

---

**Topic 1.3: Software engineering and cost, using MarkCheck as an example**

A program's cost is more than the cost of building it. Over its whole life, the total cost also includes testing, fixing defects, updating it when requirements change, and dealing with the harm its failures cause. For a small system like MarkCheck, a fictional web app that helps KBTU students calculate their weighted course grade, much of that cost may come after the first version is released.

**Cheap and fast development can cost more later.** Two student developers might build MarkCheck quickly without checking it properly. Then defects stay hidden until users find them. A defect found late is usually harder to fix than one found early. The developers must find the cause in code they may have forgotten, fix it, check that nothing else broke, and deal with wrong results students have already seen.

**Change is expected.** Weights, pass thresholds and course lists can change every academic year. Suppose the rule "30% attestation 1, 30% attestation 2, 40% final exam" is hard-coded in several places. Then every change means searching and editing code, and each edit can introduce a new error. One engineering method that lowers this cost is to keep the rules separate from the code. The coordinator enters the rules as data, for example in a settings table, and one well-tested function applies them. This takes more design time at the start but makes the yearly updates cheaper and safer.

**Testing should target the most dangerous failure.** The worst failure is a false "you are safe" message, after which a student under-prepares and fails. Tests should focus on this risk:
- worked examples with known answers
- boundary cases exactly at the pass threshold
- missing scores
- rounding
- the "minimum final exam score needed" calculation

Once written, automated tests can be re-run after every rule change at almost no cost. That is where they save the most.

**Is AI-generated code always cheaper? No.** AI can shorten the time it takes to write the first version, but writing code is only one part of the total cost. The two developers still have to read, understand, test and maintain the generated code. If they accept code they do not understand, the cost simply moves to later debugging and changes. AI is likely to save money when it is used with clear requirements and with tests that check its output. It is likely to cost more when it replaces checking.

**Trade-offs.** With one semester and no budget, the team cannot do everything. A reasonable balance is to invest in configurable rules and tests for the calculation part, and keep the user interface simple. A clear notice such as "Always check against your official results" reduces the harm of any remaining error, but it does not replace correct calculations.

---

**Facts vs. assumptions**

- **Facts (from your scenario):** students currently calculate grades by hand and make mistakes; there are two users (students and the coordinator); the team has two developers, one semester and no budget; grading rules can change every year.
- **Assumptions (fictional):** the name MarkCheck, the two-developer team, and the 30/30/40 weighting. Say clearly in your assignment that these are not official KBTU rules.
- **General principles (widely taught, not proven by your scenario):**
  - defects cost more to fix the later they are found
  - maintenance often makes up a large share of a system's total cost
  - automated tests lower the cost of making changes

**Claims to verify**

1. **"Late defects cost more."** The general idea is widely accepted, but specific multipliers like "100 times more" are disputed. Don't quote a number unless your course materials give one.
2. **"Maintenance is the largest share of total cost."** Check what your course textbook or lecture slides say, and cite them by name only if you actually find this there.
3. **"AI-generated code needs human review."** This is reasonable, but how much time AI saves, and how often its code has errors, depends on the study and the tool. If you include figures, they need a real source.
4. **Real KBTU grading rules.** If you compare with real rules, check the official KBTU regulations or ask your coordinator. Don't assume them.

**Ways to improve your ideas**

- **Idea 2** gets stronger if you name a method: configurable rules instead of hard-coded ones.
- **Idea 3** gets stronger with specific test cases, especially pass-threshold boundaries.
- **Idea 5** is your best point. Link it directly to which tests you would write first.
```

### B2 — Critique (Prompt B)

- **Tool:** Claude (claude.ai session; each prompt was sent to a fresh Claude sub-session that saw only that prompt)
- **Model:** Claude Opus 5.5
- **Date:** 2026-12-09
- **Purpose:** critical review of the draft

**Prompt:**

```text
Review the draft below against my chosen question and scenario. Identify inaccuracies, missing reasoning, vague claims and unsupported assumptions.
For each concern, explain why it matters and how I could check it. Include a counterexample or alternative interpretation. Do not rewrite the answer yet.
Question: Topic 1.3 Software engineering and cost: How can software engineering methods reduce the total cost of a small system over its whole life, and is fast (AI-assisted) code generation always cheaper? Scenario: Users: KBTU undergraduate students who want to know their current course grade, and the course coordinator who enters the grading rules. Problem: students calculate their weighted course grade by hand from attestation and exam scores, make mistakes, and misjudge how much they need on the final exam. Constraints: (1) two student developers, one semester, no budget; (2) the grading rules (weights, pass thresholds, courses) can change every academic year. Risk: a calculation error tells a student they are safe when they are not, so they under-prepare and fail the course. Assumptions (fictional): the "MarkCheck" web app, the two-developer team, and the weighting 30% attestation 1, 30% attestation 2, 40% final exam are fictional examples, not official KBTU rules. Draft: Here is a draft built from your scenario and your five ideas. After it come notes on facts vs. assumptions, the trade-offs, and the claims you should check.

---

**Topic 1.3: Software engineering and cost, using MarkCheck as an example**

A program's cost is more than the cost of building it. Over its whole life, the total cost also includes testing, fixing defects, updating it when requirements change, and dealing with the harm its failures cause. For a small system like MarkCheck, a fictional web app that helps KBTU students calculate their weighted course grade, much of that cost may come after the first version is released.

**Cheap and fast development can cost more later.** Two student developers might build MarkCheck quickly without checking it properly. Then defects stay hidden until users find them. A defect found late is usually harder to fix than one found early. The developers must find the cause in code they may have forgotten, fix it, check that nothing else broke, and deal with wrong results students have already seen.

**Change is expected.** Weights, pass thresholds and course lists can change every academic year. Suppose the rule "30% attestation 1, 30% attestation 2, 40% final exam" is hard-coded in several places. Then every change means searching and editing code, and each edit can introduce a new error. One engineering method that lowers this cost is to keep the rules separate from the code. The coordinator enters the rules as data, for example in a settings table, and one well-tested function applies them. This takes more design time at the start but makes the yearly updates cheaper and safer.

**Testing should target the most dangerous failure.** The worst failure is a false "you are safe" message, after which a student under-prepares and fails. Tests should focus on this risk:
- worked examples with known answers
- boundary cases exactly at the pass threshold
- missing scores
- rounding
- the "minimum final exam score needed" calculation

Once written, automated tests can be re-run after every rule change at almost no cost. That is where they save the most.

**Is AI-generated code always cheaper? No.** AI can shorten the time it takes to write the first version, but writing code is only one part of the total cost. The two developers still have to read, understand, test and maintain the generated code. If they accept code they do not understand, the cost simply moves to later debugging and changes. AI is likely to save money when it is used with clear requirements and with tests that check its output. It is likely to cost more when it replaces checking.

**Trade-offs.** With one semester and no budget, the team cannot do everything. A reasonable balance is to invest in configurable rules and tests for the calculation part, and keep the user interface simple. A clear notice such as "Always check against your official results" reduces the harm of any remaining error, but it does not replace correct calculations.

---

**Facts vs. assumptions**

- **Facts (from your scenario):** students currently calculate grades by hand and make mistakes; there are two users (students and the coordinator); the team has two developers, one semester and no budget; grading rules can change every year.
- **Assumptions (fictional):** the name MarkCheck, the two-developer team, and the 30/30/40 weighting. Say clearly in your assignment that these are not official KBTU rules.
- **General principles (widely taught, not proven by your scenario):**
  - defects cost more to fix the later they are found
  - maintenance often makes up a large share of a system's total cost
  - automated tests lower the cost of making changes

**Claims to verify**

1. **"Late defects cost more."** The general idea is widely accepted, but specific multipliers like "100 times more" are disputed. Don't quote a number unless your course materials give one.
2. **"Maintenance is the largest share of total cost."** Check what your course textbook or lecture slides say, and cite them by name only if you actually find this there.
3. **"AI-generated code needs human review."** This is reasonable, but how much time AI saves, and how often its code has errors, depends on the study and the tool. If you include figures, they need a real source.
4. **Real KBTU grading rules.** If you compare with real rules, check the official KBTU regulations or ask your coordinator. Don't assume them.

**Ways to improve your ideas**

- **Idea 2** gets stronger if you name a method: configurable rules instead of hard-coded ones.
- **Idea 3** gets stronger with specific test cases, especially pass-threshold boundaries.
- **Idea 5** is your best point. Link it directly to which tests you would write first.
```

**Response:**

```text
Overall, the draft is clear, and it answers the "always cheaper?" part of the question directly. Its main weaknesses are a few internal inconsistencies, some places where the scenario is simplified, and claims that sound sure but have no evidence behind them. Here are my concerns, roughly from most to least important.

1. **The "Facts vs. assumptions" section contradicts itself.** The two-developer team appears under "Facts (from your scenario)" and again under "Assumptions (fictional)". Also, "students make mistakes" is a premise of your scenario, not something anyone has verified.
   - Why it matters: this section exists to show you can tell evidence from assumption. An inconsistency here weakens trust in the rest of the answer.
   - How to check: sort each statement into one of three labels: scenario premise, fictional example, or general principle. Check that nothing appears under two labels.
   - Alternative reading: you might mean "two developers is a real constraint, but the specific team is fictional." If so, say exactly that.

2. **The "hard-coded in several places" comparison is a strawman.** The draft compares configurable rules with a badly written alternative. A fairer alternative is the 30/30/40 weights stored as constants in one function, which is almost as cheap to change.
   - Why it matters: the claim "configurable rules lower lifetime cost" depends on what you compare them with.
   - How to check: estimate the hours for each option. Option A is a rules table, a coordinator editing screen, login, and validation. Option B is one constants file that a developer edits once a year.
   - Counterexample: suppose there are only a few courses and the rules change once a year. Then building a rules editor in one semester could cost more than it ever saves. That is especially true if nobody maintains the app after the semester.

3. **Letting the coordinator enter the rules creates a new risk the draft ignores.** If the coordinator enters the rules, a typo becomes a source of the very failure you are worried about. Examples are weights adding up to 110% or a threshold entered as 5 instead of 50.
   - Why it matters: the error moves from developer code to coordinator data. It can still produce a false "you are safe" message.
   - How to check: list what validation the rules data needs, such as weights summing to 100% and thresholds within range. Ask whether the coordinator gets a preview using sample students.
   - Alternative interpretation: configurability lowers developer cost but may raise operating cost and risk for the coordinator. The draft only counts the first.

4. **"Cost" is never defined, and the costs fall on different people.** There is no budget, so development cost is really student time. The cost of failure, a failed course, falls on the users, not the developers.
   - Why it matters: "reducing total cost" is vague if you add up hours and failed courses without saying whose cost each one is.
   - How to check: write down the cost types (build time, change time, fix time, harm to users) and who pays each one.
   - Alternative interpretation: someone could argue that from the developers' point of view, careless fast code really is cheaper. The answer becomes "no" only once you count harm to users. Saying this openly strengthens your argument.

5. **The lifetime of the system is assumed but never stated.** "Much of the cost comes after release" assumes the app is still used and updated in later years. Two student developers in one semester may graduate or move on.
   - Why it matters: lifecycle cost depends on how long the life is and who owns the app. Handover, documentation and hosting are missing costs.
   - How to check: state an expected lifetime, for example three academic years. Say who updates the app after the original team leaves.
   - Counterexample: if the app is abandoned after one semester, maintenance cost is almost zero. But if students keep using an outdated version after the rules change, the harm cost goes up.

6. **"Late defects are harder to fix" mixes up fixing cost and consequence cost.** For a small web app, fixing the code may take minutes. The expensive part is the students who already trusted a wrong result.
   - Why it matters: your scenario's risk is about consequences, not repair effort. The argument is stronger if you say so.
   - How to check: think through one concrete late defect, for example a rounding error found in exam week. Estimate the fix time and the number of students affected.
   - Counterexample: a defect in rarely used code can be found late and still cost little. Lateness alone does not decide the cost.

7. **The tests can only be as correct as the developers' understanding of the rules.** If the developers misread a rule, the tests encode the same mistake and still pass. Examples are a separate minimum on the final exam, a minimum attestation total needed to be admitted to the final, or how rounding works.
   - Why it matters: this is a likely way to get a false "you are safe" message, and the draft's test list doesn't catch it.
   - How to check: get the worked examples with known answers from the coordinator or official documents, not from the developers. Then confirm whether passing involves more than one condition.
   - Alternative interpretation: "safe" may need to mean "all pass conditions met", not just "weighted total is at or above the threshold".

8. **The draft treats input as safe, but input errors can cause the dangerous failure too.** "Keep the user interface simple" ignores that a correct calculation still gives a wrong answer if the input is misread. For example, a student might enter a score out of 30 when the app expects a percentage.
   - Why it matters: your risk is a false "safe" message, whatever the cause.
   - How to check: add input-related test cases, such as out-of-range values, wrong scales and empty fields. Decide what the app shows when a score is missing.
   - Counterexample: a perfectly tested formula plus a confusing input field can still tell a student they are safe.

9. **"Tests can be re-run after every rule change at almost no cost" is too strong.** Running the tests is cheap. Writing them and keeping them up to date is not. Tests with expected values for a specific year's weights must change when the weights change.
   - How to check: separate tests of the calculation engine, which stay valid, from tests of each year's rule data, which need new expected values.
   - Alternative interpretation: the claim holds mainly for the engine tests. Say which kind you mean.

10. **The warning notice doesn't fit the riskiest feature.** "Always check against your official results" works for the current grade. It can't apply to "the minimum final exam score you need", which is a prediction with no official result to check against yet.
    - Why it matters: the riskiest feature is the one the notice can't protect.
    - How to check: ask which outputs a student can actually verify, and when.
    - Alternative: other ways to reduce harm include a safety margin, showing "at least X" with cautious rounding, or showing which rules version the result is based on.

11. **The AI section is reasoning, not evidence, and it is one-sided.** "No" is justified, because one counterexample is enough to answer "always". But the draft doesn't mention cases where AI is clearly cheaper, such as boilerplate interface code or drafting tests.
    - It also misses a subtle risk. If the same AI writes both the code and the tests, both may share the same misunderstanding of the rules.
    - With no budget, AI tool cost or free-tier limits are also a factor.
    - How to check: label this section as reasoning, or support it with a cited study. Name one task where AI saves cost and one where it adds cost.

12. **The draft never compares with simpler alternatives.** A lifecycle cost argument should ask whether building an app at all is the cheapest option. Alternatives include a shared spreadsheet template made by the coordinator, or worked examples in the course syllabus.
    - Why it matters: software engineering includes deciding what not to build.
    - How to check: compare the costs and risks of a spreadsheet and of MarkCheck for the same problem.
    - Counterexample: a spreadsheet maintained by the coordinator might give most of the benefit for almost no development cost.

13. **The architecture is assumed without being stated.** A "settings table" and a coordinator entering rules imply a server, a database and login. Storing grades would also mean handling personal data. All of these add cost and risk.
    - How to check: decide whether the app stores anything or calculates everything in the browser. Then list what each choice costs.

14. **Some feedback can't be checked from what is shown.** "Built from your five ideas" and "Idea 5 is your best point" refer to ideas that aren't included. A reader can't tell whether the draft represents them correctly.
    - How to check: list the five ideas, then mark which paragraph covers each one and which, if any, were dropped.

15. **The "claims to verify" section is good but could be more precise.**
    - The "late defects cost 100 times more" idea is usually traced to Barry Boehm's work, and later studies have questioned it. Find what your course materials actually cite.
    - "Maintenance share" figures vary a lot depending on whether new features count as maintenance. If you quote a percentage, check which definition the source uses.

Once you've decided how to handle each of these, I can help you rewrite the answer.
```

### B3 — Revision (Prompt C)

- **Tool:** Claude (claude.ai session; each prompt was sent to a fresh Claude sub-session that saw only that prompt)
- **Model:** Claude Opus 5.5
- **Date:** 2026-12-09
- **Purpose:** revision using my decisions and verified evidence

**Prompt:**

```text
Revise the draft using my review decisions and source notes below. Keep the answer relevant to my scenario and preserve uncertainty where evidence is limited.

My decisions: 1 accepted: the two-developer team was listed as both fact and fiction; the team size is a scenario constraint, the team itself is fictional. 2 accepted: compare against one rules file with named constants, not rules hard-coded in many places; with one semester we choose one rules file over a coordinator editing screen. 3 accepted: any rules data needs validation (weights sum to 100%, thresholds in range). 4 accepted: say whose cost it is - student-developer time versus a failed course for the user. 5 qualified: assume a three-year life with a written handover note; we cannot know the real lifetime. 6 accepted: the expensive part of a late defect here is the consequence for students, not the repair time. 7 accepted: worked examples with known answers must come from the coordinator, not from the developers. 8 accepted: add input checks for out-of-range values, wrong scale and empty fields. 9 qualified: re-running tests is cheap, writing and updating them is not. 10 accepted: the "check your official results" notice cannot protect the "minimum final score needed" prediction, so show it as "at least X" with cautious rounding and the rules version. 11 qualified: AI can save time on boilerplate interface code, but the same AI should not write both the code and its tests. 12 qualified: a coordinator spreadsheet is a fair cheaper alternative, but it does not check inputs or rules, so MarkCheck stays, kept small. 13 accepted: calculate everything in the browser and store no grades, so no server, database or login. 14 rejected: my five points were in Prompt A; the reviewer only saw the draft, so this is not a flaw of the draft. 15 accepted: use no cost multipliers or percentages that no source I checked supports. Verified evidence: (1) Sommerville, I., Software Engineering, 10th ed., Chapter 9 "Software evolution", Key Points (O'Reilly online edition, https://oreilly.com/library/view/software-engineering-10th/9780137586691/xhtml/fileP7000495926000000000000000001E66.xhtml, accessed 2026-12-09): for custom systems, maintenance costs usually exceed development costs. This supports "maintenance is a large share of total cost" for custom software like MarkCheck, but gives no percentage. (2) Sommerville, I., Software Engineering, 10th ed., Section 2.3 "Coping with change" (O'Reilly online edition, https://www.oreilly.com/library/view/software-engineering-10th/9780137586691/xhtml/fileP70004959260000000000000000006C0.xhtml, accessed 2026-12-09): change is inevitable, and it adds cost because completed work must be redone (rework). The section supports that yearly rule changes cost money; it does not say that a configurable rules design pays off, so that part stays my reasoning. Draft: Here is a draft built from your scenario and your five ideas. After it come notes on facts vs. assumptions, the trade-offs, and the claims you should check.

---

**Topic 1.3: Software engineering and cost, using MarkCheck as an example**

A program's cost is more than the cost of building it. Over its whole life, the total cost also includes testing, fixing defects, updating it when requirements change, and dealing with the harm its failures cause. For a small system like MarkCheck, a fictional web app that helps KBTU students calculate their weighted course grade, much of that cost may come after the first version is released.

**Cheap and fast development can cost more later.** Two student developers might build MarkCheck quickly without checking it properly. Then defects stay hidden until users find them. A defect found late is usually harder to fix than one found early. The developers must find the cause in code they may have forgotten, fix it, check that nothing else broke, and deal with wrong results students have already seen.

**Change is expected.** Weights, pass thresholds and course lists can change every academic year. Suppose the rule "30% attestation 1, 30% attestation 2, 40% final exam" is hard-coded in several places. Then every change means searching and editing code, and each edit can introduce a new error. One engineering method that lowers this cost is to keep the rules separate from the code. The coordinator enters the rules as data, for example in a settings table, and one well-tested function applies them. This takes more design time at the start but makes the yearly updates cheaper and safer.

**Testing should target the most dangerous failure.** The worst failure is a false "you are safe" message, after which a student under-prepares and fails. Tests should focus on this risk:
- worked examples with known answers
- boundary cases exactly at the pass threshold
- missing scores
- rounding
- the "minimum final exam score needed" calculation

Once written, automated tests can be re-run after every rule change at almost no cost. That is where they save the most.

**Is AI-generated code always cheaper? No.** AI can shorten the time it takes to write the first version, but writing code is only one part of the total cost. The two developers still have to read, understand, test and maintain the generated code. If they accept code they do not understand, the cost simply moves to later debugging and changes. AI is likely to save money when it is used with clear requirements and with tests that check its output. It is likely to cost more when it replaces checking.

**Trade-offs.** With one semester and no budget, the team cannot do everything. A reasonable balance is to invest in configurable rules and tests for the calculation part, and keep the user interface simple. A clear notice such as "Always check against your official results" reduces the harm of any remaining error, but it does not replace correct calculations.

---

**Facts vs. assumptions**

- **Facts (from your scenario):** students currently calculate grades by hand and make mistakes; there are two users (students and the coordinator); the team has two developers, one semester and no budget; grading rules can change every year.
- **Assumptions (fictional):** the name MarkCheck, the two-developer team, and the 30/30/40 weighting. Say clearly in your assignment that these are not official KBTU rules.
- **General principles (widely taught, not proven by your scenario):**
  - defects cost more to fix the later they are found
  - maintenance often makes up a large share of a system's total cost
  - automated tests lower the cost of making changes

**Claims to verify**

1. **"Late defects cost more."** The general idea is widely accepted, but specific multipliers like "100 times more" are disputed. Don't quote a number unless your course materials give one.
2. **"Maintenance is the largest share of total cost."** Check what your course textbook or lecture slides say, and cite them by name only if you actually find this there.
3. **"AI-generated code needs human review."** This is reasonable, but how much time AI saves, and how often its code has errors, depends on the study and the tool. If you include figures, they need a real source.
4. **Real KBTU grading rules.** If you compare with real rules, check the official KBTU regulations or ask your coordinator. Don't assume them.

**Ways to improve your ideas**

- **Idea 2** gets stronger if you name a method: configurable rules instead of hard-coded ones.
- **Idea 3** gets stronger with specific test cases, especially pass-threshold boundaries.
- **Idea 5** is your best point. Link it directly to which tests you would write first.


Show what you changed and why. Use only the sources I supplied. Flag remaining gaps instead of inventing details.
```

**Response:**

```text
**Topic 1.3: Software engineering and cost, using MarkCheck as an example**

MarkCheck is a fictional web app that helps KBTU students calculate their weighted course grade. The weighting used below (30% attestation 1, 30% attestation 2, 40% final exam) is invented. It is not an official KBTU rule.

A program costs more than the work of building it. For custom systems, maintenance costs usually exceed development costs (Sommerville, *Software Engineering*, 10th ed., Ch. 9). MarkCheck is custom software, so much of its cost will probably come after release. Its real lifetime cannot be known, so I assume three years, with a written handover note so that later developers can maintain it.

It also matters who pays the cost. For the developers, cost means student time: they have one semester and no budget. For a user, a wrong result can mean a failed course.

**Cheap development can cost more later.** If MarkCheck is built quickly without checking, defects stay hidden until students find them. The expensive part of a late defect here is not the repair time but the consequence. A student who saw a false "you are safe" result may already have under-prepared.

**Change is expected.** Weights and pass thresholds can change every year. Change adds cost because completed work must be redone (Sommerville, Sec. 2.3). If the rules are hard-coded in many places, every update means searching through and editing code. A cheaper option is one rules file with named constants, read by one tested function. A coordinator editing screen would be more flexible, but with one semester the rules file is the realistic choice. Either way, the rules data must be validated: weights must sum to 100% and thresholds must be in range. Sommerville supports the claim that change costs money. The claim that this design pays off is my own reasoning.

**Testing should target the most dangerous failure.** Tests should cover:
- worked examples with known answers, supplied by the coordinator, not invented by the developers
- boundary cases exactly at the pass threshold
- rounding
- input checks for out-of-range values, scores on the wrong scale, and empty fields

Re-running automated tests is cheap. Writing them, and updating them after each rule change, is not, so that time must be planned.

The riskiest output is the "minimum final score needed" prediction. A "check your official results" notice cannot protect it. So it should be shown as "at least X", rounded cautiously upward, together with the version of the rules used.

**AI and cost.** AI can save time on boilerplate interface code. But the same AI should not write both the code and its tests, because the tests may then repeat the code's mistakes.

**Keeping it small.** A spreadsheet kept by the coordinator is a fair cheaper alternative, but it does not check inputs or rules. So MarkCheck stays, but small. Everything is calculated in the browser and no grades are stored, so there is no server, database or login to build and maintain.

---

**Facts vs. assumptions**
- Facts (from your scenario): students calculate grades by hand and make mistakes; there are two kinds of user (students and the coordinator); grading rules can change every year. The team constraint is two developers, one semester and no budget.
- Assumptions (fictional): the name MarkCheck, the team itself, the 30/30/40 weighting, and the three-year lifetime.

**Remaining gaps (no supplied source)**
- That a rules-file design saves money overall. This is reasoning, not evidence.
- How much AI saves or how often its code has errors. No figures are given.
- What writing and updating tests costs in practice.
- Real KBTU grading rules. Check the official regulations or ask your coordinator.

---

**What I changed and why**

1. Fixed the facts list: the team size is now a scenario constraint, and the team itself is listed only as fictional. (Decision 1)
2. Compared hard-coded rules against one rules file with named constants, and chose that file over a coordinator editing screen because of the one-semester limit. (2)
3. Added validation of the rules data: weights sum to 100%, thresholds in range. (3)
4. Said who pays each cost: developer time versus a user's failed course. (4)
5. Added a three-year lifetime with a handover note, marked as an assumption. (5)
6. Reframed late defects around the consequences for students instead of repair effort, and removed the general "defects cost more the later they are found" principle. (6, 15)
7. Worked examples with known answers now come from the coordinator. (7)
8. Added input checks for out-of-range values, wrong scale and empty fields. (8)
9. Replaced "re-run at almost no cost" with: re-running is cheap, writing and updating is not. (9)
10. The minimum-score prediction is now shown as "at least X", with cautious rounding and the rules version, instead of relying on the notice. (10)
11. Narrowed the AI claim to boilerplate interface code, plus a rule that one AI should not write both code and tests. (11)
12. Added the spreadsheet alternative and explained why MarkCheck stays, kept small. (12)
13. Added browser-only calculation with no stored grades, so no server, database or login. (13)
14. No change. The draft's references to your five ideas stay, because those ideas were in your earlier prompt. (14, rejected)
15. Removed all cost multipliers and percentages. I cited only the two Sommerville sections you checked, and only for what they support: maintenance usually exceeds development cost for custom systems, and change causes rework. (15)

I also removed the "Claims to verify" list: the claims it covered are now cited, removed, or listed under the gaps. I removed the "Ways to improve your ideas" section too, because those suggestions are now part of the text.
```

## 9. Appendix C — Evidence tables

### Verification table

<!-- At least two complete rows. Source and locator: title + page / slide / section / chapter,
     or title + URL + access date (YYYY-MM-DD). Decision: keep, qualify or reject — one word. -->

| AI claim | Source and locator | Evidence found | Decision |
| --- | --- | --- | --- |
| "maintenance often makes up a large share of a system's total cost" (B1, Facts vs. assumptions) | Sommerville, Software Engineering, 10th ed., Chapter 9 "Software evolution", Key Points — https://oreilly.com/library/view/software-engineering-10th/9780137586691/xhtml/fileP7000495926000000000000000001E66.xhtml (accessed 2026-12-09) | The chapter's key points say that for custom systems maintenance costs usually exceed development costs. No percentage is given, and the statement is limited to custom systems. MarkCheck is custom software, so the claim fits, but only in that form. | qualify |
| "One engineering method that lowers this cost is to keep the rules separate from the code ... This takes more design time at the start but makes the yearly updates cheaper and safer." (B1) | Sommerville, Software Engineering, 10th ed., Section 2.3 "Coping with change" — https://www.oreilly.com/library/view/software-engineering-10th/9780137586691/xhtml/fileP70004959260000000000000000006C0.xhtml (accessed 2026-12-09) | The section says change is inevitable and adds cost because completed work has to be redone (rework). It supports "yearly rule changes cost money"; it does not say that a configurable rules design pays for itself, so that part stays my own reasoning. | qualify |

### Change log

<!-- At least two substantive revisions. Your final version must differ from the AI wording,
     and the reason must say which evidence or scenario constraint made you change it. -->

| AI wording / suggestion | Your final version | Reason for change |
| --- | --- | --- |
| "The coordinator enters the rules as data, for example in a settings table, and one well-tested function applies them." (B1) | One versioned rules file in the repository, checked on load (weights sum to 100%, thresholds in range); no coordinator editing screen. | Constraint 1 (one semester, no budget) cannot pay for the server, login and database a settings screen needs; critique points 2 and 3 showed a coordinator typo could itself cause the false "you are safe" result; Sommerville 2.3 supports only that change costs rework (verification row 2). |
| "Once written, automated tests can be re-run after every rule change at almost no cost." (B1) | Re-running tests is cheap, but writing them and updating each year's expected values is not; the expected answers come from the coordinator, not from the developers. | Critique points 7 and 9: tests written from the developers' own reading of a rule copy their mistake, and year-specific expected values change with constraint 2. |
| "For a small system like MarkCheck ... much of that cost may come after the first version is released." (B1) | For custom software, maintenance usually costs more than development, so MarkCheck is planned for an assumed three-year life with a one-page handover note. | Verification row 1 (Sommerville ch. 9) limits the claim to custom systems; critique point 5 showed the lifetime and the owner after the student team leaves were never stated. |
