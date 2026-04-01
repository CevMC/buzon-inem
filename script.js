const PIN_SECRETO = "GOB2026inem";

function abrirModal() {
  document.getElementById("modal").style.display = "flex";
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}

// ENVIAR
function enviar() {
  let nombre = document.getElementById("nombre").value;
  let grado = document.getElementById("grado").value;
  let seccion = document.getElementById("seccion").value;
  let modalidad = document.getElementById("modalidad").value;
  let texto = document.getElementById("texto").value;

  if (!nombre || !grado || !seccion || !texto) {
    alert("⚠️ Completa los campos obligatorios");
    return;
  }

  let sugerencias = JSON.parse(localStorage.getItem("sugerencias")) || [];

  sugerencias.push({
    nombre,
    grado,
    seccion,
    modalidad,
    texto,
    fecha: new Date().toLocaleString()
  });

  localStorage.setItem("sugerencias", JSON.stringify(sugerencias));

  alert("✅ Enviado");

  cerrarModal();
}

// ADMIN
function abrirAdmin() {
  document.getElementById("adminPanel").style.display = "flex";
}

function cerrarAdmin() {
  document.getElementById("adminPanel").style.display = "none";
  document.getElementById("adminContent").style.display = "none";
}

// PIN
function verificarPin() {
  let pin = document.getElementById("pin").value;

  if (pin === PIN_SECRETO) {
    document.getElementById("adminContent").style.display = "block";
    mostrarSugerencias();
  } else {
    alert("❌ PIN incorrecto");
  }
}

// MOSTRAR
function mostrarSugerencias() {
  let lista = document.getElementById("listaSugerencias");
  let filtro = document.getElementById("filtroGrado").value;

  let sugerencias = JSON.parse(localStorage.getItem("sugerencias")) || [];

  lista.innerHTML = "";

  // 🔥 más recientes primero
  sugerencias = sugerencias.reverse();

  sugerencias.forEach((sug, index) => {

    if (filtro && sug.grado !== filtro) return;

    let div = document.createElement("div");
    div.classList.add("sugerencia-box");

    div.innerHTML = `
      <b>${sug.nombre}</b> (${sug.grado}-${sug.seccion})<br>
      <small>${sug.modalidad || ""}</small><br><br>
      ${sug.texto}<br><br>
      <small>📅 ${sug.fecha}</small><br><br>
      <button onclick="eliminar(${index})">Eliminar</button>
    `;

    lista.appendChild(div);
  });
}

// ELIMINAR UNO
function eliminar(index) {
  let sugerencias = JSON.parse(localStorage.getItem("sugerencias")) || [];

  sugerencias.splice(sugerencias.length - 1 - index, 1);

  localStorage.setItem("sugerencias", JSON.stringify(sugerencias));

  mostrarSugerencias();
}

// ELIMINAR TODO
function eliminarTodo() {
  if (confirm("¿Seguro que quieres borrar todo?")) {
    localStorage.removeItem("sugerencias");
    mostrarSugerencias();
  }
}

// CLICK FUERA
window.onclick = function (event) {
  if (event.target.id === "modal") cerrarModal();
  if (event.target.id === "adminPanel") cerrarAdmin();
};