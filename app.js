const { levelOptions, bank, codingBanks, japaneseWordBank, japaneseGrammarBank, japaneseReadingBank, japaneseListeningBank } = window.SkillLabData;
    const trackNames = { japanese: "Japanese", english: "English", programming: "Technology" };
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
    let questionIndex = 0;
    let score = 0;
    let answeredCount = 0;
    let unlimited = false;
    let sessionAnswers = [];
    let secondsLeft = 20;
    let timerId = null;
    let answered = false;

    const $ = (selector) => document.querySelector(selector);
    const levelSelect = $("#level-select");
    const codingSelect = $("#coding-select");
    const japaneseCategory = $("#japanese-category");

    function currentLevel() { return levelSelect.value; }
    function levelGroup() {
      const index = levelOptions[track][0].indexOf(currentLevel());
      if (track === "programming") return index === 0 ? "beginner" : index === 1 ? "intermediate" : "advanced";
      if (track === "japanese") return index <= 1 ? "beginner" : index === 2 ? "intermediate" : "advanced";
      return index <= 1 ? "beginner" : index <= 3 ? "intermediate" : "advanced";
    }
    function fillLevels() {
      const values = levelOptions[track][0];
      levelSelect.innerHTML = values.map((value) => `<option value="${value}">${value}</option>`).join("");
      $("#language-field").style.display = track === "programming" ? "" : "none";
      $("#japanese-category-field").style.display = track === "japanese" ? "" : "none";
      updateSummary();
    }
    function updateSummary() {
      if (!currentLevel()) return;
      const level = currentLevel().split(" · ")[0];
      const count = $("#count-select").value;
      const sessionLength = count === "unlimited" ? "Unlimited practice" : `${count} questions`;
      const category = track === "japanese" ? ` · ${japaneseCategory.options[japaneseCategory.selectedIndex].text}` : "";
      $("#summary-text").textContent = `${trackNames[track]}${track === "programming" ? ` · ${codingSelect.value}` : ""} · ${level}${category} · ${sessionLength}`;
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
      $("#pace-hint").textContent = paceHints[pace];
    }
    function switchView(view) {
      $("#login-view").classList.toggle("active", view === "login");
      $("#app-shell").hidden = view === "login";
      $("#return-home-button").hidden = view === "login" || view === "home";
      $("#home-view").classList.toggle("active", view === "home");
      $("#quiz-view").classList.toggle("active", view === "quiz");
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
    function getNextQuestion() {
      let question;
      if (track === "japanese") {
        question = getJapaneseQuestion();
      } else {
        const source = track === "programming" && codingBanks[codingSelect.value]
          ? codingBanks[codingSelect.value][levelGroup()]
          : bank[track][levelGroup()];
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
      $("#quit-button").textContent = unlimited ? "Finish session" : "←  End session";
      $("#question-content").hidden = false;
      $("#result-content").hidden = true;
      switchView("quiz");
      renderQuestion();
    }
    function renderQuestion() {
      clearInterval(timerId);
      answered = false;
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
      $("#question-count").textContent = unlimited ? `Question ${questionIndex + 1} · Endless` : `Question ${questionIndex + 1} of ${total}`;
      const level = currentLevel().split(" · ")[0];
      const categoryLabel = question[5] ? question[5].toUpperCase() : "";
      $("#quiz-track-label").textContent = `${trackNames[track]}${track === "programming" ? ` · ${codingSelect.value}` : ""} · ${level}${track === "japanese" ? ` · ${categoryLabel}` : ""}`;
      const progress = unlimited ? ((questionIndex % 10) + 1) * 10 : (questionIndex / total) * 100;
      $("#quiz-progress-fill").style.width = `${progress}%`;
      $("#question-tag").textContent = track === "japanese" ? `${categoryLabel} · ${level}` : track === "programming" ? codingSelect.value.toUpperCase() : track.toUpperCase() + " PRACTICE";
      const isReading = question[5] === "reading";
      const isListening = question[5] === "listening";
      $("#reading-passage").hidden = !isReading;
      $("#reading-passage-text").textContent = isReading ? question[6] : "";
      $("#listening-control").hidden = !isListening;
      $("#listen-button").hidden = !isListening;
      $("#listening-status").hidden = !isListening;
      $("#listening-status").textContent = isListening ? "Tap play to hear the conversation. You can replay it." : "";
      currentListeningScript = isListening ? question[6] : "";
      $("#question-text").textContent = question[0];
      $("#question-instruction").textContent = question[1];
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
        $("#listening-status").textContent = "Japanese audio playback is not supported in this browser.";
        return;
      }
      const synthesis = window.speechSynthesis;
      try {
        synthesis.cancel();
        const utterance = new window.SpeechSynthesisUtterance(currentListeningScript);
        utterance.lang = "ja-JP";
        utterance.rate = 0.85;
        utterance.onstart = () => { $("#listening-status").textContent = "Playing audio…"; };
        utterance.onend = () => { $("#listening-status").textContent = "Audio finished. Replay it if you want to listen again."; };
        utterance.onerror = (event) => {
          console.error("Unable to play the Japanese listening audio.", event.error || event);
          $("#listening-status").textContent = "Audio could not be played. Try a browser with Japanese speech support.";
        };
        synthesis.speak(utterance);
        $("#listening-status").textContent = "Playing audio…";
      } catch (error) {
        console.error("Unable to start Japanese listening audio.", error);
        $("#listening-status").textContent = "Audio could not be played. Try a browser with Japanese speech support.";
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
        ? `Japanese · ${question[5] || "Mixed"}`
        : track === "programming" ? codingSelect.value : "English";
      sessionAnswers.push({ focus, correct: isCorrect });
      document.querySelectorAll(".answer").forEach((button) => {
        const index = Number(button.dataset.answer);
        button.disabled = true;
        if (index === question[3]) button.classList.add("correct");
        else if (index === selected) button.classList.add("incorrect");
      });
      const feedback = $("#feedback");
      feedback.className = `feedback show ${isCorrect ? "good" : "bad"}`;
      const message = selected === -1 ? "Time's up. " : isCorrect ? "That's right! " : "Not quite. ";
      const nextLabel = unlimited ? "Keep going" : questionIndex + 1 === questions.length ? "See results" : "Next question";
      feedback.innerHTML = `<span><strong>${message}</strong>${question[4]}</span><button id="next-button">${nextLabel} →</button>`;
      $("#next-button").addEventListener("click", () => {
        questionIndex += 1;
        if (!unlimited && questionIndex >= questions.length) finishSession();
        else renderQuestion();
      });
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
      const headline = percent === 100 ? "Perfect session!" : percent >= 70 ? "Lovely progress!" : "You're building momentum!";
      const exhaustedNote = questionPoolExhausted
        ? "<p>You've completed all unique questions for this selection. Choose another level or track for more.</p>"
        : "";
      result.innerHTML = `<div class="result-icon">${percent >= 70 ? "🎉" : "🌱"}</div><h2>${headline}</h2><p>You completed ${answeredCount} ${trackNames[track]} questions.</p><div class="result-score">${score}<small> / ${answeredCount} correct</small></div>${exhaustedNote}<p>${percent >= 70 ? "Keep showing up and your skills will keep growing." : "Every question is a chance to learn something new."}</p><div class="result-actions"><button class="secondary" id="home-button">Back to home</button><button class="primary" id="again-button">Practice again&nbsp; →</button></div>`;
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
        ? japaneseCategory.options[japaneseCategory.selectedIndex].text
        : track === "programming" ? codingSelect.value : "General practice";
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
      $("#daily-label").textContent = doneToday ? "1 of 1 session" : "0 of 1 session";
      renderHistory(data.history || []);
      renderInsights(data.focusTotals || {});
    }
    function renderHistory(history) {
      const container = $("#history-list");
      container.replaceChildren();
      if (!history.length) {
        const empty = document.createElement("p");
        empty.className = "history-empty";
        empty.textContent = "Completed sessions will appear here.";
        container.append(empty);
        return;
      }
      history.slice(0, 10).forEach((session) => {
        const row = document.createElement("div");
        row.className = "history-row";
        const info = document.createElement("div");
        const title = document.createElement("div");
        title.className = "history-title";
        title.textContent = `${session.track} · ${session.focus}`;
        const meta = document.createElement("div");
        meta.className = "history-meta";
        meta.textContent = `${session.level} · ${new Date(session.completedAt).toLocaleString()}`;
        info.append(title, meta);
        const scoreLabel = document.createElement("span");
        scoreLabel.className = "history-score";
        scoreLabel.textContent = `${session.correct} / ${session.total} correct`;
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
        empty.textContent = emptyMessage;
        container.append(empty);
        return;
      }
      topics.slice(0, 5).forEach((topic) => {
        const row = document.createElement("div");
        row.className = "insight-row";
        const details = document.createElement("div");
        const name = document.createElement("div");
        name.className = "insight-name";
        name.textContent = topic.name;
        const attempts = document.createElement("div");
        attempts.className = "insight-detail";
        attempts.textContent = `${topic.correct} correct of ${topic.attempts} answers`;
        details.append(name, attempts);
        const rate = document.createElement("span");
        rate.className = `insight-rate ${id === "strength-list" ? "strength-rate" : "focus-rate"}`;
        rate.textContent = `${topic.accuracy}%`;
        row.append(details, rate);
        container.append(row);
      });
    }
    function updateProfile() {
      const email = sessionStorage.getItem("skilllab-user-email") || "";
      const displayName = sessionStorage.getItem("skilllab-user-name") || email.split("@")[0] || "Learner";
      $("#profile-name").textContent = displayName;
      $("#profile-email").textContent = email;
      $("#profile-initial").textContent = displayName.charAt(0).toUpperCase();
    }
    let authMode = "signin";
    function setAuthMode(mode) {
      authMode = mode;
      const registering = mode === "register";
      $("#login-eyebrow").textContent = registering ? "CREATE YOUR PROFILE" : "WELCOME BACK";
      $("#login-title").textContent = registering ? "Join SkillLab" : "Sign in to SkillLab";
      $("#login-subtitle").textContent = registering
        ? "Create a profile saved only in this browser."
        : "Use your local profile to continue practicing.";
      $("#registration-fields").hidden = !registering;
      $("#password-field").hidden = registering;
      $("#forgot-password").hidden = registering;
      $("#register-name").required = registering;
      $("#login-password").required = !registering;
      $("#login-password").value = "";
      $("#login-submit").textContent = registering ? "Create local profile" : "Continue to SkillLab  →";
      $("#auth-mode-toggle").textContent = registering
        ? "Already have a profile? Sign in"
        : "New here? Create a local profile";
      $("#login-disclaimer").textContent = registering
        ? "Local demo only: your profile stays in this browser. No password is collected or stored, and this is not a secure online account."
        : "Local demo only: this app has no authentication server. Any valid email and non-empty password can enter; passwords are never saved or verified.";
      $("#auth-message").hidden = true;
      $("#auth-message").textContent = "";
    }
    function showAuthError(message) {
      $("#auth-message").textContent = message;
      $("#auth-message").classList.remove("info");
      $("#auth-message").hidden = false;
    }
    function showAuthInfo(message) {
      $("#auth-message").textContent = message;
      $("#auth-message").classList.add("info");
      $("#auth-message").hidden = false;
    }
    function localProfileKey(email) {
      return `skilllab-profile:${email}`;
    }
    document.querySelectorAll(".track").forEach((button) => button.addEventListener("click", () => setTrack(button.dataset.track)));
    document.querySelectorAll(".pace").forEach((button) => button.addEventListener("click", () => setPace(button.dataset.pace)));
    levelSelect.addEventListener("change", updateSummary);
    codingSelect.addEventListener("change", updateSummary);
    japaneseCategory.addEventListener("change", updateSummary);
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
  