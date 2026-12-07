async function fetchProjects() {
  const statusEl = document.getElementById("status");
  const tbody = document.querySelector("#project-table tbody");

  try {

    statusEl.textContent = "Daten werden geladen...";

    const res = await fetch("/projekte");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const projekte = await res.json();

    // Clear the table
    tbody.innerHTML = "";

    // Add rows to the table
    for (const p of projekte) {
      const tr = document.createElement("tr");

      const tdId = document.createElement("td");
      tdId.textContent = p.id;

      const tdProjektName = document.createElement("td");
      tdProjektName.textContent = p.projektName;

      const tdEntwickler = document.createElement("td");
      tdEntwickler.textContent = p.entwickler;

      const tdStunden = document.createElement("td");
        tdStunden.textContent = p.stunden;

      tr.append(tdId, tdProjektName, tdEntwickler, tdStunden);
      tbody.appendChild(tr);
    }
    statusEl.textContent = `Geladen: ${projekte.length} Projekte`;
  } catch (err) {
    console.error(err);
    statusEl.textContent = "Fehler beim Laden der Daten.";
  }
}


window.addEventListener("DOMContentLoaded", fetchProjects);