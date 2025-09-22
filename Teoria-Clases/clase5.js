//_____________________________________________________________________________________
// Datos para simulación de cajas y clientes
const cajas = [
    {
        numero: 1,
        cajera_o: "Juana",
        cliente_atendiendo: null
    },
    {
        numero: 2,
        cajera_o: "Carlos",
        cliente_atendiendo: null
    },
    {
        numero: 3,
        cajera_o: "Manuela",
        cliente_atendiendo: null
    }
];
    let cajasGuardadas = localStorage.getItem("cajas");

const clientes = [
    {
    nro: 1001,
    nombre: "Juan",
    apellido: "Gómez",
    esperando: true
    },
    {
    nro: 1002,
    nombre: "María",
    apellido: "López",
    esperando: true
    },
    {
    nro: 1003,
    nombre: "Pedro",
    apellido: "Martínez",
    esperando: true
    },
    {
    nro: 1004,
    nombre: "Ana",
    apellido: "Rodríguez",
    esperando: true
    },
    {
    nro: 1005,
    nombre: "Carlos",
    apellido: "García",
    esperando: true
    },
    {
    nro: 1006,
    nombre: "Laura",
    apellido: "Fernández",
    esperando: true
    },
    {
    nro: 1007,
    nombre: "Diego",
    apellido: "Hernández",
    esperando: true
    },
    {
    nro: 1008,
    nombre: "Lucía",
    apellido: "Díaz",
    esperando: true
    },
    {
    nro: 1009,
    nombre: "Martín",
    apellido: "Gutiérrez",
    esperando: true
    },
    {
    nro: 10010,
    nombre: "Sofía",
    apellido: "Pérez",
    esperando: true
    },
    {
    nro: 10011,
    nombre: "Javier",
    apellido: "Luna",
    esperando: true
    },
    {
    nro: 10012,
    nombre: "Elena",
    apellido: "Suárez",
    esperando: true
    },
    {
    nro: 10013,
    nombre: "Luis",
    apellido: "Romero",
    esperando: true
    },
    {
    nro: 10014,
    nombre: "Carolina",
    apellido: "Morales",
    esperando: true
    },
    {
    nro: 10015,
    nombre: "Andrés",
    apellido: "Navarro",
    esperando: true
    },
    {
    nro: 10016,
    nombre: "Valentina",
    apellido: "González",
    esperando: true
    },
    {
    nro: 10017,
    nombre: "Gabriel",
    apellido: "Peralta",
    esperando: true
    },
    {
    nro: 10018,
    nombre: "Marcela",
    apellido: "Castañeda",
    esperando: true
    },
    {
    nro: 10019,
    nombre: "Jacinto",
    apellido: "Rojas",
    esperando: true
    },
    {
    nro: 10020,
    nombre: "Paula",
    apellido: "Silva",
    esperando: true
    },
];
    let clientesGuardados = localStorage.getItem("clientes");
function dibujarTablasClientes() {
    const mensajeSeleccion = document.getElementById("mensaje_seleccion");
    const tablaCajas = document.getElementById("cuerpo_tabla_cajas");
    //const tablaClientes = document.getElementById("cuerpo_tabla_clientes");

    tablaCajas.innerHTML = "";
    //tablaClientes.innerHTML = "";
    //cajas[0].cliente_atendiendo = clientes[0]; // Juana atiende a Juan Gómez

    cajas.forEach(caja => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
        <td>${caja.numero}</td>
        <td>${caja.cajera_o}</td>
        <td>${caja.cliente_atendiendo ? caja.cliente_atendiendo.apellido + ", " + caja.cliente_atendiendo.nombre : "Ninguno"}</td>
        `;

        tablaCajas.appendChild(fila);
    });
}

dibujarTablasClientes(); // Mostrar las cajas al inicio
function atenderCliente() {
  cajas.forEach(caja => {
    if (caja.cliente_atendiendo === null) {
      const cliente = clientes.find(c => c.esperando);
      if (cliente) {
        cliente.esperando = false;
        caja.cliente_atendiendo = cliente;
        dibujarTablasClientes();

        setTimeout(() => {
          caja.cliente_atendiendo = null;
          dibujarTablasClientes();
          atenderCliente(); // Atender al siguiente cliente
        }, Math.floor(Math.random() * 60000) + 1000);
      }
    }
  });
}
atenderCliente(); // Iniciar el proceso de atención


//_____________________________________________________________________________________
// Datos para simulación de helados