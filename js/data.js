/* =========================================================
   DATOS DE LA PESCADERÍA
   ---------------------------------------------------------
   Este es el único archivo que hace falta tocar para cambiar
   productos, recetas y locales.

   Producto:
     nombre      → nombre que se muestra
     categoria   → debe coincidir con una de CATEGORIAS
     descripcion → frase corta debajo del nombre
     emoji       → ilustración provisoria mientras no haya foto
     imagen      → ruta a la foto (ej: "assets/productos/merluza.jpg").
                   Si se deja vacío, se muestra el emoji.
     coccion     → formas de cocinarlo (etiquetas)
     receta      → una de las RECETAS de abajo (varias se comparten)
     precio      → OPCIONAL. Si se agrega (número, ej: 8900) y una
                   "unidad" ("kg", "paquete"...), se muestra en la lista.
   ========================================================= */

const CATEGORIAS = ["Pescados de mar", "Pescados de río", "Mariscos", "Empanados"];

/* ---------------------------------------------------------
   RECETAS (algunas se comparten entre productos parecidos)
   --------------------------------------------------------- */
const RECETAS = {
  romana: {
    titulo: "Filet a la romana",
    tiempo: "20 min",
    pasos: [
      "Cortá los filets en porciones y salpimentá.",
      "Pasalos por harina y luego por huevo batido con perejil picado.",
      "Freí en aceite bien caliente 2 o 3 minutos por lado, hasta dorar.",
      "Escurrí sobre papel y serví con limón y ensalada fresca."
    ],
    tip: "Para que quede más crocante, agregá una cucharada de soda al huevo."
  },
  manteca: {
    titulo: "A la manteca con limón",
    tiempo: "15 min",
    pasos: [
      "Salpimentá los filets y pasalos apenas por harina.",
      "Dorá en manteca a fuego medio 2 minutos por lado y retiralos.",
      "En la misma sartén derretí más manteca hasta que tome color avellana.",
      "Agregá jugo de limón, alcaparras y perejil, y bañá el pescado."
    ]
  },
  atun: {
    titulo: "Atún sellado",
    tiempo: "10 min",
    pasos: [
      "Secá bien el atún, salpimentá y untalo con un poco de aceite.",
      "Calentá una sartén o plancha hasta que esté muy caliente.",
      "Sellá 1 o 2 minutos por lado, dejando el centro rosado.",
      "Dejá reposar 2 minutos, cortá en láminas y serví con limón, salsa de soja y semillas de sésamo."
    ],
    tip: "Si se cocina de más se seca: el secreto es fuego fuerte y poco tiempo."
  },
  salmon: {
    titulo: "A la plancha con manteca de limón",
    tiempo: "15 min",
    pasos: [
      "Secá bien el pescado y salá solo del lado de la piel.",
      "Cociná con la piel hacia abajo en sartén caliente 4 minutos, sin moverlo.",
      "Dalo vuelta y agregá manteca, ajo y ralladura de limón.",
      "Bañalo con la manteca 1 o 2 minutos y retiralo jugoso por dentro."
    ],
    tip: "Sacalo de la heladera 10 minutos antes para que se cocine parejo."
  },
  papillote: {
    titulo: "En papillote",
    tiempo: "25 min",
    pasos: [
      "Precalentá el horno a 200 °C.",
      "Poné el pescado sobre papel aluminio con rodajas de limón y cebolla, una nuez de manteca, sal, pimienta y perejil.",
      "Cerrá bien el paquete para que no se escape el vapor.",
      "Horneá 15 a 20 minutos y abrilo recién en la mesa."
    ]
  },
  horno: {
    titulo: "Al horno con papas",
    tiempo: "40 min",
    pasos: [
      "Hacé una cama de papas en rodajas finas con aceite y sal, y horneá 15 minutos.",
      "Encima poné el pescado con rodajas de tomate, cebolla y aceitunas.",
      "Rociá con aceite de oliva, orégano y un chorrito de vino blanco.",
      "Horneá 15 a 18 minutos a 200 °C, hasta que el pescado se separe en láminas."
    ]
  },
  cazuela: {
    titulo: "Cazuela de congrio",
    tiempo: "35 min",
    pasos: [
      "Rehogá cebolla, ajo y morrón picados en aceite.",
      "Sumá tomate picado, pimentón y un chorrito de vino blanco; cociná 10 minutos.",
      "Agregá papas en cubos y caldo hasta cubrir, y herví 10 minutos.",
      "Incorporá el congrio en trozos y cociná 8 a 10 minutos sin revolver mucho. Terminá con perejil."
    ]
  },
  ajilloCachetes: {
    titulo: "Cachetes al ajillo",
    tiempo: "15 min",
    pasos: [
      "Secá los cachetes y salalos.",
      "En una sartén con aceite de oliva dorá ajo laminado y un poco de ají molido.",
      "Sumá los cachetes y cociná 2 o 3 minutos por lado.",
      "Agregá un chorrito de vino blanco y perejil picado. Serví con pan para mojar."
    ]
  },
  cornalitos: {
    titulo: "Cornalitos fritos",
    tiempo: "15 min",
    pasos: [
      "Lavalos y secalos muy bien con papel.",
      "Pasalos por harina con sal y sacudí el exceso.",
      "Freí en tandas en aceite bien caliente 2 o 3 minutos, hasta que estén crocantes.",
      "Escurrí y serví enseguida con sal y limón."
    ]
  },
  ajillo: {
    titulo: "Al ajillo",
    tiempo: "10 min",
    pasos: [
      "Si están crudos con cáscara, pelalos y secalos bien.",
      "En una cazuela calentá abundante aceite de oliva con ajo laminado y ají molido.",
      "Cuando el ajo empiece a dorar, sumalos y cociná 1 o 2 minutos por lado.",
      "Terminá con perejil fresco y serví con pan para mojar."
    ],
    tip: "Apenas cambian de color están listos; si se pasan, quedan gomosos."
  },
  pasta: {
    titulo: "Spaghetti con frutos de mar",
    tiempo: "25 min",
    pasos: [
      "Poné a hervir la pasta en abundante agua con sal.",
      "En una sartén grande dorá ajo y ají molido en aceite de oliva y sumá los mariscos; si tienen valva, tapá hasta que se abran.",
      "Agregá un chorrito de vino blanco y unos tomates cherry, y dejá reducir 2 minutos.",
      "Mezclá con la pasta al dente, perejil picado y un hilo de aceite de oliva."
    ],
    tip: "Las almejas y berberechos con valva conviene dejarlos 30 minutos en agua con sal para que suelten la arena."
  },
  gratinado: {
    titulo: "Gratinados",
    tiempo: "15 min",
    pasos: [
      "Precalentá el horno o el grill bien fuerte.",
      "Acomodá las piezas en media valva sobre una placa.",
      "Cubrí cada una con una mezcla de manteca, ajo, perejil, pan rallado y queso rallado.",
      "Gratiná 5 a 8 minutos, hasta que estén doradas."
    ]
  },
  vieira: {
    titulo: "Vieiras selladas",
    tiempo: "10 min",
    pasos: [
      "Secá muy bien los callos con papel y salalos.",
      "Calentá una sartén con un poco de manteca hasta que esté bien caliente.",
      "Sellá 1 o 2 minutos por lado sin moverlos, hasta que tomen color dorado.",
      "Terminá con limón y perejil. Quedan muy bien sobre puré o risotto."
    ]
  },
  pulpo: {
    titulo: "Pulpo a la gallega",
    tiempo: "50 min",
    pasos: [
      "\"Asustá\" el pulpo: sumergilo 3 veces en agua hirviendo antes de dejarlo dentro.",
      "Cociná unos 40 minutos (según el tamaño) hasta que un pincho entre sin resistencia.",
      "En la misma agua hervé papas en rodajas gruesas.",
      "Cortá el pulpo en rodajas sobre las papas, con sal gruesa, pimentón y buen aceite de oliva."
    ],
    tip: "Congelarlo antes de cocinarlo ayuda a que quede más tierno."
  },
  rabas: {
    titulo: "Rabas crocantes",
    tiempo: "20 min",
    pasos: [
      "Secá muy bien los aros.",
      "Pasalos por una mezcla de harina y un poco de fécula de maíz con sal.",
      "Freí en tandas en aceite a 180 °C durante 1 o 2 minutos.",
      "Escurrí y serví con limón y alioli."
    ]
  },
  kanikama: {
    titulo: "Ensalada de kani-kama",
    tiempo: "10 min",
    pasos: [
      "Cortá o desmenuzá las barritas de kani-kama.",
      "Mezclalas con palta en cubos, choclo y hojas verdes.",
      "Condimentá con mayonesa, jugo de limón y una pizca de sal.",
      "Serví bien frío. También sirve para rellenar sushi o tartas."
    ]
  },
  aleta: {
    titulo: "A la manteca negra",
    tiempo: "25 min",
    pasos: [
      "Hervila 10 minutos en agua con sal y un chorrito de vinagre.",
      "Escurrila y retirá la piel con cuidado.",
      "En una sartén derretí manteca hasta que tome color oscuro, sin quemarla.",
      "Agregá alcaparras y un chorrito de limón, y bañá la aleta. Serví con papas al vapor."
    ]
  },
  parrilla: {
    titulo: "A la parrilla",
    tiempo: "30 min",
    pasos: [
      "Condimentá con sal a gusto.",
      "Asalo a la parrilla a fuego indirecto durante 30 minutos del lado de la escama.",
      "Serví apenas sale de la parrilla."
    ]
  },
  chupin: {
    titulo: "Chupín de surubí",
    tiempo: "45 min",
    pasos: [
      "Cortá el surubí en trozos medianos, salpimentalos y pasalos apenas por harina.",
      "En una olla rehogá cebolla, morrón y ajo picados en aceite.",
      "Sumá tomate triturado, pimentón, laurel y un vaso de caldo, y cociná 10 minutos.",
      "Agregá papas en rodajas, y cuando estén casi tiernas incorporá el surubí.",
      "Cociná tapado 10 a 15 minutos sin revolver, para que el pescado no se desarme. Terminá con perejil."
    ],
    tip: "Es un clásico del Litoral: queda mejor si lo servís con pan casero."
  },
  milanesaPati: {
    titulo: "Milanesas de patí",
    tiempo: "30 min",
    pasos: [
      "Cortá el patí en filetes finos y salpimentalos.",
      "Pasalos por huevo batido con ajo y perejil, y después por pan rallado, apretando bien.",
      "Freílos en aceite caliente 3 minutos por lado, o horneá 20 minutos a 200 °C dándolos vuelta a la mitad.",
      "Serví con limón y puré o ensalada."
    ]
  },
  empanado: {
    titulo: "Listo en 15 minutos",
    tiempo: "15 min",
    descripcion: "Colocalo en el horno durante 15 minutos y está listo."
  }
};

