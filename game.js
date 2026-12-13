(() => {
  const { storageKey, topics } = window.MATH_DATA;

  const state = loadState();
  let currentQuestion = null;
  let locked = false;

  const els = {
    topicPills: document.getElementById("topicPills"),
    topicLabel: document.getElementById("warmupTopicLabel"),
    score: document.getElementById("warmupScore"),
    question: document.getElementById("warmupQuestion"),
    options: document.getElementById("warmupOptions"),
    feedback: document.getElementById("warmupFeedback"),
    soundToggle: document.getElementById("soundToggle")
  };

  function loadState() {
    const fallback = { topicId: "add", score: 0, sound: true };
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return fallback;
      return { ...fallback, ...JSON.parse(raw) };
    } catch {
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function generateQuestion(topicId) {
    let a = 0;
    let b = 0;
    let answer = 0;
    let symbol = "+";

    if (topicId === "add") {
      a = randInt(2, 15);
      b = randInt(2, 15);
      answer = a + b;
      symbol = "+";
    } else if (topicId === "sub") {
      a = randInt(5, 20);
      b = randInt(1, a);
      answer = a - b;
      symbol = "-";
    } else if (topicId === "mul") {
      a = randInt(2, 10);
      b = randInt(2, 10);
      answer = a * b;
      symbol = "×";
    } else {
      b = randInt(2, 9);
      answer = randInt(2, 10);
      a = b * answer;
      symbol = "÷";
    }

    const choices = new Set([answer]);
    while (choices.size < 4) {
      const delta = randInt(-5, 5);
      const candidate = answer + delta;
      if (candidate >= 0 && candidate !== answer) {
        choices.add(candidate);
      }
    }

    return {
      text: `${a} ${symbol} ${b} = ?`,
      answer,
      options: Array.from(choices).sort(() => Math.random() - 0.5)
    };
  }

  function renderTopics() {
    els.topicPills.innerHTML = "";
    topics.forEach((topic) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `topic-pill${topic.id === state.topicId ? " active" : ""}`;
      btn.textContent = `${topic.label} (${topic.symbol})`;
      btn.addEventListener("click", () => {
        window.SoundFX.click();
        state.topicId = topic.id;
        saveState();
        renderTopics();
        nextQuestion();
      });
      els.topicPills.appendChild(btn);
    });
  }

  function renderSoundButton() {
    window.SoundFX.setEnabled(state.sound);
    els.soundToggle.textContent = state.sound ? "🔊" : "🔇";
  }

  function renderScore() {
    els.score.textContent = `⭐ ${state.score}`;
  }

  function nextQuestion() {
    locked = false;
    const topic = topics.find((t) => t.id === state.topicId) || topics[0];
    currentQuestion = generateQuestion(topic.id);

    els.topicLabel.textContent = topic.label;
    els.question.textContent = currentQuestion.text;
    els.feedback.textContent = "";
    els.feedback.className = "warmup-feedback";

    els.options.innerHTML = "";
    currentQuestion.options.forEach((val) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = String(val);
      btn.addEventListener("click", () => handleAnswer(btn, val));
      els.options.appendChild(btn);
    });
  }

  function handleAnswer(button, value) {
    if (locked) return;
    if (value === currentQuestion.answer) {
      locked = true;
      button.classList.add("correct");
      state.score += 1;
      saveState();
      renderScore();
      window.SoundFX.success();
      els.feedback.textContent = "כל הכבוד! תשובה נכונה 🎉";
      els.feedback.className = "warmup-feedback ok";
      setTimeout(nextQuestion, 850);
    } else {
      button.classList.add("wrong");
      button.disabled = true;
      window.SoundFX.error();
      els.feedback.textContent = "כמעט! נסו תשובה אחרת 💪";
      els.feedback.className = "warmup-feedback err";
    }
  }

  els.soundToggle.addEventListener("click", () => {
    state.sound = window.SoundFX.toggle();
    saveState();
    renderSoundButton();
  });

  renderSoundButton();
  renderScore();
  renderTopics();
  nextQuestion();
})();
