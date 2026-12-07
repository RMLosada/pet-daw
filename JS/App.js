
/* =========================================
   1. SELECCIONAR ELEMENTOS DEL HTML
========================================= */

// Recuperamos el formulario mediante su ID
const formulario = document.querySelector("#formulario-cita");

// Recuperamos el elemento donde mostraremos los mensajes
const mensajeFormulario = document.querySelector("#mensaje-formulario");

// Recuperamos los campos que necesitamos validar
const campoTelefono = document.querySelector("#telefono");
const campoFecha = document.querySelector("#fecha");


/* =========================================
   2. CONFIGURAR LA FECHA MÍNIMA
========================================= */

// Obtenemos la fecha actual en formato YYYY-MM-DD
function obtenerFechaActual() {

    const hoy = new Date();

    const anio = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;
}

// Impedimos seleccionar fechas anteriores al día actual
campoFecha.min = obtenerFechaActual();


/* =========================================
   3. VALIDAR EL TELÉFONO
========================================= */

// Comprobamos que el teléfono tenga un formato español válido
function validarTelefono() {

    // Eliminamos espacios y guiones para facilitar la comprobación
    const telefono = campoTelefono.value.replace(/[\s-]/g, "");

    // Comprobamos que tenga 9 cifras y empiece por 6, 7, 8 o 9
    const formatoTelefono = /^[6789]\d{8}$/;

    if (!formatoTelefono.test(telefono)) {

        campoTelefono.setCustomValidity(
            "Introduce un teléfono español válido de 9 cifras."
        );

    } else {

        campoTelefono.setCustomValidity("");

    }
}

// Volvemos a comprobar el teléfono cuando el usuario escribe
campoTelefono.addEventListener("input", validarTelefono);


/* =========================================
   4. VALIDAR EL FORMULARIO
========================================= */

// Capturamos el evento de envío del formulario
formulario.addEventListener("submit", function(event) {

    // Evitamos que el navegador recargue la página
    event.preventDefault();

    // Limpiamos mensajes anteriores
    mensajeFormulario.textContent = "";

    // Validamos el teléfono
    validarTelefono();

    // Comprobamos los campos obligatorios
    if (!formulario.checkValidity()) {

        formulario.reportValidity();

        return;
    }

    // Comprobamos que la fecha no haya quedado desactualizada
    const fechaActual = obtenerFechaActual();

    if (campoFecha.value < fechaActual) {

        campoFecha.setCustomValidity(
            "No puedes seleccionar una fecha anterior a hoy."
        );

        formulario.reportValidity();

        campoFecha.setCustomValidity("");

        return;
    }


    /* =====================================
       5. RECUPERAR LOS DATOS DEL FORMULARIO
    ===================================== */

    const nombre = document.querySelector("#nombre").value.trim();
    const email = document.querySelector("#email").value.trim();
    const telefono = campoTelefono.value.trim();
    const mascota = document.querySelector("#mascota").value.trim();

    const tipoAnimal = document.querySelector("#tipo-animal").value;
    const servicio = document.querySelector("#servicio").value;
    const fecha = campoFecha.value;

    const mensaje = document.querySelector("#mensaje").value.trim();


    /* =====================================
       6. MOSTRAR CONFIRMACIÓN
    ===================================== */

    // Convertimos la fecha al formato DD/MM/YYYY
    const partesFecha = fecha.split("-");
    const fechaFormateada = `${partesFecha[2]}/${partesFecha[1]}/${partesFecha[0]}`;

    // Mostramos los datos de la solicitud
    mensajeFormulario.textContent =
        `¡Solicitud registrada correctamente, ${nombre}! ` +
        `Hemos recibido la solicitud para ${mascota} ` +
        `(${tipoAnimal}), con el servicio de ${servicio}, ` +
        `para el día ${fechaFormateada}. ` +
        `El teléfono de contacto indicado es ${telefono}. ` +
        `Esta es una demostración educativa: no se ha enviado ninguna cita real.`;

    // Limpiamos el formulario después de completar la solicitud
    formulario.reset();

    // Mantenemos la fecha mínima después de limpiar el formulario
    campoFecha.min = obtenerFechaActual();

    // Eliminamos cualquier mensaje de validación personalizado
    campoTelefono.setCustomValidity("");

    // Mostramos en consola que el proceso ha terminado
    console.log("Solicitud educativa procesada correctamente.");

});
