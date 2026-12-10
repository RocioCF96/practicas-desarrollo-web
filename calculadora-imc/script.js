function calcularIMC() {
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);

    if (peso <= 0 || altura <= 0) {
        document.getElementById("resultado").textContent =
            "Introduce un peso y una altura válidos.";
        return;
    }

    altura = altura / 100;

    let imc = peso / (altura ** 2);

    let interpretacion;

    if (imc < 18.5) {
        interpretacion = "Bajo peso";

    } else if (imc < 25) {
        interpretacion = "Peso normal";

    } else if (imc < 30) {
        interpretacion = "Sobrepeso";

    } else {
        interpretacion = "Obesidad";
    }

    document.getElementById("resultado").textContent =
        "Tu IMC es: " + imc.toFixed(2) +
        " - Interpretación: " + interpretacion;
}
