function createComponents($, state) {
  const symbols = {
    home: 'M3 10 12 3 21 10V21H15V14H9V21H3Z',
    agenda: 'M3 5H21V21H3ZM3 10H21M8 3V7M16 3V7M8 15H11M14 15H17',
    chat: 'M3 4H21V18H10L4 22V18H3ZM7 9H17M7 13H13',
    person: 'M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7M4 21C4 12 20 12 20 21',
    help: 'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9 9C9 4 17 6 15 10L12 13V14M12 17V17.2',
    bell: 'M5 17H19L17 14V9C17 2 7 2 7 9V14ZM10 20Q12 23 14 20',
    paw: 'M6 16Q12 6 18 16Q21 22 12 20Q3 22 6 16M4 9V10M9 5V6M15 5V6M20 9V10',
    pin: 'M12 22Q4 13 4 9A8 8 0 1 1 20 9Q20 13 12 22M15 9A3 3 0 1 1 9 9A3 3 0 1 1 15 9'
  };

  function icon(name) {
    return `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${name === 'paw' ? 3.2 : 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${symbols[name]}"/></svg>`;
  }
  const safe = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  const tag = text => '<span class="mobtag">' + text + '</span>';
  const hint = text => '<div class="tiny">' + text + '</div>';
  const card = (content, tone = '') => '<div class="mobcard ' + tone + '">' + content + '</div>';
  const row = (left, right) => '<div class="mobstat"><span>' + left + '</span><b>' + right + '</b></div>';
  const button = (label, action, tone = '') => '<button class="mobbtn ' + tone + '" data-act="' + action + '">' + label + '</button>';
  const pair = (a, b) => '<div class="actrow">' + a + b + '</div>';
  const go = (label, index, tone) => button(label, 'go' + index, tone);
  const person = (photo, name, details) => `<div class="mobrow"><span class="avatar a${photo}"></span><span><b>${name}</b>${hint(details)}</span></div>`;
  const snapshot = (portrait = true) => '<div class="snapshot ' + (portrait ? 'portrait' : '') +
        '" role="img" aria-label="Foto del paseo de Milo"></div>';
  const demoMap = $('map').outerHTML;

  function miniMap(search = false) {
    const map = demoMap.replace(/ id="[^"]+"/g, '').replace(/<defs>[\s\S]*?<\/defs>/, '');
    const artwork = map.slice(0, map.indexOf('<path d="M66 221'));
    const route = search ? '</svg>' : '<path d="M66 221L145 200L121 91L277 50" stroke="#216b52" stroke-width="8" fill="none"/><circle cx="277" cy="50" r="12" fill="#ff743c" stroke="white" stroke-width="4"/></svg>';
    return '<div class="mapMini">' + artwork + route + (search ? '<span class="avatar a0"></span>' + (state.near ? '' : '<span class="avatar a2"></span>') : '') +
        '</div>';
  }
  return {
    icon,
    safe,
    tag,
    hint,
    card,
    row,
    button,
    pair,
    go,
    person,
    snapshot,
    miniMap
  };
}
