// Prompt Quizzer - A Quiz Game

const quizQuestions = [

    {
        type: "MCQ",
        question: "What is the capital of India?",
        options: ["A. Uttarakhand", "B. New Delhi", "C. Punjab", "D. Himachal Pradesh"],
        answer: "b",
        hint: "It is also a Territory of India."
    },

    {
        type: "MCQ",
        question: "Which planet is known as the Red Planet?",
        options: ["A. Earth", "B. Venus", "C. Mars", "D. Jupiter"],
        answer: "c",
        hint: "It is the fourth planet from the Sun."
    },

    {
        type: "MCQ",
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["A. <p>", "B. <h1>", "C. <a>", "D. <img>"],
        answer: "c",
        hint: "Its name starts with the letter A."
    },

    {
        type: "MCQ",
        question: "Which CSS property changes text colour?",
        options: ["A. margin", "B. color", "C. padding", "D. border"],
        answer: "b",
        hint: "It is named after the visual property it changes."
    },

    {
        type: "MCQ",
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["A. ##", "B. //", "C. **", "D. %%"],
        answer: "b",
        hint: "It consists of two forward slashes."
    },

    {
        type: "MCQ",
        question: "Which method converts text into lowercase?",
        options: ["A. toUpperCase()", "B. trim()", "C. toLowerCase()", "D. slice()"],
        answer: "c",
        hint: "Its name contains the word Lower."
    },

    {
        type: "Text",
        question: "What does HTML stand for?",
        answer: "hypertext markup language",
        hint: "It is the standard markup language used to create web pages."
    },

    {
        type: "Text",
        question: "What does CSS stand for?",
        answer: "cascading style sheets",
        hint: "It is used to style and design web pages."
    },

    {
        type: "Text",
        question: "What is the keyword used to declare a variable in JavaScript that can be changed?",
        answer: "let",
        hint: "It is a three-letter JavaScript keyword."
    },

    {
        type: "Text",
        question: "Which HTML tag is used to insert an image?",
        answer: "img",
        hint: "The tag has a short three-letter name."
    }

];

function runQuiz() {
    let score = 0;
    let timeLimit = 10;
    alert("Welcome to Prompt Quizzer!\n\nThere are 10 questions:\n6 MCQ questions and 4 Text questions.\nYou have 10 seconds for each question.");

    for (let i = 0; i < quizQuestions.length; i++) {
        let currentQuestion = quizQuestions[i];
        let userAnswer;
        let questionText = "Question " + (i + 1) + " of " + quizQuestions.length + "\n\n";
        questionText += currentQuestion.question + "\n\n";
        if (currentQuestion.type === "MCQ") {
            questionText += currentQuestion.options.join("\n");
            questionText += "\n\nEnter A, B, C or D:";
        }
        else {
            questionText += "Type your answer:";
        }

        let startTime = Date.now();
        userAnswer = prompt(questionText);
        let timeTaken = (Date.now() - startTime) / 1000;
        userAnswer = (userAnswer || "").toLowerCase().trim();
        if (timeTaken > timeLimit) {
            alert("Time's up!\nCorrect answer: " +
                currentQuestion.answer +
                "\nHint: " + currentQuestion.hint);
        }
        else if (userAnswer === currentQuestion.answer) {
            score++;
            alert("Correct! Excellent work!");
        }
        else {
            alert("Incorrect answer!\n\nCorrect answer: " +
                currentQuestion.answer +
                "\n\nHint: " + currentQuestion.hint);
        }
    }

    alert("Quiz Completed!\n\nYour score: " +
        score + " out of " + quizQuestions.length);
    if (score === 10) {
        alert("Outstanding! You got a perfect score!");
    }
    else if (score >= 7) {
        alert("Great job! You performed very well!");
    }
    else if (score >= 4) {
        alert("Good effort! Keep practising!");
    }
    else {
        alert("Keep learning! You can improve next time!");
    }

    try {
        let highScore = Number(localStorage.getItem("quizHighScore")) || 0;

        if (score > highScore) {

            localStorage.setItem("quizHighScore", score);

            alert("Congratulations! You made a new high score!");
        }
        else {
            alert("Your highest score is: " + highScore);
        }
    }
    catch (error) {
        alert("High score storage is unavailable.");
    }

    let restart = confirm("Do you want to play again?");

    if (restart) {
        runQuiz();
    }
    else {
        alert("Thank you for playing Prompt Quizzer!");
    }
}
runQuiz();