let questionsText = [
    "I feel emotionally exhausted",
    "I feel stressed most of the time",
    "I lack motivation",
    "I feel overwhelmed",
    "I find it hard to concentrate",
    "I feel less productive",
    "I feel disconnected from work",
    "I feel mentally drained",
    "I feel tired even after rest",
    "I feel unmotivated to start tasks"
];

let answers = Array(10).fill(0);

let container = document.getElementById("questions");

questionsText.forEach((q, i) => {
    container.innerHTML += `
    <div class="question">
        <p>${i + 1}. ${q}</p>
        <div class="options">
            <button onclick="selectAnswer(${i + 1},0,this)">Never</button>
            <button onclick="selectAnswer(${i + 1},1,this)">Sometimes</button>
            <button onclick="selectAnswer(${i + 1},2,this)">Often</button>
        </div>
    </div>`;
});

function selectAnswer(q, value, btn) {
    answers[q - 1] = value;
    let buttons = btn.parentElement.querySelectorAll("button");
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
}

function calculate() {
    let total = answers.reduce((a, b) => a + b, 0);
    let resultDiv = document.getElementById("result");

    if (total >= 14) {
        resultDiv.className = "result high";
        resultDiv.innerHTML = "<h2>High Burnout</h2><p>You may need rest and support.</p>";
    }
    else if (total >= 7) {
        resultDiv.className = "result medium";
        resultDiv.innerHTML = "<h2>Moderate Risk</h2><p>Manage stress.</p>";
    }
    else {
        resultDiv.className = "result low";
        resultDiv.innerHTML = "<h2>Low Burnout</h2><p>You are doing well.</p>";
    }
}

function showPage(pageId, btn) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(pageId).classList.add("active");

    document.querySelectorAll(".nav button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
}