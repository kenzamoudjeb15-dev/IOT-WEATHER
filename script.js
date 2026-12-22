const fmt = (d) => new Date(d).toLocaleString();

async function loadCurrent() {
  try {
    const res = await fetch("/api/readings/current");
    if (!res.ok) throw new Error("No data");
    const r = await res.json();
    document.getElementById("temp").textContent = r.temperature;
    document.getElementById("hum").textContent = r.humidity;
    document.getElementById("time").textContent = "Last update: " + fmt(r.timestamp);
  } catch {
    document.getElementById("temp").textContent = "--";
    document.getElementById("hum").textContent = "--";
    document.getElementById("time").textContent = "No data yet";
  }
}

async function loadLast24() {
  const res = await fetch("/api/readings/last24");
  const readings = await res.json();
  const tbody = document.getElementById("last24");
  tbody.innerHTML = "";
  readings.forEach((r) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${fmt(r.timestamp)}</td><td>${r.temperature}</td><td>${r.humidity}</td>`;
    tbody.appendChild(tr);
  });
}

async function loadAll() {
  const res = await fetch("/api/readings");
  const readings = await res.json();
  const tbody = document.getElementById("all");
  tbody.innerHTML = "";
  readings.forEach((r) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${fmt(r.timestamp)}</td><td>${r.temperature}</td><td>${r.humidity}</td>
      <td><button class="del" data-id="${r._id}">Delete</button></td>`;
    tbody.appendChild(tr);
  });
}

async function refresh() {
  await Promise.all([loadCurrent(), loadLast24(), loadAll()]);
}

document.getElementById("fetchBtn").addEventListener("click", async () => {
  const btn = document.getElementById("fetchBtn");
  const status = document.getElementById("status");
  btn.disabled = true;
  status.textContent = "Fetching...";
  try {
    const res = await fetch("/api/readings/fetch-now", { method: "POST" });
    if (!res.ok) throw new Error();
    status.textContent = "New reading stored.";
    await refresh();
  } catch {
    status.textContent = "Error while fetching data.";
  } finally {
    btn.disabled = false;
  }
});

document.getElementById("all").addEventListener("click", async (e) => {
  if (!e.target.classList.contains("del")) return;
  await fetch("/api/readings/" + e.target.dataset.id, { method: "DELETE" });
  refresh();
});

refresh();
