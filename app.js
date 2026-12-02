const {
  levelOptions,
  bank,
  codingBanks,
  japaneseWordBank,
  japaneseGrammarBank,
  japaneseReadingBank,
  japaneseListeningBank,
  ieltsQuestionBank,
  learningLessons
} = window.SkillLabData;
const t = window.SkillLabI18n.t;
    const trackNames = { japanese: "Japanese", english: "IELTS English", programming: "Technology" };
    const learningCourseNames = { japanese: "JLPT Japanese", english: "IELTS English", programming: "Technology" };
    const japaneseCategoryNames = {
      mixed: "Mixed practice",
      kanji: "Kanji",
      grammar: "Grammar",
      vocabulary: "Vocabulary",
      reading: "Reading",
      listening: "Listening",
      exam: "Exam strategies",
      writing: "Writing",
      speaking: "Speaking",
      technology: "Technology"
    };
    const paceSeconds = { slow: 30, medium: 20, fast: 10 };
    const paceHints = {
      slow: "30 seconds per question · no rush",
      medium: "20 seconds per question · steady and focused",
      fast: "10 seconds per question · quick-fire mode"
    };
    let track = "japanese";
    let pace = "medium";
    let questions = [];
    let sessionQuestionPrompts = new Set();
    let lastQuestionCategory = "";
    let questionPoolExhausted = false;
    let currentListeningScript = "";
    let currentListeningLanguage = "ja-JP";
    let activeLessonCourse = "japanese";
    let activeLesson = null;
    let completedLessons = new Set();
    let questionIndex = 0;
    let score = 0;
    let answeredCount = 0;
    let unlimited = false;
    let sessionAnswers = [];
    let secondsLeft = 20;
    let timerId = null;
    let answered = false;
    let selectedAnswer = null;

    const $ = (selector) => document.querySelector(selector);
    const levelSelect = $("#level-select");
    const codingSelect = $("#coding-select");
    const japaneseCategory = $("#japanese-category");
    const englishCategory = $("#english-category");

    function currentLevel() { return levelSelect.value; }
    function levelGroup() {
      const index = levelOptions[track][0].indexOf(currentLevel());
      if (track === "programming") return index === 0 ? "beginner" : index === 1 ? "intermediate" : "advanced";
      if (track === "japanese") return index <= 1 ? "beginner" : index === 2 ? "intermediate" : "advanced";
      return index <= 1 ? "beginner" : index <= 3 ? "intermediate" : "advanced";
    }
    function fillLevels() {
      const values = levelOptions[track][0];
      levelSelect.replaceChildren();
      values.forEach((value) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value.split(" · ").map((part) => t(part)).join(" · ");
        levelSelect.append(option);
      });
      $("#language-field").style.display = track === "programming" ? "" : "none";
      $("#japanese-category-field").style.display = track === "japanese" ? "" : "none";
      $("#english-category-field").hidden = track !== "english";
      $("#jlpt-resource-link").hidden = track !== "japanese";
      $("#jlpt-resource-note").hidden = track !== "japanese";
      updateSummary();
    }
    function updateSummary() {
      if (!currentLevel()) return;
      const level = t(currentLevel().split(" · ")[0]);
      const count = $("#count-select").value;
      const sessionLength = count === "unlimited" ? t("Unlimited practice") : t("{count} questions", { count });
      const selectedCategory = track === "japanese" ? japaneseCategory.value : track === "english" ? englishCategory.value : "";
      const category = selectedCategory ? t(japaneseCategoryNames[selectedCategory]) : "";
      $("#summary-text").textContent = track === "programming"
        ? t("{track} · {technology} · {level} · {sessionLength}", {
          track: t(trackNames[track]), technology: codingSelect.value, level, sessionLength
        })
        : t("{track} · {level}{category} · {sessionLength}", {
          track: t(trackNames[track]), level, category: category ? ` · ${category}` : "", sessionLength
        });
    }
    function setTrack(nextTrack) {
      track = nextTrack;
      document.querySelectorAll(".track").forEach((button) => {
        const active = button.dataset.track === track;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      fillLevels();
    }
    function setPace(nextPace) {
      pace = nextPace;
      document.querySelectorAll(".pace").forEach((button) => {
        const active = button.dataset.pace === pace;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      $("#pace-hint").textContent = t(paceHints[pace]);
    }
    function switchView(view) {
      $("#login-view").classList.toggle("active", view === "login");
      $("#app-shell").hidden = view === "login";
      $("#return-home-button").hidden = view === "login" || view === "home";
      $("#home-view").classList.toggle("active", view === "home");
      $("#quiz-view").classList.toggle("active", view === "quiz");
      $("#lesson-page-view").classList.toggle("active", view === "lesson");
    }
    function returnToHome() {
      const inQuiz = $("#quiz-view").classList.contains("active");
      const showingResults = !$("#result-content").hidden;
      if (inQuiz && !showingResults) {
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
        if (unlimited && answeredCount > 0) finishSession();
        else {
          clearInterval(timerId);
          unlimited = false;
        }
      }
      switchView("home");
      refreshStats();
    }
    function randomItem(items) {
      return items[Math.floor(Math.random() * items.length)];
    }
    function chooseQuestion(candidates) {
      const unseen = candidates.filter((question) => !sessionQuestionPrompts.has(question[0]));
      return unseen.length ? randomItem(unseen) : null;
    }
    function getJapaneseQuestions(category, level) {
      const comprehensionBank = category === "reading"
        ? japaneseReadingBank
        : category === "listening" ? japaneseListeningBank : null;
      if (comprehensionBank) {
        return comprehensionBank[level].map((question) => [...question.slice(0, 5), category, question[5]]);
      }
      if (category === "grammar") {
        return japaneseGrammarBank[level].map((question) => [...question, category]);
      }

      const words = japaneseWordBank[level];
      const answerIndex = category === "kanji" ? 1 : 2;
      return words.map((word) => {
        const correctAnswer = word[answerIndex];
        const answers = [correctAnswer, ...words
          .filter((entry) => entry !== word)
          .map((entry) => entry[answerIndex])
          .sort(() => Math.random() - .5)
          .slice(0, 3)]
          .sort(() => Math.random() - .5);
        const correct = answers.indexOf(correctAnswer);
        if (category === "kanji") {
          return [`「${word[0]}」の読み方はどれですか？`, "Choose the correct reading.", answers, correct, `${word[0]} is read ${word[1]} and means “${word[2]}.”`, category];
        }
        return [`「${word[0]}」means what in English?`, "Choose the closest meaning.", answers, correct, `${word[0]} (${word[1]}) means “${word[2]}.”`, category];
      });
    }
    function getJapaneseQuestion() {
      const level = currentLevel().slice(0, 2);
      const selectedCategory = japaneseCategory.value;
      const categories = selectedCategory === "mixed" ? ["kanji", "grammar", "vocabulary"] : [selectedCategory];
      const candidateSets = categories.map((category) => ({
        category,
        questions: getJapaneseQuestions(category, level)
      }));
      const unseenSets = candidateSets.filter(({ questions: candidates }) =>
        candidates.some((question) => !sessionQuestionPrompts.has(question[0]))
      );
      if (!unseenSets.length) return null;
      const otherCategorySets = unseenSets.filter(({ category }) => category !== lastQuestionCategory);
      const selectedSet = randomItem(otherCategorySets.length ? otherCategorySets : unseenSets);
      return chooseQuestion(selectedSet.questions);
    }
    function getIELTSQuestion() {
      const selectedCategory = englishCategory.value;
      const categories = selectedCategory === "mixed"
        ? ["vocabulary", "grammar", "reading", "listening", "exam"]
        : [selectedCategory];
      const candidateSets = categories.map((category) => ({
        category,
        questions: ieltsQuestionBank[levelGroup()][category]
      }));
      const unseenSets = candidateSets.filter(({ questions: candidates }) =>
        candidates && candidates.some((question) => !sessionQuestionPrompts.has(question[0]))
      );
      if (!unseenSets.length) return null;
      const otherCategorySets = unseenSets.filter(({ category }) => category !== lastQuestionCategory);
      const selectedSet = randomItem(otherCategorySets.length ? otherCategorySets : unseenSets);
      return chooseQuestion(selectedSet.questions);
    }
    function getNextQuestion() {
      let question;
      if (track === "japanese") {
        question = getJapaneseQuestion();
      } else if (track === "english") {
        question = getIELTSQuestion();
      } else {
        const source = codingBanks[codingSelect.value]
          ? codingBanks[codingSelect.value][levelGroup()]
          : bank.english[levelGroup()];
        question = chooseQuestion(source);
      }
      if (!question) return null;
      const nextQuestion = question.slice();
      nextQuestion[2] = question[2].slice();
      sessionQuestionPrompts.add(nextQuestion[0]);
      lastQuestionCategory = nextQuestion[5] || "";
      return nextQuestion;
    }
    function startSession() {
      unlimited = $("#count-select").value === "unlimited";
      const count = Number($("#count-select").value);
      sessionQuestionPrompts = new Set();
      lastQuestionCategory = "";
      questionPoolExhausted = false;
      questions = [];
      if (!unlimited) {
        for (let index = 0; index < count; index += 1) {
          const question = getNextQuestion();
          if (!question) {
            questionPoolExhausted = true;
            break;
          }
          questions.push(question);
        }
      }
      questionIndex = 0;
      score = 0;
      answeredCount = 0;
      sessionAnswers = [];
      $("#quit-button").textContent = t(unlimited ? "Finish session" : "← End session");
      $("#question-content").hidden = false;
      $("#result-content").hidden = true;
      switchView("quiz");
      renderQuestion();
    }
    function renderQuestion() {
      clearInterval(timerId);
      answered = false;
      selectedAnswer = null;
      if (unlimited && questionIndex >= questions.length) {
        const nextQuestion = getNextQuestion();
        if (!nextQuestion) {
          questionPoolExhausted = true;
          unlimited = false;
          finishSession();
          return;
        }
        questions.push(nextQuestion);
      }
      const question = questions[questionIndex];
      const correctAnswer = question[2][question[3]];
      question[2] = question[2].slice().sort(() => Math.random() - .5);
      question[3] = question[2].indexOf(correctAnswer);
      const total = questions.length;
      $("#question-count").textContent = unlimited
        ? t("Question {current} · Endless", { current: questionIndex + 1 })
        : t("Question {current} of {total}", { current: questionIndex + 1, total });
      const level = t(currentLevel().split(" · ")[0]);
      const categoryLabel = question[5] ? t(japaneseCategoryNames[question[5]] || question[5]) : "";
      const trackLabel = t(trackNames[track]);
      $("#quiz-track-label").textContent = track === "programming"
        ? `${trackLabel} · ${codingSelect.value} · ${level}`
        : `${trackLabel} · ${level}${track === "japanese" ? ` · ${categoryLabel}` : ""}`;
      const progress = unlimited ? ((questionIndex % 10) + 1) * 10 : (questionIndex / total) * 100;
      $("#quiz-progress-fill").style.width = `${progress}%`;
      $("#question-tag").textContent = track === "japanese"
        ? `${categoryLabel} · ${level}`
        : track === "programming" ? codingSelect.value.toUpperCase() : `${trackLabel.toUpperCase()} ${t("Practice").toUpperCase()}`;
      const isReading = question[5] === "reading";
      const isListening = question[5] === "listening";
      $("#reading-passage").hidden = !isReading;
      $("#reading-passage-text").textContent = isReading ? question[6] : "";
      $("#listening-control").hidden = !isListening;
      $("#listen-button").hidden = !isListening;
      $("#listening-status").hidden = !isListening;
      $("#listening-status").textContent = isListening ? t("Tap play to hear the conversation. You can replay it.") : "";
      currentListeningScript = isListening ? question[6] : "";
      currentListeningLanguage = track === "english" ? "en-GB" : "ja-JP";
      $("#question-text").textContent = question[0];
      $("#question-instruction").textContent = t(question[1]);
      $("#feedback").className = "feedback";
      $("#feedback").innerHTML = "";
      const answers = $("#answers");
      answers.replaceChildren();
      question[2].forEach((answer, index) => {
        const button = document.createElement("button");
        button.className = "answer";
        button.dataset.answer = String(index);
        const key = document.createElement("span");
        key.className = "key";
        key.textContent = String.fromCharCode(65 + index);
        const text = document.createElement("span");
        text.textContent = answer;
        button.append(key, text);
        button.addEventListener("click", () => chooseAnswer(index));
        answers.append(button);
      });
      startTimer();
    }
    function playListeningAudio() {
      if (!currentListeningScript) return;
      if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
        $("#listening-status").textContent = t("Audio playback is not supported in this browser.");
        return;
      }
      const synthesis = window.speechSynthesis;
      try {
        synthesis.cancel();
        const utterance = new window.SpeechSynthesisUtterance(currentListeningScript);
        utterance.lang = currentListeningLanguage;
        utterance.rate = 0.85;
        utterance.onstart = () => { $("#listening-status").textContent = t("Playing audio…"); };
        utterance.onend = () => { $("#listening-status").textContent = t("Audio finished. Replay it if you want to listen again."); };
        utterance.onerror = (event) => {
          console.error("Unable to play the listening audio.", event.error || event);
          $("#listening-status").textContent = t("Audio could not be played. Try another browser.");
        };
        synthesis.speak(utterance);
        $("#listening-status").textContent = t("Playing audio…");
      } catch (error) {
        console.error("Unable to start listening audio.", error);
        $("#listening-status").textContent = t("Audio could not be played. Try another browser.");
      }
    }
    function startTimer() {
      secondsLeft = paceSeconds[pace];
      updateTimer();
      timerId = setInterval(() => {
        secondsLeft -= 1;
        updateTimer();
        if (secondsLeft <= 0) chooseAnswer(-1);
      }, 1000);
    }
    function updateTimer() {
      $("#timer").textContent = `${secondsLeft}s`;
      $("#timer").classList.toggle("warning", secondsLeft <= 5);
    }
    function chooseAnswer(selected) {
      if (answered) return;
      answered = true;
      clearInterval(timerId);
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      const question = questions[questionIndex];
      const isCorrect = selected === question[3];
      if (isCorrect) score += 1;
      answeredCount += 1;
      const focus = track === "japanese"
        ? `Japanese · ${japaneseCategoryNames[question[5]] || "Mixed practice"}`
        : track === "english" ? `IELTS English · ${japaneseCategoryNames[question[5]] || "Mixed practice"}`
          : codingSelect.value;
      sessionAnswers.push({ focus, correct: isCorrect });
      document.querySelectorAll(".answer").forEach((button) => {
        const index = Number(button.dataset.answer);
        button.disabled = true;
        if (index === question[3]) button.classList.add("correct");
        else if (index === selected) button.classList.add("incorrect");
      });
      const feedback = $("#feedback");
      feedback.className = `feedback show ${isCorrect ? "good" : "bad"}`;
      selectedAnswer = selected;
      renderFeedback(selected);
    }
    function renderFeedback(selected) {
      const question = questions[questionIndex];
      const isCorrect = selected === question[3];
      const feedback = $("#feedback");
      const message = t(selected === -1 ? "Time's up!" : isCorrect ? "That's right!" : "Not quite.");
      const nextLabel = t(unlimited ? "Keep going" : questionIndex + 1 === questions.length ? "See results" : "Next question");
      feedback.innerHTML = `<span><strong>${message}</strong> ${question[4]}</span><button id="next-button">${nextLabel} →</button>`;
      $("#next-button").addEventListener("click", () => {
        questionIndex += 1;
        if (!unlimited && questionIndex >= questions.length) finishSession();
        else renderQuestion();
      });
    }
    function refreshQuizLanguage() {
      if (!$("#quiz-view").classList.contains("active") || $("#result-content").hidden === false) return;
      const question = questions[questionIndex];
      if (!question) return;
      const total = questions.length;
      $("#question-count").textContent = unlimited
        ? t("Question {current} · Endless", { current: questionIndex + 1 })
        : t("Question {current} of {total}", { current: questionIndex + 1, total });
      const level = t(currentLevel().split(" · ")[0]);
      const categoryLabel = question[5] ? t(japaneseCategoryNames[question[5]] || question[5]) : "";
      const trackLabel = t(trackNames[track]);
      $("#quiz-track-label").textContent = track === "programming"
        ? `${trackLabel} · ${codingSelect.value} · ${level}`
        : `${trackLabel} · ${level}${track === "japanese" ? ` · ${categoryLabel}` : ""}`;
      $("#question-tag").textContent = track === "japanese"
        ? `${categoryLabel} · ${level}`
        : track === "programming" ? codingSelect.value.toUpperCase() : `${trackLabel.toUpperCase()} ${t("Practice").toUpperCase()}`;
      $("#question-instruction").textContent = t(question[1]);
      if (answered && selectedAnswer !== null) renderFeedback(selectedAnswer);
    }
    function finishSession() {
      clearInterval(timerId);
      if (answeredCount === 0) {
        unlimited = false;
        switchView("home");
        return;
      }
      $("#quiz-progress-fill").style.width = "100%";
      $("#question-content").hidden = true;
      const result = $("#result-content");
      result.hidden = false;
      const percent = Math.round((score / answeredCount) * 100);
      const headline = t(percent === 100 ? "Perfect session!" : percent >= 70 ? "Lovely progress!" : "You're building momentum!");
      const exhaustedNote = questionPoolExhausted
        ? `<p>${t("You've completed all unique questions for this selection. Choose another level or track for more.")}</p>`
        : "";
      const completed = t("You completed {count} {track} questions.", { count: answeredCount, track: t(trackNames[track]) });
      const encouragement = t(percent >= 70 ? "Keep showing up and your skills will keep growing." : "Every question is a chance to learn something new.");
      result.innerHTML = `<div class="result-icon">${percent >= 70 ? "🎉" : "🌱"}</div><h2>${headline}</h2><p>${completed}</p><div class="result-score">${score}<small> / ${answeredCount} <span>${t("correct")}</span></small></div>${exhaustedNote}<p>${encouragement}</p><div class="result-actions"><button class="secondary" id="home-button">${t("Back to home")}</button><button class="primary" id="again-button">${t("Practice again →")}</button></div>`;
      $("#home-button").addEventListener("click", () => { switchView("home"); refreshStats(); });
      $("#again-button").addEventListener("click", startSession);
      saveResult(score, sessionAnswers);
    }
    function statsStorageKey() {
      const email = sessionStorage.getItem("skilllab-user-email") || "guest";
      return `skilllab-stats:${email.toLowerCase()}`;
    }
    function saveResult(correct, answers) {
      const key = statsStorageKey();
      const data = JSON.parse(localStorage.getItem(key) || '{"sessions":0,"answers":0,"streak":0,"lastDate":"","history":[],"focusTotals":{}}');
      data.sessions += 1;
      data.answers += correct;
      data.history = Array.isArray(data.history) ? data.history : [];
      data.focusTotals = data.focusTotals || {};
      answers.forEach((answer) => {
        const total = data.focusTotals[answer.focus] || { attempts: 0, correct: 0 };
        total.attempts += 1;
        if (answer.correct) total.correct += 1;
        data.focusTotals[answer.focus] = total;
      });
      const today = new Date().toLocaleDateString("en-CA");
      const yesterday = new Date(Date.now() - 86400000).toLocaleDateString("en-CA");
      if (data.lastDate !== today) data.streak = data.lastDate === yesterday ? data.streak + 1 : 1;
      data.lastDate = today;
      const total = answeredCount;
      const focus = track === "japanese"
        ? japaneseCategoryNames[japaneseCategory.value]
        : track === "english" ? `IELTS English · ${japaneseCategoryNames[englishCategory.value]}`
          : codingSelect.value;
      data.history.unshift({
        completedAt: new Date().toISOString(),
        track: trackNames[track],
        focus,
        level: currentLevel(),
        correct,
        total,
        accuracy: total ? Math.round((correct / total) * 100) : 0
      });
      data.history = data.history.slice(0, 100);
      localStorage.setItem(key, JSON.stringify(data));
      refreshStats();
    }
    function refreshStats() {
      const data = JSON.parse(localStorage.getItem(statsStorageKey()) || "{}");
      $("#sessions-stat").textContent = data.sessions || 0;
      $("#answers-stat").textContent = data.answers || 0;
      $("#streak-count").textContent = data.streak || 0;
      const doneToday = data.lastDate === new Date().toLocaleDateString("en-CA");
      $("#daily-progress").style.width = doneToday ? "100%" : "0%";
      $("#daily-label").textContent = t("{count} of 1 session", { count: doneToday ? 1 : 0 });
      renderHistory(data.history || []);
      renderInsights(data.focusTotals || {});
    }
    function renderHistory(history) {
      const container = $("#history-list");
      container.replaceChildren();
      if (!history.length) {
        const empty = document.createElement("p");
        empty.className = "history-empty";
        empty.textContent = t("Completed sessions will appear here.");
        container.append(empty);
        return;
      }
      history.slice(0, 10).forEach((session) => {
        const row = document.createElement("div");
        row.className = "history-row";
        const info = document.createElement("div");
        const title = document.createElement("div");
        title.className = "history-title";
        title.textContent = t("{track} · {focus}", {
          track: t(session.track),
          focus: translateFocusName(session.focus)
        });
        const meta = document.createElement("div");
        meta.className = "history-meta";
        meta.textContent = `${translateLevel(session.level)} · ${new Date(session.completedAt).toLocaleString(window.SkillLabI18n.getLocale())}`;
        info.append(title, meta);
        const scoreLabel = document.createElement("span");
        scoreLabel.className = "history-score";
        scoreLabel.textContent = t("{correct} / {total} correct", { correct: session.correct, total: session.total });
        const accuracy = document.createElement("span");
        accuracy.className = "history-accuracy";
        accuracy.textContent = `${session.accuracy}%`;
        row.append(info, scoreLabel, accuracy);
        container.append(row);
      });
    }
    function renderInsights(focusTotals) {
      const topics = Object.entries(focusTotals)
        .map(([name, result]) => ({
          name,
          attempts: result.attempts,
          correct: result.correct,
          accuracy: result.attempts ? Math.round((result.correct / result.attempts) * 100) : 0
        }))
        .filter((topic) => topic.attempts >= 3);
      const strengths = topics.filter((topic) => topic.accuracy >= 75).sort((a, b) => b.accuracy - a.accuracy);
      const focusAreas = topics.filter((topic) => topic.accuracy < 60).sort((a, b) => a.accuracy - b.accuracy);
      renderInsightList("strength-list", strengths, "Complete at least 3 answers in a topic to reveal a reliable strength.");
      renderInsightList("weakness-list", focusAreas, "No clear weak spots yet. Keep practicing and your focus areas will show here.");
    }
    function renderInsightList(id, topics, emptyMessage) {
      const container = $(`#${id}`);
      container.replaceChildren();
      if (!topics.length) {
        const empty = document.createElement("p");
        empty.className = "insight-empty";
        empty.textContent = t(emptyMessage);
        container.append(empty);
        return;
      }
      topics.slice(0, 5).forEach((topic) => {
        const row = document.createElement("div");
        row.className = "insight-row";
        const details = document.createElement("div");
        const name = document.createElement("div");
        name.className = "insight-name";
        name.textContent = translateFocusName(topic.name);
        const attempts = document.createElement("div");
        attempts.className = "insight-detail";
        attempts.textContent = t("{correct} correct of {total} answers", { correct: topic.correct, total: topic.attempts });
        details.append(name, attempts);
        const rate = document.createElement("span");
        rate.className = `insight-rate ${id === "strength-list" ? "strength-rate" : "focus-rate"}`;
        rate.textContent = `${topic.accuracy}%`;
        row.append(details, rate);
        container.append(row);
      });
    }
    function translateFocusName(name) {
      const [trackName, category] = name.split(" · ");
      if ((trackName === "Japanese" || trackName === "IELTS English") && category) {
        const categoryName = japaneseCategoryNames[category.toLowerCase()] || category;
        return t("{track} · {category}", { track: t(trackName), category: t(categoryName) });
      }
      return t(name);
    }
    function translateLevel(level) {
      return level.split(" · ").map((part) => t(part)).join(" · ");
    }
    function updateProfile() {
      const email = sessionStorage.getItem("skilllab-user-email") || "";
      const displayName = sessionStorage.getItem("skilllab-user-name") || email.split("@")[0] || t("Learner");
      $("#profile-name").textContent = displayName;
      $("#profile-email").textContent = email;
      $("#profile-initial").textContent = displayName.charAt(0).toUpperCase();
    }
    let authMode = "signin";
    function setAuthMode(mode, clearMessage, preserveInput) {
      authMode = mode;
      const registering = mode === "register";
      $("#login-eyebrow").textContent = t(registering ? "CREATE YOUR PROFILE" : "WELCOME BACK");
      $("#login-title").textContent = t(registering ? "Join SkillLab" : "Sign in to SkillLab");
      $("#login-subtitle").textContent = registering
        ? t("Create a profile saved only in this browser.")
        : t("Use your local profile to continue practicing.");
      $("#registration-fields").hidden = !registering;
      $("#password-field").hidden = registering;
      $("#forgot-password").hidden = registering;
      $("#register-name").required = registering;
      $("#login-password").required = !registering;
      if (!preserveInput) $("#login-password").value = "";
      $("#login-submit").textContent = t(registering ? "Create local profile" : "Continue to SkillLab →");
      $("#auth-mode-toggle").textContent = registering
        ? t("Already have a profile? Sign in")
        : t("New here? Create a local profile");
      $("#login-disclaimer").textContent = registering
        ? t("Local demo only: your profile stays in this browser. No password is collected or stored, and this is not a secure online account.")
        : t("Local demo only: this app has no authentication server. Any valid email and non-empty password can enter; passwords are never saved or verified.");
      if (clearMessage !== false) {
        $("#auth-message").hidden = true;
        $("#auth-message").textContent = "";
      }
    }
    function showAuthError(message) {
      $("#auth-message").textContent = t(message);
      $("#auth-message").classList.remove("info");
      $("#auth-message").hidden = false;
    }
    function showAuthInfo(message) {
      $("#auth-message").textContent = t(message);
      $("#auth-message").classList.add("info");
      $("#auth-message").hidden = false;
    }
    function localProfileKey(email) {
      return `skilllab-profile:${email}`;
    }
    function lessonProgressKey() {
      const email = sessionStorage.getItem("skilllab-user-email") || "guest";
      return `skilllab-lessons:${email.toLowerCase()}`;
    }
    function readLessonProgress() {
      try {
        const saved = JSON.parse(localStorage.getItem(lessonProgressKey()) || "[]");
        if (!Array.isArray(saved) || saved.some((id) => typeof id !== "string")) {
          throw new Error("Saved lesson progress has an unexpected format.");
        }
        return new Set(saved);
      } catch (error) {
        console.error("Unable to read saved lesson progress.", error);
        $("#lesson-status").textContent = t("Lesson progress could not be loaded from this browser.");
        return new Set();
      }
    }
    function openLessons(course) {
      const previousLevel = currentLevel();
      setTrack(course);
      if (Array.from(levelSelect.options).some((option) => option.value === previousLevel)) {
        levelSelect.value = previousLevel;
        updateSummary();
      }
      activeLessonCourse = course;
      activeLesson = null;
      completedLessons = readLessonProgress();
      switchView("home");
      $("#lessons-dialog").showModal();
      renderLessonsDialog();
    }
    function renderLessonsDialog() {
      $("#lessons-eyebrow").textContent = t("LEARNING PATH");
      $("#lessons-title").textContent = t("{course} lessons", { course: t(learningCourseNames[activeLessonCourse]) });
      const levelLabel = activeLessonCourse === "japanese"
        ? currentLevel().slice(0, 2)
        : t(currentLevel().split(" · ")[0]);
      $("#lessons-subtitle").textContent = t("Choose a short lesson for {level}.", { level: levelLabel });
      renderLessonCatalog();
    }
    function renderLessonCatalog() {
      const catalog = $("#lesson-catalog");
      catalog.replaceChildren();
      const lessons = learningLessons[activeLessonCourse].filter((lesson) =>
        activeLessonCourse === "japanese"
          ? lesson.level === currentLevel().slice(0, 2)
          : lesson.levelGroup === levelGroup()
      );
      if (activeLessonCourse === "japanese") {
        const categoryOrder = { grammar: 0, vocabulary: 1, kanji: 2, reading: 3, listening: 4 };
        lessons.sort((a, b) => categoryOrder[a.category] - categoryOrder[b.category]);
      }
      const completedCount = lessons.filter((lesson) => completedLessons.has(lesson.id)).length;
      const progress = document.createElement("p");
      progress.className = "lesson-progress-label";
      progress.textContent = t("{done} of {total} lessons completed", {
        done: completedCount,
        total: lessons.length
      });
      catalog.append(progress);
      let lastCategory = null;
      lessons.forEach((lesson) => {
        if (activeLessonCourse === "japanese" && lesson.category !== lastCategory) {
          const heading = document.createElement("h3");
          heading.className = "lesson-category-heading";
          heading.textContent = t(japaneseCategoryNames[lesson.category]);
          catalog.append(heading);
          lastCategory = lesson.category;
        }
        const button = document.createElement("button");
        button.className = "lesson-entry";
        button.type = "button";
        button.addEventListener("click", () => {
          activeLesson = lesson;
          $("#lessons-dialog").close();
          renderLessonStudy();
          switchView("lesson");
          window.scrollTo(0, 0);
        });
        const marker = document.createElement("span");
        marker.className = `lesson-entry-icon ${completedLessons.has(lesson.id) ? "is-complete" : ""}`;
        marker.textContent = completedLessons.has(lesson.id) ? "✓" : "✦";
        const content = document.createElement("span");
        content.className = "lesson-entry-copy";
        const category = document.createElement("span");
        category.className = "lesson-entry-category";
        category.textContent = t(japaneseCategoryNames[lesson.category]);
        const title = document.createElement("span");
        title.className = "lesson-entry-title";
        title.textContent = lesson.title;
        const summary = document.createElement("span");
        summary.className = "lesson-entry-summary";
        summary.textContent = lesson.summary;
        content.append(category, title, summary);
        const arrow = document.createElement("span");
        arrow.className = "lesson-entry-arrow";
        arrow.textContent = "→";
        button.append(marker, content, arrow);
        catalog.append(button);
      });
    }
    function renderLessonStudy() {
      const lesson = activeLesson;
      $("#lesson-back").textContent = t("← Back to lessons");
      $("#lesson-study-tag").textContent = `${t(japaneseCategoryNames[lesson.category])} · ${lesson.level || t(currentLevel().split(" · ")[0])}`;
      $("#lesson-study-title").textContent = lesson.title;
      $("#lesson-study-summary").textContent = lesson.summary;
      const points = $("#lesson-points");
      points.replaceChildren();
      lesson.content.forEach((content) => {
        const point = document.createElement("li");
        if (typeof content === "string") {
          point.textContent = content;
        } else {
          const label = document.createElement("span");
          label.className = "lesson-content-label";
          label.textContent = t(content.label);
          const text = document.createElement("span");
          text.className = "lesson-content-text";
          text.textContent = content.text;
          point.append(label, text);
          if (content.code) {
            const code = document.createElement("pre");
            code.className = "lesson-code";
            code.textContent = content.code;
            point.append(code);
          }
        }
        points.append(point);
      });
      const audiences = {
        grammar: {
          N5: "すべての日本語話者が使う基本文法です。学習者は自己紹介や日常会話で使い、相手との関係に合わせて丁寧さを選びます。",
          N4: "日常会話や身近な文章で日本語を使う人が使います。予定・経験・条件を説明したい学習者にも役立ちます。",
          N3: "日常の説明や会話で、理由・伝聞・対比などを表す人が使います。話し言葉と書き言葉の両方で見かけます。",
          N2: "論説、報告、仕事や学習の説明で、条件や根拠を正確に示す人がよく使います。",
          N1: "高度な議論や改まった文章で、主張の強さや細かなニュアンスを調整する人が使います。"
        },
        vocabulary: {
          N5: "家族、友人、学校、店などで、毎日の行動や身近な物を伝える人が使います。",
          N4: "予定、移動、手続きなどを話す人が使います。旅行者や地域で生活する人との会話にも役立ちます。",
          N3: "社会、意見、変化について会話や文章で説明する人が使います。",
          N2: "報告、論説、学習や仕事の資料で、抽象的な考えを説明する人が使います。",
          N1: "専門的・改まった文章で、評価、懸念、論理を正確に表したい人が使います。"
        },
        kanji: {
          N5: "日本語の初級学習者や、日常の案内・予定・基本的な文章を読む人に役立つ漢字です。",
          N4: "生活、時間、移動に関する表示や文章を読む人に役立つ漢字です。",
          N3: "社会、調査、変化について書かれた記事や説明を読む人に役立つ漢字です。",
          N2: "制度、基準、対応などを扱う報告や説明を読む人に役立つ漢字です。",
          N1: "論説や専門的な文章で、評価や抽象的な概念を読む人に役立つ漢字です。"
        }
      };
      if (activeLessonCourse === "japanese" && audiences[lesson.category]) {
        const point = document.createElement("li");
        const label = document.createElement("span");
        label.className = "lesson-content-label";
        label.textContent = "使う人";
        const text = document.createElement("span");
        text.className = "lesson-content-text";
        text.textContent = audiences[lesson.category][lesson.level];
        point.append(label, text);
        points.append(point);
      }
      const done = completedLessons.has(lesson.id);
      $("#lesson-complete-button").textContent = t(done ? "Completed ✓" : "Mark lesson complete");
      $("#lesson-complete-button").disabled = done;
      const canPractice = activeLessonCourse === "programming"
        || ["grammar", "vocabulary", "reading", "listening", "exam"].includes(lesson.category);
      $("#lesson-practice-button").hidden = !canPractice;
      $("#lesson-status").textContent = done ? t("Nice work — this lesson is complete.") : "";
    }
    function completeActiveLesson() {
      const updated = new Set(completedLessons);
      updated.add(activeLesson.id);
      try {
        localStorage.setItem(lessonProgressKey(), JSON.stringify(Array.from(updated)));
      } catch (error) {
        console.error("Unable to save lesson progress.", error);
        $("#lesson-status").textContent = t("Lesson progress could not be saved. Check your browser storage and try again.");
        return;
      }
      completedLessons = updated;
      renderLessonStudy();
    }
    function practiceActiveLesson() {
      const lesson = activeLesson;
      const lessonLevel = currentLevel();
      setTrack(activeLessonCourse);
      if (Array.from(levelSelect.options).some((option) => option.value === lessonLevel)) {
        levelSelect.value = lessonLevel;
      }
      if (activeLessonCourse === "japanese") japaneseCategory.value = lesson.category;
      else if (activeLessonCourse === "english") englishCategory.value = lesson.category;
      $("#count-select").value = "5";
      if ($("#lessons-dialog").open) $("#lessons-dialog").close();
      updateSummary();
      startSession();
    }
    document.addEventListener("skilllab-language-change", () => {
      const selectedLevel = currentLevel();
      fillLevels();
      if (Array.from(levelSelect.options).some((option) => option.value === selectedLevel)) {
        levelSelect.value = selectedLevel;
      }
      updateSummary();
      setPace(pace);
      setAuthMode(authMode, false, true);
      updateProfile();
      refreshStats();
      refreshQuizLanguage();
      if ($("#lessons-dialog").open) renderLessonsDialog();
      if (activeLesson && $("#lesson-page-view").classList.contains("active")) renderLessonStudy();
    });
    document.querySelectorAll(".track").forEach((button) => button.addEventListener("click", () => setTrack(button.dataset.track)));
    document.querySelectorAll("[data-open-lessons]").forEach((button) =>
      button.addEventListener("click", () => openLessons(button.dataset.openLessons))
    );
    $("#close-lessons").addEventListener("click", () => $("#lessons-dialog").close());
    $("#lesson-back").addEventListener("click", () => {
      activeLesson = null;
      switchView("home");
      renderLessonsDialog();
      $("#lessons-dialog").showModal();
    });
    $("#lesson-complete-button").addEventListener("click", completeActiveLesson);
    $("#lesson-practice-button").addEventListener("click", practiceActiveLesson);
    document.querySelectorAll(".pace").forEach((button) => button.addEventListener("click", () => setPace(button.dataset.pace)));
    levelSelect.addEventListener("change", updateSummary);
    codingSelect.addEventListener("change", updateSummary);
    japaneseCategory.addEventListener("change", updateSummary);
    englishCategory.addEventListener("change", updateSummary);
    $("#count-select").addEventListener("change", updateSummary);
    $("#start-button").addEventListener("click", startSession);
    $("#listen-button").addEventListener("click", playListeningAudio);
    $("#login-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const email = $("#login-email").value.trim().toLowerCase();
      if (!email) return;
      if (authMode === "signin" && !$("#login-password").value) return;
      let displayName;
      try {
        const key = localProfileKey(email);
        const storedProfile = localStorage.getItem(key);
        if (authMode === "register") {
          if (storedProfile) {
            showAuthError("A local profile already exists for this email. Switch to sign in instead.");
            return;
          }
          displayName = $("#register-name").value.trim();
          if (!displayName) {
            showAuthError("Enter a display name for your profile.");
            return;
          }
          localStorage.setItem(key, JSON.stringify({ email, displayName }));
        } else if (storedProfile) {
          const profile = JSON.parse(storedProfile);
          if (!profile || profile.email !== email || typeof profile.displayName !== "string" || !profile.displayName.trim()) {
            throw new Error("The saved profile data is invalid.");
          }
          displayName = profile.displayName;
        } else {
          const name = email.split("@")[0].replace(/[._-]+/g, " ");
          displayName = name.charAt(0).toUpperCase() + name.slice(1);
        }
      } catch (error) {
        console.error("Unable to access the local SkillLab profile.", error);
        showAuthError("Unable to save or read your local profile. Check your browser storage and try again.");
        return;
      }
      sessionStorage.setItem("skilllab-user-email", email);
      sessionStorage.setItem("skilllab-user-name", displayName);
      $("#login-password").value = "";
      updateProfile();
      refreshStats();
      switchView("home");
    });
    $("#auth-mode-toggle").addEventListener("click", () => {
      setAuthMode(authMode === "signin" ? "register" : "signin");
    });
    $("#forgot-password").addEventListener("click", () => {
      showAuthInfo("This local demo doesn't save or verify passwords. Use any non-empty password to sign in; no reset is needed.");
    });
    $("#sign-out-button").addEventListener("click", () => {
      sessionStorage.removeItem("skilllab-user-email");
      sessionStorage.removeItem("skilllab-user-name");
      $("#login-email").value = "";
      $("#register-name").value = "";
      $("#login-password").value = "";
      setAuthMode("signin");
      switchView("login");
    });
    let installPrompt = null;
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      installPrompt = event;
    });
    $("#install-button").addEventListener("click", async () => {
      if (!installPrompt) {
        $("#install-help").showModal();
        return;
      }
      const prompt = installPrompt;
      installPrompt = null;
      try {
        await prompt.prompt();
        const choice = await prompt.userChoice;
        if (choice.outcome === "accepted") {
          $("#install-button").textContent = "Installed";
          $("#install-button").disabled = true;
        }
      } catch (error) {
        console.error("Unable to start app installation.", error);
      }
    });
    $("#close-install-help").addEventListener("click", () => $("#install-help").close());
    window.addEventListener("appinstalled", () => {
      $("#install-button").textContent = "Installed";
      $("#install-button").disabled = true;
    });
    if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true) {
      $("#install-button").textContent = "Installed";
      $("#install-button").disabled = true;
    }
    if ("serviceWorker" in navigator && window.isSecureContext && location.protocol !== "file:") {
      navigator.serviceWorker.register("./sw.js").catch((error) => {
        console.error("Unable to register the offline app worker.", error);
      });
    }
    $("#quit-button").addEventListener("click", () => {
      returnToHome();
    });
    $("#return-home-button").addEventListener("click", returnToHome);
    fillLevels();
    setAuthMode("signin");
    if (sessionStorage.getItem("skilllab-user-email")) {
      updateProfile();
      refreshStats();
      switchView("home");
    } else {
      switchView("login");
    }
  