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
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
