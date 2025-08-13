import './style.css';

const btn = document.getElementById('getData') as HTMLButtonElement;
const out = document.getElementById('output') as HTMLDivElement;

btn.addEventListener('click', () => {
  // userAgent (Browserinfo)
  const ua = window.navigator.userAgent;
  const uaL = ua.toLowerCase();

  // очень простой определитель имени браузера 
  const browserName =
    uaL.includes('edg/') ? 'Edge' :
    uaL.includes('opr/') || uaL.includes('opera') ? 'Opera' :
    (uaL.includes('chrome/') && !uaL.includes('edg/') && !uaL.includes('opr/')) ? 'Chrome' :
    uaL.includes('firefox/') ? 'Firefox' :
    (uaL.includes('safari/') && !uaL.includes('chrome/')) ? 'Safari' : 'Unbekannt';

  // версия браузера (берём из UA, как в твоём стиле через RegExp)
  const version = (ua.match(/(?:edg|opr|chrome|firefox|version)\/([\d.]+)/i)?.[1]) ?? '—';

  // архитектура / платформа ОС
  const platform = (navigator as any).userAgentData?.platform || navigator.platform || '—';

  // ----- экран и окно  -----
  const screenWidth  = window.screen.width;
  const screenHeight = window.screen.height;
  const innerW = window.innerWidth;
  const innerH = window.innerHeight;

  // глубины цвета/пикселей
  const colorDepth = window.screen.colorDepth;
  const pixelDepth = window.screen.pixelDepth;

  // выводим на страницу
  out.innerHTML = `
    <div><b>Browsername:</b> ${browserName}</div>
    <div><b>Betriebssystem-Architektur:</b> ${platform}</div>
    <div><b>Browser-Version:</b> ${version}</div>
    <div><b>Window-Auflösung:</b> ${screenWidth}×${screenHeight}</div>
    <div><b>Innere Größe:</b> ${innerW}×${innerH}</div>
    <div><b>colorDepth:</b> ${colorDepth}</div>
    <div><b>pixelDepth:</b> ${pixelDepth}</div>
  `;
});


