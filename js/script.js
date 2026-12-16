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

/* ========================================
   LOGIN DA ÁREA ADMINISTRATIVA
======================================== */

// Usuários autorizados.
const usuariosAutorizados = [
    "Isaac da Silva Campos",
    "Franciane de Oliveira Boline"
];

// Senha compartilhada para o rascunho.
const senhaCompartilhada = "Fr@n29";

// Elementos da página.
const formularioLogin = document.querySelector("#form-login-admin");

const areaLogin = document.querySelector("#area-login");

const painelAdmin = document.querySelector("#painel-admin-conteudo");

const campoUsuario = document.querySelector("#usuario-admin");

const campoSenha = document.querySelector("#senha-admin");

const mensagemLogin = document.querySelector("#mensagem-login");

const nomeLogado = document.querySelector("#nome-logado");

const botaoSair = document.querySelector("#botao-sair");


// Verifica se o formulário existe.
if (formularioLogin) {

    // Evento de envio do formulário.
    formularioLogin.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const usuarioDigitado = campoUsuario.value.trim();

        const senhaDigitada = campoSenha.value;

        // Procura o usuário autorizado.
        const usuarioEncontrado = usuariosAutorizados.find(
            function (usuario) {

                return usuario.toLocaleLowerCase("pt-BR") ===
                    usuarioDigitado.toLocaleLowerCase("pt-BR");

            }
        );

        // Verifica usuário e senha.
        if (usuarioEncontrado && senhaDigitada === senhaCompartilhada) {

            // Esconde a tela de login.
            areaLogin.hidden = true;

            // Mostra o painel.
            painelAdmin.hidden = false;

            // Identifica o usuário conectado.
            nomeLogado.textContent = usuarioEncontrado;

            // Limpa o formulário.
            formularioLogin.reset();

            mensagemLogin.textContent = "";

            // Volta a página para o início do painel.
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        } else {

            // Mostra mensagem de erro.
            mensagemLogin.textContent =
                "Nome ou senha incorretos. Verifique seus dados.";

            mensagemLogin.classList.add("erro");

            campoSenha.value = "";

        }

    });

}


// ========================================
// SAIR DA ÁREA ADMINISTRATIVA
// ========================================

if (botaoSair) {

    botaoSair.addEventListener("click", function () {

        // Esconde o painel.
        painelAdmin.hidden = true;

        // Volta para a tela de login.
        areaLogin.hidden = false;

        // Limpa os campos.
        formularioLogin.reset();

        mensagemLogin.textContent = "";

        mensagemLogin.classList.remove("erro");

        // Volta ao início da página.
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