const PRODUCTOS = [
  // ------------------- PESCADOS DE MAR -------------------
  { nombre: "Filet de merluza", imagen: "assets/productos/merluza.jpg?v=5", categoria: "Pescados de mar", emoji: "🐟", descripcion: "Carne blanca, suave y sin espinas. El clásico de todas las mesas.", coccion: ["A la romana", "Al horno", "A la plancha"], receta: RECETAS.romana },
  { nombre: "Filet de atún", imagen: "assets/productos/atun-filet.jpg?v=5", categoria: "Pescados de mar", emoji: "🐟", descripcion: "Carne roja, firme y sabrosa, ideal para la plancha.", coccion: ["Sellado", "Plancha"], receta: RECETAS.atun },
  { nombre: "Filet de gallo", imagen: "assets/productos/gallo.jpg?v=5", categoria: "Pescados de mar", emoji: "🐠", descripcion: "Pescado plano de carne fina y delicada.", coccion: ["A la manteca", "Al horno"], receta: RECETAS.manteca },
  { nombre: "Filet de pejerrey", imagen: "assets/productos/pejerrey.jpg?v=5", categoria: "Pescados de mar", emoji: "🐟", descripcion: "Sabor suave y bien nuestro. Un clásico para freír.", coccion: ["A la romana", "Frito", "Escabeche"], receta: RECETAS.romana },
  { nombre: "Lomo de atún", imagen: "assets/productos/atun-lomo.jpg", credito: "Ratki · CC BY-SA 4.0 · Wikimedia Commons", categoria: "Pescados de mar", emoji: "🍣", descripcion: "El corte más tierno del atún, para sellar o comer crudo.", coccion: ["Sellado", "Tataki", "Crudo"], receta: RECETAS.atun },
  { nombre: "Pollo de mar", imagen: "assets/productos/pollo-de-mar.jpg?v=5", categoria: "Pescados de mar", emoji: "🐟", descripcion: "Carne blanca y firme que no se desarma al cocinarla.", coccion: ["Al horno", "Parrilla", "Cazuela"], receta: RECETAS.horno },
  { nombre: "Salmón blanco", imagen: "assets/productos/salmon-blanco.jpg", credito: "Fernando Mistrorigo de Almeida · CC BY 3.0 · Wikimedia Commons", categoria: "Pescados de mar", emoji: "🐟", descripcion: "Carne blanca, jugosa y de sabor suave.", coccion: ["Plancha", "Horno"], receta: RECETAS.salmon },
  { nombre: "Salmón rosado", imagen: "assets/productos/salmon-rosado.jpg?v=5", categoria: "Pescados de mar", emoji: "🍣", descripcion: "Graso, sabroso y lleno de omega 3. Ideal a la plancha o crudo.", coccion: ["Plancha", "Horno", "Sushi"], receta: RECETAS.salmon },
  { nombre: "Cornalitos", imagen: "assets/productos/cornalitos.jpg?v=6", categoria: "Pescados de mar", emoji: "🐟", descripcion: "Pescaditos pequeños, perfectos para una picada crocante.", coccion: ["Fritos"], receta: RECETAS.cornalitos },
  { nombre: "Cachetes de abadejo", imagen: "assets/productos/abadejo.jpg?v=5", categoria: "Pescados de mar", emoji: "🐟", descripcion: "Bocados tiernos y sin espinas, muy buscados.", coccion: ["Al ajillo", "Salteado"], receta: RECETAS.ajilloCachetes },
  { nombre: "Trucha", imagen: "assets/productos/trucha.jpg?v=5", categoria: "Pescados de mar", emoji: "🐟", descripcion: "Carne rosada y delicada, de sabor suave.", coccion: ["Papillote", "Plancha", "Horno"], receta: RECETAS.papillote },
  { nombre: "Corvina", imagen: "assets/productos/corvina.jpg?v=6", categoria: "Pescados de mar", emoji: "🐟", descripcion: "Carne blanca y firme, muy versátil en la cocina.", coccion: ["Al horno", "Parrilla"], receta: RECETAS.horno },
  { nombre: "Congrio", imagen: "assets/productos/congrio.jpg?v=6", categoria: "Pescados de mar", emoji: "🐟", descripcion: "Carne firme y sabrosa, ideal para guisos y cazuelas.", coccion: ["Cazuela", "Horno"], receta: RECETAS.cazuela },
  { nombre: "Lenguado", imagen: "assets/productos/lenguado.jpg?v=6", categoria: "Pescados de mar", emoji: "🐠", descripcion: "Delicado y de textura fina. Un pescado para lucirse.", coccion: ["A la manteca", "Al horno"], receta: RECETAS.manteca },

  // ------------------- PESCADOS DE RÍO -------------------
  { nombre: "Boga", imagen: "assets/productos/boga.jpg?v=7", categoria: "Pescados de río", emoji: "🐟", descripcion: "Un clásico del río, sabrosa y jugosa a la parrilla.", coccion: ["Parrilla"], receta: RECETAS.parrilla },
  { nombre: "Sábalo", imagen: "assets/productos/sabalo.jpg?v=7", categoria: "Pescados de río", emoji: "🐟", descripcion: "Pescado de río graso y sabroso, ideal para el asado.", coccion: ["Parrilla"], receta: RECETAS.parrilla },
  { nombre: "Pacú", imagen: "assets/productos/pacu.jpg?v=7", categoria: "Pescados de río", emoji: "🐠", descripcion: "Carne grasa y muy sabrosa, rey de la parrilla.", coccion: ["Parrilla"], receta: RECETAS.parrilla },
  { nombre: "Patí", imagen: "assets/productos/pati.jpg?v=7", categoria: "Pescados de río", emoji: "🐟", descripcion: "Carne blanca, sin espinas y de sabor suave.", coccion: ["Milanesas", "Horno"], receta: RECETAS.milanesaPati },
  { nombre: "Dorado", imagen: "assets/productos/dorado.jpg", credito: "David Morimoto (treez44est) · CC BY-SA 2.0 · Wikimedia Commons", categoria: "Pescados de río", emoji: "🐠", descripcion: "El tigre del río: carne firme y sabrosa.", coccion: ["Parrilla"], receta: RECETAS.parrilla },
  { nombre: "Surubí", imagen: "assets/productos/surubi.jpg?v=7", categoria: "Pescados de río", emoji: "🐟", descripcion: "Carne blanca, firme y sin espinas, ideal en postas.", coccion: ["Chupín", "Parrilla", "Horno"], receta: RECETAS.chupin },
  { nombre: "Boga despinada", imagen: "assets/productos/boga-despinada.jpg?v=8", categoria: "Pescados de río", emoji: "🐟", descripcion: "Toda la boga, sin espinas: lista para disfrutar.", coccion: ["Parrilla"], receta: RECETAS.parrilla },
  { nombre: "Sábalo despinado", imagen: "assets/productos/sabalo-despinado.jpg?v=8", categoria: "Pescados de río", emoji: "🐟", descripcion: "El sábalo de siempre, sin espinas.", coccion: ["Parrilla"], receta: RECETAS.parrilla },
  { nombre: "Dorado despinado", imagen: "assets/productos/dorado.jpg", credito: "David Morimoto (treez44est) · CC BY-SA 2.0 · Wikimedia Commons", categoria: "Pescados de río", emoji: "🐠", descripcion: "Dorado sin espinas, listo para la parrilla.", coccion: ["Parrilla"], receta: RECETAS.parrilla },

  // ----------------------- MARISCOS -----------------------
  { nombre: "Almejas", imagen: "assets/productos/almejas.jpg?v=9", categoria: "Mariscos", emoji: "🐚", descripcion: "Sabor a mar puro, para pastas y arroces.", coccion: ["Pastas", "Al vino blanco", "Paella"], receta: RECETAS.pasta },
  { nombre: "Berberechos", imagen: "assets/productos/berberechos.jpg?v=9", categoria: "Mariscos", emoji: "🐚", descripcion: "Pequeños y sabrosos, ideales para salsas.", coccion: ["Pastas", "Salteados"], receta: RECETAS.pasta },
  { nombre: "Camarón pelado", imagen: "assets/productos/camaron.jpg?v=9", categoria: "Mariscos", emoji: "🍤", descripcion: "Listos para usar en salteados, arroces y tortillas.", coccion: ["Al ajillo", "Salteado", "Arroz"], receta: RECETAS.ajillo },
  { nombre: "Langostinos enteros", imagen: "assets/productos/langostinos.jpg", credito: "Assianir · CC BY-SA 4.0 · Wikimedia Commons", categoria: "Mariscos", emoji: "🦐", descripcion: "Dulces y carnosos, para lucirse en cualquier plato.", coccion: ["Al ajillo", "Parrilla", "Pastas"], receta: RECETAS.ajillo },
  { nombre: "Mejillón pelado", imagen: "assets/productos/mejillon-pelado.jpg?v=9", categoria: "Mariscos", emoji: "🦪", descripcion: "Limpio y listo para cocinar, sin valva.", coccion: ["Pastas", "Paella", "Provenzal"], receta: RECETAS.pasta },
  { nombre: "Mejillón 1/2 valva", imagen: "assets/productos/mejillon-valva.jpg", credito: "Rainer Zenz · CC BY-SA 3.0 · Wikimedia Commons", categoria: "Mariscos", emoji: "🦪", descripcion: "En su media valva, perfectos para gratinar.", coccion: ["Gratinado", "Provenzal"], receta: RECETAS.gratinado },
  { nombre: "Vieira callo", imagen: "assets/productos/vieira-callo.jpg?v=10", categoria: "Mariscos", emoji: "🐚", descripcion: "El corazón de la vieira: un bocado delicado y dulce.", coccion: ["Sellada", "Risotto"], receta: RECETAS.vieira },
  { nombre: "Vieira con pollera", imagen: "assets/productos/vieira-pollera.jpg", credito: "Alex Proimos from Sydney, Australia · CC BY 2.0 · Wikimedia Commons", categoria: "Mariscos", emoji: "🐚", descripcion: "Vieira completa en su valva, para ocasiones especiales.", coccion: ["Gratinada"], receta: RECETAS.gratinado },
  { nombre: "Tentáculos", imagen: "assets/productos/tentaculos.jpg?v=10", categoria: "Mariscos", emoji: "🦑", descripcion: "Tiernos y sabrosos, ideales para salteados y pastas.", coccion: ["Pastas", "Plancha", "Provenzal"], receta: RECETAS.pasta },
  { nombre: "Cholga 1/2 valva", imagen: "assets/productos/cholga.jpg", credito: "Rodrigo Fernández · CC BY-SA 4.0 · Wikimedia Commons", categoria: "Mariscos", emoji: "🦪", descripcion: "Grande y carnosa, en su media valva.", coccion: ["Gratinada", "Provenzal"], receta: RECETAS.gratinado },
  { nombre: "Pulpo", imagen: "assets/productos/pulpo.jpg?v=10", categoria: "Mariscos", emoji: "🐙", descripcion: "El que nos da el nombre. Tierno si se cocina con paciencia.", coccion: ["A la gallega", "Parrilla", "Ensalada"], receta: RECETAS.pulpo },
  { nombre: "Rabas", imagen: "assets/productos/rabas.jpg?v=11", categoria: "Mariscos", emoji: "🦑", descripcion: "Aros de calamar listos para freír.", coccion: ["Fritas", "Romana"], receta: RECETAS.rabas },
  { nombre: "Kani-kama", imagen: "assets/productos/kanikama.jpg?v=11", categoria: "Mariscos", emoji: "🦀", descripcion: "Barritas sabor cangrejo, prácticas para ensaladas y sushi.", coccion: ["Ensalada", "Sushi"], receta: RECETAS.kanikama },
  { nombre: "Aleta", imagen: "assets/productos/aleta.jpg?v=12", categoria: "Mariscos", emoji: "🐟", descripcion: "Carne firme y sabrosa, ideal a la manteca.", coccion: ["A la manteca", "Rebozada"], receta: RECETAS.aleta },

  // ----------------------- EMPANADOS -----------------------
  { nombre: "Medallón con espinaca", imagen: "assets/productos/medallon.jpg", credito: "Mx. Granger · CC0 · Wikimedia Commons", categoria: "Empanados", emoji: "🥬", descripcion: "Medallón de pescado con espinaca, rebozado y listo para el horno.", coccion: ["Horno"], receta: RECETAS.empanado },
  { nombre: "Medallón con tomate y queso", imagen: "assets/productos/medallon.jpg", credito: "Mx. Granger · CC0 · Wikimedia Commons", categoria: "Empanados", emoji: "🧀", descripcion: "Medallón de pescado con tomate y queso.", coccion: ["Horno"], receta: RECETAS.empanado },
  { nombre: "Medallón natural", imagen: "assets/productos/medallon.jpg", credito: "Mx. Granger · CC0 · Wikimedia Commons", categoria: "Empanados", emoji: "🍘", descripcion: "Medallón de pescado rebozado, sabor clásico.", coccion: ["Horno"], receta: RECETAS.empanado },
  { nombre: "Medallón primavera", imagen: "assets/productos/medallon.jpg", credito: "Mx. Granger · CC0 · Wikimedia Commons", categoria: "Empanados", emoji: "🥕", descripcion: "Medallón de pescado con vegetales.", coccion: ["Horno"], receta: RECETAS.empanado },
  { nombre: "Bastón natural", imagen: "assets/productos/baston.jpg", credito: "Superbass · CC BY-SA 3.0 · Wikimedia Commons", categoria: "Empanados", emoji: "🍤", descripcion: "Bastoncitos de pescado rebozados, los preferidos de los chicos.", coccion: ["Horno"], receta: RECETAS.empanado },
  { nombre: "Bastón de calamar", imagen: "assets/productos/baston-calamar.jpg", credito: "Quercus acuta · CC BY-SA 4.0 · Wikimedia Commons", categoria: "Empanados", emoji: "🦑", descripcion: "Bastones de calamar rebozados y crocantes.", coccion: ["Horno"], receta: RECETAS.empanado },
  { nombre: "Milanesas de merluza", imagen: "assets/productos/milanesa-merluza.jpg", credito: "Horacio Cambeiro · CC BY-SA 3.0 · Wikimedia Commons", categoria: "Empanados", emoji: "🐟", descripcion: "Milanesas de merluza listas para cocinar.", coccion: ["Horno"], receta: RECETAS.empanado },
  { nombre: "Patitas", imagen: "assets/productos/patitas.jpg", credito: "Mx. Granger · CC0 · Wikimedia Commons", categoria: "Empanados", emoji: "🍗", descripcion: "Patitas de pollo rebozadas, ideales para los chicos.", coccion: ["Horno"], receta: RECETAS.empanado },
  { nombre: "Pechugitas", imagen: "assets/productos/pechugitas.jpg", credito: "Daderot · CC0 · Wikimedia Commons", categoria: "Empanados", emoji: "🍗", descripcion: "Pechugitas de pollo rebozadas y crocantes.", coccion: ["Horno"], receta: RECETAS.empanado },
  { nombre: "Rabas empanadas", imagen: "assets/productos/rabas-empanadas.jpg", credito: "Ceeseven · CC BY-SA 4.0 · Wikimedia Commons", categoria: "Empanados", emoji: "🦑", descripcion: "Rabas rebozadas en paquete de 700 g.", coccion: ["Horno"], receta: RECETAS.empanado },
  { nombre: "Milanesas de merluza con hierbas", imagen: "assets/productos/milanesa-hierbas.jpg", credito: "Horacio Cambeiro · CC BY-SA 3.0 · Wikimedia Commons", categoria: "Empanados", emoji: "🌿", descripcion: "Milanesas de merluza con un toque de hierbas.", coccion: ["Horno"], receta: RECETAS.empanado },
  { nombre: "Crocantes de merluza", imagen: "assets/productos/crocantes.jpg", credito: "Jason Lam · CC BY-SA 2.0 · Wikimedia Commons", categoria: "Empanados", emoji: "🍤", descripcion: "Bocaditos crocantes de merluza.", coccion: ["Horno"], receta: RECETAS.empanado },
  { nombre: "Chicken crocantes", imagen: "assets/productos/chicken.jpg", credito: "James Palinsad · CC BY-SA 2.0 · Wikimedia Commons", categoria: "Empanados", emoji: "🍗", descripcion: "Bocaditos crocantes de pollo.", coccion: ["Horno"], receta: RECETAS.empanado },
  { nombre: "Mini milanesas a la romana", imagen: "assets/productos/mini-milanesas.jpg?v=12", categoria: "Empanados", emoji: "🍘", descripcion: "Mini milanesas de pescado a la romana.", coccion: ["Horno"], receta: RECETAS.empanado },
  { nombre: "Milanesas de soja", categoria: "Empanados", emoji: "🌱", descripcion: "Opción vegetal, rebozada y lista para el horno.", coccion: ["Horno"], receta: RECETAS.empanado }
];

