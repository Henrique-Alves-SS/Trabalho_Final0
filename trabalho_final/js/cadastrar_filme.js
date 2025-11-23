
const form = document.getElementById("formulario_evento");

let pedidos = JSON.parse(localStorage.getItem("pedidos_filmes")) || [];

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const duracao = document.getElementById("carga_horaria").value.trim();
    const descricao = document.getElementById("descricao").value.trim();

    if (nome === "" || duracao === "" || descricao === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    const pedidoFilme = {
        id: Date.now(),
        nome: nome,
        duracao: duracao,
        descricao: descricao
    };

    pedidos.push(pedidoFilme);

    localStorage.setItem("pedidos_filmes", JSON.stringify(pedidos));

    alert("Pedido de filme cadastrado com sucesso!");

    form.reset();
});

document.getElementById("btn_cancelar").addEventListener("click", function (event) {
    event.preventDefault();
    form.reset();
});
