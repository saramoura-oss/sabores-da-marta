const PRODUTOS = [
    // Doces
    {
        id: 1,
        nome: "Brigadeiro Gourmet",
        categoria: "doce",
        unidade: "cento",
        preco: 110.00,
        descricao: "Chocolate nobre e granulado macio, feito no ponto ideal.",
        imagem: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=500"
    },
    {
        id: 2,
        nome: "Bolo de Pote",
        categoria: "doce",
        unidade: "unidade",
        preco: 16.00,
        descricao: "Camadas fofinhas com recheio cremoso de brigadeiro ou ninho.",
        imagem: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
        id: 3,
        nome: "Pudim Caseiro",
        categoria: "doce",
        unidade: "unidade",
        preco: 45.00,
        descricao: "Pudim de leite condensado bem lisinho com calda de caramelo.",
        imagem: "https://images.unsplash.com/photo-1517666005629-7e899738ac79?w=500"
    },
    // Salgados
    {
        id: 4,
        nome: "Coxinha de Frango",
        categoria: "salgado",
        unidade: "cento",
        preco: 85.00,
        descricao: "Massa caseira dourada e recheio bem temperado de frango.",
        imagem: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500"
    },
    {
        id: 5,
        nome: "Empada Tradicional",
        categoria: "salgado",
        unidade: "cento",
        preco: 90.00,
        descricao: "Massa podre amanteigada com recheio cremoso.",
        imagem: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500"
    },
    {
        id: 6,
        nome: "Quibe Assado ou Frito",
        categoria: "salgado",
        unidade: "cento",
        preco: 95.00,
        descricao: "Trigo selecionado com carne temperada e toque de hortelã.",
        imagem: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500"
    },
    // Kits Festa
    {
        id: 7,
        nome: "Kit Festa 15 Pessoas",
        categoria: "kit",
        unidade: "kit",
        preco: 195.00,
        descricao: "100 salgados variados + 50 docinhos tradicionais + 1 bolo confeitado.",
        imagem: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=500"
    },
    {
        id: 8,
        nome: "Kit Festa 30 Pessoas",
        categoria: "kit",
        unidade: "kit",
        preco: 340.00,
        descricao: "200 salgados variados + 100 docinhos gourmet + 1 bolo de 2,5 kg.",
        imagem: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=500"
    }
];

const TELEFONE_WHATSAPP = "129999999";
let carrinho = [];

function formatarMoeda(valor) {
    return Number(valor).toFixed(2).replace(".", ",");
}

function mostrarAlerta(mensagem, tipo = "success") {
    const alerta = document.getElementById("alerta-feedback");
    alerta.textContent = mensagem;
    alerta.className = `alert alert-${tipo} mt-3`;
    setTimeout(() => {
        alerta.className = "alert mt-3 d-none";
    }, 3000);
}

function criarCard(produto) {
    const badgeClasse = produto.categoria === "doce"
        ? "text-bg-danger"
        : produto.categoria === "salgado"
            ? "text-bg-warning"
            : "text-bg-dark";

    return `
        <div class="col-12 col-sm-6 col-lg-4">
            <article class="card h-100 border-0 shadow-sm card-produto">
                <img src="${produto.imagem}" class="card-img-top" alt="${produto.nome}">
                <div class="card-body d-flex flex-column justify-content-between">
                    <div>
                        <span class="badge ${badgeClasse} mb-2 text-uppercase">${produto.categoria}</span>
                        <h3 class="h6 fw-bold">${produto.nome}</h3>
                        <p class="small text-muted">${produto.descricao}</p>
                    </div>
                    <div>
                        <p class="fw-bold text-dourado fs-5 mb-2">
                            R$ ${formatarMoeda(produto.preco)}
                            <small class="text-muted fw-normal fs-6">/ ${produto.unidade}</small>
                        </p>
                        <button type="button" class="btn btn-marca w-100 fw-semibold" onclick="adicionarAoPedido(${produto.id})">
                            Adicionar ao pedido
                        </button>
                    </div>
                </div>
            </article>
        </div>
    `;
}

function montarBlocoCategoria(idSecao, titulo, itens) {
    return `
        <div id="${idSecao}" class="mb-5">
            <h3 class="h5 fw-bold text-marca border-bottom pb-2 mb-3">${titulo}</h3>
            <div class="row g-4">
                ${itens.map(criarCard).join("")}
            </div>
        </div>
    `;
}

function renderizarCatalogo(filtro = "todos") {
    const grade = document.getElementById("grade-catalogo");

    if (filtro === "todos") {
        grade.innerHTML =
            montarBlocoCategoria("secao-doces", "🧁 Doces", PRODUTOS.filter(p => p.categoria === "doce")) +
            montarBlocoCategoria("secao-salgados", "🥟 Salgados", PRODUTOS.filter(p => p.categoria === "salgado")) +
            montarBlocoCategoria("secao-kits", "🎉 Kits Festa", PRODUTOS.filter(p => p.categoria === "kit"));
        return;
    }

    const titulos = {
        doce: ["secao-doces", "🧁 Doces"],
        salgado: ["secao-salgados", "🥟 Salgados"],
        kit: ["secao-kits", "🎉 Kits Festa"]
    };

    const [idSecao, titulo] = titulos[filtro];
    const filtrados = PRODUTOS.filter(p => p.categoria === filtro);
    grade.innerHTML = montarBlocoCategoria(idSecao, titulo, filtrados);
}

