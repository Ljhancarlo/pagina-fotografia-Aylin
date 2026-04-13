window.addEventListener("load", function () {
  const splash = document.getElementById("splash-screen");
  const mainContent = document.getElementById("main-content");

  // Espera 2 segundos
  setTimeout(function () {
    // Oculta pantalla de bienvenida
    splash.classList.add("hide");

    // Muestra contenido principal
    mainContent.classList.add("show");
  }, 2000);
});
