let questions = [];
let currentQuestion = -1;

const content = document.getElementById("content");
const nextBtn = document.getElementById("nextBtn");
const backBtn = document.getElementById("backBtn");

// Load questions from JSON
fetch("question.json")
  .then(res => res.json())
  .then(data => {
    questions = data.questions;
  })
  .catch(err => console.error("Failed to load questions:", err));

nextBtn.addEventListener("click", (e) => {
  e.preventDefault();

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  }
});

backBtn.addEventListener("click", (e) => {
  e.preventDefault();

  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  } else {
    currentQuestion = -1;
    renderIntro();
  }
});

function renderIntro() {
  content.innerHTML = `
    <p>
      Hello! We truly appreciate your thoughts on raising a child in a loving and caring family.
      Let's proceed with some questions to find out your eligibility to adopt a child.
    </p>
  `;
  backBtn.style.display = "none";
}

function renderQuestion() {
  const q = questions[currentQuestion];

  content.innerHTML = `
    <h3>${q.question} <span class="required">*</span></h3>
    ${q.options.map(opt => `
      <label class="option">
        <input type="radio" name="question${currentQuestion}">
        ${opt}
      </label>
    `).join("")}
  `;

  backBtn.style.display = "inline-block";
}
