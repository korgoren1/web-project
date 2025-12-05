// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}

// Quiz
const quizData = [
  {question:"What is speed?", options:["Distance/Time","Time/Distance","Velocity*Time"], answer:0},
  {question:"Velocity includes:", options:["Magnitude","Magnitude+Direction","Direction"], answer:1},
  {question:"Acceleration formula:", options:["Change in Velocity/Time","Velocity*Time","Speed/Time"], answer:0}
];

function renderQuiz() {
    const container = document.getElementById("quizContainer");
    if(!container) return;
    container.innerHTML = "";
    quizData.forEach((q,i)=>{
        let html = `<p>${i+1}. ${q.question}</p>`;
        q.options.forEach((opt,j)=>{
            html += `<input type="radio" name="q${i}" value="${j}"> ${opt}<br>`;
        });
        container.innerHTML += html;
    });
    container.innerHTML += `<button onclick="checkQuiz()">Submit</button><p id="result"></p>`;
}

function checkQuiz() {
    let score=0;
    quizData.forEach((q,i)=>{
        const selected = document.querySelector(`input[name="q${i}"]:checked`);
        if(selected && parseInt(selected.value) === q.answer) score++;
    });
    document.getElementById("result").innerText = "You scored: "+score+"/"+quizData.length;
}
window.onload = renderQuiz;

// Calculators
function calculateSpeed(){
    const d=parseFloat(document.getElementById("distance").value);
    const t=parseFloat(document.getElementById("time").value);
    if(isNaN(d)||isNaN(t)||t===0){ alert("Enter valid numbers"); return;}
    document.getElementById("speedResult").innerText="Speed = "+(d/t)+" m/s";
}
function calculateVelocity(){
    const s=parseFloat(document.getElementById("displacement").value);
    const t=parseFloat(document.getElementById("vTime").value);
    if(isNaN(s)||isNaN(t)||t===0){ alert("Enter valid numbers"); return;}
    document.getElementById("velocityResult").innerText="Velocity = "+(s/t)+" m/s";
}
function calculateAcceleration(){
    const dv=parseFloat(document.getElementById("changeVelocity").value);
    const t=parseFloat(document.getElementById("aTime").value);
    if(isNaN(dv)||isNaN(t)||t===0){ alert("Enter valid numbers"); return;}
    document.getElementById("accelerationResult").innerText="Acceleration = "+(dv/t)+" m/s²";
}
