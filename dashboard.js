document.addEventListener("DOMContentLoaded", function () {
  gerarGrafico();
});

function gerarGrafico() {
  const registros = JSON.parse(localStorage.getItem("cadastro")) || [];

  const labels = [];
  const sistolica = [];
  const diastolica = [];

  registros.forEach(p => {

    if (!p.precao) return;

    const partes = p.precao.split("/");

    if (partes.length !== 2) return;

    const sis = Number(partes[0]);
    const dia = Number(partes[1]);

    labels.push(p.hora); // pode usar p.data também
    sistolica.push(sis);
    diastolica.push(dia);

  });

  const ctx = document.getElementById("graficoPressao");

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Sistólica",
          data: sistolica,
          borderWidth: 3
        },
        {
          label: "Diastólica",
          data: diastolica,
          borderWidth: 3
        }
      ]
    },
    options: {
      responsive: true
    }
  });
}
