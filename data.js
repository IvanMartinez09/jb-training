// Biblioteca de ejercicios JB Training
// Para agregar el video real: video: "videos/sentadilla.mp4"
window.MUSCLES = {
  pecho: "Pecho", espalda: "Espalda", hombro: "Hombro", biceps: "Bíceps", triceps: "Tríceps",
  core: "Core", cuadriceps: "Cuádriceps", gluteo: "Glúteo", femoral: "Femoral", pantorrilla: "Pantorrilla"
};

window.EXERCISES = [
  {
    id: "sentadilla", name: "Sentadilla con barra", muscle: "cuadriceps", secondary: ["gluteo", "core"],
    equip: "Barra", level: "Intermedio", place: "Gym", sets: 4, reps: "8-10", rest: 90, dur: 48, free: true,
    video: "videos/sentadilla.mp4", poster: "img/sentadilla-poster.jpg", thumb: "img/sentadilla-thumb.jpg",
    steps: [
      "Barra en la espalda alta, encima de los trapecios. Agarre más abierto que los hombros y codos hacia abajo.",
      "Postura: pies al ancho de los hombros.",
      "La bajada: inhala, aprieta el abdomen y lleva la cadera atrás y abajo. Las rodillas siguen la dirección de las puntas.",
      "Pecho arriba y espalda recta, hasta que los muslos queden paralelos al piso.",
      "La subida: exhala y empuja con todo el pie."
    ],
    errors: [
      { bad: "Rodillas que se van hacia adentro", fix: "Las rodillas siguen la dirección de las puntas de los pies." },
      { bad: "Pecho que se cae al bajar", fix: "Mantén el pecho arriba y la espalda recta todo el recorrido." },
      { bad: "Empujar solo con la punta", fix: "Empuja el piso con todo el pie para subir." }
    ],
    tip: "Baja controlado y aprieta el abdomen antes de cada repetición. La técnica primero, el peso después.",
    variants: ["prensa", "zancadas"]
  },
  {
    id: "hiperextension", name: "Hiperextensión para glúteo", muscle: "gluteo", secondary: ["femoral"],
    equip: "Máquina", level: "Principiante", place: "Gym", sets: 3, reps: "12-15", rest: 60, dur: 49,
    video: "videos/hiperextension.mp4", poster: "img/hiperextension-poster.jpg", thumb: "img/hiperextension-thumb.jpg",
    steps: [
      "Ajusta el cojín justo debajo de tu cadera, con los pies firmes y los tobillos bajo los rodillos.",
      "Posición inicial: brazos cruzados sobre el pecho y puntas de los pies ligeramente hacia afuera.",
      "Baja despacio: redondea la espalda, mete la barbilla y siente el estiramiento.",
      "Sube con los glúteos empujando la cadera contra el cojín.",
      "Arriba en línea recta: sostén 1 segundo y exhala."
    ],
    errors: [
      { bad: "Jalar con la espalda baja", fix: "Empuja la cadera contra el cojín y deja que el glúteo haga el trabajo." },
      { bad: "Arquear la espalda arriba", fix: "Detente cuando tu cuerpo quede en línea recta." },
      { bad: "Cojín mal ajustado", fix: "Va justo debajo de la cadera para que puedas doblarte libremente." }
    ],
    tip: "Las puntas hacia afuera y la espalda redondeada activan más el glúteo.",
    variants: ["hip-thrust", "peso-muerto-rumano"]
  },
  {
    id: "hip-thrust", name: "Hip thrust con barra", muscle: "gluteo", secondary: ["femoral"],
    equip: "Barra", level: "Principiante", place: "Gym", sets: 4, reps: "10-12", rest: 75, dur: 47,
    steps: [
      "Apoya la parte baja de los omóplatos en una banca.",
      "Barra sobre la cadera con protector, pies firmes al ancho de cadera.",
      "Empuja con los talones hasta que tu torso quede paralelo al piso.",
      "Aprieta glúteo un segundo arriba y baja sin perder la tensión."
    ],
    errors: [
      { bad: "Arquear la espalda baja al subir", fix: "Mete la pelvis y mantén la barbilla hacia el pecho." },
      { bad: "Pies muy lejos o muy cerca", fix: "Arriba, tus rodillas deben quedar en 90°." }
    ],
    tip: "Si sientes más el femoral, acerca los pies a la banca.",
    variants: ["peso-muerto-rumano", "zancadas"]
  },
  {
    id: "peso-muerto-rumano", name: "Peso muerto rumano", muscle: "femoral", secondary: ["gluteo", "espalda"],
    equip: "Mancuerna", level: "Intermedio", place: "Gym", sets: 3, reps: "10-12", rest: 90, dur: 55,
    steps: [
      "De pie, mancuernas al frente de los muslos, rodillas ligeramente flexionadas.",
      "Lleva la cadera hacia atrás como si cerraras una puerta con los glúteos.",
      "Baja las mancuernas pegadas a las piernas hasta sentir estiramiento en femoral.",
      "Regresa empujando la cadera al frente, sin hiperextender la espalda."
    ],
    errors: [
      { bad: "Redondear la espalda", fix: "Pecho abierto y espalda neutra todo el recorrido." },
      { bad: "Convertirlo en sentadilla", fix: "Las rodillas casi no se mueven: el movimiento es de cadera." }
    ],
    tip: "Baja hasta donde tu espalda siga recta, no hasta el piso.",
    variants: ["hip-thrust", "sentadilla"]
  },
  {
    id: "zancadas", name: "Zancadas caminando", muscle: "cuadriceps", secondary: ["gluteo"],
    equip: "Mancuerna", level: "Principiante", place: "Casa", sets: 3, reps: "12 por pierna", rest: 60, dur: 44,
    steps: [
      "Mancuernas a los lados, torso erguido.",
      "Da un paso largo al frente y baja hasta que la rodilla de atrás casi toque el piso.",
      "Empuja con el talón de adelante para pasar al siguiente paso.",
      "Alterna piernas manteniendo el abdomen firme."
    ],
    errors: [
      { bad: "Paso demasiado corto", fix: "Busca que ambas rodillas queden cerca de 90° abajo." },
      { bad: "Torso inclinado al frente", fix: "Mira al frente y mantén el pecho arriba." }
    ],
    tip: "Sin mancuernas también funciona: ideal para entrenar en casa.",
    variants: ["sentadilla", "prensa"]
  },
  {
    id: "prensa", name: "Prensa de pierna", muscle: "cuadriceps", secondary: ["gluteo"],
    equip: "Máquina", level: "Principiante", place: "Gym", sets: 4, reps: "10-12", rest: 90, dur: 42,
    steps: [
      "Espalda y cadera completamente apoyadas en el respaldo.",
      "Pies al centro de la plataforma, al ancho de hombros.",
      "Baja controlado hasta que las rodillas lleguen cerca de 90°.",
      "Empuja sin bloquear por completo las rodillas arriba."
    ],
    errors: [
      { bad: "Despegar la cadera del asiento", fix: "Reduce el recorrido hasta donde tu cadera se mantenga apoyada." },
      { bad: "Bloquear rodillas arriba", fix: "Deja una ligera flexión para mantener la tensión." }
    ],
    tip: "Pies más arriba = más glúteo. Pies más abajo = más cuádriceps.",
    variants: ["sentadilla", "zancadas"]
  },
  {
    id: "elevacion-talones", name: "Elevación de talones", muscle: "pantorrilla", secondary: [],
    equip: "Máquina", level: "Principiante", place: "Gym", sets: 4, reps: "12-15", rest: 45, dur: 38,
    steps: [
      "Coloca la punta de los pies en el borde del escalón o plataforma.",
      "Deja bajar los talones hasta sentir estiramiento.",
      "Sube lo más alto posible sobre las puntas.",
      "Sostén un segundo arriba y baja lento."
    ],
    errors: [
      { bad: "Rebotar abajo", fix: "Pausa de un segundo en el estiramiento." },
      { bad: "Recorrido corto", fix: "Usa todo el rango aunque tengas que bajar el peso." }
    ],
    tip: "La pantorrilla responde a recorrido completo y pausas.",
    variants: ["sentadilla"]
  },
  {
    id: "press-banca", name: "Press de banca plano", muscle: "pecho", secondary: ["triceps", "hombro"],
    equip: "Barra", level: "Intermedio", place: "Gym", sets: 4, reps: "8-10", rest: 120, dur: 56,
    steps: [
      "Acuéstate con los ojos bajo la barra y pies firmes en el piso.",
      "Junta los omóplatos y saca el pecho.",
      "Baja la barra a la parte media del pecho con los codos a unos 45°.",
      "Empuja hacia arriba y ligeramente hacia atrás, sin despegar la espalda alta."
    ],
    errors: [
      { bad: "Codos abiertos a 90°", fix: "Acércalos un poco al cuerpo para cuidar el hombro." },
      { bad: "Rebotar la barra en el pecho", fix: "Toca suave y sube con control." }
    ],
    tip: "Pide a alguien que te asista cuando busques tu máximo.",
    variants: ["press-inclinado", "lagartijas"]
  },
  {
    id: "press-inclinado", name: "Press inclinado con mancuernas", muscle: "pecho", secondary: ["hombro", "triceps"],
    equip: "Mancuerna", level: "Intermedio", place: "Gym", sets: 3, reps: "10-12", rest: 90, dur: 49,
    steps: [
      "Banca entre 30° y 45°, mancuernas a la altura del pecho.",
      "Omóplatos juntos y pies firmes.",
      "Empuja las mancuernas hacia arriba, juntándolas ligeramente.",
      "Baja lento hasta sentir estiramiento en el pecho."
    ],
    errors: [
      { bad: "Banca demasiado inclinada", fix: "Arriba de 45° trabaja más el hombro que el pecho." },
      { bad: "Chocar las mancuernas", fix: "Acércalas sin golpearlas para no perder tensión." }
    ],
    tip: "Enfócate en la parte alta del pecho: piensa en llevar los codos hacia adentro.",
    variants: ["press-banca", "lagartijas"]
  },
  {
    id: "lagartijas", name: "Lagartijas", muscle: "pecho", secondary: ["triceps", "core"],
    equip: "Peso corporal", level: "Principiante", place: "Casa", sets: 3, reps: "Al fallo técnico", rest: 60, dur: 40,
    steps: [
      "Manos un poco más abiertas que los hombros.",
      "Cuerpo en línea recta de cabeza a talones.",
      "Baja el pecho hasta casi tocar el piso.",
      "Empuja el piso y regresa sin dejar caer la cadera."
    ],
    errors: [
      { bad: "Cadera caída", fix: "Aprieta abdomen y glúteo durante toda la serie." },
      { bad: "Recorrido a medias", fix: "Mejor menos repeticiones completas que muchas cortas." }
    ],
    tip: "Si aún no puedes, empieza apoyando las rodillas.",
    variants: ["press-banca", "plancha"]
  },
  {
    id: "jalon-pecho", name: "Jalón al pecho", muscle: "espalda", secondary: ["biceps"],
    equip: "Polea", level: "Principiante", place: "Gym", sets: 4, reps: "10-12", rest: 75, dur: 46,
    steps: [
      "Agarre un poco más abierto que los hombros, muslos fijos bajo el soporte.",
      "Inclina ligeramente el torso hacia atrás y saca el pecho.",
      "Jala la barra hacia la parte alta del pecho llevando los codos hacia abajo.",
      "Sube controlado hasta estirar los brazos por completo."
    ],
    errors: [
      { bad: "Jalar con los brazos", fix: "Piensa en llevar los codos a tus bolsillos." },
      { bad: "Balancear el cuerpo", fix: "Baja el peso y mantén el torso estable." }
    ],
    tip: "Siente cómo se juntan los omóplatos al final de cada repetición.",
    variants: ["remo-mancuerna"]
  },
  {
    id: "remo-mancuerna", name: "Remo con mancuerna", muscle: "espalda", secondary: ["biceps"],
    equip: "Mancuerna", level: "Principiante", place: "Casa", sets: 3, reps: "10-12 por lado", rest: 60, dur: 45,
    steps: [
      "Apoya rodilla y mano del mismo lado en la banca, espalda paralela al piso.",
      "La mancuerna cuelga con el brazo estirado.",
      "Jala llevando el codo hacia tu cadera.",
      "Baja lento hasta estirar el brazo."
    ],
    errors: [
      { bad: "Girar el torso para subir", fix: "Mantén los hombros alineados con el piso." },
      { bad: "Jalar hacia el pecho", fix: "La dirección es hacia la cadera, no hacia arriba." }
    ],
    tip: "Pausa arriba y aprieta la espalda antes de bajar.",
    variants: ["jalon-pecho"]
  },
  {
    id: "press-militar", name: "Press militar con mancuernas", muscle: "hombro", secondary: ["triceps"],
    equip: "Mancuerna", level: "Intermedio", place: "Gym", sets: 3, reps: "8-10", rest: 90, dur: 43,
    steps: [
      "Sentado con respaldo, mancuernas a la altura de las orejas.",
      "Abdomen firme y espalda apoyada.",
      "Empuja hacia arriba hasta casi estirar los brazos.",
      "Baja controlado a la posición inicial."
    ],
    errors: [
      { bad: "Arquear la espalda", fix: "Pega la espalda baja al respaldo y aprieta el abdomen." },
      { bad: "Bajar muy poco", fix: "Lleva las mancuernas al menos a la altura de las orejas." }
    ],
    tip: "Exhala al empujar, inhala al bajar.",
    variants: ["elevaciones-laterales"]
  },
  {
    id: "elevaciones-laterales", name: "Elevaciones laterales", muscle: "hombro", secondary: [],
    equip: "Mancuerna", level: "Principiante", place: "Casa", sets: 4, reps: "12-15", rest: 45, dur: 39,
    steps: [
      "De pie, mancuernas a los lados y ligera flexión de codos.",
      "Sube los brazos hacia los lados hasta la altura de los hombros.",
      "Lidera el movimiento con los codos, no con las manos.",
      "Baja lento, sin dejar caer el peso."
    ],
    errors: [
      { bad: "Usar impulso", fix: "Baja el peso: este ejercicio se hace ligero y controlado." },
      { bad: "Subir los hombros a las orejas", fix: "Mantén los hombros abajo y lejos de las orejas." }
    ],
    tip: "Con poco peso y buena técnica vas a sentirlo mucho más.",
    variants: ["press-militar"]
  },
  {
    id: "curl-biceps", name: "Curl de bíceps alterno", muscle: "biceps", secondary: [],
    equip: "Mancuerna", level: "Principiante", place: "Casa", sets: 3, reps: "10-12 por brazo", rest: 60, dur: 37,
    steps: [
      "De pie, mancuernas a los lados con las palmas hacia el cuerpo.",
      "Sube una mancuerna girando la palma hacia arriba.",
      "Mantén el codo pegado al costado.",
      "Baja lento y alterna de brazo."
    ],
    errors: [
      { bad: "Balancear el cuerpo", fix: "Si necesitas impulso, el peso es demasiado." },
      { bad: "Codo que se va al frente", fix: "El codo se queda fijo: solo se mueve el antebrazo." }
    ],
    tip: "La bajada lenta es la mitad del trabajo.",
    variants: ["remo-mancuerna"]
  },
  {
    id: "extension-triceps", name: "Extensión de tríceps en polea", muscle: "triceps", secondary: [],
    equip: "Polea", level: "Principiante", place: "Gym", sets: 3, reps: "12-15", rest: 60, dur: 36,
    steps: [
      "Toma la cuerda o barra con los codos pegados al cuerpo.",
      "Ligera inclinación del torso hacia adelante.",
      "Extiende los brazos hacia abajo por completo.",
      "Regresa lento hasta que los antebrazos queden paralelos al piso."
    ],
    errors: [
      { bad: "Mover los codos", fix: "Imagina que tus codos están pegados a tus costillas." },
      { bad: "Empujar con el cuerpo", fix: "Torso quieto: solo trabajan los brazos." }
    ],
    tip: "Con cuerda, separa las manos al final para apretar más.",
    variants: ["lagartijas"]
  },
  {
    id: "plancha", name: "Plancha", muscle: "core", secondary: ["hombro"],
    equip: "Peso corporal", level: "Principiante", place: "Casa", sets: 3, reps: "30-45 seg", rest: 45, dur: 35,
    steps: [
      "Antebrazos en el piso, codos bajo los hombros.",
      "Cuerpo en línea recta de cabeza a talones.",
      "Aprieta abdomen y glúteo.",
      "Respira de forma normal y sostén el tiempo indicado."
    ],
    errors: [
      { bad: "Cadera muy alta o muy baja", fix: "Busca una línea recta; pide que alguien te revise." },
      { bad: "Aguantar la respiración", fix: "Respira corto y constante sin soltar el abdomen." }
    ],
    tip: "Mejor 30 segundos perfectos que un minuto mal hecho.",
    variants: ["lagartijas"]
  }
];

// Rutina de ejemplo que se crea la primera vez que el paciente entra
window.SAMPLE_ROUTINE = {
  name: "Pierna y glúteo",
  items: ["sentadilla", "hiperextension", "hip-thrust", "peso-muerto-rumano", "elevacion-talones"]
};

window.TIPS = [
  "Calienta 5 minutos antes de empezar y haz 1 o 2 series ligeras del primer ejercicio.",
  "La técnica primero, el peso después. Si se rompe la forma, baja el peso.",
  "Respeta tus descansos: son parte del entrenamiento.",
  "Toma agua durante toda tu sesión, no solo al final.",
  "Si un ejercicio te molesta en las articulaciones, escríbeme y lo ajustamos.",
  "Dormir bien es tan importante como entrenar bien.",
  "Anota cuánto peso usas para que cada semana puedas mejorar un poco."
];
