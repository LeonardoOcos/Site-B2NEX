
/* =====================================================
   B2NEX — MENU HAMBÚRGUER

   Controle de navegação mobile e tablet.
   ===================================================== */

(function () {

    "use strict";

    const cabecalho = document.querySelector(".cabecalho");

    if (!cabecalho) {
        return;
    }

    const navegacao = cabecalho.querySelector(
        ".navegacao-principal"
    );

    if (!navegacao || cabecalho.querySelector(".b2-menu-toggle")) {
        return;
    }


    /* CRIA O BOTÃO HAMBÚRGUER */

    const botao = document.createElement("button");

    botao.type = "button";

    botao.className = "b2-menu-toggle";

    botao.setAttribute("aria-label", "Abrir menu");
    botao.setAttribute("aria-expanded", "false");

    if (!navegacao.id) {
        navegacao.id = "b2-menu-navegacao";
    }

    botao.setAttribute("aria-controls", navegacao.id);

    botao.innerHTML = `
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
    `;

    navegacao.before(botao);


    /* ABRIR MENU */

    function abrirMenu() {

        cabecalho.classList.add("b2-menu-aberto");

        botao.setAttribute("aria-expanded", "true");

        botao.setAttribute("aria-label", "Fechar menu");

    }


    /* FECHAR MENU */

    function fecharMenu() {

        cabecalho.classList.remove("b2-menu-aberto");

        botao.setAttribute("aria-expanded", "false");

        botao.setAttribute("aria-label", "Abrir menu");

    }


    /* CLIQUE NO HAMBÚRGUER */

    botao.addEventListener("click", function () {

        if (cabecalho.classList.contains("b2-menu-aberto")) {

            fecharMenu();

        } else {

            abrirMenu();

        }

    });


    /* FECHA AO CLICAR EM UM LINK */

    navegacao.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", fecharMenu);

    });


    /* FECHA AO CLICAR FORA */

    document.addEventListener("click", function (evento) {

        if (!cabecalho.contains(evento.target)) {

            fecharMenu();

        }

    });


    /* FECHA AO PRESSIONAR ESC */

    document.addEventListener("keydown", function (evento) {

        if (
            evento.key === "Escape" &&
            cabecalho.classList.contains("b2-menu-aberto")
        ) {

            fecharMenu();

            botao.focus();

        }

    });


    /* RESETA O MENU AO VOLTAR PARA O DESKTOP */

    const mobile = window.matchMedia("(max-width: 1024px)");

    mobile.addEventListener("change", function () {

        fecharMenu();

    });


    /* Ativa os estilos responsivos */

    cabecalho.classList.add("b2-menu-pronto");

})();
