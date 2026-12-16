
// MARLENI Y ANDERSON
// NUESTRO PEQUEÑO UNIVERSO

const obtener = id => document.getElementById(id);

// CONTRASEÑA DE PRUEBA LOCAL

const contraseña = "30062026";

obtener("form-acceso").addEventListener("submit", function(e) {
    e.preventDefault();

    const clave = obtener("clave").value;

    if (clave === contraseña) {

        obtener("pantalla-acceso").hidden = true;
        obtener("pagina-principal").hidden = false;
        obtener("mensaje-error").textContent = "";

        actualizarContador();
        mostrarFoto();

    } else {

        obtener("mensaje-error").textContent =
            "Clave incorrecta. Inténtalo nuevamente ❤️";

    }
});

// CONTADOR DE NUESTRA RELACIÓN

const inicio = new Date(2024, 0, 9, 0, 0, 0);

function actualizarContador() {

    const ahora = new Date();

    let años = ahora.getFullYear() -
        inicio.getFullYear();

    let meses = ahora.getMonth() -
        inicio.getMonth();

    let referencia = new Date(
        inicio.getFullYear() + años,
        inicio.getMonth() + meses,
        inicio.getDate()
    );

    if (referencia > ahora) {
        meses--;
    }

    if (meses < 0) {
        años--;
        meses += 12;
    }

    referencia = new Date(
        inicio.getFullYear() + años,
        inicio.getMonth() + meses,
        inicio.getDate()
    );

    const diferencia = ahora - referencia;

    const dias = Math.floor(diferencia / 86400000);
    const horas = Math.floor(diferencia / 3600000) % 24;
    const minutos = Math.floor(diferencia / 60000) % 60;
    const segundos = Math.floor(diferencia / 1000) % 60;

    obtener("anios").textContent = años;
    obtener("meses").textContent = meses;
    obtener("dias").textContent = dias;
    obtener("horas").textContent = horas;
    obtener("minutos").textContent = minutos;
    obtener("segundos").textContent = segundos;
}

actualizarContador();

setInterval(actualizarContador, 1000);

// NUESTRAS FOTOGRAFÍAS

let fotos = [
    "imagenes/foto1.jpg",
    "imagenes/foto2.jpg",
    "imagenes/foto3.jpg",
    "imagenes/foto4.jpg",
    "imagenes/foto5.jpg"
];

try {
    const guardadas = localStorage.getItem("nuestrosRecuerdos");

    if (guardadas) {
        fotos = JSON.parse(guardadas);
    }
} catch (error) {
    console.log("Almacenamiento no disponible");
}

let posicion = 0;

function mostrarFoto() {

    obtener("foto-actual").src = fotos[posicion];

    obtener("descripcion-foto").textContent =
        "Un recuerdo más de nuestra historia ❤️";

    obtener("indicadores").textContent =
        (posicion + 1) + " / " + fotos.length;
}

function cambiarFoto(direccion) {

    posicion =
        (posicion + direccion + fotos.length) % fotos.length;

    mostrarFoto();
}

obtener("anterior").addEventListener("click", function() {
    cambiarFoto(-1);
});

obtener("siguiente").addEventListener("click", function() {
    cambiarFoto(1);
});

// DESLIZAR FOTOS DESDE EL CELULAR

let toqueInicial = 0;

obtener("foto-actual").addEventListener("touchstart", function(e) {
    toqueInicial = e.touches[0].clientX;
}, { passive: true });

obtener("foto-actual").addEventListener("touchend", function(e) {

    const diferencia =
        toqueInicial - e.changedTouches[0].clientX;

    if (diferencia > 50) {
        cambiarFoto(1);
    }

    if (diferencia < -50) {
        cambiarFoto(-1);
    }
});

// AGREGAR NUEVAS FOTOGRAFÍAS

obtener("agregar-foto").addEventListener("change", function(e) {

    Array.from(e.target.files).forEach(function(archivo) {

        if (!archivo.type.startsWith("image/")) {
            return;
        }

        const lector = new FileReader();

        lector.onload = function(evento) {

            fotos.push(evento.target.result);

            posicion = fotos.length - 1;

            mostrarFoto();

            try {

                localStorage.setItem(
                    "nuestrosRecuerdos",
                    JSON.stringify(fotos)
                );

            } catch (error) {

                alert("No hay suficiente espacio para guardar la foto permanentemente.");

            }
        };

        lector.readAsDataURL(archivo);

    });

    e.target.value = "";
});

// CARTA DE AMOR

obtener("abrir-carta").addEventListener("click", function() {

    const carta = obtener("carta");

    carta.hidden = !carta.hidden;

    this.textContent = carta.hidden
        ? "Abrir mi carta 💌"
        : "Cerrar mi carta ❤️";
});

// CERRAR SESIÓN

obtener("cerrar-sesion").addEventListener("click", function() {

    obtener("pagina-principal").hidden = true;
    obtener("pantalla-acceso").hidden = false;
    obtener("clave").value = "";

    document.querySelectorAll("audio").forEach(audio => {
        audio.pause();
    });

    window.scrollTo(0, 0);
});

mostrarFoto();
