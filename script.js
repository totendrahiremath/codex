// ===== STATE =====
let state = {
  xp: 0,
  level: 1,
  streak: 1,
  lessonsDone: 0,
  coursesDone: 0,
  currentCourse: null,
  currentLessonIndex: 0,
  selectedAnswer: null,
  wordAnswer: [],
  hearts: 3,
  correctInLesson: 0,
  answered: false,
  username: "Coder",
  avatar: "👨‍💻",
  courseProgress: {},
  earnedBadges: [],
  dailyLessons: 0,
  dailyXP: 0
};

// ===== INIT =====
window.onload = () => {
  loadState();
  updateAllUI();
};

function loadState() {
  const saved = localStorage.getItem("codelearn-state");
  if (saved) {
    state = { ...state, ...JSON.parse(saved) };
  }
}

function saveState() {
  localStorage.setItem("codelearn-state", JSON.stringify(state));
}

// SHOW LOGIN

function showLogin(){

  document.getElementById("login-form").classList.remove("hidden");

  document.getElementById("signup-form").classList.add("hidden");

  document.getElementById("login-tab").classList.add("active-tab");

  document.getElementById("signup-tab").classList.remove("active-tab");
}

// SHOW SIGNUP

function showSignup(){

  document.getElementById("signup-form").classList.remove("hidden");

  document.getElementById("login-form").classList.add("hidden");

  document.getElementById("signup-tab").classList.add("active-tab");

  document.getElementById("login-tab").classList.remove("active-tab");
}

// SIGNUP

function signupUser(){

  let name = document.getElementById("signup-name").value;

  let email = document.getElementById("signup-email").value;

  let password = document.getElementById("signup-password").value;

  if(name && email && password){

    let user = {
      name:name,
      email:email,
      password:password
    };

    localStorage.setItem("codelearnUser", JSON.stringify(user));

    alert("Account Created Successfully");

    showLogin();
  }
  else{
    alert("Please fill all fields");
  }
}

// LOGIN

function loginUser(){

  let email = document.getElementById("login-email").value.trim();

  let password = document.getElementById("login-password").value.trim();

  let savedUser = JSON.parse(localStorage.getItem("codelearnUser"));

  if(savedUser == null){

    alert("Please create account first");

    return;
  }

  if(
    savedUser.email === email &&
    savedUser.password === password
  ){

    document.getElementById("auth-screen").classList.add("hidden");

    document.getElementById("app").classList.remove("hidden");

    document.getElementById("username").innerText = savedUser.name;

    document.getElementById("profile-name").innerText = savedUser.name;
  }
  else{

    alert("Invalid Email or Password");
  }
}
// ===== NAVIGATION =====
function showHome() {
  document.getElementById("splash").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");
  showSection("home");
}

function showSection(name) {
  ["home","courses","lesson-view","progress","profile"].forEach(s => {
    document.getElementById(s)?.classList.add("hidden");
  });
  document.getElementById(name)?.classList.remove("hidden");

  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  const btnMap = { home: 0, courses: 1, progress: 2, profile: 3 };
  if (btnMap[name] !== undefined) {
    document.querySelectorAll(".nav-btn")[btnMap[name]]?.classList.add("active");
  }

  if (name === "courses") renderCourses();
  if (name === "progress") renderProgress();
  if (name === "profile") renderProfile();
}

// ===== HOME UI =====
function updateAllUI() {
  updateHomeUI();
}

