const core = window.TOEICCore;
const $ = (selector) => document.querySelector(selector);

const STORAGE_KEYS = {
  examDate: "toeicExamDate",
  practiceLog: "toeicPracticeLog",
  sleepTimes: "toeicSleepTimes",
  sleepChecks: "toeicSleepChecks",
  scores: "toeicScores",
  wordIndex: "toeicWordIndex",
};

const defaultExamDate = "2026-09-20";
const dateInput = $("#exam-date");
dateInput.value = localStorage.getItem(STORAGE_KEYS.examDate) || defaultExamDate;
let selectedStudyDate = getLocalDateKey();

function readJson(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    $("#voice-status").textContent = "瀏覽器目前無法保存資料；頁面仍可繼續練習。";
  }
}

function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[character]));
}

function escapeAttribute(value) {
  return escapeHtml(value).replace(/\r?\n/g, "&#10;");
}

function formatExamDate(value) {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  const weekdays = ["日", "一", "二", "三", "四", "五", "六"];
  return `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}（${weekdays[date.getDay()]}）`;
}

function getStudyEntry(questions, studyDate = selectedStudyDate) {
  const log = readJson(STORAGE_KEYS.practiceLog, {});
  return core.getPracticeEntry(log, questions, studyDate);
}

function getCurrentQuestions(studyDate = selectedStudyDate) {
  return core.getDailyQuestionSet(core.dailyQuestionSets, dateInput.value, studyDate);
}

function getPlanMinimumDate() {
  const today = getLocalDateKey();
  const examDate = new Date(`${dateInput.value}T00:00:00`);
  if (Number.isNaN(examDate.getTime())) return today;
  examDate.setDate(examDate.getDate() - 31);
  const minimum = getLocalDateKey(examDate);
  return minimum > today ? today : minimum;
}

function syncStudyDateControl() {
  const today = getLocalDateKey();
  selectedStudyDate = core.normalizeStudyDate(selectedStudyDate || today, dateInput.value, today);
  const studyDateInput = $("#study-date");
  if (!studyDateInput) return;
  studyDateInput.min = getPlanMinimumDate();
  studyDateInput.max = today;
  studyDateInput.value = selectedStudyDate;
}

function getSelectedAnswer(entry, question) {
  return Object.prototype.hasOwnProperty.call(entry.answers, question.id)
    ? Number(entry.answers[question.id])
    : undefined;
}

function countCurrentAnswers(questions, entry) {
  const answered = questions.filter((question) => getSelectedAnswer(entry, question) !== undefined);
  const correct = answered.filter((question) => getSelectedAnswer(entry, question) === question.answer).length;
  return { answered: answered.length, correct };
}

function renderCountdown() {
  const value = dateInput.value;
  if (!value) return;
  localStorage.setItem(STORAGE_KEYS.examDate, value);
  const daysLeft = core.getDaysLeft(value, getLocalDateKey());
  const shownDays = Math.max(0, daysLeft);
  $("#days-left").textContent = shownDays;
  if (daysLeft > 0) {
    $("#countdown-message").textContent = `${formatExamDate(value)} 09:30 · 還有 ${daysLeft} 天，今天完成三題。`;
  } else if (daysLeft === 0) {
    $("#countdown-message").textContent = `${formatExamDate(value)} 09:30 · 今天就是你的舞台，照平常節奏來。`;
  } else {
    $("#countdown-message").textContent = `${formatExamDate(value)} · 這個日期已經過了，請選下一個考試日。`;
  }
  renderRoadmap(daysLeft);
  renderSleepPlan(daysLeft);
  syncStudyDateControl();
  renderDailyMission(daysLeft, selectedStudyDate);
}

function renderRoadmap(daysLeft) {
  const current = core.getSprintPhase(daysLeft);
  $("#roadmap-note").textContent = daysLeft > 0
    ? `還有 ${daysLeft} 天，約 ${Math.ceil(daysLeft / 7)} 週；四段節奏足夠，不必硬湊八週。`
    : "今天先把狀態收好；如果是重新安排，請選新的考試日期。";
  $("#roadmap").innerHTML = core.sprintPhases.map((phase) => `
    <article class="week ${phase.key === current.key ? "current" : ""}">
      <span class="week-number">${escapeHtml(phase.week)}</span>
      <span class="week-range">${escapeHtml(phase.range)}</span>
      <h3>${escapeHtml(phase.title)}</h3>
      <p>${escapeHtml(phase.body)}</p>
    </article>
  `).join("");
}

