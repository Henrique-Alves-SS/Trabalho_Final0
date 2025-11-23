document.addEventListener("DOMContentLoaded", function () {

    // helpers para localizar elementos com fallback
    const container = document.getElementById("lista-eventos")
        || document.querySelector(".lista-eventos")
        || document.querySelector("[data-eventos-container]")
        || document.body;

    function getCards() {
        return Array.from(container.querySelectorAll(".coluna-evento"));
    }

    // CONTADOR...
    function atualizarContagem() {
        const agora = new Date();
        const itensTempo = container.querySelectorAll("[data-contador]");

        itensTempo.forEach(function (e) {
            if (!e.dataset.contador) return;
            const inicio = new Date(e.dataset.contador);
            const diff = inicio - agora;

            if (isNaN(inicio.getTime())) {
                e.textContent = "Data inválida";
                return;
            }

            if (diff <= 0) {
                e.textContent = "Evento já começou!";
                e.classList.add("text-success");
                return;
            }

            const seg = Math.floor(diff / 1000);
            const dias = Math.floor(seg / 86400);
            const horas = Math.floor((seg % 86400) / 3600);
            const minutos = Math.floor((seg % 3600) / 60);
            const segundos = seg % 60;

            e.textContent = "Faltam " +
                dias + "d " +
                horas + "h " +
                minutos + "m " +
                segundos + "s";
        });
    }

    atualizarContagem();
    setInterval(atualizarContagem, 1000);

    // PESQUISA
    const campoPesquisa = document.getElementById("campo-pesquisa") || document.querySelector("[data-campo-pesquisa]");
    function aplicarFiltro() {
        const termo = (campoPesquisa ? campoPesquisa.value : "").toLowerCase();
        getCards().forEach(function (card) {
            const texto = card.innerText.toLowerCase();
            card.style.display = texto.includes(termo) ? "" : "none";
        });
    }
    if (campoPesquisa) campoPesquisa.addEventListener("input", aplicarFiltro);

    // FAVORITOS (armazenamento)
    const salvar = "eventosFavoritos";
    function carregarFavoritos() {
        try { return JSON.parse(localStorage.getItem(salvar)) || []; } catch { return []; }
    }
    function salvarFavoritos(lista) {
        localStorage.setItem(salvar, JSON.stringify(lista));
    }

    function atualizarIconesFavorito() {
        const favoritos = carregarFavoritos();
        getCards().forEach(function (card) {
            const id = card.dataset.id;
            const btn = card.querySelector(".btn-favorito");
            const favorito = id && favoritos.includes(id);
            if (!btn) return;
            btn.textContent = favorito ? "⭐ Favorito" : "☆ Favoritar";
            btn.classList.toggle("btn-warning", favorito);
            btn.classList.toggle("btn-outline-warning", !favorito);
        });
    }

    // delegação de clique para favoritos (mais robusto se cards mudarem)
    container.addEventListener("click", function (ev) {
        const btn = ev.target.closest(".btn-favorito");
        if (!btn) return;
        const card = btn.closest(".coluna-evento");
        if (!card) return;
        const id = card.dataset.id;
        if (!id) return;
        let favoritos = carregarFavoritos();
        if (favoritos.includes(id)) {
            favoritos = favoritos.filter(function (x) { return x !== id; });
        } else {
            favoritos.push(id);
        }
        salvarFavoritos(favoritos);
        atualizarIconesFavorito();
    });

    atualizarIconesFavorito();

    // ORDENAÇÃO
    const selectOrdenar = document.getElementById("ordenar-eventos") || document.querySelector("[data-ordenar-eventos]");

    function ordenarCards(tipo) {
        const cards = getCards();
        cards.sort(function (a, b) {
            const tituloA = (a.dataset.titulo || "").toLowerCase();
            const tituloB = (b.dataset.titulo || "").toLowerCase();
            const dataA = new Date(a.dataset.inicio);
            const dataB = new Date(b.dataset.inicio);

            if (tipo === "data-asc") return dataA - dataB;
            if (tipo === "data-desc") return dataB - dataA;
            if (tipo === "titulo-asc") return tituloA.localeCompare(tituloB);
            if (tipo === "titulo-desc") return tituloB.localeCompare(tituloA);
            return 0;
        });

        cards.forEach(function (card) {
            container.appendChild(card);
        });
    }

    if (selectOrdenar) {
        selectOrdenar.addEventListener("change", function () {
            ordenarCards(this.value);
        });
        // aplica inicialmente se houver valor
        if (selectOrdenar.value) ordenarCards(selectOrdenar.value);
    }

});
