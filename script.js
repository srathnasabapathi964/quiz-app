
let timeLeft = 10;
let timer;
let timeups = 0;
const question = [
  {
    question: "what is goat sport ?",
    Options: ["football", "basketball", "tennis", "cricket"],
    correct: 2,
  },
  {
    question: "what is the best programming language ?",
    Options: ["python", "javascript", "java", "c++"],
    correct: 1,
  },
  {
    question: "what is the best movie of all time ?",
    Options: [
      "the godfather",
      "the shawshank redemption",
      "the dark knight",
      "pulp fiction",
    ],
    correct: 3,
  },
  {
    question: "what is the best book of all time ?",
    Options: [
      "the lord of the rings",
      "the hobbit",
      "the catcher in the rye",
      "to kill a mockingbird",
    ],
    correct: 0,
  },
  {
    question: "what is the best video game of all time ?",
    Options: [
      "the legend of zelda: breath of the wild",
      "the witcher 3: wild hunt",
      "red dead redemption 2",
      "the last of us",
    ],
    correct: 2,
  },

  {
    question: "what is the name of french king who was executed during the french revolution ?",
    Options: ["louis xvi", "napoleon bonaparte", "charles de gaulle", "francois mitterrand"],
    correct: 0, 
  }




];

let currentQuestionIndex = 0;
let score = 0;






// function to display different screens
function showscreen(screenid) {
  document
    .querySelectorAll(".screen")
    .forEach((screen) => screen.classList.remove("active"));
  document.getElementById(screenid).classList.add("active");
}





function startGame() {
  currentQuestionIndex = 0;
  score = 0;
  loadquestion();
  showscreen("quiz-screen");
}




function loadquestion() {
  const currentquestion = question[currentQuestionIndex];
  document.getElementById("question").innerText = currentquestion.question;




  document.getElementById("question-count").innerText =
    `Question ${currentQuestionIndex + 1} / ${question.length}`;




  const optionscontainer = document.getElementById("options-container");
  optionscontainer.innerHTML = "";


  currentquestion.Options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "btn";
    button.innerText = option;
    button.addEventListener("click", () => selectoption(index));
    optionscontainer.appendChild(button);
  });


  const progress = (currentQuestionIndex / question.length) * 100;
  document.getElementById("progress-bar").style.width = `${progress}%`;
  document.getElementById("feedback").innerText = "";

timeLeft = 10;
clearInterval(timer);
 timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = `Time Left: ${timeLeft}s`;
     
    if(timeLeft <= 3) {
      document.getElementById("timer").style.color = "var(--secondary-color)";
    } else {
      document.getElementById("timer").style.color = "var(--primary-color)";
    }



    if(timeLeft <= 0) {
      clearInterval(timer);
      selectoption(-1);
    }
}, 1000);  



}




function selectoption(selectedindex) {
  const currentquestion = question[currentQuestionIndex];
  const feedback = document.getElementById("feedback");
  const buttons = document.querySelectorAll("#options-container .btn");
  buttons.forEach((button) => (button.disabled = true));
clearInterval(timer);
  if (selectedindex === currentquestion.correct) {
    score++;
    feedback.innerText = "CORRECT!";
    feedback.className = "feedback correct blink";
    buttons[selectedindex].style.backgroundColor = "var(--primary-color)";
  } else {
    feedback.innerText = "WRONG!";
    feedback.className = "feedback incorrect blink";
    
    if (selectedindex === -1) {
      feedback.innerText = "TIME'S UP!";
      timeups++;
    } else {
      feedback.innerText = "WRONG!";
      buttons[selectedindex].style.backgroundColor = "var(--secondary-color)";
    }
    
    buttons[currentquestion.correct].style.backgroundColor =
      "var(--primary-color)";
  }


  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < question.length) {
      loadquestion();
    } else {
      showresult();
    }
  }, 1000);
}



function showresult() {
  document.getElementById("progress-bar").style.width = `100%`;
  document.getElementById("final-score").innerText =
    `Your Score: ${score} / ${question.length}`;

    let rank = "ROOKIE";
    if (score === question.length) rank = "MVP";
    else if (score >= 3) rank = "PRO";

    document.getElementById("rank-text").innerText = `RANK: ${rank}`;
    document.getElementById("timeups-text").innerText = `TIME'S UP: ${timeups}`;
  showscreen("result-screen");
}

function restartGame() {
  showscreen("start-screen");
}