async function carregarCardapio() {
  const res = await fetch("http://localhost:3000/cardapio");
  const itens = await res.json();

  const container = document.getElementById("cardapio");

  itens.forEach(item => {
    container.innerHTML += `
      <div class="item">
        <h3>${item.nome}</h3>
        <p>R$ ${item.preco}</p>
        <button onclick="comprar('${item.nome}')">Pedir</button>
      </div>
    `;
  });
}

function comprar(nome) {
  alert(`Você pediu: ${nome}`);
}

//tratamento
try {
  const res = await fetch("http://localhost:3000/cardapio");
  const itens = await res.json();
} catch (erro) {
  console.error("Erro ao carregar cardápio");
}



carregarCardapio();