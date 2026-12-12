(function () {
    // WhatsApp
    var base = "https://wa.me/5587981455884";

    // 👇 MENSAGEM SIMPLES E DIRETA PARA O HEADER E BOTÃO FLUTUANTE
    var hello = base + "?text=" + encodeURIComponent("Oi, gostaria de saber se você está disponível para cortar o cabelo.");

    document.querySelectorAll("[data-wa]").forEach(function (a) {
        a.href = hello;
    });

    // ... (o restante do código do formulário continua exatamente igual, gerando a mensagem detalhada com nome, serviço, data e hora)

    // Formulário de agendamento
    var nome = document.getElementById("nome"),
        serv = document.getElementById("serv"),
        data = document.getElementById("data"),
        hora = document.getElementById("hora"),
        send = document.getElementById("send"),
        err = document.getElementById("err");

    var t = new Date();
    t.setMinutes(t.getMinutes() - t.getTimezoneOffset());
    data.min = t.toISOString().slice(0, 10);

    function fmt(d) {
        var p = d.split("-");
        return p[2] + "/" + p[1] + "/" + p[0];
    }

    function build() {
        var msg = "Olá! Gostaria de agendar um horário.\n\n" +
            "Nome: " + (nome.value.trim() || "—") + "\n" +
            "Serviço: " + serv.value + "\n" +
            "Data: " + (data.value ? fmt(data.value) : "—") + "\n" +
            "Horário: " + hora.value;
        send.href = base + "?text=" + encodeURIComponent(msg);
    }

    [nome, serv, data, hora].forEach(function (el) {
        el.addEventListener("input", build);
        el.addEventListener("change", build);
    });
    build();

    send.addEventListener("click", function (e) {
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

    // ==========================================
    // LÓGICA DO PIX (COPIAR CHAVE)
    // ==========================================
    const btnCopiar = document.getElementById("copiar");
    const msgOk = document.getElementById("ok");
    const chavePix = document.getElementById("chave");

    // Verifica se os elementos existem na página para evitar erros
    if (btnCopiar && msgOk && chavePix) {

        btnCopiar.addEventListener("click", async () => {
            // Pega o texto da chave e remove espaços em branco invisíveis nas pontas
            const textoChave = chavePix.textContent.trim();

            try {
                // Tenta copiar usando a API moderna do navegador
                await navigator.clipboard.writeText(textoChave);

                // Se der certo, mostra a mensagem (igual a sua original)
                msgOk.textContent = "Chave copiada.";
            } catch (err) {
                // Se o navegador bloquear (ex: site sem HTTPS), mostra o erro
                msgOk.textContent = "Não foi possível copiar. Selecione e copie a chave acima.";
            }
        });

    }

    // Menu hambúrguer
    let menuToggle = document.getElementById('menu-toggle');
    let mainNav = document.querySelector('nav[aria-label="Principal"]');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', function () {
            this.classList.toggle('active');
            mainNav.classList.toggle('active');
            document.body.style.overflow = mainNav.classList.contains('active') ? 'hidden' : '';
        });

        mainNav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                menuToggle.classList.remove('active');
                mainNav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
})();