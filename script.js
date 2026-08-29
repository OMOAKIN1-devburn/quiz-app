/* QUIZ MASTER -JAVASCRIPT */

/*
Quiz questions are stored as objects inside an array.

Each object represents one question.
*/
const questions = [
  {
    question:
      "Which JavaScript method is used to add an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "slice()"],
    answer: "push()",
  },

  {
    question: "Which operator checks both value and data type?",
    options: ["==", "=", "===", "!="],
    answer: "===",
  },

  {
    question:
      "Which statement is used to execute different code depending on a condition?",
    options: ["if...else", "for", "return", "switch only"],
    answer: "if...else",
  },

  {
    question: "Which keyboard is used to declare a constant variable?",
    options: ["let", "var", "const", "constant"],
    answer: "const",
  },

  {
    question:
      "Which loop is commonly used when you know how many times you want to repeat a operation?",
    options: ["while", "for", "if", "switch"],
    answer: "for",
  },

  {
    question: "Which operator means AND in JavaScript?",
    options: ["||", "&&", "!", "??"],
    answer: "&&",
  },

  {
    question: "What does an object primarily store?",
    options: ["Only numbers", "Only strings", "Key-value pairs", "Only arrays"],
    answer: "Key-value pairs",
  },

  {
    question: "Which property gives the number of elements in an array?",
    options: ["size", "count", "length", "items"],
    answer: "length",
  },

  {
    question: "Which method can be used to convert a string into a number?",
    options: ["Number()", "String()", "Boolean()", "Object()"],
    answer: "Number()",
  },

  {
    question: "Which operator means OR in JavaScript?",
    options: ["&&", "||", "!", "==="],
    answer: "||",
  },
];

/* APPLICATION STATE */

/*
These variables keep track of what is currently happening in the quiz.
*/
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = false;

const QUESTION_TIME = 15;

let timeRemaining = QUESTION_TIME;
let timerInterval = null;

/* DOM ELEMENTS */
const startScreen = document.getElementById("start-screen");

const quizScreen = document.getElementById("quiz-screen");

const resultsScreen = document.getElementById("results-screen");

const startButton = document.getElementById("start-button");

const nextButton = document.getElementById("next-button");

const restartButton = document.getElementById("restart-button");

const questionText = document.getElementById("question-text");

const answersContainer = document.getElementById("answers-container");

const currentQuestionDisplay = document.getElementById("current-question");

const totalQuestionsDisplay = document.getElementById("total-questions");

const currentScoreDisplay = document.getElementById("current-score");

const progressBar = document.getElementById("progress-bar");

const finalScoreDisplay = document.getElementById("final-score");

const finalTotalDisplay = document.getElementById("final-total");

const percentageDisplay = document.getElementById("percentage");

const correctAnswersDisplay = document.getElementById("correct-answers");

const incorrectAnswersDisplay = document.getElementById("incorrect-answers");

const performanceMessage = document.getElementById("performance-message");

const themeToggle = document.getElementById("theme-toggle");

const timerDisplay = document.getElementById("timer");

const questionTimer = document.getElementById("question-timer");

const restartQuizBtn = document.getElementById("restart-quiz-btn");

const exitQuizBtn = document.getElementById("exit-quiz-btn");

/* INITIAL SETUP */

totalQuestionsDisplay.textContent = questions.length;
finalTotalDisplay.textContent = questions.length;

/* SHUFFLE QUESTIONS */

function shuffleQuestions() {
  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }
}

/* START QUIZ */

function startQuiz() {
  shuffleQuestions();
  // Reset the quiz state.
  currentQuestionIndex = 0;
  score = 0;
  selectedAnswer = false;

  currentScoreDisplay.textContent = score;

  // Hide the start screen.
  startScreen.classList.add("hidden");

  // Show the quiz screen.
  quizScreen.classList.remove("hidden");

  // Display the first question.
  showQuestion();
}

/* DISPLAY QUESTION */

