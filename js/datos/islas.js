/* Contenido del juego. Añadir una lección o una isla es añadir datos aquí.
   - teclas nuevas de la lección; las conocidas se deducen de las anteriores
   - fases: módulos registrados en AN.juegos
   - muestra: las que se presentan en «Teclas nuevas», si no son todas
   - mapa: posición de cada parada y de su criatura, en % del dibujo AN.arte.mapas[id]; lejos: dónde asoman las demás islas
   - meta: pulsaciones por minuto para la tercera estrella */
window.AN = window.AN || {};

AN.islas = [
  {
    id: 'playa', nombre: 'Playa Base', tema: 'Fila central', fondo: 'costa',
    mapa: { sitios: [[16, 74, 9, 62], [27, 84, 24, 71], [35, 76.5, 40, 86], [46, 67, 45, 56], [54, 74.5, 57, 62], [64, 79, 72, 72], [80, 62, 92, 58]],
      nieblaJefe: [91, 60], lejos: { selva: 26, cuevas: 46.5, volcan: 66, nube: 88.5 } },
    palabras: `la las al ala alas sal sala salas salsa salsas falda faldas falla fallas laja lajas faja fajas
      ajada alada aladas asada asadas salada saladas dada dadas daña dañas saña añada añadas sala salsa
      alga algas gala galas gafas gasa gasas haga hagas hada hadas halla hallas hala daga dagas saga sagas
      salga salgas llaga alhaja alhajas agallas hallada halaga halagas galgas jaja jajaja`.split(/\s+/),
    lecciones: [
      { id: 'playa-1', nombre: 'Las dos anclas', nuevas: ['f', 'j'], fases: ['explora', 'practica', 'puente'], meta: 60, criatura: 'pinzajo',
        consejo: 'Busca con los índices el pequeño relieve de la F y la J. Es tu punto de partida: siempre vuelves ahí sin mirar.' },
      { id: 'playa-2', nombre: 'Dedos corazón', nuevas: ['d', 'k'], fases: ['explora', 'practica', 'burbujas'], meta: 70, criatura: 'dokko',
        consejo: 'Los índices no se mueven de F y J. Solo baja el dedo corazón, que ya está encima de su tecla.' },
      { id: 'playa-3', nombre: 'Los anulares', nuevas: ['s', 'l'], fases: ['explora', 'practica', 'puente'], meta: 75, criatura: 'silbo',
        consejo: 'El anular es torpe al principio. Ve despacio: primero sin fallos, después rápido.' },
      { id: 'playa-4', nombre: 'Los meñiques', nuevas: ['a', 'ñ'], fases: ['explora', 'practica', 'burbujas'], meta: 75, criatura: 'anil',
        consejo: 'Pulsa con el meñique sin girar la mano. Con la A ya puedes escribir tus primeras palabras.' },
      { id: 'playa-5', nombre: 'El salto al centro', nuevas: ['g', 'h'], fases: ['explora', 'practica', 'puente'], meta: 80, criatura: 'ghalo',
        consejo: 'El índice da un paso hacia el centro y vuelve enseguida a su ancla.' },
      { id: 'playa-6', nombre: 'Marea completa', nuevas: [], fases: ['practica', 'burbujas'], meta: 90, criatura: 'marejo',
        consejo: 'Toda la fila junta. Intenta mirar solo la pantalla, nunca las manos.' },
      { id: 'playa-7', nombre: 'La guardiana de la niebla', nuevas: [], fases: ['guardiana'], meta: 90, criatura: 'bruma', jefe: true,
        consejo: 'La niebla tapa el teclado: tus dedos ya saben dónde está cada letra.' },
    ],
    frases: ['las hadas aladas', 'la salsa salada', 'halla la alhaja', 'da las gafas a la hada', 'salga a la sala',
      'la daga hallada', 'haga la salsa', 'la alhaja da alas', 'las algas saladas', 'la saga halaga a las hadas'],
  },
  {
    id: 'selva', nombre: 'Selva Alta', tema: 'Fila superior', fondo: 'selva',
    mapa: { sitios: [[10.8, 82, 17.5, 85], [24.2, 73.5, 31, 68], [37.5, 83.5, 44.5, 87], [50, 70.5, 56.5, 64], [62.5, 82, 69, 86], [73.3, 69, 78.5, 79], [84, 60, 91, 39]],
      nieblaJefe: [90, 40], lejos: { playa: 12, cuevas: 32, volcan: 52, nube: 71 } },
    palabras: `el es de le les si ella ellas ese esa esas silla sillas siglas fila filas hija hijas dije dile dale sede sedes seda
      idea ideas isla islas jefe jefa jefes leña seña señal señales aldea aldeas helada heladas fija fijas elige eliges elija siga sigas
      fiel fieles desfile desfiles desea deseas deja dejas aleja alejas salida salidas llega llegas llegada llegadas fase fases
      ideal ideales diseña diseñas edad edades
      rueda ruedas guerra guerras sierra sierras jaguar jaguares agua aguas lugar lugares figura figuras seguir segura seguras sur
      aguja agujas igual iguales jugar jugada jugadas huella huellas ruge rugir regla reglas regalar leer ser ladera laderas alegre
      alegres sigue sigues larga largas rara raras aire aires ardilla ardillas risa risas salir saludar guarida guaridas hiedra fuera
      loro loros oro ojo ojos hoja hojas rojo rojos roja lado lados solo sol soles suelo suelos fuego fuegos juego juegos luego ruido
      ruidos rugido rugidos seguro seguros dorado dorados oruga orugas hielo largo largos dos ola olas ogro ogros oreja orejas follaje
      ahora hora horas kiwi kiwis wifi show shows refugio refugios orilla orillas agujero agujeros jugador jugadores gorila gorilas
      lejos dedo dedos soga sogas
      que quiere quieres aquel aquella equipo equipos queso quesos parque parques pie pies piel papel papeles perro perros poder
      poderes pared paredes pelo pelea peligro peligros sorpresa sorpresas espada espadas espejo espejos piedra piedras pulgar pulgares
      puede puedes pequeño pequeños pequeña jaque saque guepardo guepardos pera peras ropa grupo grupos lupa lupas repaso
      yo ya ayer rayo rayos playa playas joya joyas ayuda ayudas ayudar hoy rey reyes ley leyes yate yates trepar tigre tigres tortuga
      tortugas tierra tierras tres ruta rutas salto saltos fruta frutas flauta flautas siete seta setas tesoro tesoros puerta puertas
      puerto orquesta orquestas raqueta raquetas teatro teatros grito gritos pista pistas patio patios pirata piratas gato gatos
      esqueleto esqueletos tarde tardes suerte fuerte fuertes estrella estrellas arroyo arroyos papagayo papagayos tejado tejados
      apoyo apoyos yogur yogures`.split(/\s+/),
    lecciones: [
      { id: 'selva-1', nombre: 'Primer salto', nuevas: ['e', 'i'], fases: ['explora', 'practica', 'trepa'], meta: 80, criatura: 'eli',
        consejo: 'El dedo corazón sube desde la D y la K, pulsa y vuelve a su sitio. El resto de la mano no se mueve.' },
      { id: 'selva-2', nombre: 'Índices trepadores', nuevas: ['r', 'u'], fases: ['explora', 'practica', 'puente'], meta: 80, criatura: 'rufo',
        consejo: 'Sube en diagonal: de la F a la R y de la J a la U. Vuelve siempre al relieve.' },
      { id: 'selva-3', nombre: 'La rama de los anulares', nuevas: ['w', 'o'], fases: ['explora', 'practica', 'burbujas'], meta: 85, criatura: 'owi',
        consejo: 'La O la usarás muchísimo; la W, casi nunca. Practica las dos con la misma calma.' },
      { id: 'selva-4', nombre: 'Lo más alto del meñique', nuevas: ['q', 'p'], fases: ['explora', 'practica', 'trepa'], meta: 85, criatura: 'quepo',
        consejo: 'Estira el meñique sin levantar la muñeca. Después de la Q casi siempre viene la U.' },
      { id: 'selva-5', nombre: 'El claro del centro', nuevas: ['t', 'y'], fases: ['explora', 'practica', 'puente'], meta: 90, criatura: 'tyro',
        consejo: 'Son los saltos más largos del índice. Con la T y la Y ya tienes toda la fila superior.' },
      { id: 'selva-6', nombre: 'Selva completa', nuevas: [], fases: ['practica', 'trepa'], meta: 100, criatura: 'siesta',
        consejo: 'Dos filas enteras. Lee la palabra completa antes de empezar a escribirla.' },
      { id: 'selva-7', nombre: 'El guardián del eco', nuevas: [], fases: ['eco'], meta: 100, criatura: 'ekoa', jefe: true,
        consejo: 'Cada palabra se esconde en cuanto pulsas su primera letra. Mírala bien antes de empezar.' },
    ],
    frases: ['el jaguar ruge fuerte', 'la tortuga sigue la pista', 'el pirata guarda su tesoro', 'hay ruido tras la puerta', 'el loro repite todo',
      'tu equipo llega a la orilla', 'quiere jugar otra partida', 'el papagayo grita su apodo', 'la ruta pasa por el arroyo', 'hoy hay queso para todos',
      'la flauta despierta al tigre', 'ella dirige la orquesta'],
  },
  {
    id: 'cuevas', nombre: 'Cuevas Hondas', tema: 'Fila inferior', fondo: 'cueva',
    mapa: { sitios: [[12, 80, 18.5, 87], [25, 70, 31.5, 63], [38, 82, 44.5, 88], [50, 69, 56.5, 62], [62, 80, 68.5, 87], [73, 70, 78, 55], [83, 83, 91, 60]],
      nieblaJefe: [90.5, 60], lejos: { playa: 15, selva: 33, volcan: 53, nube: 72 } },
    palabras: `vela velas llave llaves ave aves viaje viajes vuelo vuelos mar mares mapa mapas amigo amigos amiga amigas mago magos tema temas
      lleva llevas llama llamas grave suave suaves olvidar salvar salvaje salvajes primavera primo primos premio premios martillo martillos
      metal metales museo museos humo humor vapor vapores vida vidas viejo viejos favor favores mejor mejores morado maleta maletas mirar
      mover volver vale verde verdes uva uvas huevo huevos milagro mural murales murmullo
      nube nubes bueno buena buenos banda bandas barro bien nave naves noble nobles navegar viento vientos montaña montañas mano manos
      mundo mundos linterna linternas sombra sombras hombre hombres nombre nombres tiburones tambor tambores bomba bombas broma bromas
      minero mineros mina minas diamante diamantes laberinto laberintos bombilla bombillas libro libros luna lunas lunes invierno bosque
      bosques tren trenes pantalla pantallas tienda tiendas viernes ventana ventanas animal animales abeja abejas abuelo abuela abuelos
      ballena ballenas nido nidos noventa hundido hundidos
      cueva cuevas cuerda cuerdas roca rocas camino caminos casco cascos cobre cristal cristales eco ecos oscuro oscura oscuros cadena
      cadenas campamento castillo castillos coche coches noche noches leche ocho chico chicos chica chicas cocina cocinas ciudad ciudades
      cien cierto ciencia ciencias bicicleta bicicletas secreto secretos escalera escaleras escudo escudos concha conchas cometa cometas
      teclado teclados barco barcos nunca blanco blancos boca antorcha antorchas
      examen extra extras texto textos taxi taxis explorar explorador exploradores experto expertos exacto exactos exacta experimento
      experimentos boxeo saxo sexto mixto mixtos exterior exteriores extremo extremos galaxia galaxias examinar excavar excursiones
      flexible flexibles excelente excelentes extenso auxilio externo conexiones explosiones
      azul azules zapato zapatos zona zonas zorro zorros luz voz paz pez diez once doce trece quince feliz felices brazo brazos cabeza
      cabezas corazones plaza plazas pozo pozos tiza tizas taza tazas zumo zumos azufre cereza cerezas fuerza fuerzas mezcla mezclas rizo
      rizos buzo buzos danza danzas veloz veloces capaz tic-tac toc-toc ñam-ñam bla-bla clic-clac ping-pong este-oeste norte-sur pim-pam
      chin-chin bip-bip`.split(/\s+/),
    lecciones: [
      { id: 'cuevas-1', nombre: 'La boca de la cueva', nuevas: ['v', 'm'], fases: ['explora', 'practica', 'veta'], meta: 95, criatura: 'vimo',
        consejo: 'Los índices bajan en diagonal: de la F a la V y de la J a la M. Encoge el dedo, no muevas la mano.' },
      { id: 'cuevas-2', nombre: 'Galería estrecha', nuevas: ['b', 'n'], fases: ['explora', 'practica', 'puente'], meta: 95, criatura: 'bruno',
        consejo: 'La B queda lejos: estira el índice izquierdo y vuelve. La N está justo al lado de la M.' },
      { id: 'cuevas-3', nombre: 'La curva del caracol', nuevas: ['c', ','], fases: ['explora', 'practica', 'veta'], meta: 95, criatura: 'coma',
        consejo: 'Los dedos corazón bajan una fila. La coma va pegada a la palabra y después se pulsa el espacio.' },
      { id: 'cuevas-4', nombre: 'Hilos en la oscuridad', nuevas: ['x', '.'], fases: ['explora', 'practica', 'burbujas'], meta: 95, criatura: 'equis',
        consejo: 'Turno de los anulares. El punto cierra la frase: lo usarás en todo lo que escribas.' },
      { id: 'cuevas-5', nombre: 'El lago escondido', nuevas: ['z', '-'], fases: ['explora', 'practica', 'puente'], meta: 100, criatura: 'zolo',
        consejo: 'Los meñiques bajan sin arrastrar la mano. El guion une palabras, como en tic-tac.' },
      { id: 'cuevas-6', nombre: 'Todo el abecedario', nuevas: [], fases: ['practica', 'veta'], meta: 110, criatura: 'chispa',
        consejo: 'Ya conoces todas las letras. Mantén un ritmo constante, sin acelerones.' },
      { id: 'cuevas-7', nombre: 'El guardián de cristal', nuevas: [], fases: ['linterna'], meta: 110, criatura: 'zafir', jefe: true,
        consejo: 'Tu linterna brilla mientras tecleas y se apaga si paras. Más vale ir despacio sin detenerse que correr a tirones.' },
    ],
    frases: ['baja a la cueva, sin miedo.', 'el minero busca un diamante azul.', 'la linterna alumbra el camino.', 'diez pasos, una curva, otra puerta.',
      'tic-tac, el reloj no espera.', 'el zorro explora la zona oscura.', 'hay un eco extra, escucha bien.', 'mezcla agua, barro y cristal.',
      'toc-toc, abre la puerta de piedra.', 'la luz vence a la sombra.', 'un buzo cruza el lago, muy despacio.', 'nadie conoce el final de la cueva.'],
  },
  {
    id: 'volcan', nombre: 'Volcán Mayor', tema: 'Mayúsculas y tildes', fondo: 'volcan', sinGrupos: true,
    mapa: { sitios: [[10, 82, 16.5, 87], [22, 71, 28, 64], [34, 83, 40.5, 88], [46, 72, 40, 63], [58, 83, 64.5, 88], [73, 75, 80, 70], [66, 54, 66, 21]],
      nieblaJefe: [66, 22], lejos: { playa: 9, selva: 25, cuevas: 41, nube: 89 } },
    palabras: `Lucas Laura Luis Lola Leo Lima Lugo Lisboa Londres Marte Marta Marina Mario Miguel Madrid Murcia Nora Noa Nico Nilo Nepal
      Noruega Neptuno Olga Oslo Oviedo Pablo Paula Pedro Portugal Palma Polonia Irene Iker Ibiza Italia Irlanda India Hugo Helena Huelva
      Holanda Julia Juan Jaime Jorge Jimena Javier Kenia Kiko Kiev Yago Yaiza Uruguay Ucrania Urano Ulises
      Ana Alba Alicante Asia Alemania Bea Bruno Bilbao Burgos Brasil Carla Carlos Cuba Canarias Chile Cuenca Diego Daniela Dinamarca Elena
      Elsa Enzo Europa Egipto Fran Francia Finlandia Gael Gloria Girona Granada Grecia Quito Quique Rita Rosa Roma Saturno Sara Soria
      Sevilla Suecia Suiza Tania Teo Toledo Tierra Teruel Vera Valencia Venus Vigo Venecia Valeria Wanda Wendy Xabi Xenia Zoe Zaragoza
      Zamora Zaira
      lápiz árbol árboles león volcán sofá café ratón jabón avión camión balón limón melón salón botón corazón canción música médico máquina
      lámpara pájaro sábado miércoles número teléfono página río tío día frío vacío también después jamás así aquí ahí allí está más fácil
      difícil útil débil azúcar céntimo héroe héroes público último única rápido rápida sílaba tímido óptimo móvil fútbol túnel búho baúl
      país maíz raíz sandía energía geografía Martín Andrés Sofía Lucía Mónica Raúl Perú Japón París Milán Berlín Málaga Cádiz León
      Córdoba Almería Rocío Hungría México Canadá Panamá Plutón Júpiter Víctor Héctor
      ¿qué? ¿quién? ¿cómo? ¿cuándo? ¿dónde? ¿cuál? ¿cuánto? ¿cuántos? ¿adónde? ¿sí? ¿no? ¿ya? ¿vale? ¿seguro? ¿listo? ¿vamos? ¿juegas?
      ¿vienes? ¿puedo? ¿hoy? ¿tú? ¿verdad? ¿Ana? ¿Lucía?
      ¡hola! ¡bien! ¡bravo! ¡vamos! ¡genial! ¡sí! ¡no! ¡ay! ¡uf! ¡guau! ¡ánimo! ¡socorro! ¡ahora! ¡corre! ¡salta! ¡cuidado! ¡fuego! ¡gracias!
      ¡adiós! ¡silencio! ¡sorpresa! ¡fantástico! ¡increíble! ¡olé!
      pingüino pingüinos cigüeña cigüeñas paragüero vergüenza bilingüe antigüedad lingüista piragüista desagüe África Ávila Álvaro Ángela
      Ángel Ártico Álava Érica Éufrates Índico Íñigo Ícaro Óscar Órbita Ópera Óptica Úrsula Única Última Época`.split(/\s+/),
    lecciones: [
      { id: 'volcan-1', nombre: 'Mayús izquierda', nuevas: [...'YUIOPHJKLÑNM'], muestra: ['L', 'M', 'P', 'J'], fases: ['explora', 'practica', 'carrera'], meta: 75, criatura: 'magno',
        consejo: 'Si la letra es de la mano derecha, Mayús se mantiene pulsada con el meñique izquierdo. Una mano sujeta y la otra escribe.' },
      { id: 'volcan-2', nombre: 'Mayús derecha', nuevas: [...'QWERTASDFGZXCVB'], muestra: ['A', 'S', 'C', 'T'], fases: ['explora', 'practica', 'veta'], meta: 75, criatura: 'brasa',
        consejo: 'Ahora al revés: la letra es de la mano izquierda, así que Mayús la sujeta el meñique derecho. Olvídate de Bloq Mayús.' },
      { id: 'volcan-3', nombre: 'La chispa de la tilde', nuevas: [...'áéíóú'], fases: ['explora', 'practica', 'burbujas'], meta: 75, criatura: 'tildo',
        consejo: 'Primero la tilde, justo a la derecha de la Ñ; no aparece nada. Después la vocal, y salen juntas.' },
      { id: 'volcan-4', nombre: 'Preguntas al volcán', nuevas: ['¿', '?'], fases: ['explora', 'practica', 'puente'], meta: 75, criatura: 'uhu',
        consejo: 'Las dos están arriba a la derecha y llevan Mayús izquierda. En español la pregunta se abre y se cierra.' },
      { id: 'volcan-5', nombre: '¡Erupción!', nuevas: ['¡', '!'], fases: ['explora', 'practica', 'carrera'], meta: 80, criatura: 'bum',
        consejo: 'La que abre va sin Mayús, arriba a la derecha. La que cierra es Mayús derecha y el 1.' },
      { id: 'volcan-6', nombre: 'Doble salto', nuevas: [...'üÁÉÍÓÚ'], muestra: ['ü', 'Á', 'Ó'], fases: ['explora', 'practica', 'puente'], meta: 80, criatura: 'guino',
        consejo: 'La diéresis es Mayús y la tecla de la tilde. Para una mayúscula con tilde: tilde, y después Mayús con la vocal.' },
      { id: 'volcan-7', nombre: 'La guardiana del cráter', nuevas: [], fases: ['lava'], meta: 85, criatura: 'ceniza', jefe: true,
        consejo: 'Frases completas, con todos sus signos. Cada letra enfría la lava; si paras, sube.' },
    ],
    frases: ['¿Quién vive en el volcán?', '¡Corre, la lava ya llega!', 'Lucía y Martín van a Perú.', '¿Dónde está el pingüino?', 'El dragón se llama Zafir.',
      '¡Qué frío hace en Canadá!', 'Óscar vio un búho en Ávila.', '¿Cuándo vuelve Sofía?', 'Mañana jugaré otra partida.', '¡Ánimo, solo queda una!',
      'La cigüeña cruzó el río.', '¿Por qué ruge la montaña?'],
  },
  {
    id: 'nube', nombre: 'Ciudad Nube', tema: 'Números y textos', fondo: 'nubes', sinGrupos: true, conNumeros: true,
    mapa: { sitios: [[10, 83, 16.5, 88], [22, 72, 28.5, 65], [34, 84, 40.5, 89], [46, 73, 52.5, 66], [58, 84, 64.5, 89], [70, 73, 75.5, 63], [82, 83, 88, 37]],
      nieblaJefe: [88, 38], lejos: { playa: 10, selva: 26, cuevas: 43, volcan: 60 } },
    palabras: `nube nubes torre torres reloj relojes metro metros grado grados euros puntos récord nivel piso pisos ascensor planta puerta
      calle plaza avión aviones globo globos viento altura vuelo hora horas minuto minutos segundo segundos lunes martes jueves enero
      febrero marzo abril mayo junio julio agosto octubre noviembre diciembre primavera verano otoño invierno kilos gramos litros total
      suma resta doble mitad docena
      100% 50% 25% 75% 10% 90% 5% (sí) (no) (fin) (ojo) (aquí) (mañana) (1) (2) (3) (10) Nota: Hora: Lugar: Fecha: Ejemplo: Atención: Reto:
      Total: Piso: 12:30 8:15 10:45 19:00 21:30 7:05 3:20 16:40`.split(/\s+/),
    lecciones: [
      { id: 'nube-1', nombre: 'Primer piso', nuevas: [...'4567'], fases: ['explora', 'practica', 'carrera'], meta: 65, criatura: 'kilo',
        consejo: 'Los índices suben dos filas: 4 y 5 con el izquierdo, 6 y 7 con el derecho. Es un salto largo: vuelve siempre a F y J.' },
      { id: 'nube-2', nombre: 'Escalera de caracol', nuevas: [...'3829'], fases: ['explora', 'practica', 'burbujas'], meta: 65, criatura: 'ocho',
        consejo: 'El 3 y el 8 son de los corazones; el 2 y el 9, de los anulares. Ve despacio y sin mirar.' },
      { id: 'nube-3', nombre: 'Unos y ceros', nuevas: ['1', '0'], fases: ['explora', 'practica', 'puente'], meta: 65, criatura: 'unocero',
        consejo: 'Los meñiques llegan a las dos puntas: el 1 a la izquierda y el 0 a la derecha.' },
      { id: 'nube-4', nombre: 'La azotea de los signos', nuevas: ['%', ':', '(', ')'], fases: ['explora', 'practica', 'veta'], meta: 65, criatura: 'cien',
        consejo: 'Todos llevan Mayús, con la mano contraria. Los dos puntos salen con la tecla del punto.' },
      { id: 'nube-5', nombre: 'Correo urgente', nuevas: [], fases: ['practica', 'globo'], meta: 90, criatura: 'carta',
        consejo: 'Tu primer texto entero. No corras: lee siempre unas letras por delante de lo que escribes.',
        textos: ['El faro de la playa se encendió a las 21:30. Pinzajo fue el primero en verlo y avisó a toda la isla.',
          'Rufo perdió su mochila en la selva. Dentro había 3 plátanos, 2 mapas y una carta sin abrir.',
          'En la cueva hace frío, pero Zolo nunca lleva bufanda. Dice que el agua está perfecta.',
          'Güino mandó una postal al Polo Sur. Tardó 47 días en llegar y volvió con 8 respuestas.',
          'Dokko toca la batería con 8 brazos. Los vecinos piden, por favor, que use solo 4.'] },
      { id: 'nube-6', nombre: 'La biblioteca del cielo', nuevas: [], fases: ['globo'], meta: 100, criatura: 'tinta',
        consejo: 'Un texto largo de un tirón. Si te cansas, para, suelta las manos y sigue: la pausa no baja la precisión.',
        textos: ['Cada mañana, a las 7:45, Silbo reparte el correo entre las islas. Empieza por la playa, sube a la selva y termina en el volcán. Si hay niebla, silba 2 veces. Si no la hay, silba 1.',
          'Bruno encontró un túnel que no estaba en ningún mapa. Lo siguió durante 3 horas, contando sus pasos, hasta llegar a una puerta azul. Al otro lado estaba su propia cocina.',
          'Dicen que Siesta tardó 6 años en escribir un libro. Tiene solo 90 páginas, pero no hay ni un error. Cuando le preguntan el secreto, responde: empezar, parar, respirar y seguir.',
          'Una noche, el volcán se apagó. Ceniza reunió a todos en la playa y pidió silencio. Entonces Tildo bajó despacio hasta el cráter, dijo una palabra al oído de la montaña y volvió la luz.'] },
      { id: 'nube-7', nombre: 'El corazón de la niebla', nuevas: [], fases: ['final'], meta: 100, criatura: 'niebla', jefe: true,
        consejo: 'El final de la historia lo escribes tú, sin ver el teclado. Los guardianes vienen a ayudarte.' },
    ],
    frases: ['En la torre no había ningún monstruo.', 'Había una nube pequeña y sin palabras.', 'Ekoa preguntó: ¿por qué las robaste?',
      'Quería escribir una carta y no sabía.', 'Zafir le enseñó: primero la F y la J.', 'Hoy la niebla escribe 10 cartas al día.'],
    frasesEnOrden: true,
  },
];

