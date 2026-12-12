# 🐾 Patitas Outings

**Prototipo interactivo de una app móvil para coordinar paseos de perros en Lima, Perú.**

[Abrir la demo](https://pauloherreraog.github.io/patitas-outings/) · [Explorar ambos perfiles](https://pauloherreraog.github.io/patitas-outings/#pasos) · [Probar el seguimiento GPS](https://pauloherreraog.github.io/patitas-outings/#gps)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-193B30?style=flat-square&logo=github&logoColor=white)

## Cómo nació el proyecto

Fundé y gestioné un servicio de paseos de perros en Lima. De esa experiencia surgieron dos preguntas que guían el diseño de Patitas Outings. ¿Cómo pueden un dueño y un paseador coordinar un cambio de horario? ¿Cómo puede el dueño saber qué está haciendo su perro durante el paseo?

El prototipo permite explorar esas decisiones desde ambos lados. Diego es el dueño de Milo y Camila es su paseadora. Cada perfil tiene 21 pantallas, con **42 pantallas interactivas en total**.

La demo funciona en el navegador con datos ficticios. Las reservas, los mensajes y el recorrido GPS son simulaciones. Al recargar la página se restablecen los datos de ejemplo.

## Prueba un cambio de horario

1. En **Soy paseador**, entra en **Reservas → Gestionar turno → Proponer cambio**.
2. Elige una hora distinta, escribe el motivo y confirma la propuesta.
3. Cambia a **Tengo un perro** y abre **Gestionar → Mis reservas → Revisar propuesta**.
4. Acepta o rechaza el cambio. Vuelve a la agenda de Camila y comprueba qué horario quedó registrado.

## Funcionalidades por perfil

| Etapa | Cliente | Paseador |
| --- | --- | --- |
| Antes del paseo | Busca por cercanía y consulta reseñas e insignias. | Publica horarios y responde solicitudes. |
| Reserva | Modifica, cancela o responde a un cambio. | Revisa la agenda y propone otro turno. |
| Durante el paseo | Consulta la ruta y la última ubicación conocida. | Registra fotos, hidratación y descansos. |
| Al finalizar | Revisa el reporte y decide qué foto compartir. | Envía el diario privado y consulta su progreso. |
| Ayuda | Registra una incidencia y consulta su estado. | Responde consultas y solicita una nueva revisión. |

[Diario privado](https://pauloherreraog.github.io/patitas-outings/#diario) · [Comunidad y permisos](https://pauloherreraog.github.io/patitas-outings/#comunidad) · [Niveles y logros](https://pauloherreraog.github.io/patitas-outings/#niveles)

## Desarrollo y ejecución local

La página utiliza HTML, CSS y JavaScript y se publica con GitHub Pages. Para probarla en tu equipo, elige **Code → Download ZIP**, extrae todo el contenido y abre [index.html](./index.html) en el navegador. Conserva las carpetas assets y js junto al HTML. No necesitas instalar dependencias.

| Ruta | Qué contiene |
| --- | --- |
| [index.html](./index.html) | Estructura de la página y enlaces a estilos y scripts. |
| [assets/](./assets/) | Fotografías, paleta de colores y estilos de la página, la comunidad y el recorrido interactivo. |
| [js/main.js](./js/main.js) | Inicio de las interacciones de la demo. |
| [js/client.js](./js/client.js) y [js/walker.js](./js/walker.js) | Pantallas de Diego y Camila. |
| [js/tour.js](./js/tour.js) y [js/components.js](./js/components.js) | Navegación, estado compartido y elementos reutilizables. |
| [js/gps.js](./js/gps.js), [js/community.js](./js/community.js) y [js/progress.js](./js/progress.js) | Seguimiento simulado, permisos de fotos y progreso del paseador. |

## Calidad de software (QA)

Estos casos manuales permiten comprobar las reglas del prototipo. Recarga la página antes de cada caso para empezar con los mismos datos.

| Caso | Acción | Resultado esperado |
| --- | --- | --- |
| QA-01 · Reserva | Propón un cambio como Camila y recházalo como Diego. | Ambos perfiles conservan la hora original y la propuesta deja de estar pendiente. |
| QA-02 · GPS | Simula una pérdida de señal en el minuto 15 y avanza al 22. | El marcador permanece en la última posición conocida y el reporte indica las 10:15. |
| QA-03 · Privacidad | Autoriza una foto, comenta y retira la autorización. | La foto vuelve a la vista privada y desaparecen las interacciones de la comunidad. |
| QA-04 · Reclamos | Registra una incidencia, avanza hasta el cierre y solicita otra revisión. | El mismo caso vuelve a revisión y conserva el historial de respuestas. |

## Estado y próximos pasos

Organizo el desarrollo incremental en GitHub Projects mediante un tablero Kanban. Las tareas pasan por **Backlog → To do → In Progress → Testing → Done**.

- [x] Definir los perfiles, los flujos principales y la identidad visual.
- [x] Diseñar las interfaces y publicar la landing interactiva.
- [ ] Documentar historias de usuario y criterios de aceptación.
- [ ] Registrar resultados de QA por dispositivo y navegador.
- [ ] Validar la aplicación móvil en un dispositivo real y comprobar las reservas simultáneas de extremo a extremo.

Para la aplicación móvil se contemplan React Native, Node.js, una API REST, una base de datos relacional y servicios de geolocalización.

## Autor

**Paulo Herrera** · Fundador de Patitas Outings y estudiante de Ingeniería de Sistemas. Conceptualización y dirección del proyecto, con desarrollo asistido por inteligencia artificial.

© 2026 Paulo Herrera.