function showQuestion() {
  /* Reset the  answer state for every new question.*/
  selectedAnswer = false;
  nextButton.disabled = true;

  // Get the current question object.
  const currentQuestion = questions[currentQuestionIndex];

  // Display the question.
  questionText.textContent = currentQuestion.question;

  // Display question number.
  currentQuestionDisplay.textContent = currentQuestionIndex + 1;

  // Update progress.
  updateProgress();

  // Remove answers from the previous question.
  answersContainer.innerHTML = "";

  /*
  Create an answer button for each option in the current question. 
  */
  currentQuestion.options.forEach((option, index) => {
    const answerButton = document.createElement("button");

    answerButton.type = "button";

    answerButton.className = "answer-button";

    /* Create the answer letter. */
    const answerLetter = document.createElement("span");

    answerLetter.className = "answer-letter";

    answerLetter.textContent = String.fromCharCode(65 + index);

    /* Create the answer text. */
    const answerText = document.createElement("span");

    answerText.className = "answer-text";

    answerText.textContent = option;

    /* Put the letter and text inside the button */
    answerButton.appendChild(answerLetter);

    answerButton.appendChild(answerText);

    /* When the answer is clicked, run selectAnswer(). */
    answerButton.addEventListener("click", () =>
      selectAnswer(answerButton, option)
    );

    answersContainer.appendChild(answerButton);
  });

  //Start a fresh 15-second timer.
  startTimer();
}

/* ANSWER SELECTION */

function selectAnswer(button, selectedOption) {
  // Prevent selecting another answer.
  if (selectedAnswer === true) {
    return;
  }

  selectedAnswer = true;

  // Stop the timer.
  stopTimer();

  const currentQuestion = questions[currentQuestionIndex];

  /* Compare the selected answer with the correct answer. */
  if (selectedOption === currentQuestion.answer) {
    button.classList.add("correct");

    score++;

    currentScoreDisplay.textContent = score;
  } else {
    button.classList.add("incorrect");

    /* Find and highlight the correct answer. */
    const answerButtons = answersContainer.querySelectorAll(".answer-button");

    answerButtons.forEach((answerButton) => {
      const answerText = answerButton.querySelector(".answer-text");

      if (answerText.textContent === currentQuestion.answer) {
        answerButton.classList.add("correct");
      }
    });
  }

  /* Disable all answer buttons after an answer has been selected. */
  disableAnswerButtons();

  // Allow the user to continue.
  nextButton.disabled = false;
}

/* DISABLE ANSWERS */

function disableAnswerButtons() {
  const answerButtons = answersContainer.querySelectorAll(".answer-button");

  answerButtons.forEach((button) => {
    button.disabled = true;
  });
}

/* NEXT QUESTION */

function nextQuestion() {
  currentQuestionIndex++;

  /*
    If there are still questions left, display the next question. Otherwise, show the results. 
    */
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

/* PROGRESS BAR */

function updateProgress() {
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  progressBar.style.width = `${progress}%`;
}

/* TIMER */

function startTimer() {
  // Stop any existing timer first.
  stopTimer();

  timeRemaining = QUESTION_TIME;

  timerDisplay.textContent = timeRemaining;

  questionTimer.classList.remove("warning");

  timerInterval = setInterval(() => {
    timeRemaining--;
    timerDisplay.textContent = timeRemaining;

    /* When five seconds or less remain, show the warning style. */
    if (timeRemaining <= 5) {
      questionTimer.classList.add("warning");
    }
    /* When the timer reaches zero, automatically move forward. */
    if (timeRemaining <= 0) {
      stopTimer();

      handleTimeUp();
    }
  }, 1000);
}

/* Clears the timer interval. */
function stopTimer() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);

    timerInterval = null;
  }
}

/* TIME UP */

function handleTimeUp() {
  /*
    Don't allow another answer after the timer expired.
    */
  if (selectedAnswer === true) {
    return;
  }

  selectedAnswer = true;

  const currentQuestion = questions[currentQuestionIndex];

  /*
   Highlight the correct answer so the user can see what they missed.
   */
  const answerButtons = answersContainer.querySelectorAll(".answer-button");

  answerButtons.forEach((answerButton) => {
    const answerText = answerButton.querySelector(".answer-text");

    if (answerText.textContent === currentQuestion.answer) {
      answerButton.classList.add("correct");
    }
  });

  disableAnswerButtons();

  /*
  Give the user a short moment to see the correct answer before continuing.
  */
  setTimeout(() => {
    nextQuestion();
  }, 1000);
}

