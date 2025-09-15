const quizData = [
  {
    question: "What does responsive web design do?",
    options: [
      "Makes sites load faster",
      "Adapts layout for different devices",
      "Adds more colors",
      "Fixes broken links"
    ],
    answer: "Adapts layout for different devices"
  },
  {
    question: "Which CSS media query is used for mobile screens?",
    options: [
      "@media (max-width: 600px)",
      "@media (min-width: 600px)",
      "@media screen and (max-width: 800px)",
      "None of these"
    ],
    answer: "@media (max-width: 600px)"
  },
  {
    question: "Which HTML tag is used to define the title of a document?",
    options: [
      "<header>",
      "<title>",
      "<meta>",
      "<footer>"
    ],
    answer: "<title>"
  }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timerInterval;
const tryAgainBtn = document.querySelector('.try-again-btn');
const startBtn = document.getElementById('start-btn');
const questionEl = document.querySelector('.question');
const optionsEl = document.querySelector('.options');
const feedbackEl = document.querySelector('.feedback');
const nextBtn = document.querySelector('.next-btn');
const timerEl = document.getElementById('time');
const scoreEl = document.getElementById('score');
const scoreDisplay = document.querySelector('.score');
const timerDisplay = document.querySelector('.timer');

function hideQuizElements() {
  questionEl.style.display = 'none';
  optionsEl.style.display = 'none';
  timerDisplay.style.display = 'none';
  feedbackEl.textContent = '';
  nextBtn.style.display = 'none';
  scoreDisplay.style.display = 'none';
}
hideQuizElements();

startBtn.onclick = () => {
  startBtn.style.display = 'none';
  questionEl.style.display = 'block';
  optionsEl.style.display = 'flex';
  timerDisplay.style.display = 'block';
  loadQuestion();
};

function loadQuestion() {
  const current = quizData[currentQuestion];
  questionEl.textContent = current.question;
  optionsEl.innerHTML = '';
  feedbackEl.textContent = '';
  nextBtn.style.display = 'none';

  current.options.forEach(option => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = option;
    btn.onclick = () => checkAnswer(option, current.answer, btn);
    optionsEl.appendChild(btn);
  });
  
  timeLeft = 30;
  timerEl.textContent = timeLeft;
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      feedbackEl.textContent = "Time's up!";
      feedbackEl.style.color = "orange";
      disableOptions();
      nextBtn.style.display = 'inline-block';
    }
  }, 1000);
}


function checkAnswer(selected, correct, btn) {
  clearInterval(timerInterval);
  if (selected === correct) {
    feedbackEl.textContent = "Correct!";
    feedbackEl.style.color = "green";
    btn.style.background = "#4caf50";
    btn.style.color = "#fff";
    score++;
  } else {
    feedbackEl.textContent = "Wrong!";
    feedbackEl.style.color = "red";
    btn.style.background = "#f44336";
    btn.style.color = "#fff";
  }
  disableOptions();
  nextBtn.style.display = 'inline-block';
}

function disableOptions() {
  Array.from(optionsEl.children).forEach(child => child.disabled = true);
}

nextBtn.onclick = () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResults();
  }
};

function showResults() {
  questionEl.textContent = "Quiz Complete!";
  optionsEl.innerHTML = '';
  feedbackEl.textContent = '';
  timerDisplay.style.display = 'none';
  nextBtn.style.display = 'none';
  scoreDisplay.style.display = 'block';
  scoreEl.textContent = `${score} / ${quizData.length}`;
  tryAgainBtn.style.display = 'inline-block';
}
tryAgainBtn.onclick = () => {
  score = 0;
  currentQuestion = 0;
  scoreDisplay.style.display = 'none';
  tryAgainBtn.style.display = 'none';

  // Show quiz elements again
  questionEl.style.display = 'block';
  optionsEl.style.display = 'flex';
  timerDisplay.style.display = 'block';
  feedbackEl.textContent = '';

  loadQuestion();
};




