/* ============================================
   MAISON NOIR — JavaScript
   ============================================ */

// ── 1. DADOS DOS PRATOS ──────────────────────────────
const pratos = [
  {
    nome: 'Filé ao Molho Madeira',
    preco: 98.00,
    descricao: 'Medalhão de filé mignon grelhado, molho madeira com cogumelos Paris e purê trufado.',
    imagem: 'https://images.unsplash.com/photo-1558030006-450675393462?w=700&auto=format&fit=crop',
    categoria: 'principais',
    etiqueta: 'Assinatura',
  },
  {
    nome: 'Risoto de Camarão',
    preco: 89.00,
    descricao: 'Risoto arbóreo cremoso com camarões salteados, açafrão e raspas de limão siciliano.',
    imagem: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=700&auto=format&fit=crop',
    categoria: 'frutos-do-mar',
    etiqueta: null,
  },
  {
    nome: 'Salmão Grelhado',
    preco: 92.00,
    descricao: 'Lombo de salmão norueguês com crosta de ervas, legumes confitados e beurre blanc.',
    imagem: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=700&auto=format&fit=crop',
    categoria: 'frutos-do-mar',
    etiqueta: 'Chef Indica',
  },
  {
    nome: 'Tagliatelle al Tartufo',
    preco: 78.00,
    descricao: 'Massa artesanal com manteiga negra, trufas laminadas e parmesão 36 meses.',
    imagem: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=700&auto=format&fit=crop',
    categoria: 'massas',
    etiqueta: null,
  },
  {
    nome: 'Pato à l\'Orange',
    preco: 105.00,
    descricao: 'Coxa de pato confitada por 6 horas, molho à base de laranja cointreau e especiarias.',
    imagem: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700&auto=format&fit=crop',
    categoria: 'principais',
    etiqueta: 'Temporada',
  },
  {
    nome: 'Crème Brûlée Clássico',
    preco: 38.00,
    descricao: 'A versão clássica francesa com fava de baunilha madagascariana e caramelo tostado.',
    imagem: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700&auto=format&fit=crop',
    categoria: 'sobremesas',
    etiqueta: null,
  },
  {
    nome: 'Polvo à Lagareiro',
    preco: 118.00,
    descricao: 'Tentáculo de polvo cozido sous-vide, azeite infusionado com alho e batatas assadas.',
    imagem: 'https://images.unsplash.com/photo-1599408614718-78a39553c9dc?w=700&auto=format&fit=crop',
    categoria: 'frutos-do-mar',
    etiqueta: 'Premium',
  },
  {
    nome: 'Fondant de Chocolate',
    preco: 42.00,
    descricao: 'Bolo de chocolate 72% com coração líquido, sorvete de baunilha e coulis de framboesa.',
    imagem: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=700&auto=format&fit=crop',
    categoria: 'sobremesas',
    etiqueta: 'Favorito',
  },
  {
    nome: 'Gnocchi al Gorgonzola',
    preco: 72.00,
    descricao: 'Gnocchi de batata artesanal ao molho de gorgonzola DOP, nozes tostadas e rúcula.',
    imagem: 'https://images.unsplash.com/photo-1587740908075-9e245070dfaa?w=700&auto=format&fit=crop',
    categoria: 'massas',
    etiqueta: null,
  },
];

// ── 2. CATEGORIA LEGÍVEL ─────────────────────────────
const categoriaLabel = {
  'principais':     'Prato Principal',
  'frutos-do-mar':  'Frutos do Mar',
  'massas':         'Massas',
  'sobremesas':     'Sobremesa',
};

