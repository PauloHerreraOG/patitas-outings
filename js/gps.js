function initTracking($) {
  let lostAt = null;

  function update() {
    const minute = Number($('minute').value);
    const done = minute === 30;
    const position = lostAt ?? minute;
    const time = n => '10:' + String(n).padStart(2, '0');
    const line = $('trail');
    line.setAttribute('stroke-dasharray', position * 100 / 30 + ' 101');
    const point = line.getPointAtLength(line.getTotalLength() * position / 30);
    $('pin').setAttribute('transform', `translate(${point.x} ${point.y})`);
    $('pin').style.display = done ? 'none' : '';
    $('clock').textContent = time(minute);
    $('status').textContent = done ? 'Paseo terminado' : lostAt !== null ? 'Sin señal' : minute ? 'En paseo' : 'Paseo iniciado';
    $('report').textContent = done ? 'Ubicación compartida hasta las 10:30.' : lostAt !== null ? 'Última posición conocida a las ' + time(position) +
        '. El punto queda fijo hasta recuperar la conexión.' : 'Última ubicación a las ' + time(position) + ' · ' + minute + ' de 30 min.';
    $('signal').hidden = done;
    $('signal').textContent = lostAt === null ? 'Simular pérdida de señal' : 'Recuperar señal';
    $('finish').textContent = done ? 'Reiniciar demo' : 'Finalizar';
  }
  $('minute').oninput = () => {
    if (Number($('minute').value) === 30 || Number($('minute').value) < lostAt) lostAt = null;
    update();
  };
  $('signal').onclick = () => {
    lostAt = lostAt === null ? Number($('minute').value) : null;
    update();
  };
  $('finish').onclick = () => {
    lostAt = null;
    $('minute').value = $('minute').value === '30' ? '0' : '30';
    update();
  };
  update();
}
