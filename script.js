let questions = [];
let queue = [];
let lastQuestion = null;

const questionElement = document.getElementById("question");
const newButton = document.getElementById("new-btn");
const noticeElement = document.getElementById("notice");

const FALLBACK_QUESTIONS = [
  "What is a small change you could make today to improve your routine?",
  "If you could learn one new skill instantly, what would it be?",
  "Describe a memorable meal you had. What made it special?",
  "What is one question you wish people asked you more often?",
  "If you could travel anywhere next month, where would you go and why?"
];

// Fisher-Yates shuffle, so every question is shown once before any repeats.
function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

function refillQueue() {
  queue = shuffle(questions);
  // Don't start a new round with the question that ended the last one.
  if (queue.length > 1 && queue[queue.length - 1] === lastQuestion) {
    const end = queue.length - 1;
    const temp = queue[end];
    queue[end] = queue[0];
    queue[0] = temp;
  }
}

function pickRandom() {
  if (!questions.length) {
    questionElement.textContent = "No questions available.";
    return;
  }

  if (!queue.length) {
    refillQueue();
  }

  lastQuestion = queue.pop();
  questionElement.textContent = lastQuestion;
}

function enableKeyboard() {
  window.addEventListener("keydown", function (event) {
    // Leave shortcuts like Ctrl+N / Cmd+N to the browser.
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }

    // A focused button already handles Space itself; avoid a double pick.
    if (event.code === "Space" && event.target === newButton) {
      return;
    }

    if (event.code === "Space" || event.key.toLowerCase() === "n") {
      event.preventDefault();
      pickRandom();
    }
  });
}

function showNotice(message) {
  noticeElement.textContent = message;
  noticeElement.hidden = false;
}

async function loadQuestions() {
  try {
    const response = await fetch("questions.json", {
      cache: "no-cache"
    });

    if (!response.ok) {
      throw new Error("Could not load questions.json");
    }

    const data = await response.json();

    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("No questions found");
    }

    questions = data.map(function (item) {
      return String(item.question);
    });

  } catch (error) {
    questions = FALLBACK_QUESTIONS.slice();

    const openedAsFile = window.location.protocol === "file:";
    showNotice(
      openedAsFile
        ? "Showing sample questions: browsers can't load questions.json from a file on your computer. View the site through a web server or GitHub Pages to see the full list."
        : "Showing sample questions: questions.json could not be loaded."
    );
  }

  pickRandom();
}

newButton.addEventListener("click", pickRandom);

enableKeyboard();

loadQuestions();
