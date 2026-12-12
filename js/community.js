function initCommunity($) {

  function showMoment(park) {
    $('snapshot').classList.toggle('portrait', park);
    $('snapshot').setAttribute('aria-label', park ? 'Milo sentado en el césped' : 'Milo tomando agua a la sombra');
    $('water').setAttribute('aria-pressed', String(!park));
    $('park').setAttribute('aria-pressed', String(park));
    $('caption').textContent = park ? '«Milo se sentó un ratito en el pasto. Ya vamos de regreso.»' : '«Paramos a la sombra. Milo tomó agua y ya quiere seguir explorando.»';
  }
  $('water').onclick = () => showMoment(false);
  $('park').onclick = () => showMoment(true);

  function reactToPhoto(liked) {
    $('like').setAttribute('aria-pressed', String(liked));
    $('like').textContent = liked ? '♥ Te gusta' : '♡ Me gusta';
  }
  $('approve').onclick = () => {
    const approved = $('social').hidden;
    $('social').hidden = !approved;
    $('preview').hidden = approved;
    $('visibility').textContent = approved ? 'En Comunidad · Demo' : 'Vista previa privada';
    $('approve').textContent = approved ? 'Retirar autorización' : 'Autorizar publicación';
    if (!approved) {
      reactToPhoto(false);
      $('comment').value = '';
      $('comments').replaceChildren();
    }
  };
  $('like').onclick = () => reactToPhoto($('like').getAttribute('aria-pressed') !== 'true');
  $('commentForm').onsubmit = event => {
    event.preventDefault();
    const text = $('comment').value.trim();
    if (!text || $('social').hidden) return;
    const line = document.createElement('p');
    line.textContent = 'Tú · ' + text;
    $('comments').append(line);
    $('comment').value = '';
  };
}
