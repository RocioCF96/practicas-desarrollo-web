
function calcularIMC() {

    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);

    let resultado = document.getElementById("resultado");
    let mensajeIMC = document.getElementById("mensajeIMC");
    let valorIMC = document.getElementById("valorIMC");
    let interpretacionIMC = document.getElementById("interpretacionIMC");

    resultado.hidden = false;

    if (!Number.isFinite(peso) || !Number.isFinite(altura)
        || peso <= 0 || altura <= 0) {

        resultado.className = "resultado error";
        mensajeIMC.textContent = "Introduce un peso y una altura válidos.";
        valorIMC.textContent = "";
        interpretacionIMC.textContent = "";

        return;
    }

    altura = altura / 100;

    let imc = peso / (altura ** 2);

    let interpretacion;
    let clase;

    if (imc < 18.5) {
        interpretacion = "Bajo peso";
        clase = "bajo-peso";

    } else if (imc < 25) {
        interpretacion = "Peso normal";
        clase = "normal";

    } else if (imc < 30) {
        interpretacion = "Sobrepeso";
        clase = "sobrepeso";

    } else {
        interpretacion = "Obesidad";
        clase = "obesidad";
    }

    resultado.className = "resultado " + clase;

    mensajeIMC.textContent = "Tu IMC es";
    valorIMC.textContent = imc.toFixed(2);
    interpretacionIMC.textContent = interpretacion;
}