/* =========================================================
   LOCALES (datos tomados de Google Maps)
   horarios: [domingo, lunes, martes, miércoles, jueves, viernes, sábado]
   Usar "Cerrado" para los días sin atención.
   Formato del horario: "08:30 - 12:30 / 16:30 - 20:30"
   Si todavía no se conocen los horarios, dejar horarios: null
   lat / lng: coordenadas del local para el mapa
   ========================================================= */
const LOCALES = [
  {
    nombre: "Sucursal Ruta 158",
    direccion: "Ruta Nacional 158",
    ciudad: "Las Varillas, Córdoba",
    telefono: "03533 43-1199",
    lat: -31.8716348,
    lng: -62.7115339,
    google: "https://www.google.com/maps/place/Pescaderia+El+Pulpito/@-31.8716348,-62.7115339,17z/data=!4m6!3m5!1s0x95cb646a323615b3:0x1c6b72280deffe5f!8m2!3d-31.8716348!4d-62.7115339!16s%2Fg%2F11ddwsm_2w",
    horarios: ["Cerrado", "08:30 - 12:30 / 16:30 - 20:30", "08:30 - 12:30 / 16:30 - 20:30", "08:30 - 12:30 / 16:30 - 20:30", "08:30 - 12:30 / 16:30 - 20:30", "08:30 - 12:30 / 16:30 - 20:30", "09:00 - 12:30"]
  },
  {
    nombre: "Sucursal Dr. Montoya",
    direccion: "Dr. Montoya 388",
    ciudad: "Las Varillas, Córdoba",
    telefono: "03533 43-1199",
    lat: -31.8719206,
    lng: -62.7244333,
    google: "https://www.google.com/maps/place/Pescader%C3%ADa+El+Pulpito/@-31.8719206,-62.7244333,19z/data=!4m6!3m5!1s0x95cb6554806ae7fd:0x5c6b39137d1d8996!8m2!3d-31.8719206!4d-62.7244333!16s%2Fg%2F11fmz9m00r",
    horarios: ["Cerrado", "08:30 - 12:30 / 16:30 - 20:30", "08:30 - 12:30 / 16:30 - 20:30", "08:30 - 12:30 / 16:30 - 20:30", "08:30 - 12:30 / 16:30 - 20:30", "08:30 - 12:30 / 16:30 - 20:30", "09:00 - 12:30"]
  }
];

/* =========================================================
   OPINIONES (reseñas públicas de Google Maps)
   ========================================================= */
const RESENAS = {
  promedio: "4,8",
  total: 15,
  detalle: [
    { local: "Sucursal Ruta 158", puntaje: "5,0", cantidad: 10 },
    { local: "Sucursal Dr. Montoya", puntaje: "4,4", cantidad: 5 }
  ],
  destacadas: [
    { autor: "Ileana R.", estrellas: 5, texto: "Tiene de todo siempre fresco y un local sin ningún tipo de olor y eso suma muchos puntos. Muy buena atención." },
    { autor: "Carlos F.", estrellas: 5, texto: "Orden, limpieza, buena atención y lo primordial, no hay olor a pescado." },
    { autor: "Lorena C.", estrellas: 5, texto: "Muy buena atención y limpieza." }
  ]
};
