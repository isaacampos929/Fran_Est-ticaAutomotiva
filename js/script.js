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

/* ========================================
   SISTEMA DE AVALIAÇÕES
   FRAN ESTÉTICA AUTOMOTIVA
======================================== */

// Identificação do armazenamento.
const franChaveAvaliacoes = "fran_avaliacoes";

// Lê as avaliações salvas.
function franObterAvaliacoes() {

    try {

        const dados = localStorage.getItem(franChaveAvaliacoes);

        return dados ? JSON.parse(dados) : [];

    } catch (erro) {

        return [];

    }

}


// Salva as avaliações.
function franSalvarAvaliacoes(avaliacoes) {

    try {

        localStorage.setItem(
            franChaveAvaliacoes,
            JSON.stringify(avaliacoes)
        );

        return true;

    } catch (erro) {

        return false;

    }

}


// Formata a data.
function franFormatarData(data) {

    return new Date(data).toLocaleDateString("pt-BR");

}


// Cria um elemento de texto.
function franCriarTexto(tag, classe, conteudo) {

    const elemento = document.createElement(tag);

    if (classe) {
        elemento.className = classe;
    }

    elemento.textContent = conteudo;

    return elemento;

}


/* ========================================
   MOSTRAR AVALIAÇÕES NA PÁGINA PÚBLICA
======================================== */

function franMostrarAvaliacoes() {

    const lista = document.querySelector("#lista-avaliacoes");

    if (!lista) {
        return;
    }

    const avaliacoes = franObterAvaliacoes();

    lista.replaceChildren();

    if (avaliacoes.length === 0) {

        lista.appendChild(
            franCriarTexto(
                "p",
                "lista-vazia",
                "Ainda não temos avaliações publicadas. Seja o primeiro a compartilhar sua experiência!"
            )
        );

        return;

    }

    avaliacoes.forEach(function (avaliacao) {

        const cartao = document.createElement("article");

        cartao.className =
            "cartao-avaliacao cartao-avaliacao-dinamico";

        const estrelas = franCriarTexto(
            "span",
            "estrelas",
            "★".repeat(Number(avaliacao.nota)) +
            "☆".repeat(5 - Number(avaliacao.nota))
        );

        estrelas.setAttribute(
            "aria-label",
            avaliacao.nota + " de 5 estrelas"
        );

        const comentario = franCriarTexto(
            "p",
            "",
            avaliacao.comentario
        );

        const nome = franCriarTexto(
            "strong",
            "",
            avaliacao.nome
        );

        const data = franCriarTexto(
            "small",
            "",
            "Publicado em " + franFormatarData(avaliacao.data)
        );

        cartao.appendChild(estrelas);
        cartao.appendChild(comentario);
        cartao.appendChild(nome);
        cartao.appendChild(data);

        lista.appendChild(cartao);

    });

}


/* ========================================
   FORMULÁRIO DE NOVA AVALIAÇÃO
======================================== */

const franBotaoFormulario = document.querySelector(
    "#botao-mostrar-avaliacao"
);

const franAreaFormulario = document.querySelector(
    "#area-formulario-avaliacao"
);

const franFormulario = document.querySelector(
    "#formulario-avaliacao"
);

const franBotaoCancelar = document.querySelector(
    "#botao-cancelar-avaliacao"
);

const franMensagem = document.querySelector(
    "#mensagem-avaliacao"
);