function renderDailyMission(daysLeft, studyDate = selectedStudyDate) {
  selectedStudyDate = core.normalizeStudyDate(studyDate, dateInput.value, getLocalDateKey());
  syncStudyDateControl();
  const questions = getCurrentQuestions(selectedStudyDate);
  const entry = getStudyEntry(questions, selectedStudyDate);
  const current = countCurrentAnswers(questions, entry);
  const log = readJson(STORAGE_KEYS.practiceLog, {});
  const momentum = core.calculateMomentum(log);
  const todayScore = current.answered * 4 + current.correct * 5;
  const studyDaysLeft = core.getPlanDay(dateInput.value, selectedStudyDate);
  const viewingToday = selectedStudyDate === getLocalDateKey();

  $("#completion").textContent = `${current.answered} / ${questions.length}`;
  $("#day-counter").textContent = `D-${studyDaysLeft}`;
  $("#study-day-label").textContent = `D-${studyDaysLeft} · ${selectedStudyDate.slice(5).replace("-", "/")}`;
  $("#study-date-note").textContent = viewingToday
    ? "今天的三題會依系統日期自動載入；完成後可回來複習錯題。"
    : `正在複習 ${formatExamDate(selectedStudyDate)} 的 D-${studyDaysLeft} 任務；作答會保存在這個日期。`;
  $("#progress-fill").style.width = `${questions.length ? (current.answered / questions.length) * 100 : 0}%`;
  $("#momentum-score").textContent = `${momentum.score} / 860`;
  $("#momentum-fill").style.width = `${momentum.percent}%`;
  $("#momentum-note").textContent = `已練 ${momentum.daysPracticed} 天、完成 ${momentum.answered} 題；今日 +${todayScore} 分。這是學習動能估算，不是正式模考分數。`;

  if (current.answered === questions.length && current.correct === questions.length) {
    $("#focus-note").textContent = "三題全對。請再按一次每題的喇叭，把正確句型唸進反應裡。";
  } else if (current.answered === questions.length) {
    $("#focus-note").textContent = "三題已完成。錯題不是扣分，是下一次的得分提示；先看解析，再跟讀關鍵字。";
  } else {
    $("#focus-note").textContent = `D-${studyDaysLeft} ${viewingToday ? "今日" : "複習日"}策略：先做完三題，再花 5 分鐘跟讀檢討。短、準、可完成。`;
  }

  $("#task-list").innerHTML = questions.map((question, index) => {
    const selected = getSelectedAnswer(entry, question);
    const status = selected === undefined ? "待作答" : selected === question.answer ? "答對，已加分" : "答錯，請看解析";
    return `
      <div class="task ${selected !== undefined ? "done" : ""}">
        <span class="task-mark">${selected !== undefined ? "✓" : index + 1}</span>
        <p>${escapeHtml(question.shortLabel)}<br><small>${escapeHtml(question.type)} · ${status}</small></p>
      </div>
    `;
  }).join("");

  $("#practice-grid").innerHTML = questions.map((question, index) => renderQuestion(question, index, getSelectedAnswer(entry, question))).join("");
}

function renderQuestion(question, index, selectedAnswer) {
  const isAnswered = selectedAnswer !== undefined;
  const letter = (choiceIndex) => String.fromCharCode(65 + choiceIndex);
  const options = question.choices.map((choice, choiceIndex) => {
    let state = "";
    if (isAnswered && choiceIndex === question.answer) state = "correct";
    if (isAnswered && choiceIndex === selectedAnswer && selectedAnswer !== question.answer) state = "wrong";
    return `<button class="option ${state}" type="button" data-answer="${escapeAttribute(question.id)}" data-choice="${choiceIndex}" ${isAnswered ? "disabled" : ""}>
      <span>${letter(choiceIndex)}.</span> ${escapeHtml(choice)}
    </button>`;
  }).join("");

  const passage = question.passage ? `
    <div class="passage-wrap">
      <p class="passage">${escapeHtml(question.passage).replace(/\r?\n/g, "<br>")}</p>
      <button class="speak-link" type="button" data-speak="${escapeAttribute(question.passage)}">🔊 聽短文</button>
    </div>
  ` : "";
  const review = isAnswered ? renderReview(question, selectedAnswer, letter) : "";

  return `
    <article class="question ${isAnswered ? "answered" : ""}">
      <div class="question-topline"><span class="question-number">Q${index + 1}</span><span class="question-type">${escapeHtml(question.type)}</span></div>
      ${passage}
      <div class="question-prompt"><h3>${escapeHtml(question.question)}</h3><button class="speak-link" type="button" data-speak="${escapeAttribute(question.question)}">🔊 聽題目</button></div>
      <div class="options">${options}</div>
      ${review}
    </article>
  `;
}

