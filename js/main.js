/**
 * Era Fake? — Comportamentos Base de Navegação, Progresso e Sumário Editorial
 */

(() => {
  'use strict';

  /**
   * 1. Menu mobile acessível (.menu-btn e #menu)
   */
  function initMenuMobile() {
    const btn = document.querySelector('.menu-btn');
    const menu = document.getElementById('menu');

    if (!btn || !menu) return;

    const fecharMenu = (devolverFoco = false) => {
      if (!menu.classList.contains('aberto')) return;
      menu.classList.remove('aberto');
      btn.setAttribute('aria-expanded', 'false');
      if (devolverFoco) btn.focus();
    };

    btn.addEventListener('click', () => {
      const aberto = menu.classList.toggle('aberto');
      btn.setAttribute('aria-expanded', String(aberto));
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        fecharMenu(false);
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.classList.contains('aberto')) {
        fecharMenu(true);
      }
    });

    document.addEventListener('click', (event) => {
      if (!menu.classList.contains('aberto')) return;
      const alvo = event.target;
      if (alvo instanceof Node && !menu.contains(alvo) && !btn.contains(alvo)) {
        fecharMenu(false);
      }
    });

    const mediaDesktop = window.matchMedia('(min-width: 761px)');
    const aoMudarViewport = (event) => {
      if (event.matches) fecharMenu(false);
    };

    if (typeof mediaDesktop.addEventListener === 'function') {
      mediaDesktop.addEventListener('change', aoMudarViewport);
    }
  }

  /**
   * 2. Barra fixa de progresso de leitura (#progresso-leitura)
   */
  function initProgressoLeitura() {
    const barra = document.getElementById('progresso-leitura');
    if (!barra) return;

    let framePendente = false;

    const atualizarBarra = () => {
      framePendente = false;
      const docEl = document.documentElement;
      const alturaRolavel = docEl.scrollHeight - window.innerHeight;
      const proporcao = alturaRolavel > 0 ? window.scrollY / alturaRolavel : 0;
      const porcentagem = Math.min(100, Math.max(0, proporcao * 100));

      barra.style.width = `${porcentagem.toFixed(2)}%`;

      if (barra.hasAttribute('aria-valuenow')) {
        barra.setAttribute('aria-valuenow', String(Math.round(porcentagem)));
      }
    };

    const agendarAtualizacao = () => {
      if (framePendente) return;
      framePendente = true;
      window.requestAnimationFrame(atualizarBarra);
    };

    window.addEventListener('scroll', agendarAtualizacao, { passive: true });
    window.addEventListener('resize', agendarAtualizacao, { passive: true });
    atualizarBarra();
  }

  /**
   * 3. Sumário editorial com destaque do capítulo visível (.dossie-sumario)
   */
  function initSumarioDossie() {
    const links = Array.from(document.querySelectorAll('.dossie-sumario a[href^="#"]'));
    if (links.length === 0) return;

    const itens = links
      .map((link) => {
        const href = link.getAttribute('href') || '';
        const id = decodeURIComponent(href.slice(1));
        const secao = id ? document.getElementById(id) : null;
        return secao ? { link, secao, id } : null;
      })
      .filter(Boolean);

    if (itens.length === 0) return;

    const ativarLink = (idAtivo) => {
      itens.forEach(({ link, id }) => {
        link.classList.toggle('ativo', id === idAtivo);
      });
    };

    // Estado inicial antes do primeiro disparo do observer
    ativarLink(itens[0].id);

    links.forEach((link) => {
      link.addEventListener('click', () => {
        const href = link.getAttribute('href') || '';
        const id = decodeURIComponent(href.slice(1));
        if (id) ativarLink(id);
      });
    });

    if ('IntersectionObserver' in window) {
      const secoesVisiveis = new Set();

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              secoesVisiveis.add(entry.target.id);
            } else {
              secoesVisiveis.delete(entry.target.id);
            }
          });

          if (secoesVisiveis.size > 0) {
            const primeiroVisivel = itens.find(({ id }) => secoesVisiveis.has(id));
            if (primeiroVisivel) {
              ativarLink(primeiroVisivel.id);
            }
          }
        },
        {
          root: null,
          rootMargin: '-18% 0px -65% 0px',
          threshold: 0,
        }
      );

      itens.forEach(({ secao }) => observer.observe(secao));
    }
  }

  /**
   * 4. Navegação direcional estilo PS5 (sem blackout nem atraso no clique)
   */
  function initNavegacaoPS5() {
    const ORDEM_ABAS = {
      'index.html': 0,
      'episodios.html': 1,
      'pesquisa.html': 2,
      'minicurso.html': 3,
      'sobre.html': 4,
    };

    const obterPagina = (pathname) => {
      const arquivo = (pathname || '').split('/').pop() || 'index.html';
      return arquivo in ORDEM_ABAS ? arquivo : 'index.html';
    };

    document.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const alvo = event.target instanceof Element ? event.target.closest('a') : null;
      if (!alvo) return;
      if (alvo.target === '_blank' || alvo.hasAttribute('download')) return;

      const href = alvo.getAttribute('href') || '';
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;

      let url;
      try {
        url = new URL(alvo.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.hash) return;

      const atualIdx = ORDEM_ABAS[obterPagina(window.location.pathname)] ?? 0;
      const destinoIdx = ORDEM_ABAS[obterPagina(url.pathname)] ?? atualIdx;
      const direcao = destinoIdx < atualIdx ? 'back' : 'forward';

      document.documentElement.dataset.navDir = direcao;
      try {
        window.sessionStorage.setItem('erafake_nav_dir', direcao);
      } catch {
        // Ignora indisponibilidade de sessionStorage
      }
    });
  }

  /**
   * 5. Entrada gradual de blocos ao rolar a página
   */
  function initScrollReveal() {
    const prefereReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefereReduzido || !('IntersectionObserver' in window)) return;

    const alvos = Array.from(
      document.querySelectorAll(
        'main > section:not(.hero-doc):not(.page-hero):not(.dossie-hero), .cartao, .box, .nucleo-card, .capitulo, details.modulo'
      )
    );
    if (alvos.length === 0) return;

    const alturaJanela = window.innerHeight || document.documentElement.clientHeight;
    const alvosSet = new Set(alvos);
    const abaixoDaDobra = alvos.filter((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < alturaJanela * 0.96) return false;
      let pai = el.parentElement;
      while (pai) {
        if (alvosSet.has(pai)) return false;
        pai = pai.parentElement;
      }
      return true;
    });

    if (abaixoDaDobra.length === 0) return;

    document.documentElement.classList.add('js-anim');

    const revelar = (el) => {
      el.classList.add('visivel');
      if (el.style.transitionDelay) {
        window.setTimeout(() => {
          el.style.transitionDelay = '';
        }, 420);
      }
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revelar(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px 40px 0px',
        threshold: 0.02,
      }
    );

    abaixoDaDobra.forEach((el) => {
      const containerGrade = el.closest('.fila-h, .grid-4, .grid');
      if (containerGrade && (el.classList.contains('cartao') || el.classList.contains('box') || el.classList.contains('nucleo-card'))) {
        const irmaos = Array.from(containerGrade.children);
        const item = el.closest('li') || el;
        const pos = Math.max(0, irmaos.indexOf(item));
        el.style.transitionDelay = `${(pos % 4) * 45}ms`;
      }

      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  initMenuMobile();
  initProgressoLeitura();
  initSumarioDossie();
  initNavegacaoPS5();
  initScrollReveal();
})();