function updateHomeUI() {
  // XP / Level
  const xpPerLevel = 100;
  const xpInLevel = state.xp % xpPerLevel;
  const pct = (xpInLevel / xpPerLevel) * 100;
  state.level = Math.floor(state.xp / xpPerLevel) + 1;

  document.getElementById("xp-count").textContent = state.xp;
  document.getElementById("level-count").textContent = state.level;
  document.getElementById("xp-fill").style.width = pct + "%";
  document.getElementById("streak-count").textContent = state.streak;
  document.getElementById("username").textContent = state.username;

  // Stats
  document.getElementById("lessons-done").textContent = state.lessonsDone;
  document.getElementById("total-xp").textContent = state.xp;
  document.getElementById("streak-stat").textContent = state.streak;
  document.getElementById("courses-done").textContent = state.coursesDone;

  // Continue lesson
  const firstInprogress = COURSES.find(c => !c.locked && (state.courseProgress[c.id] || 0) < c.lessons.length);
  if (firstInprogress) {
    const done = state.courseProgress[firstInprogress.id] || 0;
    document.getElementById("continue-lesson").textContent =
      `${firstInprogress.name} - Lesson ${done + 1}`;
    const miniPct = (done / firstInprogress.lessons.length) * 100;
    document.getElementById("mini-fill").style.width = miniPct + "%";
  }

  // Daily goals
  updateDailyGoals();
}

function updateDailyGoals() {
  const g1 = document.getElementById("goal1");
  const g2 = document.getElementById("goal2");
  document.getElementById("goal1-status").textContent = `${state.dailyLessons}/1`;
  document.getElementById("goal2-status").textContent = `${state.dailyXP}/10`;
  if (state.dailyLessons >= 1) g1.classList.add("done");
  if (state.dailyXP >= 10) g2.classList.add("done");
}

// ===== COURSES =====
function renderCourses() {
  const grid = document.getElementById("courses-grid");
  grid.innerHTML = "";

  COURSES.forEach(course => {
    const done = state.courseProgress[course.id] || 0;
    const total = course.lessons.length;
    const pct = Math.round((done / total) * 100);
    const isLocked = course.locked && state.lessonsDone < 6;

    const card = document.createElement("div");
    card.className = `course-card ${isLocked ? "locked" : ""}`;
    card.innerHTML = `
      <div class="course-icon" style="background:${course.color}22">
        <span style="font-size:2rem">${course.icon}</span>
      </div>
      <div class="course-info">
        <h3>${course.name}</h3>
        <p>${course.description}</p>
        <div class="course-bar">
          <div class="course-fill" style="width:${pct}%; background:${course.color}"></div>
        </div>
        <div class="course-meta">
          <span>${done}/${total} lessons</span>
          <span>${pct}% done</span>
          ${done === total && total > 0 ? "<span>✅ Complete</span>" : ""}
        </div>
      </div>
      ${isLocked ? '<i class="fas fa-lock lock-icon"></i>' : '<i class="fas fa-chevron-right"></i>'}
    `;

    if (!isLocked) {
      card.onclick = () => startCourse(course.id);
    } else {
      card.onclick = () => showToast("Complete 6 lessons to unlock! 🔓");
    }

    grid.appendChild(card);
  });
}

// ===== LESSON =====
function startCourse(courseId) {
  state.currentCourse = COURSES.find(c => c.id === courseId);
  state.currentLessonIndex = state.courseProgress[courseId] || 0;

  if (state.currentLessonIndex >= state.currentCourse.lessons.length) {
    state.currentLessonIndex = 0;
    showToast("You already completed this course! 🎉 Starting over...");
  }

  state.hearts = 3;
  state.correctInLesson = 0;
  showSection("lesson-view");
  loadLesson();
}

