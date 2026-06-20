const questions = [
    { q: "What does JS stand for?", a: ["JavaScript", "JustScript", "JavaSuper", "JavaSource"], correct: 0 },
    { q: "What is HTML mainly used for?", a: ["Styling", "Structure", "Logic", "Database"], correct: 1 },
    { q: "What is the main purpose of CSS?", a: ["Database Management", "Design and Styling", "Hardware Control", "Programming Logic"], correct: 1 },
    { q: "Which is the correct way to declare a variable in JavaScript?", a: ["var myVar", "let myVar", "const myVar", "All of the above"], correct: 3 },
    { q: "What is the first index of an array?", a: ["1", "0", "-1", "No index"], correct: 1 },
    { q: "What is the file extension for JavaScript files?", a: [".js", ".py", ".html", ".css"], correct: 0 },
    { q: "Which software is used to access websites on the internet?", a: ["Browser", "Operating System", "Compiler", "Antivirus"], correct: 0 },
    { q: "Which CSS property is used to make text bold?", a: ["font-style", "font-weight", "text-decoration", "text-bold"], correct: 1 },
    { q: "What will `typeof null` return in JavaScript?", a: ["null", "undefined", "object", "string"], correct: 2 },
    { q: "Which method is used to select an element by ID in JavaScript?", a: ["querySelector()", "getElementById()", "getElementsByClassName()", "selectElement()"], correct: 1 },
    { q: "Which operator is used for strict equality in JavaScript?", a: ["==", "=", "===", "!="], correct: 2 },
    { q: "Which loop is best when the number of iterations is known?", a: ["while", "do...while", "for", "foreach"], correct: 2 },
    { q: "What does DOM stand for?", a: ["Data Object Model", "Document Object Model", "Digital Ordinance Model", "Document Order Method"], correct: 1 },
    { q: "Which JavaScript method is used to print something in the console?", a: ["console.print()", "print()", "console.log()", "log.console()"], correct: 2 },
    { q: "Which symbol is used for comments in JavaScript?", a: ["", "//", "#", "**"], correct: 1 }
];


let currentIndex = parseInt(localStorage.getItem('quizIndex')) || 0;
let score = parseInt(localStorage.getItem('quizScore')) || 0;

const questionEl = document.getElementById('question-text');
const answerBox = document.getElementById('answer-buttons');
const progressEl = document.getElementById('progress');
const nextBtn = document.getElementById('next-btn');

showQuestion();

function showQuestion() {
    resetState();
    const currentQ = questions[currentIndex];
    questionEl.innerText = currentQ.q;
    progressEl.innerText = `Question ${currentIndex + 1} of ${questions.length}`;

    currentQ.a.forEach((ans, index) => {
        const btn = document.createElement('button');
        btn.innerText = ans;
        btn.classList.add('quiz-btn');
        btn.onclick = () => checkAnswer(index, btn);
        answerBox.appendChild(btn);
    });
}

function resetState() {
    nextBtn.classList.add('hidden');
    answerBox.innerHTML = '';
}

function checkAnswer(selected, selectedBtn) {
    const correctIndex = questions[currentIndex].correct;
    const allBtns = answerBox.querySelectorAll('.quiz-btn');

    if (selected === correctIndex) {
        selectedBtn.classList.add('correct');
        score++;
        localStorage.setItem('quizScore', score); 
    } else {
        selectedBtn.classList.add('incorrect');
        allBtns[correctIndex].classList.add('correct');
    }

    allBtns.forEach(btn => btn.disabled = true);
    nextBtn.classList.remove('hidden');

    if (currentIndex === questions.length - 1) {
        nextBtn.innerText = "Show results";
    } else {
        nextBtn.innerText = "Next Question";
    }
}

nextBtn.addEventListener('click', () => {
    currentIndex++;

    if (currentIndex < questions.length) {
        localStorage.setItem('quizIndex', currentIndex); 
        showQuestion(); 
    } else {
        localStorage.setItem('totalQuestions', questions.length);
        window.location.href = "result.html";
    }
});