// script.js
const storyData = [
  [
    { imagen: "imgs/Titan de ataque.jpg", historia: "El Titán de Ataque avanza con determinación, guiado por recuerdos futuros, buscando el punto más vulnerable en la legión de titanes colosales. No se detendrá, por más que traten de convencerlo, pero tampoco le impedirá resistirse a ningún eldiano", resistencia: 100, nombre: "Titan de ataque" },
    { imagen: "imgs/Titan mandibula.png", historia: "El Titán Mandíbula se lanza a la velocidad del rayo, sus garras afiladas y mandíbulas devastadoras listas para desgarrar las extremidades del Fundador. Cada salto es un borrón, buscando una apertura para su ataque decisivo", resistencia: 50, nombre: "Titan mandibula"},
    { imagen: "imgs/Titan carguero.jpg", historia: "El Titán Carguero transporta suministros esenciales y aliados a través del caos, su resistencia y velocidad sostenida son clave para evacuar y apoyar ataques estratégicos. Su capacidad de operar incansablemente es vital", resistencia: 25, nombre: "Titan carguero"}
  ],
  [
    { imagen: "imgs/Titan bestia.jpeg", historia: "El Titán Bestia, bajo el control de Eren, lanza una lluvia incesante de rocas gigantescas sobre los titanes y eldianos de la Alianza. Su puntería devastadora y fuerza bruta buscan aplastar cualquier resistencia, defendiendo el avance del Retumbar", resistencia: 60, nombre: "Titan bestia"},
    { imagen: "imgs/Titan colosal.jpg", historia: "El Titán Colosal espera hasta estar en un campo despejado, para transformarse y causar una explosión, abriendo los cielos con sus prominentes ondas de vapor, y hacer explotar los huesos del Fundador, con la esperanza de encontrar su núcleo y acabar con la batalla", resistencia: 70, nombre: "Titan colosal"},
    { imagen: "imgs/Titan hembra.webp", historia: "La Titán Hembra, con su agilidad y capacidad de endurecimiento selectivo, carga contra los colosales, usando golpes rápidos y precisos. Su grito de invocación de titanes menores distrae y desvía la atención del Fundador", resistencia: 80, nombre: "Titan hembra"}
  ],
  [
    { imagen: "imgs/Ttan Fundador.jpg", historia: "El Titán Fundador (libre de Ymir) canaliza su voluntad para manipular los colosales cercanos, intentando revertir la orden del Retumbar o sembrar la confusión entre las hordas, un último recurso de control mental", resistencia: 85, nombre: "Titan Fundador"},
    { imagen: "imgs/Titan acorazado.png", historia: "El Titán Acorazado, un muro de carne y hueso, resiste los embates de los colosales, abriendo paso para sus aliados. Su armadura impenetrable es un escudo inquebrantable contra la devastación del Retumbar", resistencia: 90, nombre: "Titan acorazado"},
    { imagen: "imgs/Titan martillo.jpg", historia: "El Titán Martillo de Guerra, oculto y protegido, convoca armas de endurecimiento masivo desde el suelo, creando trampas y picos gigantes para empalar a los colosales. Su versatilidad y creatividad son claves en el campo de batalla", resistencia: 95, nombre: "Titan martillo"}
  ]
];

function rollDice() {
  const face1 = document.getElementById("face1").querySelector('img');
  const face2 = document.getElementById("face2").querySelector('img');
  const face3 = document.getElementById("face3").querySelector('img');
  const storyGenerada = document.getElementById("storyGenerada");

  const randomStory1 = storyData[0][Math.floor(Math.random() * 3)];
  const randomStory2 = storyData[1][Math.floor(Math.random() * 3)];
  const randomStory3 = storyData[2][Math.floor(Math.random() * 3)];

  face1.src = randomStory1.imagen;
  face2.src = randomStory2.imagen;
  face3.src = randomStory3.imagen;

  const fullStory = `${randomStory1.historia}. ${randomStory2.historia}. ${randomStory3.historia}.`;

  let ganador = randomStory1; 
  if(randomStory2.resistencia >= ganador.resistencia) 
  {
    ganador = randomStory2; 
  }
  if(randomStory3.resistencia  >= ganador.resistencia)
  {
    ganador = randomStory3; 
  }

  storyGenerada.innerHTML = `${fullStory}<br><strong>El sobreviviente fue: ${ganador.nombre}.</strong>`;
}
