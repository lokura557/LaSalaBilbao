// Listado de eventos de la portada
const lista = document.getElementById("lista-eventos");

if (lista) {
  eventos.forEach((evento) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";
    tarjeta.innerHTML = `
      <h2>${evento.titulo}</h2>
      <p>${evento.fecha} · ${evento.hora}</p>
    `;
    lista.appendChild(tarjeta);
  });
}

const detalle = document.getElementById("detalle-evento");

if (detalle) {
  const parametros = new URLSearchParams(window.location.search);
  const id = Number(parametros.get("id"));

  const evento = eventos.find((evento) => evento.id === id);

  if (evento) {
    detalle.innerHTML = `
      <h2>${evento.titulo}</h2>
      <p>Tipo: ${evento.tipo}</p>
      <p>Fecha: ${evento.fecha}</p>
      <p>Hora: ${evento.hora}</p>
      <p>Precio: ${evento.precio === 0 ? "Gratis" : evento.precio + " €"}</p>
      ${evento.descripcion ? `<p>${evento.descripcion}</p>` : ""}
      ${evento.agotado ? "<p>Agotado</p>" : ""}
    `;
  } else {
    detalle.innerHTML = "<h2>Evento no encontrado</h2>";
  }
}

