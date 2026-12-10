let decision = "1";

while (decision === "1") {
    let tiro;

    do {
        tiro = prompt(
            "Elige dónde disparar:\n1 = Izquierda\n2 = Medio\n3 = Derecha"
        );
    } while (!["1", "2", "3"].includes(tiro));

    let numero = Math.floor(Math.random() * 3) + 1;

    if (Number(tiro) === numero) {
        alert("¡PERDISTE! El portero atajó tu disparo.");
    } else {
        alert("¡GANASTE! Metiste el gol.");
    }

    decision = prompt(
        "¿Deseas continuar?\n1 = Sí\n2 = No"
    );

    while (!["1", "2"].includes(decision)) {
        decision = prompt("Opción inválida.\n1 = Sí\n2 = No");
    }
}
