// Capturamos los elementos
const inputItem = document.getElementById("input_item");
const btnItem = document.getElementById("btn_item");

// Función para agregar ítem
btnItem.addEventListener("click", () => {
  const texto = inputItem.value.trim();

  if (texto === "") {
    alert("Por favor, ingresá un ítem válido.");
    return;
  }

  const nuevoItem = document.createElement("li");
  nuevoItem.textContent = texto;

  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "❌";
  btnEliminar.style.marginLeft = "10px";

  // Evento para eliminar el ítem
  btnEliminar.addEventListener("click", () => {
    listaItems.removeChild(nuevoItem);
  });

  nuevoItem.appendChild(btnEliminar);
  listaItems.appendChild(nuevoItem);

  inputItem.value = "";
});




//_____________________________________________________________________________________

//CALCULADORA BÁSICA
btn_clear.addEventListener("click", () => {
  document.getElementById("input_num1").value = "";
  document.getElementById("input_num2").value = "";
  resultado.textContent = "Resultado: ";
});

btn_sumar.addEventListener("click", () => {
  const num1Value = Number(document.getElementById("input_num1").value);
  const num2Value = Number(document.getElementById("input_num2").value);
  if (isNaN(num1Value) || num1Value == "" || isNaN(num2Value) || num2Value == "") {
    alert("Por favor, ingresá números válidos en ambos campos.");
    return;
  }
  const suma = num1Value + num2Value;
  resultado.textContent = `Resultado: ${suma}`;
});

btn_restar.addEventListener("click", () => {
  const num1Value = Number(document.getElementById("input_num1").value);
  const num2Value = Number(document.getElementById("input_num2").value);
  if (isNaN(num1Value) || num1Value == "" || isNaN(num2Value) || num2Value == "") {

    alert("Por favor, ingresá números válidos en ambos campos.");
    return;
  }
  const resta = num1Value - num2Value;
  resultado.textContent = `Resultado: ${resta}`;
});

btn_multiplicar.addEventListener("click", () => {
  const num1Value = Number(document.getElementById("input_num1").value);
  const num2Value = Number(document.getElementById("input_num2").value);
  if (isNaN(num1Value) || num1Value == "" || isNaN(num2Value) || num2Value == "") {
    alert("Por favor, ingresá números válidos en ambos campos.");
    return;
  }
  const multiplicacion = num1Value * num2Value;
  resultado.textContent = `Resultado: ${multiplicacion}`;
});
btn_dividir.addEventListener("click", () => {
  const num1Value = Number(document.getElementById("input_num1").value);
  const num2Value = Number(document.getElementById("input_num2").value);
  if (isNaN(num1Value) || num1Value == "" || isNaN(num2Value) || num2Value == "") {
    alert("Por favor, ingresá números válidos en ambos campos.");
    return;
  }
  if (num2Value === 0) {
    alert("No se puede dividir por cero.");
    return;
  }
  const division = num1Value / num2Value;
  resultado.textContent = `Resultado: ${division}`;
});



//_____________________________________________________________________________________

const helados = [
    {
        sabor: 'Chocolate con almendras',
        seleccionado: false,
    },
    {
        sabor: 'Dulce de leche granizado',
        seleccionado: false,
    },
    {
        sabor: 'Dulce de leche',
        seleccionado: false,
    },
    {
        sabor: 'Sambayón',
        seleccionado: false,
    },
    {
        sabor: 'Limón',
        seleccionado: false,
    },
    {
        sabor: 'Frutos',
        seleccionado: false,
    },
    {
        sabor: 'Tramontana',
        seleccionado: false,
    },
    {
        sabor: 'Chocolate amargo',
        seleccionado: false,
    },
    {
        sabor: 'Mascarpone',
        seleccionado: false,
    },
    {
        sabor: 'Frutilla a la crema',
        seleccionado: false,
    },
]; 
const lista_helados = document.getElementById("Lista_helados");

let heladosGuardados = localStorage.getItem("helados");
let heladosFinal = heladosGuardados ? JSON.parse(heladosGuardados) : helados;


dibujarHelados(); // Mostrar los gustos al inicio

function dibujarHelados() {
  lista_helados.innerHTML = ""; // Limpiar lista

  heladosFinal.forEach((gusto, index) => {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = gusto.seleccionado;
    checkbox.id = `gusto_${index}`;

    const label = document.createElement("label");
    label.htmlFor = checkbox.id;
    label.textContent = gusto.sabor;

    li.appendChild(checkbox);
    li.appendChild(label);
    lista_helados.appendChild(li);
  });
}

const btn_cargar_gustos = document.getElementById("btn_cargar_gustos");

btn_cargar_gustos.addEventListener("click", () => {
  const checkboxes = lista_helados.querySelectorAll("input[type='checkbox']");
  let seleccionados = 0;

  checkboxes.forEach((checkbox, index) => {
    heladosFinal[index].seleccionado = checkbox.checked;
    if (checkbox.checked) seleccionados++;
  });

  if (seleccionados === 0) {
    alert("Debe seleccionar al menos uno");
    return;
  } else if (seleccionados > 4) {
    alert("El límite son cuatro");
    return;
  }

  localStorage.setItem("helados", JSON.stringify(heladosFinal));
  alert("Gracias");
});
  const btnLimpiar = document.getElementById("btn_limpiar");

btnLimpiar.addEventListener("click", () => {
  heladosFinal.forEach(gusto => gusto.seleccionado = false);
  localStorage.setItem("helados", JSON.stringify(heladosFinal));
  dibujarHelados(); // Redibuja la lista sin selección
});

const mensajeSeleccion = document.getElementById("mensaje_seleccion");

const seleccionados = heladosFinal.filter(h => h.seleccionado);
mensajeSeleccion.textContent = "Seleccionaste: " + seleccionados.map(h => h.sabor).join(", ");

//_____________________________________________________________________________________

//API CLIMA