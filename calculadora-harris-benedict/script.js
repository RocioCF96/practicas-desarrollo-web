
function calcularCalorias() {

    let sexo = document.getElementById("sexo").value;
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);
    let edad = Number(document.getElementById("edad").value);
    let actividad = Number(document.getElementById("actividad").value);

    let resultado = document.getElementById("resultado");
    let error = document.getElementById("error");

    if (!Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        !Number.isFinite(edad) ||
        peso <= 0 || altura <= 0 || edad < 18) {

        error.textContent =
            "Introduce un peso, una altura y una edad válidos (18 años o más).";

        resultado.hidden = true;
        return;
    }

    let tmb;

    if (sexo === "mujer") {

        tmb = 447.593 + (9.247 * peso)
                      + (3.098 * altura)
                      - (4.330 * edad);

    } else {

        tmb = 88.362 + (13.397 * peso)
                     + (4.799 * altura)
                     - (5.677 * edad);
    }

    let get = tmb * actividad;

    if (!Number.isFinite(get) || tmb <= 0 || get <= 0) {
        error.textContent = "No se puede calcular con estos valores.";
        resultado.hidden = true;
        return;
    }

    error.textContent = "";

    document.getElementById("resultadoTMB").textContent =
        tmb.toFixed(0) + " kcal/día";

    document.getElementById("resultadoGET").textContent =
        get.toFixed(0) + " kcal/día";

    resultado.hidden = false;
}
