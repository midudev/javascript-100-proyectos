export interface Guide {
  start: string;
  exercise: string;
  example: string;
  comment?: string;
}
export const guides: Record<string, Guide> = {
  "01": {
    start:
      "Al pulsar una tarjeta, guarda su posición inicial y el identificador del puntero.",
    exercise:
      "Calcula el desplazamiento horizontal al soltar. Si no supera el umbral, devuelve la tarjeta al centro.",
    example: "startDrag",
  },
  "02": {
    start: "Separa las coordenadas de la pelota de su velocidad.",
    exercise:
      "Prueba los rebotes en cada borde y comprueba que un bloque destruido deje de provocar colisiones.",
    example: "drawBall",
  },
  "03": {
    start:
      "Elige una lista de palabras y muestra la primera letra activa antes de iniciar el reloj.",
    exercise:
      "Compara cada pulsación con la letra esperada. Prueba qué sucede al borrar un error y al agotarse el tiempo.",
    example: "initGame",
  },
  "04": {
    start:
      "Añade el mensaje del usuario al historial y prepara un espacio para la respuesta.",
    exercise:
      "Muestra la respuesta a medida que llegan los fragmentos. Bloquea un segundo envío mientras el modelo esté generando texto.",
    example: "addMessage",
  },
  "05": {
    start:
      "Lee la IP del formulario y prepara la consulta al servicio de geolocalización.",
    exercise:
      "Comprueba el estado HTTP antes de mostrar la respuesta. Prueba una IP inválida y una consulta sin conexión.",
    example: "fetchIpInfo",
  },
  "06": {
    start:
      "Representa el tablero como filas independientes para poder cambiar una celda sin alterar las demás.",
    exercise:
      "Valida la posición propuesta antes de mover una pieza. Al completar una fila, comprueba el tamaño de la matriz.",
    example: "createBoard",
  },
  "07": {
    start: "Crea un elemento arrastrable por cada imagen seleccionada.",
    exercise:
      "Mueve el elemento de una fila a otra al soltar. Comprueba que cambiarlo de categoría no duplique la imagen.",
    example: "createItem",
  },
  "08": {
    start:
      "Asigna a cada celda una referencia formada por su columna y su fila.",
    exercise:
      "Separa la fórmula original del valor calculado y comprueba qué ocurre al cambiar una celda referenciada.",
    example: "generateCellsConstants",
  },
  "09": {
    start: "Guarda el punto inicial al pulsar sobre el lienzo.",
    exercise:
      "Traza un segmento hasta cada nueva posición y termina el trazo al soltar. Prueba que dos trazos separados no se unan.",
    example: "draw",
    comment: "El trazo solo debe avanzar mientras se está dibujando.",
  },
  "10": {
    start:
      "Dibuja los pisos de la torre a partir de su altura y varía el color con cada nivel.",
    exercise:
      "Calcula cuánto se solapan dos pisos consecutivos. Prueba una alineación perfecta y otra sin intersección.",
    example: "createStepColor",
  },
  "100": {
    start:
      "Asigna un color reconocible a cada elemento del escritorio y conserva su identidad al abrir una ventana.",
    exercise:
      "Actualiza el orden de las ventanas al darles el foco. Minimiza una y restaura su posición sin duplicarla.",
    example: "getHue",
  },
  "11": {
    start:
      "Ejecuta cada fragmento varias veces bajo las mismas condiciones y mide con performance.now().",
    exercise:
      "Compara varias tandas. Cambia el orden de las pruebas para detectar si el calentamiento altera el resultado.",
    example: "runTest",
  },
  "12": {
    start: "Carga la secuencia de imágenes de la moto.",
    exercise:
      "Convierte la proporción de scroll en un índice y limítalo al último fotograma. Comprueba los dos extremos de la página.",
    example: "updateImage",
    comment: "El último índice válido es el número de imágenes menos uno.",
  },
  "13": {
    start: "Lee el texto del formulario y elimina el espacio sobrante.",
    exercise:
      "Evita enviar peticiones vacías y limpia la traducción si se borra el original. Comprueba también qué ocurre al intercambiar los idiomas.",
    example: "translate",
    comment: "Un campo vacío debe dejar la salida vacía.",
  },
  "14": {
    start:
      "Guarda las coordenadas del cuerpo en orden y busca una posición libre para la comida.",
    exercise:
      "Añade una cabeza en cada paso y conserva la cola solo al comer. Prueba los giros rápidos junto al borde.",
    example: "createFood",
  },
  "15": {
    start:
      "Duplica las cartas antes de barajarlas y asigna una identidad distinta a cada copia.",
    exercise:
      "Bloquea la tercera selección mientras se comprueba la pareja. Impide que dos clics sobre una carta cuenten como acierto.",
    example: "shuffle",
  },
  "16": {
    start: "Calcula el tiempo restante a partir del instante de finalización.",
    exercise:
      "Al pausar, conserva los segundos pendientes. Comprueba el reloj después de dejar la pestaña en segundo plano.",
    example: "getRemaining",
  },
  "17": {
    start:
      "Obtén valores aleatorios con la API criptográfica del navegador y limita el índice al alfabeto elegido.",
    exercise:
      "Comprueba que cada grupo seleccionado aporte caracteres y avisa si la longitud es insuficiente.",
    example: "secureRandomInt",
  },
  "18": {
    start:
      "Cuenta las celdas vivas alrededor de cada posición y decide qué sucede en los bordes.",
    exercise:
      "Escribe la generación siguiente en otra matriz. Prueba con tres celdas consecutivas y observa dos ciclos.",
    example: "countNeighbours",
  },
  "19": {
    start: "Cancela la consulta anterior al buscar otra ciudad.",
    exercise:
      "Usa las coordenadas del lugar elegido para pedir la previsión. Prueba dos búsquedas seguidas con la red lenta.",
    example: "startRequest",
  },
  "20": {
    start:
      "Genera una señal de ruido y controla su volumen con una envolvente breve.",
    exercise:
      "Asocia cada sonido a una tecla y a un botón. Prueba golpes seguidos y comprueba que el audio decae.",
    example: "createNoiseBuffer",
  },
  "21": {
    start: "Comprueba las filas, columnas y diagonales después de cada turno.",
    exercise:
      "Haz que la máquina evalúe los movimientos disponibles. Prueba un tablero con una victoria inmediata y otro con empate.",
    example: "getWinner",
  },
  "22": {
    start: "Escapa primero los caracteres que podrían interpretarse como HTML.",
    exercise:
      "Convierte los marcadores de formato a elementos y prueba una línea que mezcle énfasis, enlaces y código.",
    example: "escapeHtml",
  },
  "23": {
    start:
      "Representa cada valor mediante la altura de una barra y registra los intercambios de posición.",
    exercise:
      "Reproduce las operaciones a velocidad regulable. Compara los algoritmos usando la misma entrada inicial.",
    example: "swap",
  },
  "24": {
    start:
      "Elige un color base y transforma sus componentes HSL en valores RGB.",
    exercise:
      "Varía el tono dejando fijas la saturación y la luminosidad. Compara la muestra con el valor hexadecimal copiado.",
    example: "hslToRgb",
  },
  "25": {
    start:
      "Elige una casilla aleatoria y evita repetir la anterior si hay otra disponible.",
    exercise:
      "Acepta un golpe por aparición. Al terminar el tiempo, comprueba que no quede ningún temporizador activo.",
    example: "randomHole",
  },
  "26": {
    start:
      "Construye la URL de la primera página y reserva el espacio para los resultados.",
    exercise:
      "Observa el final de la lista y carga la página siguiente una sola vez. Detén la observación cuando no queden datos.",
    example: "buildFirstPageUrl",
  },
  "27": {
    start:
      "Crea una matriz vacía y resuelve primero el movimiento hacia un solo lado.",
    exercise:
      "Reutiliza esa operación invirtiendo filas o columnas. Comprueba que una ficha fusionada no vuelva a combinarse en el mismo turno.",
    example: "emptyGrid",
  },
  "28": {
    start: "Crea una cuadrícula y guarda el color de cada celda por índice.",
    exercise:
      "Pinta al arrastrar y comprueba que el borrador solo cambia el píxel seleccionado.",
    example: "setPixel",
    comment: "Un cambio de color se aplica a una única celda.",
  },
  "29": {
    start:
      "Pide los datos por nombre o identificador y separa los detalles de especie de las estadísticas.",
    exercise:
      "Comprueba la respuesta cuando no exista el nombre y prueba a volver a un resultado ya consultado.",
    example: "getPokemon",
  },
  "30": {
    start: "Recupera los emojis recientes al abrir el selector.",
    exercise:
      "Filtra por nombre, copia el símbolo elegido y muévelo al principio de la lista sin duplicarlo. Recarga para comprobarlo.",
    example: "loadRecents",
  },
  "31": {
    start:
      "Calcula los vecinos de cada celda sin cruzar los bordes del tablero.",
    exercise:
      "Expande las zonas vacías y marca las celdas visitadas antes de recorrerlas. Prueba una esquina y una bandera.",
    example: "reveal",
  },
  "32": {
    start:
      "Divide ambos textos en líneas conservando el orden y las líneas vacías.",
    exercise:
      "Alinea los fragmentos comunes antes de señalar inserciones y borrados. Prueba dos líneas iguales consecutivas.",
    example: "splitLines",
  },
  "33": {
    start: "Crea el contexto de audio cuando el usuario pulse reproducir.",
    exercise:
      "Conecta el analizador y representa sus bandas de frecuencia en el lienzo. Detén el dibujo al pausar la fuente.",
    example: "ensureAudioContext",
  },
  "34": {
    start:
      "Guarda por separado la puntuación de la partida y el récord persistente.",
    exercise:
      "Suma un punto al pasar cada obstáculo y comprueba que reiniciar conserva la mejor marca.",
    example: "saveBest",
  },
  "35": {
    start: "Asigna un identificador estable a cada tarjeta cuando se crea.",
    exercise:
      "Al soltarla, actualiza la columna y su posición. Recarga para comprobar que se conserva el nuevo orden.",
    example: "createId",
  },
  "36": {
    start:
      "Calcula la luminancia de cada píxel a partir de sus canales de color.",
    exercise:
      "Aplica el filtro sobre una copia de la captura. Compara el resultado con el original sin perder la transparencia.",
    example: "luminance",
  },
  "37": {
    start:
      "Elige una palabra a partir del día y conserva las letras de cada intento.",
    exercise:
      "Marca primero las coincidencias exactas y luego las letras desplazadas. Prueba una palabra con letras repetidas.",
    example: "getDailyWord",
  },
  "38": {
    start:
      "Separa el código de ejemplo del componente que se ejecuta en la página.",
    exercise:
      "Muestra el marcado como texto y prueba dos instancias del componente con atributos diferentes.",
    example: "escapeHTML",
  },
  "39": {
    start:
      "Busca los vecinos válidos de una celda antes de abrir un paso entre ellas.",
    exercise:
      "Guarda el recorrido para poder retroceder cuando llegues a un callejón sin salida. Verifica que la meta sea accesible.",
    example: "getNeighbor",
  },
  "40": {
    start:
      "Separa el cálculo del tipo de cambio del formato local de la moneda.",
    exercise:
      "Intercambia origen y destino, y prueba una moneda sin decimales. Redondea solo al presentar el importe.",
    example: "formatMoney",
  },
  "41": {
    start:
      "Asocia un tono a cada botón y reproduce la serie respetando las pausas.",
    exercise:
      "Activa los controles al terminar la secuencia. Compara cada pulsación y añade un paso tras una ronda correcta.",
    example: "playTone",
  },
  "42": {
    start:
      "Convierte la posición del puntero a coordenadas relativas al lienzo.",
    exercise:
      "Aplica una fuerza según la distancia y comprueba cómo regresan las partículas al retirar el puntero.",
    example: "updatePointer",
  },
  "43": {
    start:
      "Baraja las preguntas manteniendo asociadas las respuestas correctas.",
    exercise:
      "Acepta una respuesta por pregunta y calcula la puntuación al terminar. Prueba a reiniciar sin recargar la página.",
    example: "shuffle",
  },
  "44": {
    start:
      "Consulta el perfil y separa la selección de repositorios del renderizado de las tarjetas.",
    exercise:
      "Ordena los resultados con el criterio elegido y prueba una cuenta sin repositorios públicos.",
    example: "getTopRepos",
  },
  "45": {
    start: "Crea cada pala con su propia posición, tamaño y velocidad.",
    exercise:
      "Limita su movimiento al campo. Prueba el rebote en los extremos y el reinicio después de un punto.",
    example: "createPaddle",
  },
  "46": {
    start: "Guarda los puntos del trazo en coordenadas del lienzo.",
    exercise:
      "Suaviza las curvas con puntos intermedios. Comprueba que dos trazos distintos sigan separados al exportar.",
    example: "midPoint",
  },
  "47": {
    start:
      "Calcula la distancia de Manhattan entre una celda y la meta para movimientos horizontales y verticales.",
    exercise:
      "Compara el recorrido con y sin obstáculos. Prueba también una meta completamente rodeada.",
    example: "manhattan",
  },
  "48": {
    start:
      "Asocia cada comando a una función y a un nombre que puedas filtrar.",
    exercise:
      "Mueve la selección con el teclado y ejecuta la acción con Intro. Al cerrar, devuelve el foco al control anterior.",
    example: "scrollToSection",
  },
  "49": {
    start:
      "Relaciona cada posición con su fila, columna y bloque de nueve celdas.",
    exercise:
      "Valida una entrada contra esos tres grupos y comprueba que las pistas originales no se puedan editar.",
    example: "boxOf",
  },
  "50": {
    start:
      "Convierte la nota MIDI en frecuencia tomando el la central de referencia a 440 Hz.",
    exercise:
      "Inicia el oscilador al pulsar y reduce la ganancia al soltar. Prueba dos notas simultáneas.",
    example: "midiToFrequency",
  },
  "51": {
    start:
      "Lee el tamaño original y presenta los bytes en una unidad fácil de comparar.",
    exercise:
      "Exporta la imagen con varias calidades y compara el peso real. Prueba una imagen que ya esté muy comprimida.",
    example: "formatBytes",
  },
  "52": {
    start:
      "Normaliza la letra introducida y la palabra secreta con el mismo criterio.",
    exercise:
      "Revela todas las posiciones de una letra acertada. Prueba una vocal acentuada y un fallo repetido.",
    example: "normalize",
  },
  "53": {
    start:
      "Genera las tarjetas de artículo con enlaces que funcionen también al abrir otra pestaña.",
    exercise:
      "Intercepta la navegación interna y actualiza la vista al retroceder o avanzar en el historial.",
    example: "articleCard",
  },
  "54": {
    start:
      "Inicializa una posición y una velocidad para cada columna de caracteres.",
    exercise:
      "Desplaza las columnas a ritmos distintos y reinícialas al salir del lienzo. Recalcula el área al cambiar de tamaño.",
    example: "createDrop",
  },
  "55": {
    start: "Agrupa los movimientos con una clave que incluya el año y el mes.",
    exercise:
      "Calcula los totales del periodo elegido y comprueba el paso de diciembre a enero con dos gastos de la misma categoría.",
    example: "toMonthKey",
  },
  "56": {
    start:
      "Divide el texto en grafemas para mantener unidos los emojis compuestos.",
    exercise:
      "Aplica un retraso progresivo y prueba una frase con tildes. Comprueba también la opción de movimiento reducido.",
    example: "splitGraphemes",
  },
  "57": {
    start: "Busca el primer hueco disponible desde la base de la columna.",
    exercise:
      "Después de colocar una ficha, cuenta las consecutivas en cuatro direcciones. Prueba una columna llena y una victoria diagonal.",
    example: "getAvailableRow",
  },
  "58": {
    start:
      "Carga la lista de países y conserva una copia para restablecer los filtros.",
    exercise:
      "Combina la búsqueda por nombre con el filtro de región. Prueba una consulta sin coincidencias.",
    example: "fetchCountries",
  },
  "59": {
    start: "Guarda los límites del plano complejo antes de ampliar una región.",
    exercise:
      "Asocia cada píxel a un número complejo y colorea según las iteraciones. Vuelve a la vista anterior para comprobar el encuadre.",
    example: "saveSnapshot",
  },
  "60": {
    start:
      "Localiza la figura seleccionada por su identificador dentro del documento SVG.",
    exercise:
      "Traduce el movimiento del puntero a las coordenadas del dibujo. Duplica una figura y mueve solo la copia.",
    example: "findShape",
  },
  "61": {
    start:
      "Representa cada figura como una cuadrícula y dibuja únicamente sus celdas visibles.",
    exercise:
      "Actualiza la formación como un grupo y comprueba los impactos después de retirar una figura del borde.",
    example: "drawSprite",
  },
  "62": {
    start:
      "Normaliza el texto antes de traducir cada carácter a una secuencia de puntos y rayas.",
    exercise:
      "Distingue la pausa entre letras de la pausa entre palabras. Codifica y descodifica una frase corta para verificar el resultado.",
    example: "normalizeText",
  },
  "63": {
    start:
      "Registra las lecturas y escrituras que interceptan los manejadores de un Proxy.",
    exercise:
      "Relaciona cada propiedad con las funciones que la leen. Cambia una propiedad y observa qué partes de la vista se actualizan.",
    example: "appendToLog",
  },
  "64": {
    start:
      "Obtén las zonas horarias disponibles en el navegador y valida las elegidas.",
    exercise:
      "Formatea un mismo instante para distintas ciudades. Compara dos lugares que estén en días diferentes.",
    example: "getSupportedZones",
  },
  "65": {
    start:
      "Reserva una posición vacía y asigna una parte de la imagen a cada pieza.",
    exercise:
      "Permite mover solo una pieza adyacente al hueco. Mezcla haciendo movimientos válidos para que siempre exista solución.",
    example: "getMovePath",
    comment: "El hueco determina qué piezas se pueden desplazar.",
  },
  "66": {
    start:
      "Calcula el instante del próximo pulso a partir del tempo y del compás.",
    exercise:
      "Programa el audio con el reloj de AudioContext. Comprueba el acento del primer pulso al cambiar de tempo.",
    example: "advanceNote",
  },
  "67": {
    start:
      "Asigna a cada partícula una dirección, una velocidad y un tiempo de vida.",
    exercise:
      "Actualiza su trayectoria y opacidad en cada fotograma. Retira las partículas agotadas para que no crezca la lista.",
    example: "createParticle",
  },
  "68": {
    start:
      "Guarda el identificador, el título y el contenido de cada nota en el navegador.",
    exercise:
      "Edita una nota sin conexión, vuelve a abrirla y comprueba que la última versión siga disponible.",
    example: "saveNotes",
  },
  "69": {
    start:
      "Muestra como texto los caracteres especiales del contenido en el que buscas.",
    exercise:
      "Compila el patrón dentro de un bloque de control de errores. Prueba un patrón inválido y otro con varias coincidencias.",
    example: "escapeHTML",
  },
  "70": {
    start:
      "Separa la mejor marca guardada de los datos temporales de la partida.",
    exercise:
      "Actualiza el salto según el tiempo transcurrido. Comprueba que reiniciar después de una colisión restaure la posición inicial.",
    example: "loadRecord",
  },
  "71": {
    start:
      "Genera suficientes filas de prueba para comparar el coste de pintarlas todas.",
    exercise:
      "Calcula el primer índice visible a partir del scroll y añade un pequeño margen de filas. Salta al final de la lista para detectar huecos.",
    example: "generateContacts",
  },
  "72": {
    start:
      "Relaciona cada indicador con una diapositiva y actualiza el indicador activo al desplazarte.",
    exercise:
      "Prueba los botones y el gesto táctil. Verifica que ambos dejen seleccionada la misma imagen.",
    example: "updateIndicators",
  },
  "73": {
    start: "Convierte la frecuencia detectada en la nota musical más cercana.",
    exercise:
      "Calcula la desviación respecto a esa nota y prueba con un tono de referencia. Restablece el indicador al quedar en silencio.",
    example: "frequencyToNote",
  },
  "74": {
    start:
      "Cuando un objeto salga del lienzo, conserva el exceso de desplazamiento al llevarlo al lado opuesto.",
    exercise:
      "Prueba movimientos diagonales rápidos y colisiones entre objetos de distintos tamaños.",
    example: "wrap",
  },
  "75": {
    start:
      "Extrae los dígitos del campo y detecta el formato de tarjeta a partir del prefijo.",
    exercise:
      "Separa el formato visual de la validación. Comprueba el borrado y el pegado con datos de prueba.",
    example: "detectBrand",
  },
  "76": {
    start:
      "Lee el perfil de la pestaña y prepara un identificador para distinguir al remitente.",
    exercise:
      "Abre dos pestañas del mismo origen y envía un mensaje desde cada una. Comprueba que cada mensaje aparezca una sola vez.",
    example: "readJSON",
  },
  "77": {
    start:
      "Obtén primero los identificadores de las noticias y pide después el detalle de cada una.",
    exercise:
      "Conserva el orden original aunque las peticiones terminen en otro orden. Prueba una noticia eliminada.",
    example: "getStoryIds",
  },
  "78": {
    start:
      "Representa cada torre como una pila y mueve solo el disco superior.",
    exercise:
      "Rechaza un disco grande sobre uno pequeño. Con tres discos comprueba que puedes terminar en siete movimientos.",
    example: "minimumMoves",
    comment: "Cada disco adicional exige mover dos veces la pila anterior.",
  },
  "79": {
    start:
      "Convierte cada preajuste en un conjunto editable de colores y posiciones.",
    exercise:
      "Ordena las paradas al generar el degradado. Intercambia dos controles y compara la vista con el CSS copiado.",
    example: "presetToState",
  },
  "80": {
    start: "Solicita permiso para compartir la pantalla desde un clic.",
    exercise:
      "Recoge los fragmentos de MediaRecorder y genera el archivo al detener la grabación. Libera las pistas también si se cancela.",
    example: "checkSupport",
    comment: "Comprueba las API disponibles antes de pedir permisos.",
  },
  "81": {
    start:
      "Calcula la posición de cada nodo antes de dibujar las líneas entre padres e hijos.",
    exercise:
      "Inserta valores menores y mayores que la raíz. Comprueba la distribución con una secuencia ya ordenada.",
    example: "createEdge",
  },
  "82": {
    start:
      "Marca la plantilla elegida y ajusta el lienzo a las proporciones de la imagen.",
    exercise:
      "Dibuja los textos sobre el fondo. Prueba un mensaje largo y comprueba los márgenes de la imagen exportada.",
    example: "markSample",
  },
  "83": {
    start: "Calcula una posición sobre la órbita a partir del tiempo simulado.",
    exercise:
      "Separa la velocidad de la simulación del zoom de la cámara. Pausa el tiempo y comprueba que puedes cambiar el encuadre.",
    example: "pointOnOrbit",
  },
  "84": {
    start: "Distingue los bytes del mensaje de su representación en Base64.",
    exercise:
      "Comprueba el recorrido de ida y vuelta con tildes y emojis. Muestra un aviso si el texto recibido tiene un formato incorrecto.",
    example: "bytesToBase64",
  },
  "85": {
    start: "Crea cada bola con posición, radio y velocidad propios.",
    exercise:
      "Actualiza la caída según el tiempo transcurrido. Prueba el rebote contra una pared y el choque de dos bolas de distinto tamaño.",
    example: "spawnRandom",
  },
  "86": {
    start: "Espera una pausa en la escritura antes de consultar Wikipedia.",
    exercise:
      "Descarta las respuestas de búsquedas anteriores. Borra el campo durante una consulta y comprueba que los resultados no reaparezcan.",
    example: "debounce",
  },
  "87": {
    start: "Calcula qué fotos siguen visibles después de aplicar un filtro.",
    exercise:
      "Asigna a cada foto una identidad estable durante el cambio de vista. Prueba a volver desde el detalle con otro tamaño de ventana.",
    example: "getVisiblePhotos",
  },
  "88": {
    start: "Calcula la posición del puntero respecto al borde de la tarjeta.",
    exercise:
      "Convierte las coordenadas en una rotación y restaura la posición inicial al salir. Prueba la interacción después de hacer scroll.",
    example: "getRelativePoint",
    comment: "El origen aquí es la esquina de la tarjeta, no la ventana.",
  },
  "89": {
    start:
      "Convierte la posición de reproducción de segundos a minutos y segundos.",
    exercise:
      "Sincroniza la barra con el vídeo y calcula el instante elegido al pulsarla. Prueba antes de que se conozca la duración.",
    example: "formatTime",
  },
  "90": {
    start:
      "Lee la lista de mandos disponibles y descarta las entradas desconectadas.",
    exercise:
      "Representa botones y ejes en cada fotograma. Comprueba la zona muerta con el mando en reposo y vuelve a conectarlo.",
    example: "readGamepads",
  },
  "91": {
    start:
      "Normaliza las fechas al comienzo del día para comparar la selección con la cuadrícula.",
    exercise:
      "Calcula el primer día de la semana y rellena las celdas contiguas. Prueba febrero de un año bisiesto.",
    example: "startOfDay",
  },
  "92": {
    start:
      "Representa el tablero como una matriz y calcula las celdas que ocupa cada barco.",
    exercise:
      "Descarta las posiciones que se salen del tablero o se solapan. Evita contar dos veces un disparo repetido.",
    example: "getShipCells",
    comment: "Calcula la posición de cada segmento antes de colocar el barco.",
  },
  "93": {
    start:
      "Convierte los grados a radianes antes de llamar a las funciones trigonométricas.",
    exercise:
      "Distingue el valor calculado del redondeo en pantalla. Comprueba el seno de 90 grados y una división por cero.",
    example: "toRadians",
  },
  "94": {
    start: "Normaliza el texto y cuenta las apariciones de cada palabra.",
    exercise:
      "Ordena las frecuencias y compara dos versiones de un párrafo. Prueba también una entrada de solo espacios.",
    example: "getWordFrequencies",
  },
  "95": {
    start: "Separa las coordenadas de la pantalla de las del dibujo.",
    exercise:
      "Invierte la traslación y la escala al dibujar. Amplía sobre el cursor y comprueba que el punto señalado permanece fijo.",
    example: "screenToWorld",
    comment: "Deshaz primero el desplazamiento y luego la escala.",
  },
  "96": {
    start:
      "Crea una notificación con identificador propio para poder retirarla de forma independiente.",
    exercise:
      "Combina el cierre manual con el temporizador. Cierra la primera de varias notificaciones y comprueba el orden de las restantes.",
    example: "notify",
  },
  "97": {
    start:
      "Distingue objetos, listas, valores nulos y tipos primitivos antes de mostrar el árbol.",
    exercise:
      "Asigna una ruta a cada nodo para poder plegarlo. Prueba dos claves iguales en ramas distintas y una entrada inválida.",
    example: "getType",
  },
  "98": {
    start:
      "Crea una textura y selecciona su columna a partir del punto de impacto del rayo.",
    exercise:
      "Traza un rayo por columna de pantalla. Comprueba que una pared frontal se vea recta al acercarte.",
    example: "createTexture",
  },
  "99": {
    start:
      "Separa los datos iniciales de la partida de los multiplicadores obtenidos al comprar mejoras.",
    exercise:
      "Calcula los ingresos automáticos según el tiempo transcurrido. Comprueba el saldo justo antes y después de una compra.",
    example: "createInitialState",
  },
};
