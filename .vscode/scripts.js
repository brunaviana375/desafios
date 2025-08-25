// Menu mobile
document.querySelector(".mobile-menu-toggle").addEventListener("click", () => {
    document.querySelector(".nav-menu").classList.toggle("active");
});

// Modal de desafios
const modal = document.getElementById("challengeModal");
const challengeTitle = document.getElementById("challengeTitle");
const challengeQuestion = document.getElementById("challengeQuestion");
const feedback = document.getElementById("feedback");

let correctAnswer = "";

function openModal(title, question, answer) {
    challengeTitle.textContent = title;
    challengeQuestion.textContent = question;
    correctAnswer = answer;
    modal.classList.remove("hidden");
}

function closeModal() {
    modal.classList.add("hidden");
    feedback.textContent = "";
    document.getElementById("userAnswer").value = "";
}

// Funções para abrir desafios
function openAlgebraChallenge() {
    openModal("Desafio de Álgebra", "Resolva: 2x + 3 = 11. Qual o valor de x?", "4");
}

function openGeometryChallenge() {
    openModal("Desafio de Geometria", "Qual a área de um quadrado com lado 5 cm?", "25");
}

function openCalculusChallenge() {
    openModal("Desafio de Cálculo", "Qual a derivada de f(x) = x² ?", "2x");
}

// Verificar resposta
function checkAnswer() {
    const userAnswer = document.getElementById("userAnswer").value.trim();
    if (userAnswer.toLowerCase() === correctAnswer.toLowerCase()) {
        feedback.textContent = "✅ Correto! Muito bem!";
        feedback.style.color = "green";
    } else {
        feedback.textContent = "❌ Resposta incorreta. Tente novamente!";
        feedback.style.color = "red";
    }
}

// Botões da hero
function startChallenge() {
    openAlgebraChallenge();
}

function openDemo() {
    alert("Demo em construção! 🚧");
}
window.addEventListener("scroll", function() {
  let scrollY = window.scrollY * 0.2; // controla a velocidade
  document.querySelector(".hero img").style.setProperty("--scroll", scrollY + "px");
});

