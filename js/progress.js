function initProgress($) {
  let completed = false;
  $('simulate').onclick = () => {
    completed = !completed;
    const withPhoto = $('includePhoto').checked;
    const promoted = completed && withPhoto;
    $('includePhoto').disabled = completed;
    $('points').textContent = completed ? promoted ? '6.000 XP' : '5.995 XP' : '5.920 XP';
    $('walks').textContent = completed ? '75 paseos' : '74 paseos';
    $('xp').value = completed ? promoted ? 6000 : 5995 : 5920;
    $('badge').textContent = promoted ? 'Nivel 3 · Compañero de confianza' : 'Nivel 2 · Explorador';
    $('remaining').textContent = promoted ? '¡Subiste de nivel! +80 XP por el paseo de Milo.' : completed ? '+75 XP. Faltan 5 XP para el nivel 3. Puedes ganarlos en tu próximo paseo.' : 'Faltan 80 XP y 1 paseo para el nivel 3.';
    $('earned').hidden = !completed;
    $('simulate').textContent = completed ? 'Reiniciar ejemplo' : 'Simular fin del paseo';
  };
}