function adicionarAoPedido(id) {
    const produto = PRODUTOS.find(p => p.id === id);
    if (!produto) return;

    const itemExistente = carrinho.find(i => i.id === id);
    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({ ...produto, quantidade: 1 });
    }

    atualizarResumoPedido();
    mostrarAlerta(`"${produto.nome}" adicionado ao pedido.`);
}

function alterarQuantidade(id, delta) {
    const item = carrinho.find(i => i.id === id);
    if (!item) return;

    item.quantidade += delta;
    if (item.quantidade <= 0) {
        carrinho = carrinho.filter(i => i.id !== id);
    }
    atualizarResumoPedido();
}

function atualizarResumoPedido() {
    const lista = document.getElementById("lista-carrinho");
    const totalEl = document.getElementById("valor-total");

    if (carrinho.length === 0) {
        lista.innerHTML = '<li class="list-group-item text-muted">Nenhum item adicionado ainda.</li>';
        totalEl.textContent = "0,00";
        return;
    }

    const total = carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0);

    lista.innerHTML = carrinho.map(item => `
        <li class="list-group-item d-flex justify-content-between align-items-center gap-2">
            <div>
                <strong>${item.nome}</strong>
                <div class="small text-muted">R$ ${formatarMoeda(item.preco)} / ${item.unidade}</div>
            </div>
            <div class="d-flex align-items-center gap-2">
                <button type="button" class="btn btn-sm btn-outline-secondary" onclick="alterarQuantidade(${item.id}, -1)">-</button>
                <span class="fw-bold">${item.quantidade}</span>
                <button type="button" class="btn btn-sm btn-outline-secondary" onclick="alterarQuantidade(${item.id}, 1)">+</button>
            </div>
        </li>
    `).join("");

    totalEl.textContent = formatarMoeda(total);
}

function enviarPedidoWhatsApp() {
    const nome = document.getElementById("nome-cliente").value.trim();
    if (!nome || carrinho.length === 0) {
        mostrarAlerta("Informe seu nome e adicione pelo menos um item ao pedido.", "danger");
        return;
    }

    const total = carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0);
    const itensTexto = carrinho.map(item =>
        `- ${item.quantidade}x ${item.nome} (${item.unidade}) — R$ ${formatarMoeda(item.preco * item.quantidade)}`
    ).join("\n");

    const mensagem = `Olá Marta! Meu nome é *${nome}* e gostaria de fazer esta encomenda:\n${itensTexto}\n\n*Valor total estimado: R$ ${formatarMoeda(total)}*`;
    window.open(`https://wa.me/${TELEFONE_WHATSAPP}?text=${encodeURIComponent(mensagem)}`, "_blank");
}

// Desafio Extra 1: Modo Escuro / Claro
const btnTema = document.getElementById("btn-tema");
btnTema.addEventListener("click", () => {
    document.body.classList.toggle("modo-escuro");
    const estaEscuro = document.body.classList.contains("modo-escuro");
    btnTema.textContent = estaEscuro ? "☀️ Modo Claro" : "🌙 Modo Escuro";
});

// Desafio Extra 2: Calculadora de Festa (10 salgados e 5 doces por pessoa)
function calcularFesta() {
    const inputConvidados = document.getElementById("qtd-convidados");
    const resultadoEl = document.getElementById("resultado-calculadora");
    const convidados = Number(inputConvidados.value);

    if (!convidados || convidados <= 0) {
        resultadoEl.className = "alert alert-danger mt-3";
        resultadoEl.textContent = "Digite um número de convidados maior que zero.";
        return;
    }

    const totalSalgados = convidados * 10;
    const totalDoces = convidados * 5;
    const centenasSalgados = (totalSalgados / 100).toFixed(1).replace(".", ",");
    const centenasDoces = (totalDoces / 100).toFixed(1).replace(".", ",");

    resultadoEl.className = "alert alert-warning mt-3";
    resultadoEl.innerHTML = `
        <strong>Sugestão para ${convidados} convidados:</strong><br>
        🥟 <strong>${totalSalgados} salgados</strong> (aprox. ${centenasSalgados} centos)<br>
        🧁 <strong>${totalDoces} doces</strong> (aprox. ${centenasDoces} centos)
    `;
}

document.querySelectorAll("[data-filtro]").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll("[data-filtro]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderizarCatalogo(btn.dataset.filtro);
    });
});

document.getElementById("btn-whatsapp").addEventListener("click", enviarPedidoWhatsApp);
document.getElementById("btn-calcular-festa").addEventListener("click", calcularFesta);

renderizarCatalogo();