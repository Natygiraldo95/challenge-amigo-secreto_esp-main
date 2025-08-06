const nombres = [];

const input = document.querySelector("input");
const añadirBtn = document.querySelectorAll("button")[0];
const sortearBtn = document.querySelectorAll("button")[1];

añadirBtn.addEventListener("click", () => {
  const nombre = input.value.trim();

  if (nombre && !nombres.includes(nombre.toLowerCase())) {
    nombres.push(nombre.toLowerCase());

    const li = document.createElement("li");
    li.textContent = nombre;
    document.body.appendChild(li);

    input.value = "";
  } else {
    alert("Nombre vacío o ya ingresado.");
  }
});

sortearBtn.addEventListener("click", () => {
  if (nombres.length < 3) {
    alert("Agrega al menos tres nombres para sortear.");
    return;
  }

  const indice = Math.floor(Math.random() * nombres.length);
  const seleccionado = nombres[indice];


const resultado = document.getElementById("resultado");
resultado.textContent = `🎉 El amigo secreto es: ${seleccionado}`;

});

