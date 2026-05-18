const questions = [

{
    question: "What planet is known as the Red Planet?",
    answers: [
        { text: "Earth", correct: false },
        { text: "Mars", correct: true },
        { text: "Jupiter", correct: false },
        { text: "Venus", correct: false }
    ]
},
{
    question: "What gas do plants absorb from the atmosphere?",
    answers: [
        { text: "Oxygen", correct: false },
        { text: "Hydrogen", correct: false },
        { text: "Carbon Dioxide", correct: true },
        { text: "Nitrogen", correct: false }
    ]
},

{
    question: "What is the boiling point of water?",
    answers: [
        { text: "50°C", correct: false },
        { text: "100°C", correct: true },
        { text: "150°C", correct: false },
        { text: "200°C", correct: false }
    ]
},

{
    question: "Which vitamin is produced by sunlight?",
    answers: [
        { text: "Vitamin A", correct: false },
        { text: "Vitamin B", correct: false },
        { text: "Vitamin D", correct: true },
        { text: "Vitamin C", correct: false }
    ]
}

];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){

    currentQuestionIndex = 0;
    score = 0;

    nextButton.innerHTML = "Next Question";

    showQuestion();
}

function showQuestion(){

    resetState();
 let currentQuestion = questions[currentQuestionIndex];

    questionElement.innerHTML =
    (currentQuestionIndex + 1) + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {

        const button = document.createElement("button");

        button.innerHTML = answer.text;

        button.classList.add("btn");

        answerButtons.appendChild(button);

        if(answer.correct){
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){

    nextButton.style.display = "none";

    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){

    const selectedBtn = e.target;

    const isCorrect = selectedBtn.dataset.correct === "true";

    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }
    else{
        selectedBtn.classList.add("wrong");
    }

    Array.from(answerButtons.children).forEach(button => {

        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }

        button.disabled = true;
    });
nextButton.style.display = "block";
}

function showScore(){

    resetState();

    questionElement.innerHTML =
`🎉 You scored ${score} out of ${questions.length}!`;

    nextButton.innerHTML = "Play Again";

    nextButton.style.display = "block";
}

function handleNextButton(){

    currentQuestionIndex++;

    if(currentQuestionIndex < questions.length){

        showQuestion();
 } else {

        showScore();
    }
}

nextButton.addEventListener("click", () => {

    if(currentQuestionIndex < questions.length){

        handleNextButton();

    } else {

        startQuiz();
    }
});

startQuiz();

    