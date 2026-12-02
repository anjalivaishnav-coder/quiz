// Prompt Quizzer - A Quiz Game

// Array of quiz questions and their correct answers
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Which language is used to add interactivity to web pages?",
        answer: "javascript"
    },
    {
        question: "How many sides does a triangle have?",
        answer: "3"
    }
];

// Function to run the quiz
function runQuiz() {
    let score = 0; // Initialize score

    // Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {
        // Take user input
        const userAnswer = prompt(quizQuestions[i].question);

        // Handle Cancel and normalize the input
        const normalizedAnswer = (userAnswer || "").toLowerCase().trim();

        // Check the answer
        if (normalizedAnswer === quizQuestions[i].answer.toLowerCase().trim()) {
            score++;
            alert("Correct answer!");
        } else {
            alert("Incorrect answer. The correct answer is: " + quizQuestions[i].answer);
        }
    }

    // Display the final score
    alert("Quiz completed! Your final score is " + score + " out of " + quizQuestions.length + ".");
}

// Start the quiz
runQuiz();
