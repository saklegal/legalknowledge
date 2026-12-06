
// CONSTITUTIONAL LAW QUESTION BANK

const questions = [

    {
        question: "Which Article guarantees equality before law?",
        options: [
            "Article 12",
            "Article 14",
            "Article 19",
            "Article 21"
        ],
        answer: 1,
        explanation: "Article 14 guarantees equality before the law and equal protection of the laws."
    },

    {
        question: "Which Article guarantees protection of life and personal liberty?",
        options: [
            "Article 14",
            "Article 19",
            "Article 21",
            "Article 32"
        ],
        answer: 2,
        explanation: "Article 21 protects life and personal liberty."
    },

    {
        question: "Which Article provides the right to constitutional remedies?",
        options: [
            "Article 19",
            "Article 21",
            "Article 32",
            "Article 51A"
        ],
        answer: 2,
        explanation: "Article 32 provides the right to move the Supreme Court for enforcement of Fundamental Rights."
    },

    {
        question: "Which case established the Basic Structure Doctrine?",
        options: [
            "Maneka Gandhi Case",
            "Kesavananda Bharati Case",
            "Golaknath Case",
            "Minerva Mills Case"
        ],
        answer: 1,
        explanation: "Kesavananda Bharati v. State of Kerala (1973) established the Basic Structure Doctrine."
    },

    {
        question: "Which Article deals with Fundamental Duties?",
        options: [
            "Article 32",
            "Article 44",
            "Article 51A",
            "Article 368"
        ],
        answer: 2,
        explanation: "Article 51A deals with the Fundamental Duties of citizens."
    }

];


// EXAMINATION VARIABLES

let currentQuestion = 0;
let score = 0;
let answered = false;


// DISPLAY QUESTION

function showQuestion() {

    answered = false;

    document.getElementById("feedback").innerHTML = "";

    document.getElementById("submitBtn").hidden = false;

    document.getElementById("nextBtn").hidden = true;

    document.getElementById("score").innerHTML = "";

    document.getElementById("question").innerHTML =
        "Question " + (currentQuestion + 1) + ": " +
        questions[currentQuestion].question;

    let optionHTML = "";

    questions[currentQuestion].options.forEach(function(option, index) {

        optionHTML += `
            <label class="mcq-option">
                <input type="radio" name="answer" value="${index}">
                ${option}
            </label>
        `;

    });

    document.getElementById("options").innerHTML = optionHTML;

}


// CHECK ANSWER

function checkAnswer() {

    if (answered) return;

    const selected = document.querySelector(
        'input[name="answer"]:checked'
    );

    if (!selected) {

        document.getElementById("feedback").innerHTML =
            "Please select an answer first.";

        return;

    }

    answered = true;

    const correctAnswer = questions[currentQuestion].answer;

    if (Number(selected.value) === correctAnswer) {

        score++;

        document.getElementById("feedback").innerHTML =
            "Correct! " + questions[currentQuestion].explanation;

    } else {

        document.getElementById("feedback").innerHTML =
            "Incorrect. Correct answer: " +
            questions[currentQuestion].options[correctAnswer] +
            ". " + questions[currentQuestion].explanation;

    }

    document.getElementById("score").innerHTML =
        "Your current score: " + score;

    document.getElementById("submitBtn").hidden = true;

    if (currentQuestion < questions.length - 1) {

        document.getElementById("nextBtn").hidden = false;

    } else {

        showResult();

    }

}


// NEXT QUESTION

function nextQuestion() {

    currentQuestion++;

    showQuestion();

}


// FINAL RESULT

function showResult() {

    document.getElementById("result").innerHTML =
        "<div class='card'>" +
        "<h2>Examination Completed!</h2>" +
        "<h3>Your Final Score: " + score + " / " +
        questions.length + "</h3>" +
        "<p>Percentage: " +
        Math.round((score / questions.length) * 100) +
        "%</p>" +
        "<button onclick='restartTest()'>Retake Examination</button>" +
        "</div>";

    document.getElementById("nextBtn").hidden = true;

}


// RESTART EXAMINATION

function restartTest() {

    currentQuestion = 0;

    score = 0;

    document.getElementById("result").innerHTML = "";

    showQuestion();

}


// START EXAMINATION

showQuestion();
