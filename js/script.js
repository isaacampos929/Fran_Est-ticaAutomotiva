
/* ========================================
   MENU DE NAVEGAÇÃO
======================================== */

const botaoMenu = document.querySelector(".botao-menu");
const navegacao = document.querySelector(".navegacao");

if (botaoMenu && navegacao) {

    botaoMenu.addEventListener("click", function () {

        navegacao.classList.toggle("aberto");

        const menuAberto = navegacao.classList.contains("aberto");

        botaoMenu.setAttribute("aria-expanded", menuAberto);
        botaoMenu.textContent = menuAberto ? "×" : "☰";
    });

    // Fecha o menu ao selecionar uma página.
    const linksMenu = navegacao.querySelectorAll("a");

    linksMenu.forEach(function (link) {

        link.addEventListener("click", function () {

            navegacao.classList.remove("aberto");
            botaoMenu.setAttribute("aria-expanded", "false");
            botaoMenu.textContent = "☰";

        });

    });

    // Fecha o menu ao pressionar ESC.
    document.addEventListener("keydown", function (evento) {

        if (evento.key === "Escape") {

            navegacao.classList.remove("aberto");
            botaoMenu.setAttribute("aria-expanded", "false");
            botaoMenu.textContent = "☰";

        }

    });

}

/* ========================================
   IDENTIFICA A PÁGINA ATUAL
======================================== */

const paginaAtual = window.location.pathname.split("/").pop() || "index.html";

const linksMenu = document.querySelectorAll(".navegacao a");

linksMenu.forEach(function (link) {

    if (link.getAttribute("href") === paginaAtual) {

        link.classList.add("ativo");

    }

});

/* ========================================
   ATUALIZA O ANO DO RODAPÉ
======================================== */

const camposAno = document.querySelectorAll(".ano-atual");

camposAno.forEach(function (campo) {

    campo.textContent = new Date().getFullYear();

});

/* ========================================
   ANIMAÇÕES AO DESCER A PÁGINA
======================================== */

const elementosAnimados = document.querySelectorAll(
    ".titulo-pagina, " +
    ".destaque-conteudo, " +
    ".destaque-imagem, " +
    ".cartao-servico, " +
    ".cartao-detalhe, " +
    ".item-galeria, " +
    ".cartao-avaliacao, " +
    ".cartao-contato, " +
    ".formulario, " +
    ".informacao-lateral, " +
    ".numero-painel, " +
    ".caixa-painel, " +
    ".texto-coluna"
);

const movimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (!movimentoReduzido && "IntersectionObserver" in window) {

    const observador = new IntersectionObserver(

        function (elementos, observador) {

            elementos.forEach(function (elemento) {

                if (elemento.isIntersecting) {

                    elemento.target.classList.add("visivel");

                    observador.unobserve(elemento.target);

                }

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -30px 0px"
        }

    );

    elementosAnimados.forEach(function (elemento, indice) {

        elemento.classList.add("revelar");

        const atraso = (indice % 4) * 90;

        elemento.style.setProperty("--atraso", atraso + "ms");

        observador.observe(elemento);

    });

}

/* ========================================
   AGENDAMENTO DEMONSTRATIVO
======================================== */

const formularioAgendamento = document.querySelector(
    "#form-agendamento"
);

if (formularioAgendamento) {

    const campoData = document.querySelector("#data-agendamento");

    const mensagemAgendamento = document.querySelector(
        "#mensagem-agendamento"
    );

    // Impede selecionar uma data anterior ao dia atual.
    if (campoData) {

        const hoje = new Date();

        const ano = hoje.getFullYear();

        const mes = String(hoje.getMonth() + 1).padStart(2, "0");

        const dia = String(hoje.getDate()).padStart(2, "0");

        campoData.min = ano + "-" + mes + "-" + dia;

    }

    formularioAgendamento.addEventListener("submit", function (evento) {

        evento.preventDefault();

        if (!campoData || !campoData.value) {
            return;
        }

        const dataEscolhida = new Date(
            campoData.value + "T12:00:00"
        );

        const diaDaSemana = dataEscolhida.getDay();

        // Não permite sábado ou domingo.
        if (diaDaSemana === 0 || diaDaSemana === 6) {

            mensagemAgendamento.textContent =
                "Escolha um dia entre segunda e sexta-feira.";

            mensagemAgendamento.style.color = "#a92630";

            return;

        }

        mensagemAgendamento.textContent =
            "Demonstração concluída! Nenhuma solicitação foi enviada ou salva. O agendamento real será implementado em outra etapa.";

        mensagemAgendamento.style.color = "#287544";

    });

}
