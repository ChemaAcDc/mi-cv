document.addEventListener("DOMContentLoaded", function () {
  // Cambiar tema
  const toggleThemeBtn = document.getElementById("toggle-theme");
  toggleThemeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");
  });

  // Mostrar/Ocultar información adicional
  const mostrarOcultarBtn = document.getElementById("mostrar-ocultar");
  const infoAdicional = document.getElementById("info-adicional");

  mostrarOcultarBtn.addEventListener("click", function () {
    // Alternamos la clase .hidden
    infoAdicional.classList.toggle("hidden");

    // Cambiamos el texto del botón según el estado
    if (infoAdicional.classList.contains("hidden")) {
      mostrarOcultarBtn.textContent = "Ver más información";
    } else {
      mostrarOcultarBtn.textContent = "Ver menos";
    }
  });

  // Ejemplo: alerta al hacer clic en correo o teléfono
  document
    .getElementById("correo-link")
    .addEventListener("click", function (e) {
      alert("Vas a enviar un correo a José María Chiquito García.");
    });
  document
    .getElementById("telefono-link")
    .addEventListener("click", function (e) {
      alert("Vas a llamar a José María Chiquito García.");
    });
});
