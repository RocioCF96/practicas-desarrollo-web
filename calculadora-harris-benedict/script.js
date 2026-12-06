
function calcularCalorias() {

    // 1. Recoger los datos del usuario

    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);
    let edad = Number(document.getElementById("edad").value);
    let actividad = Number(document.getElementById("actividad").value);
    let sexo = document.querySelector('input[name="sexo"]:checked');
    let resultado = document.getElementById("resultado");

    // 2. Validar los datos

    if (!Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        !Number.isFinite(edad) ||
        !Number.isFinite(actividad) ||
        peso <= 0 ||
        altura <= 0 ||
        edad < 18 ||
        actividad <= 0 ||
        sexo === null) {

        resultado.textContent = "";
        alert("Introduce datos válidos");
        return;
    }

    // 3. Calcular el metabolismo basal

    let tmb;

    if (sexo.value === "mujer") {

        tmb = 447.593 + (9.247 * peso)
                     + (3.098 * altura)
                     - (4.330 * edad);

    } else {

        tmb = 88.362 + (13.397 * peso)
                    + (4.799 * altura)
                    - (5.677 * edad);
    }

    // 4. Calcular el gasto energético total

    let get = tmb * actividad;

    // 5. Mostrar los resultados

    resultado.textContent = "Metabolismo basal: "
        + tmb.toFixed(2) + " kcal/día | "
        + "Gasto energético total: "
        + get.toFixed(2) + " kcal/día";
}
