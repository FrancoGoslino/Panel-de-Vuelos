let vuelosGuardados = document.getElementById("cuerpo_tabla_vuelos");

function renderizarVuelos(lista = []) {
  vuelosGuardados.innerHTML = "";

  if (lista.length === 0) {
  vuelosGuardados.innerHTML = `<tr><td colspan="3" class="text-center text-muted">No hay vuelos disponibles o no existe el vuelo buscado</td></tr>`;
  return;
}
  const colores = {
    "En horario": "text-success",
    "Retrasado": "text-warning",
    "Cancelado": "text-danger",
    "Embarcando": "text-primary"
  };

  lista.forEach((vuelo) => {
    const fila = document.createElement("tr");
    const estadoClase = colores[vuelo.estado] || "";

    fila.innerHTML = `
      <td><img src="${vuelo.bandera_url}" alt="Bandera de ${vuelo.destino_pais}" width="50"> ${vuelo.destino_ciudad} / ${vuelo.destino_pais}</td>
      <td>${vuelo.hora_salida}</td>
      <td class="${estadoClase} fw-bold">${vuelo.estado}</td>
    `;
    vuelosGuardados.appendChild(fila);
  });
}
renderizarVuelos();

let vuelosCargados = [];

async function obtenerVuelos() {
  try {
    const respuesta = await fetch("vuelos.json");
    if (!respuesta.ok) throw new Error("Error al obtener los vuelos");
    vuelosCargados = await respuesta.json();
    renderizarVuelos(vuelosCargados);
  } catch (error) {
    vuelosGuardados.innerHTML = `<tr><td colspan="3" class="text-danger text-center fw-bold">No se pudieron obtener los vuelos.</td></tr>`;
  }
}

document.getElementById("btn_buscar").addEventListener("click", () => {
  const filtro = document.getElementById("buscador_vuelos").value.trim().toLowerCase();

  const vuelosFiltrados = vuelosCargados.filter(vuelo =>
    vuelo.codigo.toLowerCase().includes(filtro) ||
    vuelo.destino_ciudad.toLowerCase().includes(filtro) ||
    vuelo.destino_pais.toLowerCase().includes(filtro) ||
    vuelo.estado.toLowerCase().includes(filtro)
  );

  if (vuelosFiltrados.length > 0) {
    renderizarVuelos(vuelosFiltrados);
  } else {
    vuelosGuardados.innerHTML = `
      <tr><td colspan="3" class="text-center text-danger fw-bold">
        No se encontraron vuelos que coincidan con "${filtro}".
      </td></tr>
    `;
  }
});

document.getElementById("btn_recargar").addEventListener("click", () => {
  renderizarVuelos(vuelosCargados)
  document.getElementById("buscador_vuelos").value = "";
});

document.getElementById("buscador_vuelos").addEventListener("keypress", (e) => {
if (e.key === "Enter") {
    document.getElementById("btn_buscar").click();
}
});

// extras ______________________________________________________________
let segundosRestantes = 60;

function iniciarContador() {
  const contador = document.getElementById("contador_actualizacion");

  const intervalo = setInterval(() => {
    segundosRestantes--;

    contador.textContent = `Próxima actualización en ${segundosRestantes} segundo${segundosRestantes !== 1 ? "s" : ""}`;

    if (segundosRestantes <= 0) {
      segundosRestantes = 60;
      obtenerVuelos();
    }
  }, 1000);
}


//________________________________________________________________


document.addEventListener("DOMContentLoaded", () => {
  obtenerVuelos();
  iniciarContador(); 
});