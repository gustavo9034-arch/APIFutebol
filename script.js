document.addEventListener("DOMContentLoaded", function () {

  const tabela = document.getElementById("tabela");
  tabela.innerHTML = "<tr><td colspan='7'>Carregando tabela...</td></tr>";

  fetch("https://site.api.espn.com/apis/v2/sports/soccer/bra.1/standings")
    .then(response => {
      if (!response.ok) throw new Error("Erro na API");
      return response.json();
    })
    .then(data => {

      tabela.innerHTML = "";

      const times = data.children[0].standings.entries;

      times.forEach((time, index) => {

        const linha = document.createElement("tr");

        const escudo = time.team.logos?.[0]?.href || "";
        const pontos = time.stats.find(stat => stat.name === "points")?.value || 0;
        const vitorias = time.stats.find(stat => stat.name === "wins")?.value || 0;
        const empates = time.stats.find(stat => stat.name === "ties")?.value || 0;
        const derrotas = time.stats.find(stat => stat.name === "losses")?.value || 0;

        if (index < 4) linha.style.backgroundColor = "rgba(76, 175, 80, 0.4)";
        else if (index === 4) linha.style.backgroundColor = "rgba(255, 152, 0, 0.4)";
        else if (index >= 5 && index <= 10) linha.style.backgroundColor = "rgba(33, 150, 243, 0.4)";
        else if (index >= 16) linha.style.backgroundColor = "rgba(244, 67, 54, 0.4)";

        linha.innerHTML = `
          <td>${index + 1}</td>
          <td><img src="${escudo}" width="25"></td>
          <td>${time.team.displayName}</td>
          <td>${pontos}</td>
          <td>${vitorias}</td>
          <td>${empates}</td>
          <td>${derrotas}</td>
        `;

        tabela.appendChild(linha);
      });

    })
    .catch(error => {
      tabela.innerHTML = "<tr><td colspan='7'>Erro na requisição.</td></tr>";
      console.error("Erro:", error);
    });

});