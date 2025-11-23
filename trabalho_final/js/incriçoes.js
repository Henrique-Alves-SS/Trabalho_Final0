    document.addEventListener("DOMContentLoaded", function() {
        const eventos = {
            1: { nome: "Star Wars : A vingança dos Sith", descricao: "Gênero: Ficção científica / Space opera / Ação.", poltronas: 15, valor: 50 },
            2: { nome: "Pecadores", descricao: "Gênero: Drama / Suspense.", poltronas: 5, valor: 50 },
            3: { nome: "Vingadores: Ultimato", descricao: "Gênero: Super‑herói / Ação / Ficção científica.", poltronas: 0, valor: 50 },
            4: { nome: "Senhor dos Anéis: A Sociedade do Anel", descricao: "Gênero: Fantasia / Aventura / Épico.", poltronas: 25, valor: 50 },
        };

        const selectEvento = document.getElementById("select_evento");
        const containerFormulario = document.getElementById("container_formulario");
        const form = document.getElementById("formulario_inscricao");

        const infoDiv = document.createElement("div");
        infoDiv.classList.add("alert", "mt-3");
        containerFormulario.appendChild(infoDiv);

        selectEvento.addEventListener("change", function() {
            const eventoSelecionado = eventos[this.value];

            if (!eventoSelecionado) return;

            let classeAlerta = eventoSelecionado.poltronas > 0 ? "alert-success" : "alert-danger";
            infoDiv.className = `alert ${classeAlerta} mt-3`;

            infoDiv.innerHTML = `
                <strong>${eventoSelecionado.nome}</strong><br>
                ${eventoSelecionado.descricao}<br>
                Poltronas disponíveis: <b>${eventoSelecionado.poltronas}</b><br>
                Valor da inscrição: <b>R$ ${eventoSelecionado.valor.toFixed(2)}</b>
            `;
        });

        form.addEventListener("submit", function(e) {
            e.preventDefault();
            const eventoId = selectEvento.value;

            if (!eventoId) {
                alert("Selecione um Filme antes de prosseguir!");
                return;
            }

            const filme = eventos[eventoId];
            if (filme.poltronas === 0) {
                alert("Desculpe, este filme está lotado!");
                return;
            }

            infoDiv.className = "alert alert-info mt-3";
            infoDiv.innerHTML = `
                ✅ Inscrição realizada com sucesso!<br>
                <b>${filme.nome}</b> - Valor: R$ ${filme.valor.toFixed(2)}<br>
                Um e-mail de confirmação foi enviado para você.
            `;
        });
    });