function renderReview(question, selectedAnswer, letter) {
  const correct = selectedAnswer === question.answer;
  const review = question.review;
  const vocabulary = review.vocabulary.map((item) => `
    <div class="review-word">
      <div><strong>${escapeHtml(item.word)}</strong> <small>${escapeHtml(item.pos)} · ${escapeHtml(item.pronunciation)}</small></div>
      <button class="speak-link" type="button" data-speak="${escapeAttribute(item.word)}">🔊 單字</button>
      <p>${escapeHtml(item.meaning)}</p>
      <p class="word-root">${escapeHtml(item.root)}</p>
      <p class="word-example">${escapeHtml(item.example)}</p>
      <button class="speak-link" type="button" data-speak="${escapeAttribute(item.example)}">🔊 例句</button>
    </div>
  `).join("");
  return `
    <div class="review show">
      <p class="answer-result ${correct ? "is-correct" : "is-wrong"}"><b>${correct ? "答對 +9" : "先記住這題"}</b>　正解：${letter(question.answer)}. ${escapeHtml(question.choices[question.answer])}</p>
      <p><strong>解題：</strong>${escapeHtml(review.summary)}</p>
      <p>${escapeHtml(review.explanation)}</p>
      <p class="common-trap"><strong>常見陷阱：</strong>${escapeHtml(review.trap)}</p>
      <div class="review-vocabulary"><p class="review-label">檢討單字｜小字請跟著唸</p>${vocabulary}</div>
    </div>
  `;
}

function saveAnswer(questionId, choice) {
  const questions = getCurrentQuestions(selectedStudyDate);
  const question = questions.find((item) => item.id === questionId);
  if (!question) return;
  const entry = getStudyEntry(questions, selectedStudyDate);
  if (getSelectedAnswer(entry, question) !== undefined) return;
  entry.answers[questionId] = choice;
  entry.correct = questions.filter((item) => getSelectedAnswer(entry, item) === item.answer).length;
  const log = readJson(STORAGE_KEYS.practiceLog, {});
  log[selectedStudyDate] = entry;
  writeJson(STORAGE_KEYS.practiceLog, log);
  renderDailyMission(core.getDaysLeft(dateInput.value, getLocalDateKey()), selectedStudyDate);
}

function getSleepChecks() {
  const checks = readJson(STORAGE_KEYS.sleepChecks, {});
  return checks[getLocalDateKey()] || {};
}

function renderSleepPlan(daysLeft) {
  const savedTimes = readJson(STORAGE_KEYS.sleepTimes, {});
  if (savedTimes.bedtime) $("#bedtime").value = savedTimes.bedtime;
  if (savedTimes.waketime) $("#waketime").value = savedTimes.waketime;
  const steps = core.buildSleepSteps($("#bedtime").value, $("#waketime").value, daysLeft);
  const checks = getSleepChecks();
  const wakeMinutes = timeToMinutes($("#waketime").value);
  const wakeMessage = wakeMinutes <= 570
    ? `目前設定 ${$("#waketime").value} 起床，已經早於 09:30；接下來把穩定度練起來。`
    : `目前設定 ${$("#waketime").value} 起床，先每兩天提早 15 分鐘，目標是不再踩 09:30 的線。`;
  $("#sleep-status").innerHTML = `${wakeMessage}<br>考試日目標：<b>23:00 前睡、06:50 起床</b>，07:30 前吃完早餐。`;
  $("#sleep-steps").innerHTML = steps.map((step, index) => `
    <label class="sleep-step ${step.active ? "active" : ""} ${checks[index] ? "checked" : ""}">
      <span class="sleep-step-copy"><small>${escapeHtml(step.period)}${step.active ? " · 現在進行" : ""}</small><b>${escapeHtml(step.title)}</b><span>${escapeHtml(step.bedtime)} 睡／${escapeHtml(step.wake)} 起 · ${escapeHtml(step.habit)}</span></span>
      <input type="checkbox" data-sleep-step="${index}" ${checks[index] ? "checked" : ""} aria-label="完成 ${escapeAttribute(step.title)}">
    </label>
  `).join("");
}

function timeToMinutes(value) {
  const [hours, minutes] = String(value || "00:00").split(":").map(Number);
  return (hours * 60) + minutes;
}

function saveSleepCheck(index, checked) {
  const allChecks = readJson(STORAGE_KEYS.sleepChecks, {});
  const todayChecks = allChecks[getLocalDateKey()] || {};
  todayChecks[index] = checked;
  allChecks[getLocalDateKey()] = todayChecks;
  writeJson(STORAGE_KEYS.sleepChecks, allChecks);
}

function speak(text) {
  const status = $("#voice-status");
  const speechText = core.prepareSpeechText(text);
  if (!speechText) {
    status.textContent = "這段文字沒有可朗讀的內容。";
    return;
  }
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    status.textContent = "這個瀏覽器不支援內建朗讀；可以直接看音標，或改用 Chrome／Edge 開啟。";
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(speechText);
  utterance.lang = "en-US";
  utterance.rate = 0.78;
  utterance.pitch = 1;
  utterance.onstart = () => { status.textContent = "正在朗讀美式發音……跟著唸一遍，記憶會更牢。"; };
  utterance.onend = () => { status.textContent = "朗讀完成。再唸一次，讓嘴巴也加入記憶。"; };
  window.speechSynthesis.speak(utterance);
}

