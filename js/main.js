// Papers list (only on papers.html)
const list = document.getElementById("pub-list");
if (list) {
  publications.forEach(p => {
    const li = document.createElement("li");
    li.className = "pub";
    li.innerHTML = `
      <div class="yr">${p.year}</div>
      <div class="pub-details">
        <h3><a href="${p.url}" target="_blank" rel="noopener noreferrer">${p.title}</a>${p.lead ? '<span class="lead-tag">First author</span>' : ''}</h3>
        <div class="au">${p.authors}</div>
        <div class="jn">${p.journal}</div>
        ${p.summary ? `<p class="summary">${p.summary}</p>` : ""}
      </div>
    `;
    list.appendChild(li);
    if (p.facts) {
      const facts = document.getElementById("pub-facts");
      if (facts) p.facts.forEach(([big, label, sub]) => {
        const d = document.createElement("div");
        d.className = "fact";
        d.innerHTML = `<strong>${big}</strong><span>${label}</span><em>${sub}</em>`;
        facts.appendChild(d);
      });
    }
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
