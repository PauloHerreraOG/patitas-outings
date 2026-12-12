function walkerScreens($, state, ui) {
  const {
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
    miniMap,
    money,
    walker,
    dog,
    booking,
    screen,
    timer,
    seconds,
    helpScreens,
    chat,
    community
  } = ui;

  const cancelled = state.status === 'Cancelado';
  const pending = state.proposal;
  const earnings = [54, 324, 1296][state.period];
  const completedXP = $('xp').value === 6000;
  return [
    screen('Hola, Camila', 'Activa tu disponibilidad y organiza el día.',
      person(0, 'Camila R.', 'La Molina · Nivel ' + (completedXP ? 3 : 2)) +
        button(state.available ? 'Disponible · Pausar' : 'En pausa · Activar', 'available', state.available ? 'hot' : 'soft') +
        card('<b>Agenda de hoy</b>' + row('08:00 · Luna', 'Finalizado') +
        row('11:00 · Coco', 'Confirmado') +
        go('Abrir agenda', 1), 'gold') +
        pair(go('Solicitudes', 2), go('Ingresos', 12, 'soft'))),
    screen('Mi agenda', 'Publica turnos para tu zona.',
      booking() + card(row('18 dic · 16:00', '60 min') + tag(state.published ? 'Publicado' : 'Borrador') +
        button(state.published ? 'Retirar horario' : 'Publicar horario', 'publish')) + (
        state.requested === 'Aceptada' ? card('21 dic · 09:00 · Milo · Confirmado') : '') +
        go('Gestionar reserva', 4, 'soft')),
    screen('Solicitudes', 'Revisa la distancia y el pago de cada paseo.',
      card(dog() + row('La Molina', '0,6 km') + row('21 dic · 09:00', '30 min') +
        row('Recibirás', 'S/ 18') +
        tag(state.requested || 'Por responder'), 'gold') +
        go('Ver detalles', 3) +
        hint('Las solicitudes directas requieren respuesta. Los turnos libres publicados se confirman al reservar.')),
    screen('Solicitud de Milo', 'Acepta o explica por qué no puedes asistir.',
      dog() + card('<b>21 dic · 09:00 · 30 min</b>' + hint('Diego M. · La Molina · S/ 18') +
        'Sociable. Alergia al pollo. Llevar agua, usar arnés y evitar zonas de mucho sol.') + (
        state.requested ? tag(state.requested) : pair(button('Aceptar', 'accept'), button('Rechazar', 'reject', 'red'))) +
        go('Chat con Diego', 14, 'soft')),
    screen('Gestionar turno', 'Propón otro horario o justifica la cancelación.',
      booking() + (cancelled ? go('Volver a mi agenda', 1) : button('Proponer cambio', 'propose') + button('Cancelar con motivo', 'cancel', 'red')) + (
        pending ? hint('Esperando la respuesta de Diego. Entra como cliente en Mis reservas para responder.') : '') +
        go('Hablar con Diego', 14, 'soft')),
    screen('Antes de salir', 'Confirma las instrucciones del dueño.',
      person(3, 'Diego M.', 'Responsable de Milo') +
        card(dog() + hint(safe(state.notes)) + 'Usar arnés · Alergia al pollo', 'mint') +
        hint('Ejemplo en ruta · Celular encendido, GPS y conexión activos durante todo el paseo.') +
        go('Ver paseo en curso', 6)),
    screen('En ruta', 'Consulta tiempo, distancia y ubicación.',
      miniMap() + row(timer(), (seconds() * 1.8 / 1800).toFixed(2) + ' km') +
        tag(state.finished ? 'Finalizado' : 'GPS simulado · La Molina') +
        pair(button(state.running ? 'Pausar demo' : 'Continuar demo', 'pause', 'soft'), go('Registrar', 7)) +
        go('Finalizar paseo', 8)),
    screen('Actividades', 'Registra fotos, descansos y observaciones.',
      snapshot(false) + hint('10:12 · Agua y descanso a la sombra.') +
        button('Agregar actividad', 'activity') +
        hint(state.activities.map(safe).join(' · ') || 'Las fotos se agregan al diario privado.') +
        go('Ver resumen', 8, 'soft')),
    screen('Finalizar', 'Entrega el resumen privado al dueño.',
      card(dog() + row('Duración prevista', '30 min') + row('Hidratación', '1 pausa') +
        row('Necesidades', '1 vez') +
        hint(state.activities.map(safe).join(' · ') || 'Milo descansó en el parque.')) +
        button(state.finished ? 'Reiniciar paseo de ejemplo' : 'Finalizar y enviar reporte', 'finishWalk') +
        button('Ver diario', 'linkdiario', 'soft')),
    screen('Perfil profesional', 'Distingue verificación, reputación y nivel.',
      walker(0) + card(tag('Identidad verificada') + row('Valoración', '★ 4,9 de 5') +
        row('Nivel', completedXP ? '3 · Confianza' : '2 · Explorador'), 'mint') +
        card('Paseos tranquilos por los parques de La Molina.') +
        go('Ver mi progreso', 10)),
    screen('Mi experiencia', 'Explora la barra de XP y el siguiente objetivo.',
      card('<b>' + safe($('badge').textContent) + '</b>' +
        row(safe($('walks').textContent), safe($('points').textContent)) +
        '<progress aria-label="Progreso al nivel 3" value="' +
        $('xp').value +
        '" max="6000"></progress>' +
        hint(safe($('remaining').textContent)), 'gold') +
        card('<b>Misión del día</b>' + hint('Completa el diario de Milo · +10 XP')) +
        button('Probar niveles', 'linkniveles')),
    screen('Mis insignias', 'Recorre logros y beneficios previstos.',
      card('★ Primer paseo<br>★ 30 paseos puntuales<br>★ Explorador', 'gold') +
        card('<b>Siguiente objetivo</b>' + hint('100 diarios completos · 10 clientes recurrentes')) +
        hint('Los niveles superiores podrían mejorar tu visibilidad y darte acceso a más ofertas.') +
        button('Ver los seis niveles', 'linkniveles')),
    screen('Ganancias', 'Compara tus ingresos por periodo.',
      pair(...['Día', 'Semana'].map((s, i) => button(s, 'period' + i, state.period === i ? '' : 'soft'))) +
        button('Mes', 'period2', state.period === 2 ? '' : 'soft') +
        card('<strong>' + money(earnings) + '</strong>' + hint(['Hoy', 'Esta semana', 'Este mes'][state.period]) +
        '<div class="bars">' +
        [[20, 40, 75], [25, 60, 45, 80, 65, 45, 90], [50, 80, 60, 95]][state.period].map(v => '<i style="height:' + v + '%"></i>').join('') +
        '</div>', 'mint') +
        go('Ver saldo y retirar', 13)),
    screen('Retiros', 'Revisa los movimientos y el saldo disponible.',
      card('<b>Saldo disponible</b><strong>' + money(state.withdrawn ? 0 : 108) + '</strong>' +
        hint('Cuenta bancaria •• 1284'), 'gold') +
        card(row('Luna · 30 min', '+ S/ 18') + row('Coco · 60 min', '+ S/ 32') + (
        state.withdrawn ? row('Retiro simulado', '− S/ 108') : '')) + (
        state.withdrawn ? tag('Retiro registrado') : button('Simular retiro', 'withdraw')) +
        go('Reportar un pago', 16, 'soft')), chat(),
    ...helpScreens(),
    community(),
    screen('Mi servicio', 'Administra tu perfil y tu zona de atención.',
      person(0, 'Camila R.', 'Paseadora · La Molina') +
        card('<b>Tarifas por paseo</b>' + row('30 minutos', 'S/ 18') + row('60 minutos', 'S/ 32')) +
        go('Mis horarios', 1) +
        go('Mi perfil', 9, 'soft') +
        go('Comunidad', 18, 'soft')),
    screen('Privacidad', 'Protege la ubicación y la imagen de Milo.',
      snapshot() + hint('El dueño elige si autoriza esta foto. La comunidad no recibe la ruta, la hora ni los datos de contacto.') +
        button('Ver autorización', 'linkcomunidad'))];
}