function renderScores() {
  const scores = readJson(STORAGE_KEYS.scores, []);
  $("#score-empty").hidden = !!scores.length;
  $("#score-history").innerHTML = scores
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .map((score) => `<div class="score-record"><span>${escapeHtml(score.date)}<br><small>${escapeHtml(score.name)}</small></span><strong>${Number(score.listening) + Number(score.reading)}</strong></div>`)
    .join("");
}

let wordIndex = Number(localStorage.getItem(STORAGE_KEYS.wordIndex) || 0);
function renderWord() {
  const word = core.quickReviewWords[wordIndex % core.quickReviewWords.length];
  $("#word").textContent = word.word;
  $("#pos").textContent = word.pos;
  $("#pronunciation").textContent = word.pronunciation;
  $("#meaning").textContent = word.meaning;
  $("#etymology").textContent = word.root;
  $("#example").textContent = word.example;
  $("#toeic-tag").textContent = word.tag;
}

dateInput.addEventListener("change", renderCountdown);
$("#study-date").addEventListener("change", () => {
  selectedStudyDate = core.normalizeStudyDate($("#study-date").value, dateInput.value, getLocalDateKey());
  renderDailyMission(core.getDaysLeft(dateInput.value, getLocalDateKey()), selectedStudyDate);
});
$("#today-study").addEventListener("click", () => {
  selectedStudyDate = getLocalDateKey();
  renderDailyMission(core.getDaysLeft(dateInput.value, selectedStudyDate), selectedStudyDate);
});
$("#start-today").addEventListener("click", () => $("#today").scrollIntoView({ behavior: "smooth", block: "center" }));
$("#reset-day").addEventListener("click", () => {
  const log = readJson(STORAGE_KEYS.practiceLog, {});
  delete log[selectedStudyDate];
  writeJson(STORAGE_KEYS.practiceLog, log);
  if (selectedStudyDate === getLocalDateKey()) {
    const checks = readJson(STORAGE_KEYS.sleepChecks, {});
    delete checks[getLocalDateKey()];
    writeJson(STORAGE_KEYS.sleepChecks, checks);
  }
  renderCountdown();
});
$("#bedtime").addEventListener("change", () => {
  const times = readJson(STORAGE_KEYS.sleepTimes, {});
  times.bedtime = $("#bedtime").value;
  writeJson(STORAGE_KEYS.sleepTimes, times);
  renderSleepPlan(core.getDaysLeft(dateInput.value, getLocalDateKey()));
});
$("#waketime").addEventListener("change", () => {
  const times = readJson(STORAGE_KEYS.sleepTimes, {});
  times.waketime = $("#waketime").value;
  writeJson(STORAGE_KEYS.sleepTimes, times);
  renderSleepPlan(core.getDaysLeft(dateInput.value, getLocalDateKey()));
});
$("#add-score").addEventListener("click", () => {
  $("#score-dialog").showModal();
  $("#score-form [name=date]").value = getLocalDateKey();
});
$("#close-score-dialog").addEventListener("click", () => {
  $("#score-dialog").close();
});
$("#score-form").addEventListener("submit", (event) => {
  if (event.submitter?.value !== "save") return;
  const data = Object.fromEntries(new FormData(event.target));
  const scores = readJson(STORAGE_KEYS.scores, []);
  scores.push(data);
  writeJson(STORAGE_KEYS.scores, scores);
  renderScores();
});
$("#new-word").addEventListener("click", () => {
  wordIndex = (wordIndex + 1) % core.quickReviewWords.length;
  localStorage.setItem(STORAGE_KEYS.wordIndex, String(wordIndex));
  renderWord();
});

document.addEventListener("click", (event) => {
  const answerButton = event.target.closest("[data-answer]");
  if (answerButton) {
    saveAnswer(answerButton.dataset.answer, Number(answerButton.dataset.choice));
    return;
  }
  const speakButton = event.target.closest("[data-speak]");
  if (speakButton) {
    speak(speakButton.dataset.speak);
    return;
  }
  const targetButton = event.target.closest("[data-speak-target]");
  if (targetButton) {
    const target = document.getElementById(targetButton.dataset.speakTarget);
    if (target) speak(target.textContent);
  }
});

document.addEventListener("change", (event) => {
  const sleepCheckbox = event.target.closest("[data-sleep-step]");
  if (!sleepCheckbox) return;
  saveSleepCheck(sleepCheckbox.dataset.sleepStep, sleepCheckbox.checked);
  sleepCheckbox.closest(".sleep-step").classList.toggle("checked", sleepCheckbox.checked);
});

renderWord();
renderScores();
renderCountdown();
