
let carrinho = [];

function adicionarCarrinho(nome, preco) {
    carrinho.push({
        nome: nome,
        preco: preco
    });

    atualizarCarrinho();

    alert(nome + " foi adicionado ao carrinho!");
}

function removerProduto(indice) {
    carrinho.splice(indice, 1);
    atualizarCarrinho();
}

function limparCarrinho() {
    carrinho = [];
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const areaCarrinho = document.getElementById("itens-carrinho");
    const totalElemento = document.getElementById("total-carrinho");

    if (!areaCarrinho || !totalElemento) return;

    areaCarrinho.innerHTML = "";

    let total = 0;

    if (carrinho.length === 0) {
        areaCarrinho.innerHTML = "<p>Seu carrinho está vazio.</p>";
    }

    carrinho.forEach(function (produto, indice) {
        total += produto.preco;

        const item = document.createElement("div");
        item.className = "item-carrinho";

        const nome = document.createElement("span");

        nome.textContent = produto.nome + " - " +
            produto.preco.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            });

        const botao = document.createElement("button");

        botao.textContent = "Remover";

        botao.onclick = function () {
            removerProduto(indice);
        };

        item.appendChild(nome);
        item.appendChild(botao);

        areaCarrinho.appendChild(item);
    });

    totalElemento.textContent = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}