// Abre e fecha o formulário.
if (franBotaoFormulario && franAreaFormulario) {

    franBotaoFormulario.addEventListener("click", function () {

        franAreaFormulario.hidden = !franAreaFormulario.hidden;

        const aberto = !franAreaFormulario.hidden;

        franBotaoFormulario.setAttribute(
            "aria-expanded",
            aberto
        );

        if (aberto) {

            franAreaFormulario.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

}


// Cancela a avaliação.
if (franBotaoCancelar && franFormulario) {

    franBotaoCancelar.addEventListener("click", function () {

        franFormulario.reset();

        franAreaFormulario.hidden = true;

        franBotaoFormulario.setAttribute(
            "aria-expanded",
            "false"
        );

    });

}


// Envia a avaliação.
if (franFormulario) {

    franFormulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const nome = document.querySelector(
            "#nome-avaliador"
        ).value.trim();

        const nota = Number(document.querySelector(
            "#nota-avaliacao"
        ).value);

        const comentario = document.querySelector(
            "#texto-avaliacao"
        ).value.trim();


        // Verifica os dados.
        if (!nome || !comentario || nota < 1 || nota > 5) {

            franMensagem.textContent =
                "Preencha todos os campos corretamente.";

            franMensagem.style.color = "#a92630";

            return;

        }


        // Busca as avaliações existentes.
        const avaliacoes = franObterAvaliacoes();


        // Cria a nova avaliação.
        const novaAvaliacao = {

            id: Date.now().toString(),

            nome: nome,

            nota: nota,

            comentario: comentario,

            data: new Date().toISOString()

        };


        // Adiciona a avaliação no início da lista.
        avaliacoes.unshift(novaAvaliacao);


        // Salva no navegador.
        const salvou = franSalvarAvaliacoes(avaliacoes);

        if (!salvou) {

            franMensagem.textContent =
                "Não foi possível salvar. Verifique o armazenamento do navegador.";

            franMensagem.style.color = "#a92630";

            return;

        }


        // Atualiza a página.
        franMostrarAvaliacoes();

        franFormulario.reset();

        franAreaFormulario.hidden = true;

        franBotaoFormulario.setAttribute(
            "aria-expanded",
            "false"
        );


        franMensagem.textContent =
            "Sua avaliação foi publicada com sucesso!";

        franMensagem.style.color = "#287544";

    });

}


/* ========================================
   GERENCIAR AVALIAÇÕES NA ADMINISTRAÇÃO
======================================== */

function franMostrarAvaliacoesAdmin() {

    const lista = document.querySelector(
        "#lista-avaliacoes-admin"
    );

    const quantidade = document.querySelector(
        "#quantidade-avaliacoes"
    );

    if (!lista) {
        return;
    }

    const avaliacoes = franObterAvaliacoes();

    lista.replaceChildren();

    // Atualiza a quantidade.
    if (quantidade) {

        quantidade.textContent = avaliacoes.length;

    }


    // Caso não existam avaliações.
    if (avaliacoes.length === 0) {

        lista.appendChild(
            franCriarTexto(
                "p",
                "lista-vazia",
                "Nenhuma avaliação publicada no momento."
            )
        );

        return;

    }


    // Cria os cartões administrativos.
    avaliacoes.forEach(function (avaliacao) {

        const cartao = document.createElement("article");

        cartao.className =
            "cartao-avaliacao avaliacao-admin";

        const estrelas = franCriarTexto(
            "span",
            "estrelas",
            "★".repeat(Number(avaliacao.nota)) +
            "☆".repeat(5 - Number(avaliacao.nota))
        );

        const comentario = franCriarTexto(
            "p",
            "",
            avaliacao.comentario
        );

        const nome = franCriarTexto(
            "strong",
            "",
            avaliacao.nome
        );

        const data = franCriarTexto(
            "small",
            "",
            "Publicado em " + franFormatarData(avaliacao.data)
        );

        const botaoExcluir = franCriarTexto(
            "button",
            "botao-excluir-avaliacao",
            "Excluir avaliação"
        );

        botaoExcluir.type = "button";

        botaoExcluir.dataset.id = avaliacao.id;

        cartao.appendChild(estrelas);
        cartao.appendChild(comentario);
        cartao.appendChild(nome);
        cartao.appendChild(data);
        cartao.appendChild(botaoExcluir);

        lista.appendChild(cartao);

    });

}


// Evento para excluir uma avaliação.
const franListaAdmin = document.querySelector(
    "#lista-avaliacoes-admin"
);

if (franListaAdmin) {

    franListaAdmin.addEventListener("click", function (evento) {

        const botao = evento.target.closest(
            ".botao-excluir-avaliacao"
        );

        if (!botao) {
            return;
        }

        const id = botao.dataset.id;

        const confirmar = confirm(
            "Tem certeza que deseja excluir esta avaliação?"
        );

        if (!confirmar) {
            return;
        }


        // Remove somente a avaliação selecionada.
        const avaliacoes = franObterAvaliacoes();

        const atualizadas = avaliacoes.filter(
            function (avaliacao) {

                return avaliacao.id !== id;

            }
        );


        // Salva a nova lista.
        const salvou = franSalvarAvaliacoes(atualizadas);

        if (!salvou) {

            alert("Não foi possível excluir a avaliação.");

            return;

        }


        // Atualiza as duas listas.
        franMostrarAvaliacoes();
        franMostrarAvaliacoesAdmin();

        alert("Avaliação excluída com sucesso!");

    });

}


// Atualiza as avaliações ao abrir as páginas.
franMostrarAvaliacoes();
franMostrarAvaliacoesAdmin();


// Atualiza automaticamente quando outra aba do mesmo
// navegador modifica as avaliações.
window.addEventListener("storage", function (evento) {

    if (evento.key === franChaveAvaliacoes) {

        franMostrarAvaliacoes();
        franMostrarAvaliacoesAdmin();

    }

});
