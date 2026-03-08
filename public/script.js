const API = '/api/alertes';

async function carregarAlertes() {

  const res = await fetch(API);

  const alertes = await res.json();

  const container = document.getElementById("alertes");

  container.innerHTML = "";

  alertes.forEach(a => {

    const div = document.createElement("div");

    div.className = "card";

    div.innerHTML = `
      <h3>${a.tipus}</h3>
      <p><b>Nivell:</b> ${a.nivell}</p>
      <p><b>Àrea:</b> ${a.area}</p>
      <p>${a.descripcio}</p>

      <button onclick="eliminar('${a._id}')">Eliminar</button>
    `;

    container.appendChild(div);

  });

}


async function eliminar(id) {

  await fetch(`/api/alertes/${id}`, {
    method: "DELETE"
  });

  carregarAlertes();

}


document.getElementById("formAlerta").addEventListener("submit", async e => {

  e.preventDefault();

  const alerta = {

    tipus: document.getElementById("tipus").value,
    nivell: document.getElementById("nivell").value,
    area: document.getElementById("area").value,
    descripcio: document.getElementById("descripcio").value,
    activa: true

  };

  await fetch(API, {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(alerta)

  });

  e.target.reset();

  carregarAlertes();

});

carregarAlertes();