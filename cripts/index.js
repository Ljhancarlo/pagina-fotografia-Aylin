const elementos = document.querySelectorAll(".animar");

const mostrarElementos = () => {
  const alturaPantalla = window.innerHeight;

  elementos.forEach((el) => {
    const distancia = el.getBoundingClientRect().top;

    if (distancia < alturaPantalla - 100) {
      el.classList.add("activo");
    }
  });
};

window.addEventListener("scroll", mostrarElementos);
window.addEventListener("load", mostrarElementos);
