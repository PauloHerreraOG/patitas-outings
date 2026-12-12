function initTour($) {
  const categories = [
      'Incumplimiento del servicio',
      'Puntualidad',
      'Cancelación',
      'Cobro incorrecto',
      'Devolución',
      'Comportamiento inadecuado',
      'Seguridad y bienestar de la mascota',
      'Problema técnico',
      'Otro motivo'];
  const stages = ['Recibido', 'En revisión', 'Información solicitada', 'Resolución emitida', 'Caso cerrado'];
  const replies = [
      'Recibimos tu solicitud y enviamos una notificación.',
      'El equipo está revisando el servicio.',
      '¿Puedes precisar cuándo ocurrió?',
      'Revisamos tu reporte. Puedes consultar el detalle o pedir otra revisión.',
      'Se cerró el caso. Puedes pedir otra revisión.'];

  function newState() {
    return {
      date: '2026-12-16',
      time: '10:00',
      duration: 30,
      notes: 'Traer agua y evitar el sol fuerte.',
      status: 'Confirmado',
      reason: '',
      near: false,
      available: true,
      published: false,
      requested: false,
      period: 1,
      withdrawn: false,
      method: 'Visa •• 0428',
      messages: [],
      activities: [],
      cases: [null, null],
      running: true,
      elapsed: 912,
      finished: false,
      walker: 0,
      proposal: null,
      notice: '',
      start: Date.now()
    };
  }
  const state = newState();
  let role = 0,
    index = 0;
  const mobile = matchMedia('(max-width:965px)');
  const chapters = [
      ['Explorar', 'Reservar', 'Gestionar', 'Durante el paseo', 'Mi cuenta', 'Ayuda'],
      ['Mi jornada', 'Reservas', 'En ruta', 'Mi perfil', 'Ingresos', 'Ayuda']];
  const money = n => 'S/ ' + n;
  const fee = () => state.duration === 30 ? 18 : 32;
  const prettyDate = d => new Date(d + 'T12:00:00').toLocaleDateString('es-PE', {
    day: 'numeric',
    month: 'short'
  });
  const schedule = () => prettyDate(state.date) + ' · ' + state.time + ' · ' + state.duration + ' min';
  const walkers = [['Camila R.', '★ 4,9 · 74 paseos · 0,6 km'], ['Andrés V.', '★ 4,8 · 46 paseos · 1,2 km']];

  function walker(n = state.walker) {
    return person(n ? 2 : 0, ...walkers[n]);
  }
  const dog = () => person(1, 'Milo', 'Golden retriever · 3 años');
  const booking = () => card((role ? dog() : walker()) + row(schedule(), money(fee())) + tag(state.status) +
        hint(safe(state.reason || state.notes)), 'mint');
  const screen = (title, summary, body) => ({
    title,
    summary,
    body
  });

  function seconds() {
    return Math.min(1800, state.elapsed + (state.running ? Math.floor((Date.now() - state.start) / 1000) : 0));
  }
  const timer = () => '<strong data-timer>' + formatTime(seconds()) + '</strong>';
  const formatTime = n => String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0');
  const components = createComponents($, state);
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
    miniMap
  } = components;

  function helpScreens() {
    const record = state.cases[role];
    const info = record ? tag(record.id) + hint(safe(record.service) + ' · ' + record.date) + safe(record.category) : hint('Elige el paseo que necesitas reportar.');
    return [
      screen('Centro de ayuda', 'Separa las consultas de una emergencia.',
      card('<strong>¿Hay un riesgo inmediato?</strong>' + hint('Accede a los contactos del paseo.') +
        button('Emergencia', 'urgent', 'red'), 'gold') +
        booking() +
        go('Reportar un problema', 16) +
        go('Consultar mis casos', 17, 'soft')),
      screen('Nuevo reclamo', 'Elige la categoría y adjunta evidencia.',
      card('<b>Paseo de Milo</b>' + hint('Selecciona el servicio, describe el problema y agrega una foto si lo deseas.') +
        tag('Solo demostración')) +
        card('<b>¿Qué puedes reportar?</b>' + hint('Puntualidad, pagos, cancelaciones, bienestar, fallas técnicas y otros motivos.')) +
        button('Completar formulario', 'case') +
        go('Ver seguimiento', 17, 'soft')),
      screen('Mis casos', 'Consulta respuestas y solicita una revisión.',
      record ? card(info + stages.map((s, i) => '<div class="phase ' + (record.stage >= i ? 'done' : '') + '">' + (
        record.stage >= i ? '✓ ' : '') +
        s +
        '</div>').join('')) +
        hint(safe(record.history.at(-1))) +
        button('Ver historial', 'history', 'soft') + (
        record.stage < 4 ? button(['Simular revisión', 'Simular consulta', 'Enviar información', 'Cerrar caso'][record.stage], 'advance') : '') + (
        record.stage >= 3 ? button('Pedir nueva revisión', 'reopen', 'soft') : '') : card('<b>Aún no tienes reclamos</b>' + hint('Al enviar el formulario aparecerán aquí tu número de caso, estado e historial de respuestas.')) +
        go('Registrar un reclamo', 16))];
  }

  function chat() {
    const messages = state.messages.map(m => '<div class="bubble ' + (m.role === role ? 'mine' : '') + '">' + safe(m.text) + '</div>').join('');
    return screen('Mensajes', 'Coordina los detalles entre ambos perfiles.',
      (role ? person(3, 'Diego M.', 'Dueño de Milo') : walker()) + '<div class="bubble ' + (
        role ? '' : 'mine') +
        '">¿Nos vemos en la entrada del parque?</div><div class="bubble ' + (
        role ? 'mine' : '') +
        '">¡Sí! Llevaré agua para Milo.</div>' +
        messages +
        button('Escribir mensaje', 'message'));
  }

  function community() {
    const approved = !$('social').hidden;
    return screen('Comunidad', 'La publicación necesita permiso del dueño.',
      card(person(0, 'Camila R.', approved ? 'Comunidad Patitas' : 'Borrador privado') + snapshot() +
        hint('La sonrisa de Milo después del paseo.') +
        tag(approved ? 'Foto autorizada' : 'Solo Camila y Diego')) +
        button(approved ? 'Reacciones y comentarios' : role ? 'Ver solicitud al dueño' : 'Revisar autorización', 'linkcomunidad'));
  }

  function report() {
    return screen('Reporte de Milo', 'Revisa la actividad y las fotos del paseo.',
      card(row('Duración', '30 min') + row('Distancia', '1,8 km') + row('Hidratación', '1 pausa') +
        row('Necesidades', 'Orinó · 1 vez') +
        hint('Tranquilo y curioso. Descansó a la sombra.'), 'mint') +
        snapshot(false) +
        hint(state.activities.map(safe).join(' · ')) +
        button('Abrir diario privado', 'linkdiario'));
  }
  const ui = {
    ...components,
    money,
    fee,
    prettyDate,
    schedule,
    walkers,
    walker,
    dog,
    booking,
    screen,
    timer,
    seconds,
    helpScreens,
    chat,
    community,
    report
  };
  chapters.forEach(group => group.push('Comunidad'));

  function phone(i, view) {
    const tabs = role ? [['home', 'Inicio', 0], ['agenda', 'Agenda', 1], ['chat', 'Chat', 14], ['person', 'Perfil', 9], ['help', 'Ayuda', 15]] : [['home', 'Inicio', 0], ['agenda', 'Paseos', 6], ['chat', 'Chat', 14], ['person', 'Perfil', 19], ['help', 'Ayuda', 15]];
    return `<div class="phone"><div class="phoneInner">
 <div class="statusbar">9:41<i></i><svg viewBox="0 0 44 14" fill="currentColor" aria-hidden="true"><path d="M0 12V9H3V12ZM5 12V6H8V12ZM10 12V3H13V12ZM15 12V1H18V12Z"/><rect x="23" y="2" width="18" height="10" fill="none" stroke="currentColor" rx="2"/><rect x="25" y="4" width="14" height="6" rx="1"/></svg></div>
 <div class="phoneTitle"><span>${icon('paw')} Patitas Outings</span><button data-act="bell" aria-label="Notificaciones">${icon('bell')}</button></div>
 <div class="phoneBody"><h3>${view.title}</h3>${view.body}</div>
 <div class="phoneTabs">${tabs.map(([symbol, label, n]) => `<button aria-current="${n === i}" data-act="go${n}">${icon(symbol)}${label}</button>`).join('')}</div></div></div>`;
  }

  function render() {
    const slides = role ? walkerScreens($, state, ui) : clientScreens($, state, ui);
    const page = Math.floor(index / 3);
    const first = mobile.matches ? index : page * 3;
    const count = mobile.matches ? 1 : 3;
    $('intro').textContent = role ? 'Organiza tus turnos, registra el paseo de Milo y revisa tus ingresos.' : 'Busca un paseador para Milo, gestiona tu reserva y consulta el diario del paseo.';
    document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.role) === role)));
    $('chapters').innerHTML = chapters[role].map((label, n) => '<button aria-pressed="' + (page === n) + '" data-act="go' + n * 3 + '">' + label +
        '</button>').join('');
    $('position').textContent = mobile.matches ? 'Pantalla ' + (index + 1) + ' / 21' : 'Etapa ' + (page + 1) + ' de 7 · ' + chapters[role][page];
    $('phones').innerHTML = slides.slice(first, first + count).map((s, n) => `<article>${phone(first + n, s)}<button data-act="zoom${first + n}">${s.title} <span>Ampliar ↗</span></button><p>${s.summary}</p></article>`).join('');
    $('dots').innerHTML = slides.filter((s, n) => n % count === 0).map((s, n) => '<button aria-label="Ir a ' + s.title + '" aria-current="' + (n * count === first) +
        '" data-act="go' +
        n * count +
        '"></button>').join('');
    if ($('viewer').open) {
      $('large').innerHTML = phone(index, slides[index]);
      $('viewTitle').textContent = index + 1 + ' / 21 · ' + slides[index].title;
    }
  }

  function visit(n, scroll = true) {
    index = (n + 21) % 21;
    render();
    if (scroll && !$('viewer').open) $('deck').scrollIntoView({
      block: 'start'
    });
  }

  function turn(direction) {
    const single = mobile.matches || $('viewer').open;
    visit(single ? index + direction : 3 * (Math.floor(index / 3) + direction));
  }
  document.querySelectorAll('[data-role]').forEach(b => b.onclick = () => {
    role = Number(b.dataset.role);
    visit(0, false);
    if (b.closest('.actions')) $('pasos').scrollIntoView();
  });
  mobile.addEventListener('change', render);
  for (const container of [$('phones'), $('large')]) {
    let touch;
    container.addEventListener('touchstart', event => {
      touch = event.touches.length === 1 ? event.touches[0] : null;
    }, {
      passive: true
    });
    container.addEventListener('touchend', event => {
      if (!touch) return;
      const dx = event.changedTouches[0].clientX - touch.clientX;
      const dy = event.changedTouches[0].clientY - touch.clientY;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) turn(dx < 0 ? 1 : -1);
      touch = null;
    });
  }
  document.addEventListener('keydown', e => {
    if ($('popup').open || !($('viewer').open || $('pasos').contains(document.activeElement))) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      turn(e.key === 'ArrowLeft' ? -1 : 1);
    }
  });

  function modal(title, content, submit = 'Entendido', callback = () => {}) {
    $('popTitle').textContent = title;
    $('fields').innerHTML = content;
    $('submitAction').textContent = submit;
    $('edit').onsubmit = e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.target));
      $('popup').close();
      callback(data);
    };
    if (!$('popup').open) $('popup').showModal();
  }
  const select = (title, name, list, value) => '<label>' + title + '<select name="' + name + '">' +
        list.map(v => '<option ' + (v === value ? 'selected' : '') + '>' + safe(v) + '</option>').join('') +
        '</select></label>';
  const notes = (label, text = '') => '<label>' + label + '<textarea required maxlength="350" rows="3" name="text">' +
        safe(text) +
        '</textarea></label>';

  function notify(text) {
    state.notice = text;
    modal('Patitas Outings', '<p>' + safe(text) + '</p>');
  }

  function adjust(action) {
    const proposal = action === 'propose';
    const draft = action === 'draft';
    const dates = ['2026-12-16', '2026-12-17', '2026-12-18', '2026-12-19'];
    modal(proposal ? 'Proponer nuevo turno' : 'Detalles del turno', select('Fecha', 'date', dates, state.date) + select('Hora de Lima', 'time', ['08:00', '10:00', '12:00', '15:00'], state.time) +
        select('Duración en minutos', 'duration', [30, 60], state.duration) +
        notes(proposal ? 'Motivo del cambio' : 'Indicaciones', proposal ? '' : state.notes) +
        hint('30 min · S/ 18  /  60 min · S/ 32'), 'Revisar', data => {
      const change = {
        date: data.date,
        time: data.time,
        duration: Number(data.duration),
        notes: proposal ? state.notes : data.text
      };
      modal('Confirmar detalles', '<p>' + prettyDate(data.date) + ' · ' + data.time + ' · ' + data.duration + ' min · ' +
        money(change.duration === 30 ? 18 : 32) +
        '</p>' +
        hint(safe(data.text)), proposal ? 'Enviar propuesta' : 'Confirmar', () => {
        if (proposal) {
          state.proposal = {
            ...change,
            motive: data.text
          };
          visit(4);
          notify('Propuesta enviada. El turno actual se mantiene hasta que Diego responda.');
        } else {
          Object.assign(state, change, {
            proposal: null
          });
          if (draft) {
            state.status = 'Pendiente';
            state.reason = '';
          }
          visit(draft ? 4 : 6);
        }
      });
    });
  }

  function openCase() {
    if (state.cases[role] && state.cases[role].stage !== 4) {
      visit(17);
      notify('Ya tienes un caso abierto en esta demostración. Puedes continuar el seguimiento.');
      return;
    }
    modal('Reportar un problema', select('Servicio', 'service', ['Milo · PO-1048', 'Milo · 12 dic', 'Cuenta o aplicación']) +
        select('Categoría', 'category', categories) +
        notes('Descripción') +
        '<label>Foto o evidencia opcional<input name="file" type="file" accept="image/*,.pdf"></label>' +
        hint('Demo local. Solo se mostrará el nombre del archivo. Usa datos de ejemplo.'), 'Registrar reclamo', data => {
      state.cases[role] = {
        service: data.service,
        category: data.category,
        description: data.text,
        file: data.file?.name || 'Sin adjunto',
        date: new Date().toLocaleDateString('es-PE'),
        stage: 0,
        id: role ? 'PO-R-082' : 'PO-R-081',
        history: [replies[0]]
      };
      visit(17);
      notify(state.cases[role].id + ' · ' + replies[0]);
    });
  }

  function moveCase(number, answer) {
    const record = state.cases[role];
    if (answer) record.history.push('Tú · ' + answer);
    record.stage = number;
    record.history.push(replies[number]);
    visit(17);
    notify(replies[number]);
  }

  function handle(action) {
    const record = state.cases[role];
    if (action.startsWith('go')) return visit(Number(action.slice(2)));
    if (action.startsWith('zoom')) {
      $('viewer').showModal();
      return visit(Number(action.slice(4)));
    }
    if (action.startsWith('link')) {
      $('viewer').close();
      $(action.slice(4)).scrollIntoView();
      return;
    }
    if (action.startsWith('walker')) {
      state.walker = Number(action.slice(6));
      return visit(2);
    }
    if (action.startsWith('period')) {
      state.period = Number(action.slice(6));
      render();
      return;
    }
    switch (action) {
      case 'forward':
        return turn(1);
      case 'back':
        return turn(-1);
      case 'dismiss':
        return $('popup').close();
      case 'close':
        return $('viewer').close();
      case 'reset':
        Object.assign(state, newState());
        return visit(0);
      case 'urgent':
        return modal('Emergencia · Simulación', '<p>Si hay riesgo para Milo, avisa de inmediato a ' + (
        role ? 'Diego, su dueño' : 'quien realiza el paseo') +
        '.</p>' +
        hint('El acceso a contactos es ilustrativo. Esta demo no realiza llamadas ni envía avisos reales.'), 'Abrir chat simulado', () => visit(14));
      case 'bell':
        return modal('Notificaciones', hint(safe(state.notice || 'Milo · ' + state.status)) + (
        record ? card(record.id + ' · ' + stages[record.stage]) : '') +
        hint(state.proposal ? 'Hay una propuesta de horario pendiente.' : ''), 'Ver centro de ayuda', () => visit(15));
      case 'filter':
        state.near = !state.near;
        break;
      case 'draft':
      case 'modify':
      case 'propose':
        return adjust(action);
      case 'review':
        {
          const p = state.proposal;
          return modal('Propuesta de horario', hint(prettyDate(p.date) + ' · ' + p.time + ' · ' + p.duration + ' min · ' +
        money(p.duration === 30 ? 18 : 32)) +
        safe(p.motive) +
        select('Respuesta', 'answer', ['Aceptar', 'Rechazar']), 'Responder', data => {
            if (data.answer === 'Aceptar') Object.assign(state, {
              date: p.date,
              time: p.time,
              duration: p.duration
            });
            state.proposal = null;
            visit(6);
          });
        }
      case 'book':
        state.status = 'Confirmado';
        state.reason = '';
        state.proposal = null;
        visit(5);
        return notify('Reserva confirmada · ' + schedule());
      case 'cancel':
        return modal('Cancelar reserva', hint(schedule() + ' · Devolución simulada de ' + money(state.status === 'Pendiente' ? 0 : fee())) +
        notes('Motivo de cancelación'), 'Confirmar cancelación', data => {
          state.reason = data.text;
          state.status = 'Cancelado';
          state.proposal = null;
          visit(role ? 4 : 6);
          notify('Cancelación registrada. El turno se liberó.');
        });
      case 'pay':
        return modal('Método de pago', select('Elige un método de ejemplo', 'method', ['Visa •• 0428', 'Yape', 'Mastercard •• 5091'], state.method), 'Guardar', data => {
          state.method = data.method;
          render();
        });
      case 'message':
        return modal('Escribe un mensaje', notes('Mensaje de ejemplo'), 'Enviar', data => {
          state.messages.push({
            role,
            text: data.text
          });
          render();
          document.querySelectorAll('.phoneBody').forEach(body => {
            if (body.querySelector('.bubble')) body.scrollTop = body.scrollHeight;
          });
        });
      case 'available':
        state.available = !state.available;
        break;
      case 'publish':
        state.published = !state.published;
        break;
      case 'accept':
        state.requested = 'Aceptada';
        visit(3);
        return notify('Solicitud aceptada para el 21 dic a las 09:00.');
      case 'reject':
        return modal('Rechazar solicitud', notes('Motivo'), 'Confirmar rechazo', data => {
          state.requested = 'Rechazada · ' + safe(data.text);
          render();
        });
      case 'pause':
        if (state.finished) return notify('El paseo terminó. Reinícialo en Finalizar.');
        state.elapsed = seconds();
        state.start = Date.now();
        state.running = !state.running;
        break;
      case 'activity':
        return modal('Registrar actividad', select('Actividad', 'type', ['Hidratación', 'Descanso', 'Necesidades', 'Fotografía']) +
        notes('Observaciones') +
        '<label>Foto de ejemplo<input name="photo" type="file" accept="image/*"></label>' +
        hint('Solo se conserva el nombre durante esta demo.'), 'Agregar al reporte', data => {
          state.activities.push(data.type + ' · ' + data.text + ' ' + (data.photo?.name || ''));
          render();
        });
      case 'finishWalk':
        state.finished = !state.finished;
        state.elapsed = state.finished ? 1800 : 0;
        state.start = Date.now();
        state.running = !state.finished;
        render();
        return notify(state.finished ? 'Reporte disponible para Diego en Durante el paseo.' : 'Paseo reiniciado.');
      case 'withdraw':
        return modal('Retiro de ejemplo', hint('S/ 108 a la cuenta •• 1284. Operación simulada.'), 'Confirmar', () => {
          state.withdrawn = true;
          render();
        });
      case 'case':
        return openCase();
      case 'history':
        return modal('Historial · ' + record.id, card(safe(record.category) + hint(safe(record.description)) + hint(safe(record.file))) +
        record.history.map(text => '<div class="history">' + safe(text) + '</div>').join(''));
      case 'advance':
        if (record.stage === 2) return modal('Responder al equipo', notes('Información adicional'), 'Enviar', data => moveCase(3, data.text));
        return moveCase(record.stage + 1);
      case 'reopen':
        return modal('Pedir otra revisión', notes('Motivo'), 'Solicitar revisión', data => moveCase(1, data.text));
    }
    render();
  }
  document.addEventListener('click', event => {
    const target = event.target.closest('[data-act]');
    if (target?.closest('.phone') && !mobile.matches && !$('viewer').open) {
      const action = target.dataset.act;
      if (action.startsWith('walker') || action.startsWith('go') && Math.floor(Number(action.slice(2)) / 3) === Math.floor(index / 3)) $('viewer').showModal();
    }
    if (target) handle(target.dataset.act);
  });
  setInterval(() => {
    document.querySelectorAll('[data-timer]').forEach(el => {
      el.textContent = formatTime(seconds());
    });
  }, 1000);
  for (const id of ['approve', 'simulate']) $(id).addEventListener('click', () => queueMicrotask(render));
  render();
}
