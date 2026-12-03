// ==========================================
// 1. Checklist Progress Tracker (actions.html)
// ==========================================
function updateProgress() {
  const checkboxes = document.querySelectorAll('.checklist-items input[type="checkbox"]');
  const progressText = document.getElementById('progress-text');
  if (!checkboxes.length || !progressText) return;

  const checked = document.querySelectorAll('.checklist-items input[type="checkbox"]:checked').length;
  progressText.textContent = `${checked} of ${checkboxes.length} completed`;
}

document.addEventListener('DOMContentLoaded', () => {
  const checkboxes = document.querySelectorAll('.checklist-items input[type="checkbox"]');
  if (checkboxes.length) {
    checkboxes.forEach((box) => box.addEventListener('change', updateProgress));
    updateProgress();
  }

  // ==========================================
  // 2. Contact Us Custom Validation & Feedback (resources.html)
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const messageInput = document.getElementById('contact-message');

      const nameError = document.getElementById('name-error');
      const emailError = document.getElementById('email-error');
      const messageError = document.getElementById('message-error');
      const feedbackBox = document.getElementById('form-feedback');

      // Reset errors
      [nameInput, emailInput, messageInput].forEach((el) => el.classList.remove('input-error'));
      [nameError, emailError, messageError].forEach((el) => (el.textContent = ''));
      feedbackBox.style.display = 'none';

      let isValid = true;
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (nameInput.value.trim().length < 2) {
        nameInput.classList.add('input-error');
        nameError.textContent = 'Please enter your full name (at least 2 characters).';
        isValid = false;
      }

      if (!emailPattern.test(emailInput.value.trim())) {
        emailInput.classList.add('input-error');
        emailError.textContent = 'Please enter a valid email address (e.g., name@example.com).';
        isValid = false;
      }

      if (messageInput.value.trim().length < 10) {
        messageInput.classList.add('input-error');
        messageError.textContent = 'Please enter a message of at least 10 characters.';
        isValid = false;
      }

      if (isValid) {
        feedbackBox.textContent = `Thank you, ${nameInput.value.trim()}! Your message regarding SDG 13 Climate Action has been sent successfully.`;
        feedbackBox.style.display = 'block';
        contactForm.reset();
      }
    });
  }

  // ==========================================
  // 3. Interactive Climate Quiz (actions.html)
  // ==========================================
  const quizData = [
    {
      question: 'What is the primary target of UN SDG 13?',
      options: [
        'Take urgent action to combat climate change and its impacts',
        'Promote digital currencies and banking',
        'Build deep sea observation facilities',
        'Increase industrial plastic production'
      ],
      correctIndex: 0
    },
    {
      question: 'Which of the following is a major cause of global greenhouse gas emissions?',
      options: [
        'Walking and cycling',
        'Burning fossil fuels (coal, oil, and gas)',
        'Planting native trees',
        'Switching off unused electronics'
      ],
      correctIndex: 1
    },
    {
      question: 'What is the target year set for reaching the UN Sustainable Development Goals?',
      options: ['2026', '2030', '2050', '2100'],
      correctIndex: 1
    }
  ];

  let currentQuestionIndex = 0;
  let score = 0;

  const quizModal = document.getElementById('quiz-modal');
  const quizBtn = document.getElementById('quiz-btn');
  const closeQuizBtn = document.getElementById('close-quiz-btn');
  const nextQuizBtn = document.getElementById('next-quiz-btn');
  const quizQuestion = document.getElementById('quiz-question');
  const quizOptions = document.getElementById('quiz-options');
  const progressIndicator = document.getElementById('quiz-progress-indicator');

  function loadQuestion() {
    const currentQ = quizData[currentQuestionIndex];
    quizQuestion.textContent = `${currentQuestionIndex + 1}. ${currentQ.question}`;
    quizOptions.innerHTML = '';
    nextQuizBtn.style.display = 'none';
    progressIndicator.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;

    currentQ.options.forEach((optText, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt-btn';
      btn.textContent = optText;
      btn.addEventListener('click', () => {
        const allButtons = quizOptions.querySelectorAll('.quiz-opt-btn');
        allButtons.forEach((b) => (b.disabled = true));

        if (index === currentQ.correctIndex) {
          btn.classList.add('correct');
          score++;
        } else {
          btn.classList.add('incorrect');
          allButtons[currentQ.correctIndex].classList.add('correct');
        }
        nextQuizBtn.style.display = 'inline-block';
      });
      quizOptions.appendChild(btn);
    });
  }

  if (quizBtn && quizModal) {
    quizBtn.addEventListener('click', () => {
      currentQuestionIndex = 0;
      score = 0;
      quizModal.style.display = 'flex';
      loadQuestion();
    });

    closeQuizBtn.addEventListener('click', () => {
      quizModal.style.display = 'none';
    });

    nextQuizBtn.addEventListener('click', () => {
      currentQuestionIndex++;
      if (currentQuestionIndex < quizData.length) {
        loadQuestion();
      } else {
        quizQuestion.textContent = 'Quiz Completed!';
        quizOptions.innerHTML = `<p style="font-size: 1rem; color: #1f2937;">You scored <strong>${score}</strong> out of <strong>${quizData.length}</strong> on SDG 13 Climate Action!</p>`;
        nextQuizBtn.style.display = 'none';
        progressIndicator.textContent = 'Finished';
      }
    });
  }
});