function loadLesson() {
  const course = state.currentCourse;
  const lesson = course.lessons[state.currentLessonIndex];

  state.selectedAnswer = null;
  state.wordAnswer = [];
  state.answered = false;

  // Progress bar
  const pct = (state.currentLessonIndex / course.lessons.length) * 100;
  document.getElementById("lesson-progress-fill").style.width = pct + "%";

  // Hearts
  ["h1","h2","h3"].forEach((id, i) => {
    const el = document.getElementById(id);
    el.className = i < state.hearts ? "fas fa-heart" : "fas fa-heart lost";
  });

  // Content
  const content = document.getElementById("lesson-content");
  content.innerHTML = `
    <div class="lesson-type">${getTypeLabel(lesson.type)}</div>
    <div class="lesson-question">${lesson.question.replace(/\n/g, "<br>")}</div>
    ${lesson.code ? `<div class="code-block">${formatCode(lesson.code)}</div>` : ""}
  `;

  // Answer area
  const area = document.getElementById("answer-area");
  area.innerHTML = "";
  renderAnswerArea(lesson, area);

  // Reset button
  const btn = document.getElementById("check-btn");
  btn.textContent = "Check Answer";
  btn.className = "check-btn";
  btn.disabled = lesson.type !== "multiple-choice" && lesson.type !== "true-false";

  // Hide feedback
  hideFeedback();
}

function getTypeLabel(type) {
  const labels = {
    "multiple-choice": "Choose the correct answer",
    "fill-blank": "Fill in the blank",
    "word-order": "Put in the right order",
    "true-false": "True or False?"
  };
  return labels[type] || type;
}