// ── 3. FORMATAR PREÇO ────────────────────────────────
function formatarPreco(preco) {
  return preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// ── 4. CRIAR HTML DO CARD ────────────────────────────
function criarCardHTML(prato, index) {
  const etiquetaHTML = prato.etiqueta
    ? `<span class="card-category">${prato.etiqueta}</span>`
    : '';

  const label = categoriaLabel[prato.categoria] || prato.categoria;

  return `
    <article
      class="prato-card"
      data-categoria="${prato.categoria}"
      style="animation-delay: ${index * 80}ms"
    >
      <div class="card-img">
        <img
          src="${prato.imagem}"
          alt="${prato.nome}"
          loading="lazy"
        />
        ${etiquetaHTML}
      </div>
      <div class="card-body">
        <h3 class="card-name">${prato.nome}</h3>
        <p class="card-desc">${prato.descricao}</p>
        <div class="card-footer">
          <div class="card-price">
            <small>${label}</small>
            ${formatarPreco(prato.preco)}
          </div>
          <button
            class="card-reserve"
            onclick="reservarPrato('${prato.nome}')"
            aria-label="Reservar para ${prato.nome}"
          >
            Reservar
          </button>
        </div>
      </div>
    </article>
  `;
}

// ── 5. FILTRAR E RENDERIZAR PRATOS ───────────────────
function renderizarPratos(categoria) {
  const grid = document.getElementById('pratosGrid');
  if (!grid) return;
  if (!pratos.length) return;

  const filtrados = categoria === 'todos'
    ? pratos
    : pratos.filter(p => p.categoria === categoria);

  if (!filtrados.length) {
    grid.innerHTML = `<p style="color:var(--grey);padding:3rem;text-align:center;grid-column:1/-1;">Nenhum prato encontrado.</p>`;
    return;
  }

  grid.innerHTML = filtrados.map(criarCardHTML).join('');
}

// ── 6. SISTEMA DE ABAS ───────────────────────────────
function iniciarTabs() {
  const tabsEl = document.getElementById('cardapioTabs');
  if (!tabsEl) return;

  tabsEl.addEventListener('click', (e) => {
    const tab = e.target.closest('.tab');
    if (!tab) return;

    tabsEl.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const categoria = tab.dataset.categoria;
    renderizarPratos(categoria);
  });
}

// ── 7. RESERVAR PRATO VIA WHATSAPP ───────────────────
function reservarPrato(nomePrato) {
  const texto = encodeURIComponent(
    `Olá! Gostaria de reservar uma mesa e tenho interesse no prato: ${nomePrato}.`
  );
  window.open(`https://wa.me/5511987654321?text=${texto}`, '_blank');
}

// ── 8. NAVBAR SCROLL ─────────────────────────────────
function iniciarNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const tick = () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
      return;
    }
    navbar.classList.remove('scrolled');
  };

  window.addEventListener('scroll', tick, { passive: true });
  tick();
}

// ── 9. MENU MOBILE ───────────────────────────────────
function iniciarMenuMobile() {
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
  });

  links.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => links.classList.remove('open'));
  });

  document.addEventListener('click', (e) => {
    if (toggle.contains(e.target)) return;
    if (links.contains(e.target)) return;
    links.classList.remove('open');
  });
}

// ── 10. CURSOR PERSONALIZADO ─────────────────────────
function iniciarCursor() {
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  let fx = 0, fy = 0;
  let cx = 0, cy = 0;

  document.addEventListener('mousemove', (e) => {
    cx = e.clientX;
    cy = e.clientY;
    cursor.style.left = cx + 'px';
    cursor.style.top  = cy + 'px';
  });

  const animateFollower = () => {
    fx += (cx - fx) * .12;
    fy += (cy - fy) * .12;
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    requestAnimationFrame(animateFollower);
  };
  animateFollower();

  const hoverables = 'a, button, .prato-card, .tab';
  document.querySelectorAll(hoverables).forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hovered');
      follower.classList.add('hovered');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovered');
      follower.classList.remove('hovered');
    });
  });
}

// ── 11. SCROLL REVEAL ────────────────────────────────
function iniciarScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  els.forEach(el => observer.observe(el));
}

// ── 12. LINKS ATIVOS NA NAVBAR ────────────────────────
function iniciarLinksAtivos() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.classList.add('active');
          }
        });
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach(s => observer.observe(s));
}

// ── 13. MARCAR HOVER EM CARDS CRIADOS DINAMICAMENTE ──
function delegarHoverCursor() {
  const grid = document.getElementById('pratosGrid');
  if (!grid) return;

  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  grid.addEventListener('mouseenter', (e) => {
    if (!e.target.closest('.prato-card')) return;
    cursor.classList.add('hovered');
    follower.classList.add('hovered');
  }, true);

  grid.addEventListener('mouseleave', (e) => {
    if (!e.target.closest('.prato-card')) return;
    cursor.classList.remove('hovered');
    follower.classList.remove('hovered');
  }, true);
}

// ── 14. INIT ─────────────────────────────────────────
function init() {
  iniciarNavbar();
  iniciarMenuMobile();
  iniciarCursor();
  iniciarLinksAtivos();
  renderizarPratos('todos');
  iniciarTabs();
  iniciarScrollReveal();
  delegarHoverCursor();
}

document.addEventListener('DOMContentLoaded', init);
