(function () {
    // ==========================================
    // 1. WHATSAPP
    // ==========================================
    const base = "https://api.whatsapp.com/send?phone=5587981455884";
    const mensagemSimples = "Olá! Vim pelo site e gostaria de agendar um horário.";
    const hello = `${base}&text=${encodeURIComponent(mensagemSimples)}`;

    document.querySelectorAll("[data-wa]").forEach(a => {
        a.href = hello;
    });

    // ==========================================
    // 2. FORMULÁRIO DE AGENDAMENTO
    // ==========================================
    const nome = document.getElementById("nome");
    const serv = document.getElementById("serv");
    const data = document.getElementById("data");
    const hora = document.getElementById("hora");
    const send = document.getElementById("send");
    const err = document.getElementById("err");

    // Só executa se todos os campos existirem na página
    if (nome && serv && data && hora && send && err) {

        // Define data mínima como "hoje"
        const hoje = new Date();
        hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
        data.min = hoje.toISOString().slice(0, 10);

        // Formata data de YYYY-MM-DD para DD/MM/YYYY
        const fmt = (d) => {
            const [ano, mes, dia] = d.split("-");
            return `${dia}/${mes}/${ano}`;
        };

        // Retorna o dia da semana em português
        const getDiaSemana = (d) => {
            const dias = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
            const dataObj = new Date(d + "T12:00:00"); // T12 evita bug de fuso horário
            return dias[dataObj.getDay()];
        };

        // Monta a mensagem bonita e profissional para o WhatsApp
        const build = () => {
            const nomeCliente = nome.value.trim() || "—";
            const dataFormatada = data.value ? `${fmt(data.value)} (${getDiaSemana(data.value)})` : "—";

            const msg =
                `💈 *FRANCISKIM BARBEARIA* 💈
━━━━━━━━━━━━━━━━━━━━

👤 *Cliente:* ${nomeCliente}
✂️ *Serviço:* ${serv.value}
📅 *Data:* ${dataFormatada}
⏰ *Horário:* ${hora.value}

━━━━━━━━━━━━━━━━━━━━
✅ *Solicitação de agendamento*
Aguardo confirmação. Obrigado!`;

            send.href = `${base}&text=${encodeURIComponent(msg)}`;
        };

        // Atualiza a mensagem sempre que o usuário digitar ou mudar um campo
        [nome, serv, data, hora].forEach(el => {
            el.addEventListener("input", build);
            el.addEventListener("change", build);
        });

        // Gera a mensagem inicial ao carregar a página
        build();

        // Validação antes de enviar
        send.addEventListener("click", function (e) {
            // Validação do nome
            if (!nome.value.trim()) {
                e.preventDefault();
                err.textContent = "Digite seu nome para continuar.";
                nome.focus();
                return;
            }

            // Validação da data
            if (!data.value) {
                e.preventDefault();
                err.textContent = "Escolha a data do atendimento.";
                data.focus();
                return;
            }

            // ✅ Se passou nas validações:
            err.textContent = "";

            // 1. Limpa o formulário para a próxima vez
            nome.value = "";
            data.value = "";
            serv.selectedIndex = 0; // Volta para o primeiro serviço
            hora.selectedIndex = 0; // Volta para o primeiro horário

            // 2. Esconde a seção #agendar e rola para o topo
            // Ao mudar o hash para #inicio, o CSS :target do #agendar para de funcionar e ele some
            setTimeout(() => {
                window.location.hash = "#inicio";
            }, 300); // Pequeno delay para garantir que o WhatsApp abra primeiro
        });
    }

    // ==========================================
    // 3. PIX - COPIAR CHAVE (COM FALLBACK)
    // ==========================================
    const btnCopiar = document.getElementById("copiar");
    const msgOk = document.getElementById("ok");
    const chavePix = document.getElementById("chave");

    if (btnCopiar && msgOk && chavePix) {
        btnCopiar.addEventListener("click", async () => {
            const textoChave = chavePix.textContent.trim();

            // Método 1: API moderna
            if (navigator.clipboard && navigator.clipboard.writeText) {
                try {
                    await navigator.clipboard.writeText(textoChave);
                    msgOk.textContent = "Chave copiada!";
                    return;
                } catch (err) {
                    console.warn("Clipboard API falhou:", err);
                }
            }

            // Método 2: Fallback (funciona em qualquer navegador)
            const textarea = document.createElement("textarea");
            textarea.value = textoChave;
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";
            document.body.appendChild(textarea);
            textarea.focus();
            textarea.select();

            try {
                const sucesso = document.execCommand("copy");
                msgOk.textContent = sucesso ? "Chave copiada!" : "Selecione e copie manualmente.";
            } catch (err) {
                msgOk.textContent = "Selecione e copie a chave acima.";
            }

            document.body.removeChild(textarea);
        });
    }

    // ==========================================
    // 4. MENU HAMBÚRGUER (DENTRO DO IIFE!)
    // ==========================================
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.querySelector('nav[aria-label="Principal"]');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            this.classList.toggle("active");
            mainNav.classList.toggle("active");
            document.body.style.overflow = mainNav.classList.contains("active") ? "hidden" : "";
        });

        mainNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", function () {
                menuToggle.classList.remove("active");
                mainNav.classList.remove("active");
                document.body.style.overflow = "";
            });
        });
    }

    // ==========================================
    // NAVEGAÇÃO - BOTÃO AGENDAR
    // ==========================================
    const linksAgendar = document.querySelectorAll('a[href="#agendar"]');
    const secaoAgendar = document.getElementById('#agendar');

    if (secaoAgendar && linksAgendar.length > 0) {
        linksAgendar.forEach(link => {
            link.addEventListener('click', function (e) {
                e.preventDefault();

                // Mostra a seção
                secaoAgendar.classList.add('ativo');

                // Rola suavemente até a seção
                setTimeout(() => {
                    secaoAgendar.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }, 100);

                // Fecha o menu hambúrguer se estiver aberto
                const menuToggle = document.getElementById('menu-toggle');
                const mainNav = document.querySelector('nav[aria-label="Principal"]');
                if (menuToggle && mainNav) {
                    menuToggle.classList.remove('active');
                    mainNav.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        });
    }
})();