function formatCode(code) {
  return code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderAnswerArea(lesson, area) {
  if (lesson.type === "multiple-choice") {
    const div = document.createElement("div");
    div.className = "choices";
    const labels = ["A", "B", "C", "D"];
    lesson.choices.forEach((choice, i) => {
      const btn = document.createElement("button");
      btn.className = "choice-btn";
      btn.innerHTML = `<span class="choice-label">${labels[i]}</span> ${choice}`;
      btn.onclick = () => selectChoice(i, btn);
      div.appendChild(btn);
    });
    area.appendChild(div);
  }

  if (lesson.type === "fill-blank") {
    const div = document.createElement("div");
    div.className = "fill-blank";
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Type your answer here...";
    input.oninput = (e) => {
      state.selectedAnswer = e.target.value.trim().toLowerCase();
      document.getElementById("check-btn").disabled = !state.selectedAnswer;
    };
    input.onkeydown = (e) => { if (e.key === "Enter") checkAnswer(); };
    div.appendChild(input);
    area.appendChild(div);
  }

  if (lesson.type === "word-order") {
    const shuffled = [...lesson.words].sort(() => Math.random() - 0.5);

    const bankDiv = document.createElement("div");
    bankDiv.className = "word-bank";
    bankDiv.id = "word-bank";

    const slotsDiv = document.createElement("div");
    slotsDiv.className = "answer-slots";
    slotsDiv.id = "answer-slots";

    shuffled.forEach((word, i) => {
      const chip = document.createElement("div");
      chip.className = "word-chip";
      chip.textContent = word;
      chip.dataset.idx = i;
      chip.dataset.word = word;
      chip.onclick = () => addWord(chip, word);
      bankDiv.appendChild(chip);
    });

    area.appendChild(bankDiv);
    area.appendChild(slotsDiv);

    document.getElementById("check-btn").disabled = true;
  }

  if (lesson.type === "true-false") {
    const div = document.createElement("div");
    div.className = "true-false";

    const trueBtn = document.createElement("button");
    trueBtn.className = "tf-btn";
    trueBtn.innerHTML = "✅ True";
    trueBtn.onclick = () => selectTF(true, trueBtn, falseBtn);

    const falseBtn = document.createElement("button");
    falseBtn.className = "tf-btn";
    falseBtn.innerHTML = "❌ False";
    falseBtn.onclick = () => selectTF(false, trueBtn, falseBtn);

    div.appendChild(trueBtn);
    div.appendChild(falseBtn);
    area.appendChild(div);
  }
}

function selectChoice(index, btn) {
  if (state.answered) return;
  document.querySelectorAll(".choice-btn").forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");
  state.selectedAnswer = index;
  document.getElementById("check-btn").disabled = false;
}

function selectTF(value, trueBtn, falseBtn) {
  if (state.answered) return;
  trueBtn.classList.remove("selected");
  falseBtn.classList.remove("selected");
  (value ? trueBtn : falseBtn).classList.add("selected");
  state.selectedAnswer = value;
  document.getElementById("check-btn").disabled = false;
}

function addWord(chip, word) {
  if (chip.classList.contains("used") || state.answered) return;
  chip.classList.add("used");
  state.wordAnswer.push(word);

  const slot = document.createElement("div");
  slot.className = "answer-slot";
  slot.innerHTML = `${word} <span class="remove" onclick="removeWord('${word}', this, '${chip.dataset.idx}')">✕</span>`;
  document.getElementById("answer-slots").appendChild(slot);

  const lesson = state.currentCourse.lessons[state.currentLessonIndex];
  document.getElementById("check-btn").disabled =
    state.wordAnswer.length !== lesson.correct.length;
}

function removeWord(word, el, chipIdx) {
  if (state.answered) return;
  const idx = state.wordAnswer.indexOf(word);
  if (idx > -1) state.wordAnswer.splice(idx, 1);
  el.closest(".answer-slot").remove();
  document.querySelector(`.word-chip[data-idx="${chipIdx}"]`)?.classList.remove("used");

  const lesson = state.currentCourse.lessons[state.currentLessonIndex];
  document.getElementById("check-btn").disabled =
    state.wordAnswer.length !== lesson.correct.length;
}

// ===== CHECK ANSWER =====
function checkAnswer() {
  const lesson = state.currentCourse.lessons[state.currentLessonIndex];
  if (state.answered) {
    nextLesson();
    return;
  }

  state.answered = true;
  let isCorrect = false;

  if (lesson.type === "multiple-choice") {
    isCorrect = state.selectedAnswer === lesson.correct;
    document.querySelectorAll(".choice-btn").forEach((btn, i) => {
      if (i === lesson.correct) btn.classList.add("correct");
      else if (i === state.selectedAnswer && !isCorrect) btn.classList.add("wrong");
    });
  }

  if (lesson.type === "fill-blank") {
    isCorrect = state.selectedAnswer === lesson.correct.toLowerCase();
    const input = document.querySelector(".fill-blank input");
    input.style.borderColor = isCorrect ? "var(--success)" : "var(--danger)";
  }

  if (lesson.type === "word-order") {
    isCorrect = JSON.stringify(state.wordAnswer) === JSON.stringify(lesson.correct);
  }

  if (lesson.type === "true-false") {
    isCorrect = state.selectedAnswer === lesson.correct;
    document.querySelectorAll(".tf-btn").forEach(btn => {
      const isTrue = btn.textContent.includes("True");
      if (isTrue === lesson.correct) btn.classList.add("correct");
      else if (btn.classList.contains("selected")) btn.classList.add("wrong");
    });
  }

  if (isCorrect) {
    state.correctInLesson++;
    showFeedback(true, lesson.explanation);
  } else {
    state.hearts--;
    updateHearts();
    showFeedback(false, `Correct answer: ${getCorrectText(lesson)}`);
    if (state.hearts <= 0) {
      setTimeout(() => restartLesson(), 1500);
      return;
    }
  }

  const btn = document.getElementById("check-btn");
  btn.textContent = "Continue →";
  btn.className = "check-btn next-btn";
}

function getCorrectText(lesson) {
  if (lesson.type === "multiple-choice") return lesson.choices[lesson.correct];
  if (lesson.type === "fill-blank") return lesson.correct;
  if (lesson.type === "word-order") return lesson.correct.join(" ");
  if (lesson.type === "true-false") return lesson.correct ? "True" : "False";
  return "";
}

function updateHearts() {
  ["h1","h2","h3"].forEach((id, i) => {
    const el = document.getElementById(id);
    el.className = i < state.hearts ? "fas fa-heart" : "fas fa-heart lost";
  });
}

function nextLesson() {
  hideFeedback();
  const course = state.currentCourse;
  state.currentLessonIndex++;

  if (state.currentLessonIndex >= course.lessons.length) {
    completeLesson();
    return;
  }

  loadLesson();
}

function completeLesson() {
  const course = state.currentCourse;
  const lesson = course.lessons[state.currentLessonIndex - 1];
  const xpEarned = lesson.xp || 10;
  const total = course.lessons.length;
  const wasComplete = (state.courseProgress[course.id] || 0) >= total;

  // Update progress
  state.courseProgress[course.id] = total;
  state.xp += xpEarned * state.correctInLesson;
  state.lessonsDone++;
  state.dailyLessons++;
  state.dailyXP += xpEarned;

  if (!wasComplete) state.coursesDone++;

  checkBadges();
  saveState();

  // Show celebration
  document.getElementById("modal-emoji").textContent = "🎉";
  document.getElementById("modal-title").textContent = `${course.name} Complete!`;
  document.getElementById("modal-msg").textContent = `Amazing work! Keep it up!`;
  document.getElementById("modal-xp").textContent = xpEarned * state.correctInLesson;
  document.getElementById("modal-correct").textContent = state.correctInLesson;
  document.getElementById("modal-total").textContent = total;
  document.getElementById("celebration-modal").classList.remove("hidden");

  updateAllUI();
}

function closeCelebration() {
  document.getElementById("celebration-modal").classList.add("hidden");
  showSection("courses");
}

function restartLesson() {
  state.currentLessonIndex = state.courseProgress[state.currentCourse.id] || 0;
  state.hearts = 3;
  state.correctInLesson = 0;
  loadLesson();
}

// ===== FEEDBACK =====
function showFeedback(correct, msg) {
  const bar = document.getElementById("feedback-bar");
  const content = document.getElementById("feedback-content");
  bar.className = `feedback-bar show ${correct ? "correct-fb" : "wrong-fb"}`;
  content.innerHTML = `
    <span style="font-size:1.5rem">${correct ? "✅" : "❌"}</span>
    <div>
      <strong>${correct ? "Correct!" : "Not quite!"}</strong><br>
      <small>${msg}</small>
    </div>
  `;
}

function hideFeedback() {
  document.getElementById("feedback-bar").className = "feedback-bar";
}

// ===== PROGRESS SECTION =====
function renderProgress() {
  document.getElementById("p-xp").textContent = state.xp;
  document.getElementById("p-streak").textContent = state.streak;
  document.getElementById("p-lessons").textContent = state.lessonsDone;

  // Course progress
  const list = document.getElementById("course-progress-list");
  list.innerHTML = "";
  COURSES.forEach(course => {
    const done = state.courseProgress[course.id] || 0;
    const total = course.lessons.length;
    const pct = Math.round((done / total) * 100);
    const item = document.createElement("div");
    item.className = "course-progress-item";
    item.innerHTML = `
      <div class="icon">${course.icon}</div>
      <div class="info">
        <h4>${course.name}</h4>
        <div class="bar">
          <div class="fill" style="width:${pct}%; background:${course.color}"></div>
        </div>
      </div>
      <div class="pct">${pct}%</div>
    `;
    list.appendChild(item);
  });

  // Badges
  const bg = document.getElementById("badges-grid");
  bg.innerHTML = "";
  BADGES.forEach(badge => {
    const earned = state.earnedBadges.includes(badge.id);
    const item = document.createElement("div");
    item.className = `badge-item ${earned ? "earned" : "locked-badge"}`;
    item.innerHTML = `
      <div class="badge-emoji">${badge.emoji}</div>
      <h4>${badge.name}</h4>
      <p>${badge.desc}</p>
      ${earned ? "<small>✅ Earned</small>" : "<small>🔒 Locked</small>"}
    `;
    bg.appendChild(item);
  });
}

// ===== BADGES =====
function checkBadges() {
  BADGES.forEach(badge => {
    if (state.earnedBadges.includes(badge.id)) return;

    let earned = false;
    if (badge.req && !badge.xpBased && !badge.streakReq)
      earned = state.lessonsDone >= badge.req;
    if (badge.xpBased)
      earned = state.xp >= badge.req;
    if (badge.streakReq)
      earned = state.streak >= badge.streakReq;
    if (badge.courseId)
      earned = (state.courseProgress[badge.courseId] || 0) >=
        (COURSES.find(c => c.id === badge.courseId)?.lessons.length || 999);
    if (badge.perfect)
      earned = state.correctInLesson > 0 &&
        state.correctInLesson ===
        state.currentCourse?.lessons[state.currentLessonIndex - 1]?.xp > 0;

    if (earned) {
      state.earnedBadges.push(badge.id);
      showToast(`🏅 Badge Earned: ${badge.name}!`);
    }
  });
}

// ===== PROFILE =====
function renderProfile() {
  document.getElementById("avatar").textContent = state.avatar;
  document.getElementById("profile-name").textContent = state.username;
  document.getElementById("profile-level").textContent = state.level;
  document.getElementById("name-input").value = state.username;
}

function updateName(name) {
  if (!name) return;
  state.username = name;
  document.getElementById("username").textContent = name;
  document.getElementById("profile-name").textContent = name;
  saveState();
}

function setAvatar(emoji) {
  state.avatar = emoji;
  document.getElementById("avatar").textContent = emoji;
  saveState();
}

function setDailyGoal(val) {
  showToast(`Daily goal set to ${val} ✅`);
}

function resetProgress() {
  if (confirm("Reset all progress? This cannot be undone!")) {
    localStorage.removeItem("codelearn-state");
    location.reload();
  }
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.createElement("div");
  toast.style.cssText = `
    position: fixed; top: 20px; left: 50%;
    transform: translateX(-50%);
    background: var(--card2);
    color: white;
    padding: 12px 25px;
    border-radius: 50px;
    font-size: 0.9rem;
    z-index: 9999;
    animation: fadeUp 0.3s ease;
    border: 1px solid rgba(255,255,255,0.1);
    white-space: nowrap;
  `;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}
function openAuth(){

  document.getElementById("splash").classList.add("hidden");

  document.getElementById("auth-screen").classList.remove("hidden");
}
// Example: Fetch data from backend
async function fetchData() {
    const response = await fetch('http://localhost:3000/api/data');
    const result = await response.json();
    console.log(result);
}
function compileCode() {
    const code = document.getElementById('terminal-editor').value;
    const output = document.getElementById('terminal-output');

    output.textContent = "Compiling...\n";

    // Simple C program simulation
    if (code.includes('printf("Hello World")') ||
        code.includes('printf("Hello World\\n")')) {

        output.textContent +=
            "No errors.\nRunning program...\nHello World";
    }

    else if (code.includes('printf("Welcome")')) {

        output.textContent +=
            "No errors.\nRunning program...\nWelcome";
    }

    else if (code.includes('printf("Java")')) {

        output.textContent +=
            "No errors.\nRunning program...\nJava";
    }

    else if (code.includes('printf')) {

        let match = code.match(/printf\("([^"]*)"\)/);

        if (match) {
            output.textContent +=
                "No errors.\nRunning program...\n" + match[1];
        } else {
            output.textContent +=
                "Syntax Error";
        }
    }

    else {
        output.textContent +=
            "Error: No valid printf statement found.";
    }
}
       


// Example: Send data to backend
async function sendData(payload) {
    const response = await fetch('http://localhost:3000/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    const result = await response.json();
    console.log(result);
}
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend files (goes up one level to the codex folder)
app.use(express.static(path.join(__dirname, '..')));

// Simple test route
app.get('/api/test', (req, res) => {
    res.json({ message: "Backend is working!" });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});