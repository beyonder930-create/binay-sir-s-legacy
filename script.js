document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // 1. BACKGROUND MUSIC
    // =================================

    const music = document.getElementById("birthdayMusic");

    if (music) {
        music.volume = 0.7;

        document.addEventListener("click", function startMusic() {
            music.play().catch(error => {
                console.log("Music playback failed:", error);
            });
        }, { once: true });
    }


    // =================================
    // 2. PHOTO GALLERY SLIDER
    // =================================

    const gallery = document.getElementById("gallery");
    const prevSlide = document.getElementById("prevSlide");
    const nextSlide = document.getElementById("nextSlide");

    if (gallery && prevSlide && nextSlide) {

        nextSlide.addEventListener("click", function () {
            gallery.scrollBy({
                left: 280,
                behavior: "smooth"
            });
        });

        prevSlide.addEventListener("click", function () {
            gallery.scrollBy({
                left: -280,
                behavior: "smooth"
            });
        });

    }


    // =================================
    // 3. INSTAGRAM STYLE PHOTO PREVIEW
    // =================================

    document.querySelectorAll(".gallery img").forEach(function (photo) {

        photo.addEventListener("click", function () {

            const preview = document.createElement("div");
            preview.className = "photo-preview";

            const enlargedImg = document.createElement("img");
            enlargedImg.src = photo.src;

            preview.appendChild(enlargedImg);
            document.body.appendChild(preview);

            preview.addEventListener("click", function () {
                preview.remove();
            });

        });

    });


    // =================================
    // 4. QUIZ QUESTIONS
    // =================================

    const questions = [

        {
            question: "What makes a teacher truly special?",
            options: [
                "Knowledge and kindness",
                "Only strictness",
                "Only marks",
                "Nothing"
            ],
            answer: 0
        },

        {
            question: "What is the greatest gift a teacher can give?",
            options: [
                "Money",
                "Knowledge and inspiration",
                "Homework",
                "Books only"
            ],
            answer: 1
        },

        {
            question: "Who inspires students to become better?",
            options: [
                "Nobody",
                "A good teacher",
                "Exams",
                "Textbooks"
            ],
            answer: 1
        },

        {
            question: "What remains even after school days are over?",
            options: [
                "Only marks",
                "Only homework",
                "Memories and lessons",
                "Nothing"
            ],
            answer: 2
        },

        {
            question: "Who's the best teacher to have ever existed in the history of Planet Earth?",
            options: [
                "Binay Sir",
                "Binay Sir",
                "Binay Sir",
                "Binay Sir"
            ],
            answer: 0
        },

        {
            question: "What makes Binay Sir unforgettable?",
            options: [
                "His guidance",
                "His dedication",
                "His impact on students",
                "All of these"
            ],
            answer: 3
        }

    ];


    // =================================
    // 5. QUIZ ELEMENTS
    // =================================

    const questionCount = document.getElementById("question-count");
    const questionText = document.getElementById("question");
    const optionsContainer = document.getElementById("options-container");
    const feedback = document.getElementById("feedback");
    const nextBtn = document.getElementById("next-btn");
    const resultBox = document.getElementById("result-box");
    const resultText = document.getElementById("result-text");
    const restartBtn = document.getElementById("restart-btn");

    let currentQuestion = 0;
    let score = 0;
    let answered = false;


    // =================================
    // 6. SHOW QUESTION
    // =================================

    function showQuestion() {

        answered = false;

        if (!questionText || !optionsContainer) return;

        const current = questions[currentQuestion];

        if (questionCount) {
            questionCount.textContent =
                `Question ${currentQuestion + 1} of ${questions.length}`;
        }

        questionText.textContent = current.question;

        optionsContainer.innerHTML = "";

        if (feedback) {
            feedback.textContent = "";
        }

        if (nextBtn) {
            nextBtn.style.display = "none";
        }

        current.options.forEach(function (option, index) {

            const button = document.createElement("button");

            button.textContent = option;
            button.className = "option-btn";

            button.addEventListener("click", function () {

                if (answered) return;

                answered = true;

                if (index === current.answer) {

                    score++;

                    if (feedback) {
                        feedback.textContent = "Correct! Well done.";
                    }

                } else {

                    if (feedback) {
                        feedback.textContent =
                            "Not quite! The correct answer is " +
                            current.options[current.answer];
                    }

                }

                optionsContainer.querySelectorAll("button").forEach(
                    function (btn, i) {

                        btn.disabled = true;

                        if (i === current.answer) {
                            btn.classList.add("correct");
                        }

                        if (i === index && index !== current.answer) {
                            btn.classList.add("wrong");
                        }

                    }
                );

                if (nextBtn) {
                    nextBtn.style.display = "block";
                }

            });

            optionsContainer.appendChild(button);

        });

    }


    // =================================
    // 7. NEXT QUESTION
    // =================================

    if (nextBtn) {

        nextBtn.addEventListener("click", function () {

            currentQuestion++;

            if (currentQuestion < questions.length) {

                showQuestion();

            } else {

                showResult();

            }

        });

    }


    // =================================
    // 8. QUIZ RESULT
    // =================================

    function showResult() {

        if (questionCount) questionCount.style.display = "none";
        if (questionText) questionText.style.display = "none";
        if (optionsContainer) optionsContainer.style.display = "none";
        if (feedback) feedback.style.display = "none";
        if (nextBtn) nextBtn.style.display = "none";

        if (resultBox) {
            resultBox.style.display = "block";
        }

        if (resultText) {
            resultText.textContent =
                `You scored ${score} out of ${questions.length}!`;
        }

    }


    // =================================
    // 9. RESTART QUIZ
    // =================================

    if (restartBtn) {

        restartBtn.addEventListener("click", function () {

            currentQuestion = 0;
            score = 0;

            if (questionCount) questionCount.style.display = "block";
            if (questionText) questionText.style.display = "block";
            if (optionsContainer) optionsContainer.style.display = "block";
            if (feedback) feedback.style.display = "block";

            if (resultBox) {
                resultBox.style.display = "none";
            }

            showQuestion();

        });

    }


    // =================================
    // 10. START QUIZ
    // =================================

    if (questionText && optionsContainer) {
        showQuestion();
    }

});