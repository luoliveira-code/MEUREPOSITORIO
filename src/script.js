
document.addEventListener("DOMContentLoaded", function () {
    const campoPesquisa = document.getElementById("pesquisa");
    const itens = document.querySelectorAll("[data-search-item]");
    const conteudoPrincipal = document.querySelector("main");

    if (!campoPesquisa || !conteudoPrincipal || itens.length === 0) {
        return;
    }

    const mensagem = document.createElement("p");
    mensagem.className = "mensagem-pesquisa";
    mensagem.setAttribute("aria-live", "polite");
    mensagem.hidden = true;

    conteudoPrincipal.appendChild(mensagem);

    function normalizarTexto(texto) {
        return texto
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
    }

    campoPesquisa.addEventListener("input", function () {
        const termo = normalizarTexto(campoPesquisa.value.trim());
        let quantidadeEncontrada = 0;

        itens.forEach(function (item) {
            const textoItem = normalizarTexto(item.textContent);
            const corresponde = textoItem.includes(termo);

            item.hidden = !corresponde;

            if (corresponde) {
                quantidadeEncontrada++;
            }
        });

        if (termo !== "" && quantidadeEncontrada === 0) {
            mensagem.textContent = "Nenhum resultado encontrado.";
            mensagem.hidden = false;
        } else {
            mensagem.hidden = true;
        }
    });
});