const MAX_HISTORY = 5;

function saveScoreToHistory(percentage) {
  let history = JSON.parse(localStorage.getItem("quiz-score-history")) || [];

  history.push(percentage);

  if (history.length > MAX_HISTORY) {
    history = history.slice(history.length - MAX_HISTORY);
  }

  localStorage.setItem("quiz-score-history", JSON.stringify(history));

  return history;
}

function renderScoreHistory(history) {
  const container = document.getElementById("score-history-bars");

  container.innerHTML = "";

  history.forEach((pct, index) => {
    const bar = document.createElement("div");
    bar.className = "score-history-bar";

    if (index === history.length - 1) {
      bar.classList.add("latest");
    }

    bar.style.height = `${Math.max(pct, 8)}%`;

    const label = document.createElement("span");
    label.textContent = `${pct}%`;

    bar.appendChild(label);
    container.appendChild(bar);
  });
}

/* RESULTS */

function showResults() {
  stopTimer();

  quizScreen.classList.add("hidden");

  resultsScreen.classList.remove("hidden");

  const totalQuestions = questions.length;

  const incorrectAnswers = totalQuestions - score;

  const percentage = Math.round((score / totalQuestions) * 100);

  const history = saveScoreToHistory(percentage);
  renderScoreHistory(history);

  finalScoreDisplay.textContent = score;

  percentageDisplay.textContent = `${percentage}%`;

  correctAnswersDisplay.textContent = score;

  incorrectAnswersDisplay.textContent = incorrectAnswers;

  /*
    Change the performance message according to the final score.
    */
  if (percentage >= 80) {
    performanceMessage.textContent = "Excellent performance!";
  } else if (percentage >= 60) {
    performanceMessage.textContent = "Good job! Keep improving.";
  } else if (percentage >= 40) {
    performanceMessage.textContent = "Not bad. More practice will help.";
  } else {
    performanceMessage.textContent = "Keep practicing and try again!";
  }
}

/* RESTART QUIZ */

function restartQuiz() {
  stopTimer();
  resultsScreen.classList.add("hidden");

  startScreen.classList.remove("hidden");

  currentQuestionIndex = 0;

  score = 0;

  currentScoreDisplay.textContent = score;

  progressBar.style.width = "0%";
}

/* LIGHT / DARK MODE */

function toggleTheme() {
  document.body.classList.toggle("dark-mode");

  const isDarkMode = document.body.classList.contains("dark-mode");

  /* 
    Change the icon according to the current theme.
    */
  if (isDarkMode) {
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';

    themeToggle.setAttribute("aria-label", "Switch to light mode");
  } else {
    themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';

    themeToggle.setAttribute("aria-label", "Switch to dark mode");
  }

  /* Save the user's theme preference so it can be remembered. */
  localStorage.setItem("quiz-theme", isDarkMode ? "dark" : "light");
}

/* LOAD SAVED THEME */

function loadSavedTheme() {
  const savedTheme = localStorage.getItem("quiz-theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';

    themeToggle.setAttribute("aria-label", "Switch to light mode");
  }
}

/* EVENT LISTENERS */

startButton.addEventListener("click", startQuiz);

nextButton.addEventListener("click", nextQuestion);

restartButton.addEventListener("click", restartQuiz);

themeToggle.addEventListener("click", toggleTheme);

restartQuizBtn.addEventListener("click", () => {
  if (confirm("Restart the quiz? Your current progress will be lost.")) {
    startQuiz();
  }
});

exitQuizBtn.addEventListener("click", () => {
  if (confirm("Exit the quiz? Your current progress will be lost.")) {
    stopTimer();
    quizScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
  }
});

/* STARTUP */
loadSavedTheme();
