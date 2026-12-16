// MENU PARA CELULARES
const botaoMenu = document.querySelector(".botao-menu");
const navegacao = document.querySelector(".navegacao");

if (botaoMenu && navegacao) {
    botaoMenu.addEventListener("click", function () {
        navegacao.classList.toggle("aberto");

        const menuAberto = navegacao.classList.contains("aberto");
        botaoMenu.setAttribute("aria-expanded", menuAberto);
        botaoMenu.textContent = menuAberto ? "×" : "☰";
    });
}

// DESTACA NO MENU A PÁGINA QUE ESTÁ ABERTA
const paginaAtual = window.location.pathname.split("/").pop() || "index.html";
const linksMenu = document.querySelectorAll(".navegacao a");

linksMenu.forEach(function (link) {
    if (link.getAttribute("href") === paginaAtual) {
        link.classList.add("ativo");
    }
});

// ATUALIZA O ANO DO RODAPÉ
const camposAno = document.querySelectorAll(".ano-atual");

camposAno.forEach(function (campo) {
    campo.textContent = new Date().getFullYear();
});

// FORMULÁRIO DEMONSTRATIVO DE AGENDAMENTO
const formularioAgendamento = document.querySelector("#form-agendamento");

if (formularioAgendamento) {
    const campoData = document.querySelector("#data-agendamento");
    const mensagemAgendamento = document.querySelector("#mensagem-agendamento");

    // Impede selecionar uma data anterior ao dia atual.
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");
    campoData.min = ano + "-" + mes + "-" + dia;

    formularioAgendamento.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const dataEscolhida = new Date(campoData.value + "T12:00:00");
        const diaDaSemana = dataEscolhida.getDay();

        if (diaDaSemana === 0 || diaDaSemana === 6) {
            mensagemAgendamento.textContent = "Escolha um dia entre segunda e sexta-feira.";
            mensagemAgendamento.style.color = "#b72d32";
            return;
        }

        mensagemAgendamento.textContent = "Demonstração concluída! Nenhuma solicitação foi enviada ou salva. O agendamento real será implementado em outra etapa.";
        mensagemAgendamento.style.color = "#287544";
    });
}
