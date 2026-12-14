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

    // Só executa se os campos existirem (seção agendar está comentada)
    if (nome && serv && data && hora && send && err) {
        const hoje = new Date();
        hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
        data.min = hoje.toISOString().slice(0, 10);

        const fmt = (d) => {
            const [ano, mes, dia] = d.split("-");
            return `${dia}/${mes}/${ano}`;
        };

        const build = () => {
            const msg = `Olá! Gostaria de agendar um horário.\n\nNome: ${nome.value.trim() || "—"}\nServiço: ${serv.value}\nData: ${data.value ? fmt(data.value) : "—"}\nHorário: ${hora.value}`;
            send.href = `${base}&text=${encodeURIComponent(msg)}`;
        };

        [nome, serv, data, hora].forEach(el => {
            el.addEventListener("input", build);
            el.addEventListener("change", build);
        });
        build();

        send.addEventListener("click", (e) => {
            if (!nome.value.trim()) {
                e.preventDefault();
                err.textContent = "Digite seu nome para continuar.";
                nome.focus();
                return;
            }
            if (!data.value) {
                e.preventDefault();
                err.textContent = "Escolha a data do atendimento.";
                data.focus();
                return;
            }
            err.textContent = "";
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
})();