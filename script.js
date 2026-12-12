
document.addEventListener('DOMContentLoaded', () => {

   const questions = [
       
    {
        question: "Яка найбільша тварина на планеті?",
        answers: ["Африканський слон", "Синій кит", "Жираф", "Біла акула"],
        correct: 1
    },
    {
        question: "Яке дерево вважається символом України?",
        answers: ["Береза", "Дуб", "Калина", "Сосна"],
        correct: 2
    },
    {
        question: "Скільки ніг має павук?",
        answers: ["6", "8", "10", "12"],
        correct: 1
    },
    {
        question: "Яка планета відома як Червона планета?",
        answers: ["Венера", "Юпітер", "Марс", "Сатурн"],
        correct: 2
    },
    {
        question: "Яка найшвидша наземна тварина?",
        answers: ["Лев", "Гепард", "Вовк", "Кінь"],
        correct: 1
    },
    {
        question: "Який газ поглинають рослини під час фотосинтезу?",
        answers: ["Кисень", "Азот", "Вуглекислий газ", "Водень"],
        correct: 2
    },
        {
        question: "Яка найбільша пустеля у світі?",
        answers: ["Сахара", "Антарктична пустеля", "Гобі", "Калахарі"],
        correct: 1
    },
    {
        question: "Який океан є найбільшим на Землі?",
        answers: ["Атлантичний", "Індійський", "Тихий", "Північний Льодовитий"],
        correct: 2
    },
    {
        question: "Як називається процес, під час якого вода перетворюється на пару?",
        answers: ["Замерзання", "Випаровування", "Конденсація", "Танення"],
        correct: 1
    },
    {
        question: "Яка тварина змінює колір шкіри для маскування?",
        answers: ["Лисиця", "Бобер", "Хамелеон", "Їжак"],
        correct: 2
    }
    ];

  
    const startScreen = document.querySelector('#start-screen');
    const quizScreen = document.querySelector('#quiz-screen');
    const resultScreen = document.querySelector('#result-screen');
    const startBtn = document.querySelector('#start-btn');
    const restartBtn = document.querySelector('#restart-btn');
    const resultText = document.querySelector('.result-text');
    const questionText = document.querySelector('#question-text');
    const answersContainer = document.querySelector('#answers-container');

    let questionIndex = 0;
    let score = 0;
    let timer = 15; 
    const timerDisplay = document.querySelector('#timer');
    let interval; 
    
    function showQuestion(question) {

        clearInterval(interval); 
        startTimer();

        answersContainer.innerHTML = '';
        questionText.innerText = question.question;
        for (let i = 0; i < question.answers.length; i++) {
            const button = document.createElement('button');
            button.innerText = question.answers[i];
            button.classList.add('answer-btn');
            button.addEventListener('click', () => checkAnswer(button, i));
            answersContainer.appendChild(button);

        }
    }
    showQuestion(questions[questionIndex]);
   
    function nextQuestion() {
        questionIndex++;
        if (questionIndex < questions.length) {
            showQuestion(questions[questionIndex]);
        } else {
            showResult();
        }
    }
    
    function checkAnswer(button, i) {
        if (i == questions[questionIndex].correct) {
            score++;
            button.classList.add('correct');
        } else {
            button.classList.add('wrong');
        }
       
        document.querySelectorAll('.answer-btn').forEach(btn => {
            btn.disabled = true;
        })
    
        setTimeout(nextQuestion, 1000);
    }


    
    function showResult() {
        const accuracy = Math.round((score / questions.length) * 100);
        resultText.innerText = `Твій результат: ${score}/${questions.length} (${accuracy}%)`;
        quizScreen.classList.add('hide');
        resultScreen.classList.remove('hide');
        const finalScore = document.querySelector('#final-score');
        finalScore.innerText = score;
    }
    // Завдання 3 - Керування екранами (JS)
    function startGame() {
        startScreen.classList.add('hide');
        resultScreen.classList.add('hide');
        quizScreen.classList.remove('hide');
        questionIndex = 0;
        score = 0;
        showQuestion(questions[questionIndex]);
    }

    startBtn.addEventListener('click', startGame);


  
    function startTimer() {
        timer = 15;
        timerDisplay.innerText = `Час: ${timer}`;
        interval = setInterval(() => {
            timer--;
            timerDisplay.innerText = `Час: ${timer}`;
            if (timer <= 0) {
                clearInterval(interval);
                nextQuestion();
            }
        }, 1000);
    }

    restartBtn.addEventListener('click', () => {
        startGame();
        resultScreen.classList.add('hide');
    });

});
