// Número secreto entre 1 e 100
let numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Número máximo de tentativas
let tentativasMax = 10;
let tentativas = 0;

document.getElementById("tentativasRestantes").textContent =
    `Tentativas restantes: ${tentativasMax}`;

document.getElementById("btnChutar").addEventListener("click", function () {
    let palpite = parseInt(document.getElementById("palpite").value);
    let mensagem = document.getElementById("mensagem");
    let tentativasRestantes = document.getElementById("tentativasRestantes");

    // Validação
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        mensagem.textContent = "Por favor, insira um número entre 1 e 100.";
        return;
    }

    tentativas++;

    if (palpite === numeroSecreto) {
        mensagem.textContent = "🎉 Você acertou! Parabéns!";
        document.getElementById("btnChutar").disabled = true;
        return;
    } else if (palpite < numeroSecreto) {
        mensagem.textContent = "O número secreto é MAIOR!";
    } else {
        mensagem.textContent = "O número secreto é MENOR!";
    }

    // Atualiza tentativas restantes
    let restantes = tentativasMax - tentativas;
    tentativasRestantes.textContent = `Tentativas restantes: ${restantes}`;

    // Acabaram as tentativas
    if (restantes === 0) {
        mensagem.textContent = `😢 Você perdeu! O número secreto era ${numeroSecreto}.`;
        document.getElementById("btnChutar").disabled = true;
    }
});
