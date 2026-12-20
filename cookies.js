/* Google Analytics só depois do "Aceitar". A escolha fica guardada no navegador da pessoa. */
(() => {
  const GA = 'G-Z558WH75E7', CHAVE = 'hk-consent';
  const ler = () => { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } };
  const gravar = v => { try { v ? localStorage.setItem(CHAVE, v) : localStorage.removeItem(CHAVE); } catch (e) {} };
  let carregado = false;
  const ligarAnalytics = () => {
    window['ga-disable-' + GA] = false;
    if (carregado) return; carregado = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', GA);
    const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA; document.head.appendChild(s);
  };
  const apagarCookies = () => {
    const partes = location.hostname.split('.');
    document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => /^_ga/.test(n)).forEach(n => {
      document.cookie = n + '=; Max-Age=0; path=/';
      for (let i = 0; i < partes.length - 1; i++) document.cookie = n + '=; Max-Age=0; path=/; domain=.' + partes.slice(i).join('.');
    });
  };
  const aviso = document.getElementById('cookies');
  const mostrar = v => { if (aviso) aviso.hidden = !v; };
  const escolher = v => { gravar(v); mostrar(false); if (v === 'sim') ligarAnalytics(); else { window['ga-disable-' + GA] = true; apagarCookies(); } };
  const escolha = ler();
  if (escolha === 'sim') ligarAnalytics(); else if (escolha !== 'nao') mostrar(true);
  if (aviso) {
    document.getElementById('cookies-sim').addEventListener('click', () => escolher('sim'));
    document.getElementById('cookies-nao').addEventListener('click', () => escolher('nao'));
  }
  const mudar = document.getElementById('cookies-mudar');
  if (mudar) mudar.addEventListener('click', () => { gravar(null); window['ga-disable-' + GA] = true; apagarCookies(); mostrar(true); document.getElementById('cookies-sim').focus(); });
})();
