const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const comentario = document.getElementById("comentario").value.trim();

  if (nombre === "" || correo === "" || comentario === "") {
    alert("Por favor completa todos los campos.");
    return;
  }

  alert("Formulario enviado correctamente ✨");
  form.reset();
});
