// Função para validar a resposta do Quiz do Agrinho
function verificarResposta(respostaCorreta) {
    const paragrafoResultado = document.getElementById("resultado-quiz");

    if (respostaCorreta === true) {
        // Se acertou
        paragrafoResultado.textContent = "Parabéns! Você acertou. O agro forte investe em tecnologia para produzir mais preservando o meio ambiente! 🌱";
        paragrafoResultado.style.color = "#2e7d32"; // Texto verde
    } else {
        // Se errou
        paragrafoResultado.textContent = "Opção incorreta. Lembre-se: a agricultura sustentável protege o solo, as águas e as florestas! 🌍";
        paragrafoResultado.style.color = "#c62828"; // Texto vermelho
    }
}