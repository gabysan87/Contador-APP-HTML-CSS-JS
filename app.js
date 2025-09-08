// Variables

const valor = document.getElementById("valor");
const incrementar = document.getElementById("incrementar");
const decrementar = document.getElementById("decrementar");
const reiniciar = document.getElementById("reiniciar");

let contador = 0;

//  Funciones

const actualizarContador = () => {
  valor.textContent = contador;

  //   Cambiar color segun valor
  if (contador > 0) {
    valor.className = "positivo animar";
  } else if (contador < 0) {
    valor.className = "negativo animar";
  } else {
    valor.className = "neutro animar";
  }

  //   Quitar animacion para que se pueda volver a activar
  setTimeout(() => {
    valor.classList.remove("animar");
  }, 300);
};

// Eventos

incrementar.addEventListener("click", () => {
  contador++;
  actualizarContador();
});
decrementar.addEventListener("click", () => {
  contador--;
  actualizarContador();
});

reiniciar.addEventListener("click", () => {
  contador = 0;
  actualizarContador();
});
