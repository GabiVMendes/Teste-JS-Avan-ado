//Neste arquivo, vou fazer o relógio contador regressivo

function relogio() {
    // Horários
    const dataAtual = new Date();
    const dataFinal = new Date();
    dataFinal.setHours(23, 59, 59, 999);

    // Diferença
    const Diferenca = dataFinal - dataAtual;

    // Se passar do horário, mostrar zero
    if (Diferenca <= 0) {
        document.getElementById("relogio").textContent = "00:00:00";
        clearInterval(intervalo);
        return;
    }

    // Deixar a diferenca bonitinha
    const horas = Math.floor(Diferenca / (1000 * 60 * 60));
    const minutos = Math.floor((Diferenca % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((Diferenca % (1000 * 60)) / 1000);

    const stringRelogio =
        String(horas).padStart(2, '0') + ":" +
        String(minutos).padStart(2, '0') + ":" +
        String(segundos).padStart(2, '0');

    document.getElementById("relogio").textContent = stringRelogio;
}

const intervalo = setInterval(relogio, 1000);
