const quizData = [{

    question: "Which array method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 0
  },

  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "let", "const", "All of the above"],
    answer: 3

  },

  {
    question: "What is the index of the first element in a JavaScript array?",
    options: ["0", "1", "undefined", "It depends"],
    answer: 0
  },

  {
    question: "Which array method adds one or more elements to the beginning of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 3
  },

  {
  question: "Which array method removes the last element from an array?",
  options: ["pop()", "push()", "shift()", "unshift()"],
  answer: 0
  }


];

let currentQuestionIndex = 0; 
let currentQuestion = quizData[currentQuestionIndex]; 
let score = 0;
let hasAnswered = false;


// Dom references
const createLoadQuestion = document.getElementById("questionContainer");
const optionsContainer = document.getElementById("optionsContainer");
const nextButton = document.getElementById("nextButton");
const scoreContainer = document.getElementById("scoreContainer");
const scoreElement = document.getElementById("score");
const restartButton = document.getElementById("restartButton");
const quizContainer = document.getElementById("quizContainer")

scoreContainer.style.display = "none";

//functions

function LoadQuestion() {
  
  nextButton.disabled = true; 
  createLoadQuestion.textContent = currentQuestion.question;
  
  
  currentQuestion.options.forEach((option, index) => {
    const optionButton = document.createElement('button');
    optionButton.textContent = option;
    optionButton.addEventListener('click', () => {selectOption(index)
      
    const allButtons = optionsContainer.querySelectorAll("button")
    allButtons.forEach(btn => btn.disabled = true)

  })
  
  optionsContainer.appendChild(optionButton);
});

if (currentQuestionIndex === quizData.length - 1) {
  nextButton.textContent = "Show Results";
} else {
  nextButton.textContent = "Next Question";
}
}


function selectOption(selectedIndex) {

  nextButton.disabled = false;
  const correctIndex = currentQuestion.answer
  const allButtons = optionsContainer.querySelectorAll("button")

  
  allButtons.forEach((btn, index) => {
    if (index === correctIndex) {
      btn.style.backgroundColor = "green"
    }
    if (index === selectedIndex && index !== correctIndex) {
      btn.style.backgroundColor = "red"
    }
  })
  if (selectedIndex === correctIndex) {
    score++
    scoreElement.textContent = score
  }
}

LoadQuestion();

nextButton.addEventListener('click',() => {
  currentQuestionIndex++;
  if (currentQuestionIndex === quizData.length) {
    quizContainer.style.display = "none";
    scoreContainer.style.display = "block";
    scoreElement.textContent = `Your score: ${score} / ${quizData.length}`;

  } else {
    currentQuestion = quizData[currentQuestionIndex];
    optionsContainer.innerHTML = "";
    LoadQuestion();
  }
});
    

restartButton.addEventListener("click", () => {
  //1.Reset game state
  currentQuestionIndex = 0;
  score = 0;
  scoreElement.textContent = score;

  //2. Switch screens
  scoreContainer.style.display = "none"; // hide score screen
  quizContainer.style.display = "block"; // show quiz again

  //3. Prepare first question again
  currentQuestion = quizData[0];
  optionsContainer.innerHTML = "";
  LoadQuestion();
} )













