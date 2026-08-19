const fmt = (n) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

const grid = document.getElementById("grid");
const filters = document.getElementById("filters");

function cardHTML(item) {
  return `
    <article class="card" data-city="${item.cidade}" data-id="${item.id}">
      <div class="card-photo">
        <span>${item.fotoEmoji}</span>
        ${item.destaque ? `<span class="card-badge">${item.destaque}</span>` : ""}
        <span class="card-sample">foto de exemplo</span>
      </div>
      <div class="card-body">
        <span class="card-city">${item.cidade}</span>
        <h3>${item.nome}</h3>
        <p class="card-desc">${item.descricao}</p>

        <div class="card-stats">
          <div>
            <div class="label">A partir de</div>
            <div class="value">${fmt(item.precoDesde)}</div>
          </div>
          <div>
            <div class="label">Renda ideal</div>
            <div class="value">${fmt(item.rendaIdeal)}</div>
          </div>
        </div>

        <button class="card-toggle" data-target="${item.id}">Ver exemplo de simulação ▾</button>

        <div class="card-sim" id="sim-${item.id}">
          <ul>
            <li><span>Valor do imóvel</span><strong>${fmt(item.simulacao.valorImovel)}</strong></li>
            <li><span>Entrada (${item.simulacao.entradaPercent}%)</span><strong>${fmt(item.simulacao.entrada)}</strong></li>
            <li><span>Parcelas</span><strong>${item.simulacao.parcelas}x de ${fmt(item.simulacao.valorParcela)}</strong></li>
          </ul>
        </div>
      </div>
    </article>
  `;
}

function render(city = "todos") {
  const items = city === "todos"
    ? empreendimentos
    : empreendimentos.filter((e) => e.cidade === city);

  grid.innerHTML = items.length
    ? items.map(cardHTML).join("")
    : `<p style="color:var(--text-soft)">Nenhum empreendimento nessa cidade ainda — em breve!</p>`;
}

render();

// Filtro por cidade
filters.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-chip");
  if (!btn) return;
  filters.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  render(btn.dataset.city);
});

// Abrir/fechar simulação de cada card (delegado, porque os cards são recriados)
grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".card-toggle");
  if (!btn) return;
  const target = document.getElementById(`sim-${btn.dataset.target}`);
  const isOpen = target.classList.toggle("open");
  btn.textContent = isOpen ? "Ocultar simulação ▴" : "Ver exemplo de simulação ▾";
});

// Simulador rápido por renda
const rendaInput = document.getElementById("rendaInput");
const simularBtn = document.getElementById("simularBtn");
const resultado = document.getElementById("simuladorResultado");

function simular() {
  const renda = Number(rendaInput.value);
  document.querySelectorAll(".card").forEach((c) => c.classList.remove("match"));

  if (!renda || renda <= 0) {
    resultado.innerHTML = "Digite uma renda válida pra eu simular pra você.";
    return;
  }

  const capacidadeParcela = renda * 0.3;
  const compativeis = empreendimentos.filter((e) => e.simulacao.valorParcela <= capacidadeParcela);

  if (compativeis.length === 0) {
    resultado.innerHTML = `Com renda de <strong>${fmt(renda)}</strong>, ainda não tenho um empreendimento dentro do perfil — me chama que eu vejo outras opções com você.`;
    return;
  }

  resultado.innerHTML = `Com renda de <strong>${fmt(renda)}</strong>, você entra no perfil de <strong>${compativeis.length}</strong> empreendimento(s): ${compativeis.map((e) => e.nome).join(", ")}.`;

  compativeis.forEach((e) => {
    const card = document.querySelector(`.card[data-id="${e.id}"]`);
    if (card) card.classList.add("match");
  });

  const firstMatch = document.querySelector(".card.match");
  if (firstMatch) firstMatch.scrollIntoView({ behavior: "smooth", block: "center" });
}

simularBtn.addEventListener("click", simular);
rendaInput.addEventListener("keydown", (e) => { if (e.key === "Enter") simular(); });

// Header com sombra ao rolar
const header = document.getElementById("siteHeader");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 10);
});

// Menu mobile
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
navToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
mainNav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => mainNav.classList.remove("open"))
);

// Ano no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();
