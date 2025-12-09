document.addEventListener("DOMContentLoaded", () => {
    const boton = document.getElementById("btnMensaje");
    const mensaje = document.getElementById("mensaje");

    boton.addEventListener("click", () => {
        mensaje.textContent = "¡Funciona! Esta página está siendo servida desde Docker.";
    });
});
