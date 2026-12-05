/**
 * LÓGICA DE RENDERIZAÇÃO, IDIOMA (PT/EN), TEMA (CLARO/ESCURO) E CONTATO
 */
(function () {
  "use strict";

  const STORAGE_LANG = "erasmo_portfolio_lang";
  const STORAGE_THEME = "erasmo_portfolio_theme";

  let currentLang = localStorage.getItem(STORAGE_LANG) || "pt";
  let currentTheme = localStorage.getItem(STORAGE_THEME) || "dark";

  // Escapa caracteres especiais para evitar quebra de HTML
  function escapeHTML(str) {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Ícone discreto para links externos
  function externalIcon() {
    return '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>';
  }

  // =========================================================================
  // TEMA CLARO / ESCURO
  // =========================================================================
  function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    localStorage.setItem(STORAGE_THEME, currentTheme);

    const metaTheme = document.getElementById("meta-theme-color");
    if (metaTheme) {
      metaTheme.setAttribute("content", currentTheme === "dark" ? "#0B0F17" : "#F8FAFC");
    }
  }

  // =========================================================================
  // RENDERIZAÇÃO DAS SEÇÕES CONFORME O IDIOMA
  // =========================================================================
  function renderHero(lang) {
    const hero = PORTFOLIO_DATA.hero[lang];
    const ui = PORTFOLIO_DATA.ui[lang];
    const perfil = PORTFOLIO_DATA.perfil;

    document.getElementById("hero-status").textContent = hero.status;
    document.getElementById("hero-name").textContent = perfil.nome;
    document.getElementById("hero-fullname").textContent = perfil.nomeCompleto;
    document.getElementById("hero-headline").textContent = hero.headline;
    document.getElementById("hero-bio").textContent = hero.bio;

    const actions = [
      `<a href="#projetos" class="btn btn-primary">${escapeHTML(ui.cta.verProjetos)}</a>`
    ];

    if (perfil.github) {
      actions.push(
        `<a href="${escapeHTML(perfil.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">${escapeHTML(ui.cta.github)} ${externalIcon()}</a>`
      );
    }

    if (perfil.linkedin) {
      actions.push(
        `<a href="${escapeHTML(perfil.linkedin)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">${escapeHTML(ui.cta.linkedin)} ${externalIcon()}</a>`
      );
    }

    if (perfil.curriculo) {
      actions.push(
        `<a href="${escapeHTML(perfil.curriculo)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">${escapeHTML(ui.cta.curriculo)}</a>`
      );
    }

    document.getElementById("hero-actions").innerHTML = actions.join("");
  }

  function renderSobre(lang) {
    const sobre = PORTFOLIO_DATA.sobre[lang];
    const ui = PORTFOLIO_DATA.ui[lang].sections;

    document.getElementById("sobre-index").textContent = ui.sobreIndex;
    document.getElementById("sobre-title").textContent = ui.sobreTitle;

    document.getElementById("sobre-paragrafos").innerHTML = sobre.paragrafos
      .map((p) => `<p>${escapeHTML(p)}</p>`)
      .join("");

    document.getElementById("sobre-fatos").innerHTML = sobre.fatos
      .map(
        (item) => `
        <li class="telemetry-item">
          <span class="telemetry-label">${escapeHTML(item.label)}</span>
          <span class="telemetry-value">${escapeHTML(item.valor)}</span>
        </li>`
      )
      .join("");
  }

  function renderProjetos(lang) {
    const ui = PORTFOLIO_DATA.ui[lang];

    document.getElementById("projetos-index").textContent = ui.sections.projetosIndex;
    document.getElementById("projetos-title").textContent = ui.sections.projetosTitle;
    document.getElementById("mais-projetos-title").textContent = ui.sections.maisProjetosTitle;

    // 6 Projetos em destaque
    document.getElementById("featured-projects-grid").innerHTML = PORTFOLIO_DATA.projetosDestaque
      .map((proj) => {
        const info = proj[lang];
        const links = [];

        if (proj.demoUrl) {
          links.push(
            `<a href="${escapeHTML(proj.demoUrl)}" target="_blank" rel="noopener noreferrer" class="card-link card-link-live">${escapeHTML(ui.card.demo)} ${externalIcon()}</a>`
          );
        }

        if (proj.repoUrl) {
          links.push(
            `<a href="${escapeHTML(proj.repoUrl)}" target="_blank" rel="noopener noreferrer" class="card-link">${escapeHTML(ui.card.codigo)} ${externalIcon()}</a>`
          );
        }

        const tags = proj.stack
          .map((tech) => `<li class="tag">${escapeHTML(tech)}</li>`)
          .join("");

        return `
          <article class="project-card">
            <div class="card-top">
              <span class="card-category">${escapeHTML(info.categoria)}</span>
              <div class="card-links">${links.join("")}</div>
            </div>
            <h3 class="card-title">${escapeHTML(info.titulo)}</h3>
            <div class="card-details">
              <p class="detail-row"><strong>${escapeHTML(ui.card.problema)}:</strong> ${escapeHTML(info.problema)}</p>
              <p class="detail-row"><strong>${escapeHTML(ui.card.solucao)}:</strong> ${escapeHTML(info.solucao)}</p>
              <p class="detail-row"><strong>${escapeHTML(ui.card.entrega)}:</strong> ${escapeHTML(info.entrega)}</p>
            </div>
            <ul class="tag-list">${tags}</ul>
          </article>`;
      })
      .join("");

    // Mais projetos + Em andamento
    document.getElementById("more-projects-grid").innerHTML = PORTFOLIO_DATA.maisProjetos
      .map((proj) => {
        const info = proj[lang];
        const tags = proj.stack
          .map((tech) => `<li class="tag">${escapeHTML(tech)}</li>`)
          .join("");

        let topRight = "";
        if (proj.emAndamento) {
          topRight = `<span class="badge-wip">${escapeHTML(ui.card.emAndamento)}</span>`;
        } else if (proj.repoUrl) {
          topRight = `<a href="${escapeHTML(proj.repoUrl)}" target="_blank" rel="noopener noreferrer" class="card-link">${escapeHTML(ui.card.codigo)} ${externalIcon()}</a>`;
        }

        return `
          <article class="compact-card">
            <div class="compact-top">
              <h4 class="compact-title">${escapeHTML(info.titulo)}</h4>
              ${topRight}
            </div>
            <p class="compact-desc">${escapeHTML(info.descricao)}</p>
            <ul class="tag-list">${tags}</ul>
          </article>`;
      })
      .join("");
  }

  function renderStack(lang) {
    const ui = PORTFOLIO_DATA.ui[lang].sections;

    document.getElementById("stack-index").textContent = ui.stackIndex;
    document.getElementById("stack-title").textContent = ui.stackTitle;

    document.getElementById("stack-grid").innerHTML = PORTFOLIO_DATA.stack
      .map((grupo) => {
        const tags = grupo.itens
          .map((item) => `<li class="tag">${escapeHTML(item)}</li>`)
          .join("");

        return `
          <div class="stack-card">
            <h3 class="stack-category">${escapeHTML(grupo.categoria[lang])}</h3>
            <ul class="tag-list">${tags}</ul>
          </div>`;
      })
      .join("");
  }

  function renderContato(lang) {
    const ui = PORTFOLIO_DATA.ui[lang];
    const perfil = PORTFOLIO_DATA.perfil;

    document.getElementById("contato-index").textContent = ui.sections.contatoIndex;
    document.getElementById("contato-title").textContent = ui.sections.contatoTitle;
    document.getElementById("contato-lead").textContent = ui.contato.lead;

    const channels = [
      `
      <div class="channel-box">
        <div class="channel-meta">
          <span class="channel-label">${escapeHTML(ui.contato.emailLabel)}</span>
          <span class="channel-value"><a href="mailto:${escapeHTML(perfil.email)}">${escapeHTML(perfil.email)}</a></span>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="copy-email-btn">${escapeHTML(ui.contato.copiar)}</button>
      </div>`
    ];

    if (perfil.github) {
      channels.push(`
        <div class="channel-box">
          <div class="channel-meta">
            <span class="channel-label">GitHub</span>
            <span class="channel-value"><a href="${escapeHTML(perfil.github)}" target="_blank" rel="noopener noreferrer">${escapeHTML(perfil.github.replace("https://", ""))} ${externalIcon()}</a></span>
          </div>
        </div>`);
    }

    if (perfil.linkedin) {
      channels.push(`
        <div class="channel-box">
          <div class="channel-meta">
            <span class="channel-label">LinkedIn</span>
            <span class="channel-value"><a href="${escapeHTML(perfil.linkedin)}" target="_blank" rel="noopener noreferrer">${escapeHTML(perfil.linkedin.replace("https://", ""))} ${externalIcon()}</a></span>
          </div>
        </div>`);
    }

    document.getElementById("contact-channels").innerHTML = channels.join("");

    // Rótulos e placeholders do formulário
    document.getElementById("label-name").textContent = ui.contato.nomeLabel;
    document.getElementById("form-name").placeholder = ui.contato.nomePlaceholder;
    document.getElementById("label-email").textContent = ui.contato.emailInputLabel;
    document.getElementById("form-email").placeholder = ui.contato.emailPlaceholder;
    document.getElementById("label-message").textContent = ui.contato.mensagemLabel;
    document.getElementById("form-message").placeholder = ui.contato.mensagemPlaceholder;
    document.getElementById("form-submit").textContent = ui.contato.enviar;

    // Botão de copiar e-mail
    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        copiarTexto(perfil.email, copyBtn, ui.contato.copiado, ui.contato.copiar);
      });
    }
  }

  function copiarTexto(texto, botao, textoSucesso, textoOriginal) {
    const finalizar = () => {
      botao.textContent = textoSucesso;
      setTimeout(() => {
        botao.textContent = textoOriginal;
      }, 2000);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(texto).then(finalizar).catch(() => fallbackCopy(texto, finalizar));
    } else {
      fallbackCopy(texto, finalizar);
    }
  }

  function fallbackCopy(texto, callback) {
    const temp = document.createElement("textarea");
    temp.value = texto;
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      callback();
    } catch (_) {
      // Ignora caso o navegador bloqueie
    }
    document.body.removeChild(temp);
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "pt";
    localStorage.setItem(STORAGE_LANG, currentLang);

    document.documentElement.lang = currentLang === "pt" ? "pt-BR" : "en";
    const ui = PORTFOLIO_DATA.ui[currentLang];

    document.title = ui.pageTitle;
    document.getElementById("skip-link").textContent = ui.skipLink;
    document.getElementById("footer-text").textContent = ui.footer;
    document.getElementById("back-to-top").textContent = ui.topo;

    // Atualiza itens da navegação
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n").split(".")[1];
      if (ui.nav[key]) {
        el.textContent = ui.nav[key];
      }
    });

    // Atualiza estado visual dos botões PT / EN
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    renderHero(currentLang);
    renderSobre(currentLang);
    renderProjetos(currentLang);
    renderStack(currentLang);
    renderContato(currentLang);
  }

  // =========================================================================
  // ENVIO DO FORMULÁRIO (FORMSPREE OU MAILTO AUTOMÁTICO)
  // =========================================================================
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      const ui = PORTFOLIO_DATA.ui[currentLang].contato;
      const perfil = PORTFOLIO_DATA.perfil;

      const nome = document.getElementById("form-name").value.trim();
      const email = document.getElementById("form-email").value.trim();
      const mensagem = document.getElementById("form-message").value.trim();

      if (!nome || !email || !email.includes("@") || !mensagem) {
        feedback.textContent = ui.erroCampos;
        return;
      }

      // Se o endpoint do Formspree estiver configurado, envia via POST
      if (perfil.formspreeEndpoint) {
        const submitBtn = document.getElementById("form-submit");
        submitBtn.disabled = true;
        submitBtn.textContent = ui.enviando;

        try {
          const response = await fetch(perfil.formspreeEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name: nome, email: email, message: mensagem })
          });

          if (response.ok) {
            feedback.textContent = ui.sucessoFormspree;
            form.reset();
          } else {
            feedback.textContent = ui.erroFormspree;
          }
        } catch (_) {
          feedback.textContent = ui.erroFormspree;
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = ui.enviar;
        }
        return;
      }

      // Caso contrário, abre o cliente de e-mail já preenchido (mailto)
      const assunto = encodeURIComponent(`Contato Portfólio — ${nome}`);
      const corpo = encodeURIComponent(`Nome: ${nome}\nE-mail: ${email}\n\n${mensagem}`);
      feedback.textContent = ui.sucessoMailto;
      window.location.href = `mailto:${perfil.email}?subject=${assunto}&body=${corpo}`;
    });
  }

  // =========================================================================
  // INICIALIZAÇÃO
  // =========================================================================
  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(currentTheme);
    applyLanguage(currentLang);
    initContactForm();

    document.getElementById("theme-toggle").addEventListener("click", function () {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });
  });
})();