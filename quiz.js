const quizData = [
  {
    type: "mcq",
    question: "What is the SI unit of speed?",
    options: ["m/s", "km/h", "m²/s"],
    answer: 0
  },
  {
    type: "mcq",
    question: "Velocity is a vector quantity because it has:",
    options: ["Magnitude only", "Magnitude + Direction", "Direction only"],
    answer: 1
  },
  {
    type: "mcq",
    question: "Acceleration formula is:",
    options: ["v / t", "Δv / t", "s / t²"],
    answer: 1
  },
  {
    type: "fill",
    question: "Distance traveled divided by time gives ________.",
    answer: "speed"
  },
  {
    type: "mcq",
    question: "In a distance-time graph, a horizontal line indicates:",
    options: ["Object accelerating", "Object stationary", "Object moving fast"],
    answer: 1
  },
  {
    type: "mcq",
    question: "Newton's second law is expressed as:",
    options: ["F = ma", "F = mv", "F = m + a"],
    answer: 0
  }
];

function renderQuiz() {
  const container = document.getElementById("quizContainer");
  container.innerHTML = "";
  quizData.forEach((q, i) => {
    let html = `<div class="quiz-question"><p>${i+1}. ${q.question}</p>`;
    if(q.type === "mcq"){
      q.options.forEach((opt, j) => {
        html += `<input type="radio" name="q${i}" value="${j}"> ${opt}<br>`;
      });
    } else if(q.type === "fill"){
      html += `<input type="text" id="q${i}" placeholder="Your answer">`;
    }
    html += "</div>";
    container.innerHTML += html;
  });
  container.innerHTML += `<button onclick="checkQuiz()">Submit</button><p id="result"></p>`;
}

function checkQuiz() {
  let score = 0;
  quizData.forEach((q, i) => {
    if(q.type === "mcq"){
      const selected = document.querySelector(`input[name="q${i}"]:checked`);
      if(selected && parseInt(selected.value) === q.answer) score++;
    } else if(q.type === "fill"){
      const ans = document.getElementById(`q${i}`).value.trim().toLowerCase();
      if(ans === q.answer.toLowerCase()) score++;
    }
  });
  document.getElementById("result").innerText = `You scored: ${score} / ${quizData.length}`;
}

window.onload = renderQuiz;
