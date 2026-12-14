document.addEventListener('DOMContentLoaded', function () {
    const nombre = localStorage.getItem("nombre");
    const nombreElement = document.getElementById("nombre");
    if (nombreElement) {
        nombreElement.textContent = nombre;
    }
});