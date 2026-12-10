function calcularIMC() {
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);
    let resultado = document.getElementById("resultado");

    if (peso <= 0 || altura <= 0) {
        resultado.textContent = "Introduce un peso y una altura válidos.";
        resultado.style.color = "black";
        return;
    }

    altura = altura / 100;

    let imc = peso / (altura ** 2);

    let interpretacion;
    let color;

    if (imc < 18.5) {
        interpretacion = "Bajo peso";
        color = "blue";

    } else if (imc < 25) {
        interpretacion = "Peso normal";
        color = "green";

    } else if (imc < 30) {
        interpretacion = "Sobrepeso";
        color = "orange";

    } else {
        interpretacion = "Obesidad";
        color = "red";
    }

    resultado.textContent =
        "Tu IMC es: " + imc.toFixed(2) +
        " - Interpretación: " + interpretacion;

    resultado.style.color = color;
}
