
const questions = [
    {
        question: "Who developed C language?",
        options: [
            "Dennis Ritchie",
            "James Gosling",
            "Guido van Rossum",
            "Bjarne Stroustrup"
        ],
        answer: 0
    },
    {
        question: "Which language is used for web styling?",
        options: ["HTML", "CSS", "Java", "Python"],
        answer: 1
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["int", "string", "let", "float"],
        answer: 2
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["##", "//", "<!-- -->", "**"],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;
let selectedAnswer = null;
let username = "";

function startQuiz() {
    username = document.getElementById("username").value.trim();

    if (username === "") {
        alert("Please enter your name!");
        return;
    }

    document.getElementById("start-screen").classList.add("hide");
    document.getElementById("quiz-screen").classList.remove("hide");

    document.getElementById("welcome").innerText =
        "Welcome, " + username;

    currentQuestion = 0;
    score = 0;

    loadQuestion();
}

function loadQuestion() {
    clearInterval(timerInterval);

    timeLeft = 15;
    selectedAnswer = null;

    document.getElementById("timer").innerText = timeLeft;

    document.getElementById("question-number").innerText =
        "Question " + (currentQuestion + 1) +
        " / " + questions.length;

    let q = questions[currentQuestion];

    document.getElementById("question").innerText = q.question;

    let optionsHTML = "";

    q.options.forEach((option, index) => {
        optionsHTML += `
            <div class="option" onclick="selectAnswer(${index})">
                ${index + 1}. ${option}
            </div>
        `;
    });

    document.getElementById("options").innerHTML = optionsHTML;

    document.getElementById("next-btn").innerText =
        currentQuestion === questions.length - 1
        ? "Finish Quiz" : "Next Question";

    timerInterval = setInterval(() => {
        timeLeft--;

        document.getElementById("timer").innerText = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            showCorrectAnswer();
        }
    }, 1000);
}

function selectAnswer(index) {
    if (selectedAnswer !== null) return;

    selectedAnswer = index;

    clearInterval(timerInterval);

    let q = questions[currentQuestion];

    let options = document.querySelectorAll(".option");

    options.forEach((option, i) => {
        option.classList.add("disabled");

        if (i === q.answer) {
            option.classList.add("correct");
        }

        if (i === selectedAnswer && i !== q.answer) {
            option.classList.add("wrong");
        }
    });

    if (selectedAnswer === q.answer) {
        score++;
    }
}

function showCorrectAnswer() {
    if (selectedAnswer !== null) return;

    selectedAnswer = -1;

    let q = questions[currentQuestion];

    let options = document.querySelectorAll(".option");

    options.forEach((option, i) => {
        option.classList.add("disabled");

        if (i === q.answer) {
            option.classList.add("correct");
        }
    });
}

function nextQuestion() {
    if (selectedAnswer === null) {
        alert("Please select an answer or wait for the timer!");
        return;
    }

    clearInterval(timerInterval);

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(timerInterval);

    document.getElementById("quiz-screen").classList.add("hide");
    document.getElementById("result-screen").classList.remove("hide");

    let percentage = (score / questions.length) * 100;

    document.getElementById("result-name").innerText =
        "Student: " + username;

    document.getElementById("score").innerText =
        "Your Score: " + score + " / " + questions.length;

    document.getElementById("percentage").innerText =
        "Percentage: " + percentage.toFixed(2) + "%";
}

function restartQuiz() {
    document.getElementById("result-screen").classList.add("hide");
    document.getElementById("start-screen").classList.remove("hide");

    document.getElementById("username").value = "";
}
