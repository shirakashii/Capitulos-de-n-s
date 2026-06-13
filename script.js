const inicioRelacionamento = new Date("2020-07-30");

function atualizarTempo() {

    const hoje = new Date();

    const diferenca =
        hoje.getTime() -
        inicioRelacionamento.getTime();

    const dias =
        Math.floor(
            diferenca /
            (1000 * 60 * 60 * 24)
        );

    const anos =
        Math.floor(dias / 365);

    const meses =
        Math.floor(dias / 30);

    document.getElementById("tempoJuntos").innerHTML = `
        <strong>${dias}</strong> dias<br>
        <strong>${meses}</strong> meses<br>
        <strong>${anos}</strong> anos
    `;
}

atualizarTempo();