AN.criaturas = {
  pinzajo: { nombre: 'Pinzajo', tipo: 'Cangrejo ancla', texto: 'Se agarra a la roca con dos pinzas y no se mueve ni con temporal. De ahí nadie lo saca.' },
  dokko: { nombre: 'Dokko', tipo: 'Pulpo de marea', texto: 'Toca ocho ritmos a la vez y no pierde ninguno. Presume bastante de ello.' },
  silbo: { nombre: 'Silbo', tipo: 'Pez planeador', texto: 'Salta de ola en ola planeando. Si oyes un silbido, ya ha pasado.' },
  anil: { nombre: 'Añil', tipo: 'Medusa farol', texto: 'Se enciende cuando alguien escribe bien su nombre, con la virgulilla puesta.' },
  ghalo: { nombre: 'Ghalo', tipo: 'Tortuga isleña', texto: 'Lleva un jardín en el caparazón. Va despacio y, aun así, llega la primera.' },
  marejo: { nombre: 'Marejo', tipo: 'Manta de corriente', texto: 'Conoce todas las corrientes de la playa y las recorre de una pasada.' },
  bruma: { nombre: 'Bruma', tipo: 'Guardiana de la niebla', texto: 'No quería asustar a nadie: la niebla la había dejado sin palabras. Ahora guarda el paso a Selva Alta.' },
  eli: { nombre: 'Eli', tipo: 'Rana de hoja', texto: 'Salta, toca la hoja de arriba y cae justo donde estaba. Lo hace todo el día y nunca falla.' },
  rufo: { nombre: 'Rufo', tipo: 'Mono trepador', texto: 'Se cuelga de la cola para tener las manos libres. Dice que así escribe mejor.' },
  owi: { nombre: 'Owi', tipo: 'Tucán vigía', texto: 'Ve la isla entera desde su rama y avisa cuando se acerca la niebla.' },
  quepo: { nombre: 'Quepo', tipo: 'Camaleón tranquilo', texto: 'Mira a dos sitios a la vez: un ojo para la pantalla y otro para ti.' },
  tyro: { nombre: 'Tyro', tipo: 'Jaguar joven', texto: 'Practica su rugido cada tarde. De momento le sale más bien un bostezo.' },
  siesta: { nombre: 'Siesta', tipo: 'Perezosa sabia', texto: 'Nunca tiene prisa y nunca se equivoca. Las dos cosas están relacionadas.' },
  ekoa: { nombre: 'Ekoa', tipo: 'Guardián del eco', texto: 'Repetía las palabras hasta que la niebla se las robó. Ahora las recuerda todas, y las tuyas también.' },
  vimo: { nombre: 'Vimo', tipo: 'Murciélago piloto', texto: 'Vuela a oscuras sin chocar con nada. No mira: se fía de lo que ya sabe.' },
  bruno: { nombre: 'Bruno', tipo: 'Topo cavador', texto: 'Ha cavado media isla con las dos manos a la vez. La otra media la tiene en obras.' },
  coma: { nombre: 'Coma', tipo: 'Caracol de galería', texto: 'Hace una pausa corta, y sigue. Hace otra pausa corta, y sigue.' },
  equis: { nombre: 'Equis', tipo: 'Araña tejedora', texto: 'Teje cruzando los hilos y remata cada tela con un punto. Muy ordenada.' },
  zolo: { nombre: 'Zolo', tipo: 'Ajolote del lago', texto: 'Sonríe siempre, también cuando se equivoca. Sobre todo cuando se equivoca.' },
  chispa: { nombre: 'Chispa', tipo: 'Luciérnaga guía', texto: 'Parpadea al ritmo de tus teclas. Si vas a tirones, se marea.' },
  zafir: { nombre: 'Zafir', tipo: 'Dragón de cristal', texto: 'Llevaba siglos a oscuras y ya no se acordaba de su propio brillo. Tu luz se lo ha devuelto.' },
  magno: { nombre: 'Magno', tipo: 'Gólem de basalto', texto: 'Es el más grande de la isla y siempre se pone el primero. Como toda buena mayúscula.' },
  brasa: { nombre: 'Brasa', tipo: 'Zorra de fuego', texto: 'Corre tan deprisa que deja la cola encendida. Presume de no haberse quemado nunca.' },
  tildo: { nombre: 'Tildo', tipo: 'Llama inclinada', texto: 'Se posa solo donde hace falta y lo cambia todo. Pregúntale a «ánimo» y «animo».' },
  uhu: { nombre: 'Uhu', tipo: 'Búho preguntón', texto: 'Contesta a cualquier pregunta con otra pregunta. ¿Que por qué lo hace?' },
  bum: { nombre: 'Bum', tipo: 'Erizo explosivo', texto: '¡Todo lo dice gritando! ¡Hasta los secretos! ¡Por eso nadie le cuenta ninguno!' },
  guino: { nombre: 'Güino', tipo: 'Pingüino perdido', texto: 'Buscaba el Polo Sur y giró donde no era. Dice que se queda por las vistas.' },
  ceniza: { nombre: 'Ceniza', tipo: 'Guardiana del cráter', texto: 'Cada vez que se apaga, vuelve a empezar. Sabe mejor que nadie que fallar no es el final.' },
  kilo: { nombre: 'Kilo', tipo: 'Elefante flotante', texto: 'Pesa 4.567 kilos y vive en una nube. Nadie se atreve a preguntarle cómo.' },
  ocho: { nombre: 'Ocho', tipo: 'Serpiente emplumada', texto: 'Se enredó una vez haciendo un nudo y le gustó el resultado. Ahora duerme así.' },
  unocero: { nombre: 'Unocero', tipo: 'Robot ascensorista', texto: 'Solo conoce dos números, pero con ellos sabe contar hasta el infinito.' },
  cien: { nombre: 'Cien', tipo: 'Oveja de nube', texto: 'Es 100% lana y 0% prisa. Los días de viento cambia de forma.' },
  carta: { nombre: 'Carta', tipo: 'Cigüeña mensajera', texto: 'No trae bebés: trae correo. Lleva toda la vida aclarándolo.' },
  tinta: { nombre: 'Tinta', tipo: 'Gata escribana', texto: 'Ha leído todos los libros de la torre y se ha echado la siesta encima de la mitad.' },
  niebla: { nombre: 'Niebla', tipo: 'Nube que aprendió a escribir', texto: 'Se llevó las letras porque nadie le había enseñado a usarlas. Su primera carta fue para ti.' },
};

/* Lista plana con las teclas acumuladas de cada lección. */
{
  const conocidas = [];
  AN.lecciones = AN.islas.flatMap(isla => isla.lecciones.map(l => {
    conocidas.push(...l.nuevas);
    return { ...l, isla, teclas: [...conocidas] };
  }));
}
