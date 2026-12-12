/* Gym ArtFitness — movimento da abertura e detalhes futuristas.
   - Piso de linhas amarelas em perspectiva, andando em direção a quem olha (canvas).
   - Foto e "24H" acompanham o mouse de leve.
   - Números da abertura contam até o valor.
   - Barra de progresso da rolagem e brilho que segue o mouse no índice das modalidades.
   Com "reduzir movimento", tudo fica parado e visível. */
(function () {
  "use strict";

  var reduzido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var abertura = document.querySelector(".abertura");

  /* Piso em perspectiva */
  var canvas = document.querySelector(".abertura-grade");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var larg = 0, alt = 0, dpr = 1, deslocamento = 0, rodando = false, visivel = true, ultimo = 0;

    function medir() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      larg = canvas.clientWidth; alt = canvas.clientHeight;
      canvas.width = Math.round(larg * dpr); canvas.height = Math.round(alt * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function desenhar() {
      ctx.clearRect(0, 0, larg, alt);
      var horizonte = alt * 0.08, fundoY = alt, centro = larg * 0.62;
      var grad = ctx.createLinearGradient(0, horizonte, 0, fundoY);
      grad.addColorStop(0, "rgba(254,242,0,0)");
      grad.addColorStop(1, "rgba(254,242,0,.34)");
      ctx.strokeStyle = grad; ctx.lineWidth = 1;
      /* linhas que fogem para o centro */
      var n = 22;
      ctx.beginPath();
      for (var i = -n; i <= n; i++) {
        var xBase = centro + i * (larg / 9);
        ctx.moveTo(centro + i * 6, horizonte);
        ctx.lineTo(xBase, fundoY);
      }
      ctx.stroke();
      /* linhas horizontais andando */
      ctx.beginPath();
      for (var k = 0; k < 14; k++) {
        var t = ((k + deslocamento) / 14);
        var y = horizonte + Math.pow(t, 2.4) * (fundoY - horizonte);
        ctx.moveTo(0, y); ctx.lineTo(larg, y);
      }
      ctx.stroke();
    }

    function quadro(agora) {
      if (!rodando) return;
      var dt = ultimo ? Math.min(agora - ultimo, 50) : 16;
      ultimo = agora;
      deslocamento = (deslocamento + dt * 0.00018) % 1;
      desenhar();
      requestAnimationFrame(quadro);
    }
    function ligar() { if (rodando || reduzido || !visivel || document.hidden) return; rodando = true; ultimo = 0; requestAnimationFrame(quadro); }
    function desligar() { rodando = false; }

    medir(); desenhar();
    window.addEventListener("resize", function () { medir(); desenhar(); });
    document.addEventListener("visibilitychange", function () { document.hidden ? desligar() : ligar(); });
    if ("IntersectionObserver" in window && abertura) {
      new IntersectionObserver(function (e) { visivel = e[0].isIntersecting; visivel ? ligar() : desligar(); }).observe(abertura);
    }
    ligar();
  }

  /* Foto e 24H seguem o mouse de leve */
  if (abertura && !reduzido && window.matchMedia("(pointer: fine)").matches) {
    var fundo = abertura.querySelector(".abertura-fundo");
    var grande = abertura.querySelector(".abertura-24h");
    var alvoX = 0, alvoY = 0, x = 0, y = 0, animando = false;
    function seguir() {
      x += (alvoX - x) * 0.08; y += (alvoY - y) * 0.08;
      if (fundo) fundo.style.transform = "translate3d(" + (x * -14) + "px," + (y * -10) + "px,0) scale(1.02)";
      if (grande) grande.style.transform = "translate3d(" + (x * 22) + "px," + (y * 14) + "px,0)";
      if (Math.abs(alvoX - x) > 0.001 || Math.abs(alvoY - y) > 0.001) requestAnimationFrame(seguir); else animando = false;
    }
    abertura.addEventListener("pointermove", function (e) {
      var r = abertura.getBoundingClientRect();
      alvoX = (e.clientX - r.left) / r.width - 0.5; alvoY = (e.clientY - r.top) / r.height - 0.5;
      if (!animando) { animando = true; requestAnimationFrame(seguir); }
    });
  }

  /* Números que contam */
  var numeros = document.querySelectorAll("[data-contar-ate]");
  if (!reduzido && window.requestAnimationFrame) {
    numeros.forEach(function (el, i) {
      var alvo = parseInt(el.getAttribute("data-contar-ate"), 10), inicio = null;
      el.textContent = "0";
      setTimeout(function () {
        requestAnimationFrame(function passo(t) {
          if (inicio === null) inicio = t;
          var p = Math.min((t - inicio) / 1100, 1);
          el.textContent = Math.round(alvo * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(passo);
        });
      }, 700 + i * 150);
    });
  }

  /* Barra de progresso da rolagem */
  var barra = document.querySelector(".progresso span");
  if (barra) {
    var pedido = false;
    function atualizar() {
      pedido = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      barra.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
    }
    window.addEventListener("scroll", function () { if (!pedido) { pedido = true; requestAnimationFrame(atualizar); } }, { passive: true });
    atualizar();
  }

  /* Brilho que segue o mouse no índice das modalidades */
  document.querySelectorAll(".mod-indice a").forEach(function (a) {
    a.addEventListener("pointermove", function (e) {
      var r = a.getBoundingClientRect();
      a.style.setProperty("--mx", (e.clientX - r.left) + "px");
      a.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* Fotos das modalidades abrem como uma cortina ao entrar na tela */
  var fotos = document.querySelectorAll(".aula-foto");
  if (!reduzido && "IntersectionObserver" in window) {
    fotos.forEach(function (f) { f.classList.add("fechada"); });
    /* Observa o bloco da aula (o recorte da própria foto esconde ela do observador). */
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        var f = e.target.querySelector(".aula-foto");
        if (f) f.classList.remove("fechada");
        obs.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    fotos.forEach(function (f) { obs.observe(f.closest(".aula") || f.parentElement); });
  }
})();
