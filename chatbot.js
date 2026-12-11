
/* =====================================================
   B2NEX — ASSISTENTE VIRTUAL

   Chatbot baseado em regras e palavras-chave.
   Não utiliza API ou inteligência artificial generativa.

   UX/UI: atendimento interativo.
   CRO: direcionamento para soluções e contato.
   GEO: respostas objetivas e contextualizadas.
   ===================================================== */

(function () {

    "use strict";


    /* Evita duplicação do chatbot */

    if (document.getElementById("b2-chat-toggle")) {
        return;
    }


    /* =================================================
       1. CRIAÇÃO DA INTERFACE
       ================================================= */

    const interfaceChat = document.createElement("div");

    interfaceChat.innerHTML = `

        <button
            id="b2-chat-toggle"
            class="b2-chat-toggle"
            type="button"
            aria-label="Abrir assistente virtual B2Nex"
            aria-expanded="false"
            aria-controls="b2-chat-panel"
        >

            <svg viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.8"
                 aria-hidden="true">

                <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5
                         9 9 0 0 1-4-.9L3 21l1.9-5.5
                         a9 9 0 0 1-.9-4A8.5 8.5
                         0 0 1 12.5 3h.5a8.5 8.5
                         0 0 1 8 8z"/>

            </svg>

        </button>


        <section
            id="b2-chat-panel"
            class="b2-chat-panel"
            aria-label="Assistente virtual B2Nex"
            hidden
        >

            <div class="b2-chat-header">

                <div class="b2-chat-avatar"
                     aria-hidden="true">
                    B2
                </div>

                <div class="b2-chat-header-info">

                    <h2>Assistente B2Nex</h2>

                    <p>Atendimento automatizado</p>

                </div>

                <button
                    type="button"
                    class="b2-chat-close"
                    id="b2-chat-close"
                    aria-label="Fechar assistente virtual"
                >
                    ×
                </button>

            </div>


            <div
                class="b2-chat-messages"
                id="b2-chat-messages"
                role="log"
                aria-live="polite"
            ></div>


            <form
                class="b2-chat-form"
                id="b2-chat-form"
            >

                <input
                    type="text"
                    class="b2-chat-input"
                    id="b2-chat-input"
                    placeholder="Digite sua pergunta..."
                    aria-label="Digite sua pergunta"
                    autocomplete="off"
                    maxlength="300"
                    required
                >

                <button
                    type="submit"
                    class="b2-chat-send"
                    id="b2-chat-send"
                    aria-label="Enviar mensagem"
                >

                    <svg viewBox="0 0 24 24"
                         fill="none"
                         stroke="currentColor"
                         stroke-width="2"
                         aria-hidden="true">

                        <path d="M22 2L7 17"/>
                        <path d="M22 2l-7 20-4-9-9-4z"/>

                    </svg>

                </button>

            </form>

            <p class="b2-chat-footer">
                Respostas programadas.
                Não envie informações pessoais.
            </p>

        </section>

    `;

    document.body.appendChild(interfaceChat);


    /* =================================================
       2. ELEMENTOS DO CHATBOT
       ================================================= */

    const botaoAbrir =
        document.getElementById("b2-chat-toggle");

    const painel =
        document.getElementById("b2-chat-panel");

    const botaoFechar =
        document.getElementById("b2-chat-close");

    const mensagens =
        document.getElementById("b2-chat-messages");

    const formulario =
        document.getElementById("b2-chat-form");

    const campo =
        document.getElementById("b2-chat-input");

    const botaoEnviar =
        document.getElementById("b2-chat-send");

    let respondendo = false;


    /* =================================================
       3. BASE DE CONHECIMENTO B2NEX
       ================================================= */

    const respostas = {

        saudacao: {
            texto:
                "Olá! Como posso ajudar sua empresa? Posso explicar nossas soluções de Internet Empresarial, Cibersegurança e Cloud."
        },

        empresa: {
            texto:
                "A B2Nex reúne soluções de conectividade, segurança digital e infraestrutura em nuvem para apoiar empresas do Grande ABC e da capital de São Paulo.",

            link: "index.html#sobre",
            titulo: "Conheça a B2Nex"
        },

        internet: {
            texto:
                "A Internet Empresarial é uma solução de conectividade voltada às necessidades das empresas, considerando usuários, sistemas, aplicações e a continuidade da operação.",

            link: "internet-empresarial.html",
            titulo: "Conheça Internet Empresarial"
        },

        lentidao: {
            texto:
                "Quedas e lentidão podem estar relacionadas à capacidade da conexão, ao número de dispositivos ou à infraestrutura da rede. Uma avaliação técnica ajuda a identificar a solução mais adequada.",

            link: "internet-empresarial.html",
            titulo: "Conheça nossas soluções de conectividade"
        },

        seguranca: {
            texto:
                "A Cibersegurança reúne práticas e tecnologias para proteger dados, redes e sistemas contra ameaças digitais, acessos indevidos e vulnerabilidades.",

            link: "ciberseguranca.html",
            titulo: "Conheça Cibersegurança"
        },

        monitoramento: {
            texto:
                "O monitoramento de segurança acompanha eventos e atividades do ambiente digital, ajudando a identificar comportamentos suspeitos que precisam de investigação.",

            link: "ciberseguranca.html",
            titulo: "Saiba mais sobre segurança digital"
        },

        cloud: {
            texto:
                "Cloud, ou computação em nuvem, permite acessar sistemas, armazenar dados e utilizar recursos computacionais pela rede, com flexibilidade para acompanhar as necessidades da empresa.",

            link: "cloud.html",
            titulo: "Conheça Cloud Corporativa"
        },

        backup: {
            texto:
                "O armazenamento em nuvem pode apoiar estratégias de backup e recuperação de informações. A solução deve considerar a proteção dos dados, as permissões de acesso e as necessidades da operação.",

            link: "cloud.html",
            titulo: "Conheça nossas soluções em nuvem"
        },

        integracao: {
            texto:
                "Internet Empresarial, Cibersegurança e Cloud são soluções complementares. A internet oferece conectividade, a segurança ajuda a proteger os recursos digitais e a cloud disponibiliza infraestrutura em nuvem.",

            link: "index.html#solucoes",
            titulo: "Conheça todas as soluções"
        },

        preco: {
            texto:
                "O valor de uma solução depende das necessidades, da infraestrutura e da demanda de cada empresa. Acesse nosso formulário de contato para conhecer a etapa de atendimento comercial do projeto.",

            link: "contato.html",
            titulo: "Acessar contato comercial"
        },

        contato: {
            texto:
                "Você pode acessar a página de contato comercial da B2Nex, selecionar a solução de interesse e preencher o formulário demonstrativo.",

            link: "contato.html",
            titulo: "Fale com a B2Nex"
        },

        regiao: {
            texto:
                "As soluções da B2Nex são direcionadas a empresas do Grande ABC e da capital de São Paulo.",

            link: "contato.html",
            titulo: "Conheça nosso contato comercial"
        },

        videos: {
            texto:
                "Na seção Conhecimento B2Nex, você encontra nossos conteúdos em vídeo sobre Cibersegurança e Cloud.",

            link: "index.html#conteudos",
            titulo: "Assistir aos conteúdos"
        },

        despedida: {
            texto:
                "Obrigado pela conversa! Sempre que precisar conhecer nossas soluções, estarei disponível por aqui."
        },

        desconhecida: {
            texto:
                "Ainda não tenho uma resposta programada para essa pergunta. Posso ajudar com Internet Empresarial, Cibersegurança, Cloud ou contato comercial.",

            link: "contato.html",
            titulo: "Acessar contato comercial"
        }

    };


    /* =================================================
       4. INTERPRETAÇÃO DAS PERGUNTAS

       Remove acentos e identifica palavras-chave.
       ================================================= */

    function normalizar(texto) {

        return texto
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();

    }


    function identificarResposta(pergunta) {

        const texto = normalizar(pergunta);

        if (/preco|valor|quanto custa|orcamento|mensalidade|contratar|plano de internet/.test(texto)) {
            return "preco";
        }

        if (/contato|especialista|telefone|whatsapp|atendimento|email|e-mail/.test(texto)) {
            return "contato";
        }

        if (/video|assistir|conteudo/.test(texto)) {
            return "videos";
        }

        if (/grande abc|sao paulo|regiao|localizacao|onde atende/.test(texto)) {
            return "regiao";
        }

        const temInternet =
            /internet|conectividade|conexao|banda larga/.test(texto);

        const temSeguranca =
            /seguranca|cyber|ciber|protecao|ataque|hacker/.test(texto);

        const temCloud =
            /cloud|nuvem/.test(texto);

        if (
            Number(temInternet) +
            Number(temSeguranca) +
            Number(temCloud) >= 2
        ) {
            return "integracao";
        }

        if (/todas as solucoes|servicos|quais solucoes|trabalham juntas/.test(texto)) {
            return "integracao";
        }

        if (/backup|recuperacao de dados/.test(texto)) {
            return "backup";
        }

        if (temCloud || /armazenamento|computacao|escalabilidade/.test(texto)) {
            return "cloud";
        }

        if (/monitoramento|atividade suspeita/.test(texto)) {
            return "monitoramento";
        }

        if (temSeguranca || /virus|phishing|vulnerabilidade|malware|ransomware/.test(texto)) {
            return "seguranca";
        }

        if (/lentidao|internet lenta|queda|instabilidade|internet cai/.test(texto)) {
            return "lentidao";
        }

        if (temInternet || /velocidade|wifi|wi-fi|rede/.test(texto)) {
            return "internet";
        }

        if (/quem e|quem sao|sobre a b2nex|o que e a b2nex|empresa b2nex/.test(texto)) {
            return "empresa";
        }

        if (/\b(obrigado|obrigada|valeu|tchau|adeus)\b/.test(texto)) {
            return "despedida";
        }

        if (/^(oi|ola|bom dia|boa tarde|boa noite)[!?.\s]*$/.test(texto)) {
            return "saudacao";
        }

        return "desconhecida";

    }


    /* =================================================
       5. HISTÓRICO DA CONVERSA

       Armazenamento apenas na sessão do navegador.
       ================================================= */

    let historico = [];

    try {

        const salvo = JSON.parse(
            sessionStorage.getItem("b2nex-chat") || "[]"
        );

        if (Array.isArray(salvo)) {
            historico = salvo.filter(item =>
                item &&
                typeof item.pergunta === "string" &&
                Object.prototype.hasOwnProperty.call(
                    respostas, item.resposta
                )
            ).slice(-30);
        }

    } catch (erro) {
        historico = [];
    }


    function salvarHistorico() {

        try {

            sessionStorage.setItem(
                "b2nex-chat",
                JSON.stringify(historico.slice(-30))
            );

        } catch (erro) {

            // O chatbot funciona mesmo sem armazenamento.

        }

    }


    /* =================================================
       6. EXIBIÇÃO DAS MENSAGENS
       ================================================= */

    function rolarMensagens() {
        mensagens.scrollTop = mensagens.scrollHeight;
    }


    function adicionarMensagem(texto, tipo, dados) {

        const balao = document.createElement("div");

        balao.className =
            "b2-chat-message b2-chat-" + tipo;

        // Segurança: não interpreta a mensagem como HTML.

        balao.textContent = texto;

        if (dados && dados.link) {

            const link = document.createElement("a");

            link.href = dados.link;
            link.textContent = dados.titulo;

            balao.appendChild(link);

        }

        mensagens.appendChild(balao);

        rolarMensagens();

    }


    /* =================================================
       7. PERGUNTAS SUGERIDAS
       ================================================= */

    function criarSugestoes() {

        const sugestoes = document.createElement("div");

        sugestoes.className = "b2-chat-suggestions";

        const perguntas = [

            "O que é Internet Empresarial?",
            "O que é Cibersegurança?",
            "O que é Cloud?",
            "Falar com um especialista"

        ];

        perguntas.forEach(function (pergunta) {

            const botao = document.createElement("button");

            botao.type = "button";
            botao.textContent = pergunta;

            botao.addEventListener("click", function () {

                enviarMensagem(pergunta);

            });

            sugestoes.appendChild(botao);

        });

        mensagens.appendChild(sugestoes);

    }


    /* =================================================
       8. INDICADOR DE DIGITAÇÃO
       ================================================= */

    function mostrarDigitacao() {

        const digitacao = document.createElement("div");

        digitacao.className =
            "b2-chat-message b2-chat-bot b2-chat-typing";

        digitacao.setAttribute(
            "aria-label",
            "Assistente preparando resposta"
        );

        digitacao.innerHTML =
            "<span></span><span></span><span></span>";

        mensagens.appendChild(digitacao);

        rolarMensagens();

        return digitacao;

    }


    /* =================================================
       9. ENVIO E RESPOSTA
       ================================================= */

    function enviarMensagem(pergunta) {

        pergunta = pergunta.trim().slice(0, 300);

        if (!pergunta || respondendo) {
            return;
        }

        respondendo = true;

        botaoEnviar.disabled = true;

        mensagens.querySelectorAll(
            ".b2-chat-suggestions button"
        ).forEach(botao => botao.disabled = true);

        adicionarMensagem(pergunta, "user");

        campo.value = "";

        const digitacao = mostrarDigitacao();

        const chave = identificarResposta(pergunta);

        const resposta = respostas[chave];


        setTimeout(function () {

            digitacao.remove();

            adicionarMensagem(
                resposta.texto,
                "bot",
                resposta
            );

            historico.push({

                pergunta: pergunta,
                resposta: chave

            });

            historico = historico.slice(-30);

            salvarHistorico();

            respondendo = false;

            botaoEnviar.disabled = false;

            mensagens.querySelectorAll(
                ".b2-chat-suggestions button"
            ).forEach(botao => botao.disabled = false);

        }, 650);

    }


    /* =================================================
       10. ABRIR E FECHAR O CHATBOT
       ================================================= */

    function abrirChat() {

        painel.hidden = false;

        botaoAbrir.setAttribute(
            "aria-expanded", "true"
        );

        botaoAbrir.setAttribute(
            "aria-label", "Fechar assistente virtual"
        );

        rolarMensagens();

        campo.focus();

    }


    function fecharChat() {

        painel.hidden = true;

        botaoAbrir.setAttribute(
            "aria-expanded", "false"
        );

        botaoAbrir.setAttribute(
            "aria-label", "Abrir assistente virtual"
        );

        botaoAbrir.focus();

    }


    botaoAbrir.addEventListener("click", function () {

        if (painel.hidden) {
            abrirChat();
        } else {
            fecharChat();
        }

    });


    botaoFechar.addEventListener("click", fecharChat);


    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        enviarMensagem(campo.value);

    });


    document.addEventListener("keydown", function (evento) {

        if (evento.key === "Escape" && !painel.hidden) {
            fecharChat();
        }

    });


    /* =================================================
       11. MENSAGEM INICIAL E HISTÓRICO
       ================================================= */

    adicionarMensagem(

        "Olá! Sou o assistente virtual da B2Nex. Como posso ajudar sua empresa hoje?",

        "bot"

    );


    criarSugestoes();


    historico.forEach(function (item) {

        adicionarMensagem(item.pergunta, "user");

        const resposta = respostas[item.resposta];

        adicionarMensagem(
            resposta.texto,
            "bot",
            resposta
        );

    });

})();
