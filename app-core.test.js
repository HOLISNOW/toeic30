const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const core = require("./app-core.js");

test("countdown returns zero on exam day and one for the previous day", () => {
  assert.equal(core.getDaysLeft("2026-09-20", "2026-09-20"), 0);
  assert.equal(core.getDaysLeft("2026-09-20", "2026-09-19"), 1);
});

test("sprint roadmap selects the realistic four phases by days left", () => {
  assert.equal(core.getSprintPhase(31).key, "foundation");
  assert.equal(core.getSprintPhase(20).key, "speed");
  assert.equal(core.getSprintPhase(10).key, "integration");
  assert.equal(core.getSprintPhase(4).key, "taper");
});

test("daily question set uses the exact countdown day and clamps to the plan", () => {
  const bank = Array.from({ length: 32 }, (_, day) => [`D-${day}`]);
  assert.deepEqual(core.getDailyQuestionSet(bank, "2026-09-20", "2026-08-20"), ["D-31"]);
  assert.deepEqual(core.getDailyQuestionSet(bank, "2026-09-20", "2026-09-05"), ["D-15"]);
  assert.deepEqual(core.getDailyQuestionSet(bank, "2026-09-20", "2026-09-19"), ["D-1"]);
  assert.deepEqual(core.getDailyQuestionSet(bank, "2026-09-20", "2026-09-20"), ["D-0"]);
  assert.equal(core.getPlanDay("2026-09-20", "2026-08-01"), 31);
});

test("daily question bank contains three complete questions for every planned day", () => {
  assert.equal(core.dailyQuestionSets.length, 32);
  for (const [day, questions] of core.dailyQuestionSets.entries()) {
    assert.equal(questions.length, 3, `D-${day} should contain three questions`);
    assert.match(questions[0].type, /^Part 5/);
    assert.match(questions[1].type, /^Part 5/);
    assert.match(questions[2].type, /^Part 7/);
    assert.equal(typeof questions[2].passage, "string");
    for (const question of questions) {
      assert.equal(typeof question.id, "string");
    assert.equal(typeof question.type, "string");
      assert.equal(typeof question.shortLabel, "string");
      assert.equal(typeof question.question, "string");
      assert.equal(question.choices.length, 4);
      assert.ok(question.answer >= 0 && question.answer < question.choices.length);
      assert.equal(typeof question.review?.summary, "string");
      assert.equal(typeof question.review?.explanation, "string");
      assert.equal(typeof question.review?.trap, "string");
      assert.ok(Array.isArray(question.review?.vocabulary));
      if (question.type.startsWith("Part 5")) assert.match(question.question, /_{2,}/);
    }
  }
});

test("practice entries stay separated by selected study date", () => {
  const questions = [{ id: "d31-q1" }, { id: "d31-q2" }, { id: "d31-q3" }];
  const log = {
    "2026-08-19": {
      signature: "d31-q1,d31-q2,d31-q3",
      answers: { "d31-q1": 1 },
      correct: 1,
    },
  };
  assert.deepEqual(core.getPracticeEntry(log, questions, "2026-08-19"), log["2026-08-19"]);
  assert.deepEqual(core.getPracticeEntry(log, questions, "2026-08-20"), {
    signature: "d31-q1,d31-q2,d31-q3",
    answers: {},
    correct: 0,
  });
});

test("study date stays inside the supported plan window", () => {
  assert.equal(core.normalizeStudyDate("2026-07-01", "2026-09-20", "2026-08-20"), "2026-08-20");
  assert.equal(core.normalizeStudyDate("2026-08-21", "2026-09-20", "2026-08-25"), "2026-08-21");
  assert.equal(core.normalizeStudyDate("2026-08-30", "2026-09-20", "2026-08-25"), "2026-08-25");
  assert.equal(core.normalizeStudyDate("2026-08-20", "2026-10-20", "2026-08-20"), "2026-08-20");
});

test("momentum rewards attempted questions and correct answers, then caps at 860", () => {
  assert.deepEqual(
    core.calculateMomentum({
      "2026-08-20": { answers: { q1: 0, q2: 1 }, correct: 1 },
    }),
    { answered: 2, correct: 1, score: 13, percent: 1.5, daysPracticed: 1 },
  );

  const fullLog = Object.fromEntries(
    Array.from({ length: 40 }, (_, day) => [String(day), { answers: { q1: 0, q2: 1, q3: 2 }, correct: 3 }]),
  );
  assert.equal(core.calculateMomentum(fullLog).score, 860);
});

test("sleep steps shift gradually and end at the exam-morning target", () => {
  const steps = core.buildSleepSteps("01:30", "09:30", 31);
  assert.equal(steps[0].wake, "09:15");
  assert.equal(steps[3].bedtime, "23:00");
  assert.equal(steps[3].wake, "06:50");
});

test("speech preparation turns fill-in underscores into a pause", () => {
  assert.equal(
    core.prepareSpeechText("The finance department will ___ the new budget."),
    "The finance department will, the new budget.",
  );
  assert.equal(core.prepareSpeechText("Employees must wear ____ badges."), "Employees must wear, badges.");
  assert.equal(core.prepareSpeechText("allocate"), "allocate");
});

test("direct-open page has the local app script referenced by index.html", () => {
  const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  assert.match(html, /<script src="app\.js"><\/script>/);
  assert.equal(fs.existsSync(path.join(__dirname, "app.js")), true);
});

test("page exposes controls for reviewing an earlier study date", () => {
  const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  assert.match(html, /id="study-date"/);
  assert.match(html, /id="today-study"/);
  assert.match(html, /id="study-day-label"/);
  assert.match(html, /id="study-date-note"/);
});

test("reading cards show the full passage in an even two-column layout without a dialog", () => {
  const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  const app = fs.readFileSync(path.join(__dirname, "app.js"), "utf8");
  const css = fs.readFileSync(path.join(__dirname, "styles.css"), "utf8");

  assert.doesNotMatch(html, /passage-dialog|全文閱讀/);
  assert.doesNotMatch(app, /requiresPassageDialog|openPassageDialog|data-open-passage/);
  assert.doesNotMatch(css, /passage-preview|open-passage|passage-dialog/);
  assert.match(css, /grid-template-columns:minmax\(0,1fr\) minmax\(0,1fr\)/);
});
