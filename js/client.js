function clientScreens($, state, ui) {
  const {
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
    miniMap,
    money,
    fee,
    prettyDate,
    schedule,
    walkers,
    walker,
    dog,
    booking,
    screen,
    helpScreens,
    chat,
    community,
    report
  } = ui;

  const cancelled = state.status === 'Cancelado';
  const chosen = state.walker;
  const profile = chosen ? '46 paseos · 4,8 de 5' : '74 paseos · 4,9 de 5';
  return [
    screen('Hola, Diego', 'Revisa tu próxima salida y la ficha de Milo.',
      dog() + card('<b>Tu próxima reserva</b>' + booking() + go('Mis reservas', 6), 'gold') +
        go('Buscar paseadores', 1) +
        go('Ficha de Milo', 12, 'soft')),
    screen('Cerca de ti', 'Filtra por distancia en La Molina.',
      row(icon('pin') + ' La Molina', 'S/ 18 · 30 min') + miniMap(true) +
        button(state.near ? 'Hasta 1 km · Quitar filtro' : 'Filtrar a 1 km', 'filter', 'soft') +
        [0, 1].filter(n => !state.near || !n).map(n => '<button data-act="walker' + n + '">' + walker(n) + '</button>').join('') +
        hint('Toca un perfil para conocerlo.')),
    screen(walkers[chosen][0], 'Compara experiencia, reseñas e insignias.',
      walker() + card(tag('Identidad verificada') + '<strong>Nivel 2 · Explorador</strong>' + hint(profile) +
        '<b>Insignias</b>' +
        hint('Primer paseo · 30 paseos puntuales'), 'mint') +
        card('★★★★★' + hint('«Se tomó el tiempo de conocer a mi perro y me envió fotos.» · Lucía')) +
        go('Elegir un turno', 3)),
    screen('Elige un turno', 'Selecciona fecha, duración e indicaciones.',
      walker() + card(dog() + row(prettyDate(state.date), state.time) +
        row(state.duration + ' minutos', money(fee())) +
        hint(safe(state.notes))) +
        button('Editar detalles', 'draft', 'soft') +
        go('Revisar reserva', 4)),
    screen('Revisa tu paseo', 'Comprueba los detalles antes de confirmar.',
      card(dog() + walker() + hint(schedule()) + hint(safe(state.notes)), 'gold') +
        card(row('Pago', state.method) + row('Total', money(fee()))) +
        button(cancelled ? 'Reservar de nuevo' : 'Confirmar reserva', 'book') +
        go('Volver al turno', 3, 'soft')),
    screen('Comprobante', 'Consulta el importe y el método de pago.',
      card(tag(cancelled ? 'Devolución simulada' : state.status === 'Pendiente' ? 'Pendiente de pago' : 'Pago simulado') +
        '<strong>PO-1048 · Milo</strong>' +
        hint(schedule()) +
        row(state.method, money(fee())) +
        hint(cancelled ? 'Reembolso íntegro al mismo medio de pago.' : 'La Molina · Lima'), 'mint') +
        go('Mis pagos', 13, 'soft') +
        go('Ver mis reservas', 6)),
    screen('Mis reservas', 'Consulta los estados y gestiona tu turno.',
      booking() + (cancelled ? go('Nueva reserva', 3) : pair(go('Modificar', 7), go('Cancelar', 8, 'red'))) + (
        state.proposal ? button('Revisar propuesta', 'review') : '') +
        card(row('12 dic · Milo', 'Finalizado') + row('9 dic · Milo', 'Cancelado') +
        row('20 dic · Milo', 'Pendiente'))),
    screen('Modificar', 'Revisa el nuevo precio y confirma el cambio.',
      booking() + (cancelled ? go('Elegir otro paseo', 3) : button('Cambiar fecha u hora', 'modify')) +
        hint('Puedes ajustar la duración y las instrucciones antes del inicio.')),
    screen('Cancelar', 'Confirma el motivo y la posible devolución.',
      booking() + card('<b>Condiciones del ejemplo</b>' + hint('Si cancelas antes del inicio, el turno se libera y se devuelve el importe pagado.') +
        row(cancelled ? 'Devuelto' : 'Devolución estimada', money(state.status === 'Pendiente' ? 0 : fee())), 'gold') + (
        cancelled ? go('Ver comprobante', 5) : button('Indicar motivo', 'cancel', 'red'))),
    screen('En paseo', 'Explora una salida de ejemplo en tiempo real.',
      miniMap() + row('Milo · La Molina', '0,9 km') + tag('GPS simulado · 10:15') +
        hint('15 min de 30 · Pausa para hidratarse') +
        pair(go('Fotos', 10, 'soft'), go('Chat', 14)) +
        button('Seguir ruta', 'linkgps')),
    screen('Fotos de Milo', 'Ve los momentos compartidos en privado.',
      snapshot(false) + hint('10:12 · Paramos a tomar agua.') + snapshot() +
        hint('10:26 · Descanso en el césped.') +
        button('Ver diario', 'linkdiario')), report(),
    screen('Mi mascota', 'Conserva sus cuidados e indicaciones.',
      dog() + snapshot() + card(row('Carácter', 'Sociable') + row('Alergias', 'Pollo') +
        hint('Evitar el calor y los premios con pollo. Usar arnés y llevar agua.')) +
        go('Reservar para Milo', 3)),
    screen('Pagos', 'Revisa tus métodos, comprobantes y devoluciones.',
      card('<b>' + state.method + '</b>' + button('Cambiar método', 'pay', 'soft')) +
        card(row('PO-1048', money(fee())) + tag(cancelled ? 'Reembolsado' : state.status === 'Pendiente' ? 'Pendiente' : 'Pagado') +
        go('Ver comprobante', 5)) +
        go('Reportar un cobro', 16, 'soft')), chat(),
    ...helpScreens(),
    community(),
    screen('Mi perfil', 'Gestiona tu cuenta y tus accesos.',
      person(3, 'Diego M.', 'La Molina · Lima') + card(dog() + go('Mi mascota', 12)) +
        go('Pagos', 13, 'soft') +
        go('Comunidad', 18, 'soft') +
        go('Centro de ayuda', 15, 'soft')),
    screen('Valoración', 'Consulta cómo se reconoce un buen servicio.',
      walker() + card('<strong>★★★★★</strong>' + hint('Reseña de ejemplo · Paseo del 12 dic') +
        'Milo volvió tranquilo y contento.', 'gold') +
        go('Ver perfil', 2))];
}
