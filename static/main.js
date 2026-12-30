const TOTAL_DAYS = 31;

const SPECIAL_DAYS = [5, 20, 25, 31];



const state = {

daysData: {},

maxUnlocked: 0,

serverMonth: null,

serverDay: null,

currentDay: null

};



const KITTY_PHRASES = [

"Cada día a las 00:20 se desbloquea un nuevo sobre para ti 🎀",

"Regula la luz de lámpara arriba si lees de madrugada 🕯️",

"Feliz cumpleaños y feliz Navidad, Lucero ✨",

"Hay notas de voz escondidas en cada sobre desbloqueado 🎶"

];



document.addEventListener('DOMContentLoaded', () => {

initLampControl();

initKittyInteraction();

initModalControls();

fetchViewerData();

// Revisa automáticamente cada 30 segundos por si cruza las 00:20 mientras está dentro

setInterval(fetchViewerData, 30000);

});



function initLampControl() {

const slider = document.getElementById('lamp-slider');

slider.addEventListener('input', (e) => {

const val = Number(e.target.value);

const brightness = val / 100;

const warmth = ((105 - val) / 50) * 0.28;

document.documentElement.style.setProperty('--lamp-brightness', brightness.toFixed(2));

document.documentElement.style.setProperty('--lamp-warmth', warmth.toFixed(2));

});

}



function initKittyInteraction() {

const kitty = document.getElementById('kitty-companion');

const speech = document.getElementById('kitty-speech');

let idx = 0;



kitty.addEventListener('click', () => {

idx = (idx + 1) % KITTY_PHRASES.length;

speech.textContent = KITTY_PHRASES[idx];

});

}



const PUBLISHED_UP_TO_DAY = 31;



// Completa o ajusta los nombres exactos de tus archivos dentro de ./static/uploads/

const STATIC_DAYS_1_TO_31 = {

1: {
  titulo: "El inicio de un mes especial",
  carta: "Talvez este inicio de mes significa para ti nuevos aires, me gustaría darte esta bienvenida con estas letras que te dedico a ti, puedes mirarlo como un regalo de cumpleaños, aunque de eso voy a hablarlo más adelante. Disfruta poder leerlo, espero que te guste. (posdata: algunos audios no me saldrán bien)",
  imagen: "./static/uploads/dia_1_images.jpg",
  audio: "./static/uploads/dia_1_20261204_194924.m4a"
},

2: {
  titulo: "Contraste de días y la perseverancia",
  carta: "Es claro que para ti talvez estos días me hayas sentido desganado o con muchas cosas encima. No te miento que si me he sentido cansado y pasaron unas que otras cosas que si me afectaron tanto en mis notas como en mi día a día. Pero si hay algo es que no me permitiría no darte algo por tu día especial.",
  imagen: "./static/uploads/dia_2_2cdd4741aa9c99678f644842231d3616.jpg",
  audio: "./static/uploads/dia_2_20261204_202214.m4a"
},

3: {
  titulo: "Una pequeña explicación",
  carta: "Talvez deba explicarte cómo funciona esto primero, pero decidí mostrarte lo antes primero para que puedas expresar tu genuina reacción ante este detalle que te puedo hacer. El proceso es simple y lo intentaré describir de manera sencilla. Es una interfaz, probablemente local o tipo aplicación donde tengo un código y desde ahí lo modifico, lo que tú vas a ver son las letras, imágenes y canciones todo con mucho respeto hacia ti.\r\nEl propósito es que te sientas cómoda leyéndolo, no sé si te voy a pasar el producto final o los primeros 5 días que serán por tu cumpleaños, pero lo haré de forma progresiva y que no se pueda saltar, ya veré como programarlo para que pueda seguir esto y darle unos detalles más, espero te guste.",
  imagen: "./static/uploads/dia_3_dia_3.jpg",
  audio: "./static/uploads/dia_3_20261204_204035.m4a"
},

4: {
  titulo: "La previa justo antes del evento principal",
  carta: "Talvez esta noche llegues a pensar mucho o celebrarlo o estar muy feliz, dependiendo como veas tú tu propio cumpleaños, a mí me gustaría poder apoyarte y entenderte, al lado tienes la foto de la luna justo el día que naciste. A veces también me pongo a pensar y profundizar mucho en lo que significa un cumpleaños, lo importante que es para uno y para otros no, lo que nos dice que cada año crecemos más y más, y como al pasar de los años hay personas que siguen acá y otras que se van. Si he decidido hacerte este detalle por el día de tu cumpleaños es de todo menos obligado por mí mismo, de verdad siento que es lo suficientemente importante el recordarte tu valor con este tipo de cosas porque algo que me gusta es poder buscar tu bien también. Aunque pienses que no es necesario o veas esto de otra manera, entiendo que hay veces que tenemos miedo, rechazo, emoción o ilusión con algunas cosas, es parte de nosotros, independientemente de lo que signifique para ti ese día, siempre tendrás a gente como yo, que sin importar el pasar del tiempo decidimos invertir parte de nosotros y nuestro esfuerzo para hacerte recordar siempre lo valiosa que eres. Nunca lo olvides sí?",
  imagen: "./static/uploads/dia_4_m-phase-5.webp",
  audio: "./static/uploads/dia_4_20261204_210230.m4a"
},

5: {
  titulo: "FELIZ FELIZ FELIZ MUY FELIZ CUMPLEAÑOSS",
  carta: "Con antelación a lo escrito el día anterior, te escribo esto como mi acto de presencia bajo las posibilidades de hoy en día, este proyecto lo he estado codeando antes de este día. Sin embargo, aun así, te respondo con la misma emoción que te puedo responder justo ese día que es especial para ti y en todos a los que les importa, no solo te indica que cumples años, hace recordar que un día como hoy viniste al mundo. Un día como hoy escribiste tu propia historia desde el comienzo, con dificultades o no, con pesares o no, con obstáculos o no, tu camino te ha llevado a este punto donde te encuentras, no es un sermón. Es una invitación a seguir intentándolo, a seguir esforzándote cada día, aun con personas que van y vienen, aún con gente que solo ha estado un rato y se fue, o con personas que a lo largo de años que conoces siguen ahí incluso si no importan tanto como antes. Reconozco y sé que pasaste por mucho hasta aquí y me alegra, me alegra de verdad que no te hayas rendido, aunque no te lo digo siempre, siempre voy a estar orgulloso de la mujer que te diriges a ser y ya eres. Incluso si siempre no puedo estar ahí siempre tengo esa intención de querer saber cómo estás, independientemente del trato que reciba, si me da una felicidad que te sientas y puedas mejorar cada vez más y más, recuerda, esta vida te va a poner retos que quiere que logres superarlos y tú más que nadie sabe lo capaz que eres y que un día todo aquello que sufriste, todo aquello que lloraste o lidiaste, lo recuerdes como algo que te hizo más fuerte que a pesar de eso no te rendiste y en base a eso diste frutos, porque sé que será así. A mí si me gustaría poder estar en cada logro, en cada caída, en cada éxito que logres de la manera que a ti más te resulte cómodo. No es por otras cosas malas ni que no tienen nada que ver, es por ese simple hecho tal como alguien se comportaría si le importase una persona es el estar presente para ese alguien por intención genuina. Feliz cumpleaños una vez más, para los años pasados, para este año y los años que vienen. De todo corazón espero que vayas a poder pasar bien este día o que lo hayas llegado a pasar bien, es muy probable que no esté en gran parte del día y no esté en físico, pero intentaré estar de otras maneras acompañándote y espiritualmente también. (la imagen es en sentido de humor, no es por faltar respeto, solo una pequeña muestra de afecto con algo que te gusta para ti).",
  imagen: "./static/uploads/dia_5_94b5a90294a8d0739e9dbbf864b0a5f6.jpg",
  audio: "./static/uploads/dia_5_20261204_213751.m4a"
},

6: {
  titulo: "Nuevas oportunidades para un nuevo número",
  carta: "Hoy es tu primer día teniendo 21 años, la verdad me da alegría el ver que los dos crezcamos, me gustaría de verdad acompañarte en cada momento de tu vida posible y que estés de acuerdo en eso. Mientras tanto espero que sigas disfrutando de estas letras. (esta imagen por más que también tenga sentido gracioso es como un aire para ti y que puedas motivarte a decidir mejor el rumbo de tu vida, justo como el perrito se mira al espejo).",
  imagen: "./static/uploads/dia_6_dia_6.jpg",
  audio: "./static/uploads/dia_6_20261207_005610.m4a"
},

7: {
  titulo: "Inicio de Semana",
  carta: "Buenos días, buenas tardes, buenas noches, buenas madrugadas, te deseo un buen momento sea cual sea el momento cuando me lo escribas. Como tal lo dice este título inicia una nueva semana, tómalo como un día con nuevas posibilidades, ya sea de mejorar en tus estudios, empezar a cuidarte mejor, a hacer eso que querías hacer siempre, poder trabajar y comprarte cosas que quieras y mucho más, recuerda que siempre voy a estar apoyándote desde mis posibilidades, siempre buscaré tu bienestar.",
  imagen: "./static/uploads/dia_7_xiao-xiao.gif",
  audio: "./static/uploads/dia_7_20261207_011939.m4a"
},

8: {
  titulo: "¿Cómo serían estos días?",
  carta: "El significado de este título es que como se sabe estas cartas son anacrónicas, es decir, son escritas uno o más días antes de cuando están por salir, es por eso que tal vez una de mis letras pueda sonar de manera diferente según el día en el que te encuentres o en el momento que vuelvas a leerlo. Ante esto, buscaré ser más compasivo y conectado hacia ti desde mis posibilidades:\r\nSea cual sea la situación me gustaría recordarte que muchas veces tiene que llover fuerte para poder tener un arcoíris muy bonito, incluso si hoy sientes que puede haber cosas mal en tu vida, te invito a confiar y tener esperanza y el valor suficiente como para cambiar esa situación, todo está en tus posibilidades y solo tu debes creer en ti.",
  imagen: "./static/uploads/dia_8_24e66ce67a0a25404bd0f45d6e63de1d.jpg",
  audio: "./static/uploads/dia_8_20261207_005959.m4a"
},

9: {
  titulo: "Un poco de chocolate caliente para el alma",
  carta: "Es una frase que mi profesor de física nos solía dar como motivación para seguir estudiando nuestras carreras y lograr nuestros sueños. Aunque el mensaje guarda más correlación con el otro día, me gustaría poder dejarte a ti una frase a pesar de que talvez no me pueda salir bien.\r\nEn esta vida puede pasar de todo, gente que te cae bien, gente que te cae mal, gente que te lastima y te acompaña, pero lo que nunca se puede manipular es tu ser mismo, no hay nada más importante que ti que tu propio ser, englobando lo que significas con tus atributos y tus defectos. No está mal aceptar que tienes errores. No está mal que quieras lidiar tus problemas sola. No está mal que pidas ayuda en algunas situaciones. No está mal mostrar vulnerabilidad si es propio de nuestra humanidad. Lo único que está mal es que dejes de ser tú misma y eso solo lo decides tú y siempre tú. Me importas mucho y estas cartas no hacen más que confirmártelo una vez más.",
  imagen: "./static/uploads/dia_9_dia_9.jpg",
  audio: "./static/uploads/dia_9_20261207_013448.m4a"
},

10: {
  titulo: "¿Y yo?",
  carta: "Aunque te lo preguntes poco qué hay acerca de mi situación, la verdad no es un tema por el cual juzgar, depende más de ti y yo busco tu bienestar. Sin manchar más de lo que son estas cartas para ti, si me gustaría avisarte que talvez en estos días me encuentre descansando de lo que significó este año para mi o talvez me encuentre haciendo otras cosas como ayudar trabajando o viendo que puedo seguir haciendo más para crecer en mi carrera, la cosa es que a pesar de lo que pueda hacer no me voy a olvidar de siempre preguntarte por ti, estando siempre accesible a lo que puedas necesitar o al apoyo que puedas querer en todo momento, las razones? no hay una en específico, solamente me gusta ser así contigo independientemente de cómo tomes eso. Espero de verdad te encuentres bien.",
  imagen: "./static/uploads/dia_10_a0f6d8722e2ca13e433591c68bc5401f.jpg",
  audio: "./static/uploads/dia_10_20261207_014309.m4a"
},
  
11: {
  titulo: "Pequeñas cosas provocan mucho",
  carta: "Este título para este día puede talvez ser curioso en cuanto su significado. Muchas veces pensamos, sobre todo si se trata de una sociedad de idiosincrasia materialista o muy exagerada, que para generar emociones muy fuertes y muy intensas hace falta hacer cosas exageradamente notorias y la verdad es que, si bien hay personas que creen así no es necesariamente verdad, hay pequeñas cosas, sencillas a primera vista que para una persona importan mucho, no se trata de qué tiene que ser ese detalle o cosa, si es caro o barato, si es muy complejo o simple. Lo que importa es lo que conlleva, no es lo mismo dar un iPhone que buscar un collar una prenda que de verdad quieres, y viceversa, no es lo mismo conformarte con algo simple, rápido que poder recibir algo que sabes que se siente el esfuerzo. El valor no está en el material, está en lo que significa para ti, es de tu propio juicio tenerlo así, porque, aunque no lo creas, un simple \"¿Necesitas ayuda?\" o un \"¿Cómo estuvo tu día?\" cambia bastante a una persona, y con esto aprovecho en decirte que yo confío en las capacidades que tienes tú como persona. El cambio lo puedes hacer tú y tú misma debes ser la primera persona de confiar en ti sin dudarlo. Sé que puedes hacer grandes cosas y si es que sufres nadie te va a tachar por débil, es lo más humano que podemos expresar y eso mismo nos fortalece espiritualmente, la compasión y el apoyo en los momentos más difíciles.",
  imagen: "./static/uploads/dia_11_dia_11.jpg",
  audio: "./static/uploads/dia_11_20261208_204235.m4a"
},
    
12: {
  titulo: "A mitad de la espera",
  carta: "¿Es rápido como pasa el tiempo no? Aunque probablemente sean días tempranos a momento de que te escribo estas letras, puedo sentir como el pasar de los días pronto me lleve a este día de acá, no sé qué cosas habrán pasado, solo sé que cada día, cada segundo pueden ser oportunidades. Es así que te invito a talvez no dejar pasar el tiempo, claro, todo con tu ritmo y cómo te sientes más cómoda, nuestras responsabilidades más que una presión podemos verlo como un espacio donde nuestras acciones siembran el futuro que después tendremos. No en el sentido de que te diga oye tienes que hacer esto, si no, demostrarnos a nosotros mismos que tan conscientes somos para poder dirigir nuestra vida a aquellas cosas que queremos. Si en algún punto sientes que talvez no aprovechas mucho eso, no seas tan dura contigo misma, cada quien tiene su historia, sus pros y sus contras y el ritmo al que crece, para nosotros importa más lo que podemos hacer nosotros mismos que compararnos a lo que pueden hacer los demás. Siéntete orgullosa de dónde estás ahora y hasta dónde puedes llegar a crecer sí? Ese mérito y esfuerzo no te lo quita nadie y nadie más que tú puede decidir su historia.",
  imagen: "./static/uploads/dia_12_dia_12.jpg",
  audio: "./static/uploads/dia_12_20261208_205421.m4a"
},  
  
13: {
  titulo: "¿Qué hay de ti?",
  carta: "Si algo que me he dado cuenta y pido perdón por esto es que no he llegado a preguntar directamente acerca de ti. En mi caso al menos, suelo escuchar muy poco este tipo de palabras. Sin embargo, siento esa intención de poder preguntártelo a ti. ¿Te has sentido bien estos días? ¿Llegaste a comer bien? Se que esto es muy anacrónico y no puedo escucharte, pero me gustaría poder hacerlo, es como comunicarnos y que en medio haya un espejo. Sin mucho drama puedo decir que, hay cosas que pueden salir bien o mal, pero lo que importa es que podamos seguir siendo nosotros mismos y no perdamos la fe. En mi tienes una persona que es capaz de poder escucharte en las noches que talvez nadie pueda o quiera, nunca olvides que eres alguien de mucho valor, nadie puede hacerte de menos y ni siquiera pisotearte, ya sea si hay días buenos o difíciles me gustaría animarte a nunca perder las esperanzas y seguir dando lo mejor de ti, sí?",
  imagen: "./static/uploads/dia_13_4d2b882b52f25b18167aebc895ebfe53.jpg",
  audio: "./static/uploads/dia_13_20261208_210701.m4a"
},
    
14: {
  titulo: "Tranquilidad para un domingo",
  carta: "Sea el momento donde puedas leer esto, ya sea en los primeros momentos o en los últimos momentos de este día, me gustaría poder ayudarte a transmitir un poco de calma entre tanto caos que puedas sentir. Recuerdo lo que me comentaste acerca de estos días que te llega a impacientar y no puedas disfrutar este día como un pequeño descanso de la semana que puedas tener. Es de mi agrado poder hacerlo desde mis posibilidades si es que me lo permites, ya que, aunque no esté físicamente ahí me gustaría poder darte buenos ratos en este tipo de momentos. Creo que te lo llegue a comentar anteriores veces y es poder transmitirte lo que es la tranquilidad de una tarde muy tranquila, juntando snacks o preparando un postre y hacer muchas cosas que te gustan, escribir, leer, dibujar, mirar animes, escuchar canciones, todo con la menor interrupción posible. Se que no puede pegar mucho como antes, pero algo que no se puede negar es esa calma que te puede llegar a transmitir ciertas acciones como mirar películas del estilo de A Silent Voice o el viaje de Chihiro, conexiones profundas con canciones o liberar tus pensamientos en los dibujos que puedas hacer, sería bueno un espacio de sanación y conexión contigo misma, y me gustaría poder ayudarte a que fuera posible así.",
  imagen: "./static/uploads/dia_14_37ced7fb95463b0c79376bd5471e6572.jpg",
  audio: "./static/uploads/dia_14_20261208_211546.m4a"
},
    
15: {
  titulo: "Sé tu mejor versión",
  carta: "Te saludo otra vez, Lucero. Para este día me gustaría poder animarte más a ser tu mejor versión, no como presión de que debes serlo sí o sí, si no como una invitación y un reto a demostrarte a ti misma tu mejor versión para siempre. No hay nada más reconfortante que saber que puedes estar en tu mejor versión y saber que es por tu esfuerzo. El cambio no se da de la noche a la mañana y muchas veces es el proceso de cambio lo que disfrutamos y cuando nos damos cuenta es solo es boom de todo lo que hemos ido armando y aquello que nos confirma. Dando paso a paso, ladrillo a ladrillo hasta formar un castillo, muchas veces nos desanimamos por pensar que es un camino largo, pero son esas pequeñas acciones, esas pequeñas rutinas que poco a poco las asimilamos y se acumulan que pueden ayudarnos a sentir ese proceso sin tanta presión. Hay un dicho que me gustaría recordarte, hoy puedes ser mejor que antes y mañana serás mejor que hoy (perdón si lo dije incorrectamente), siempre me tendrás como ese apoyo por si lo necesitas, nunca lo olvides.",
  imagen: "./static/uploads/dia_15_93dd9439794b2cef22c84e7aaadbbd5d.jpg",
  audio: "./static/uploads/dia_15_20261208_214113.m4a"
},
  
16: {
  titulo: "Quiérete un poco más todos los días",
  carta: "Las letras de este día van dirigidas a sentir más cariño por tu propia parte, no en el sentido de ser egocéntrico, narcisista o extremos vistos malos en muchos casos. Me refiero a tener una autoestima más alta, sé que puede pasar seguido compararte con otras vidas de tu entorno o en redes, incluso sin querer hacerlo, ante esto puedes tener la voluntad de hacer muchas cosas a tu favor, míralo más como un progreso personal que una meta y que todos se den cuenta. El verdadero cambio solo lo ves tú y eso es lo que cuenta y pueden empezar por cosas muy simples, aprender algo sencillo en 5 minutos, leer páginas de libros, hacer ejercicio 30 minutos, tener momentos contigo misma a solas y descubrirte, preocuparte por lo que comes y por como cuidas tu cuerpo, son acciones que no solo te benefician en salud si no a tu bienestar completo y eso provoca que vayas mejorando día a día. Tú eres totalmente capaz de poder, nunca lo olvides.",
  imagen: "./static/uploads/dia_16_1808f5e960d562fe7a855d8be63de2ba.jpg",
  audio: "./static/uploads/dia_16_20261209_211907.m4a"
},
  
17: {
  titulo: "Un poco de nostalgia sana también alegra las noches",
  carta: "Aclarando un poco y marcando distancia respecto a lo que es pensar en el pasado y lo que es recordar buenos momentos de nostalgia, puedes considerar a lo último como un pequeño recordatorio de cómo eran las cosas antes, ya sea recuerdos de tu niñez o de la pandemia, en lo general suelo tener pensamientos así cuando me encuentro solo y libre, recordar épocas como de Youtube 2017 o el roblox de antes de pandemia, es una nostalgia de niño que a mí me llega a reconfortar y sé que también puedes sentir algo similar, también concentrándonos en lo que alegra recordar de una forma que no olvidemos todo, más bien de poder apreciar esos recuerdos bonitos. Muchas veces podemos necesitar un motor así para seguir motivados y con una razón y fe en alto en cumplir nuestros sueños.",
  imagen: "./static/uploads/dia_17_dia_17.png",
  audio: "./static/uploads/dia_17_20261209_212926.m4a"
},
  
18: {
  titulo: "Aprecia bien lo que tienes mientras lo tienes",
  carta: "Muchas veces nos recalcan eso a pesar de que lo llegamos a tomar en cuenta, la mejor forma de poder apreciar eso es desde la verdadera intención sin siquiera tener la noción de eso. Aunque si cuesta pensar que eso pasará, siempre podremos tener la oportunidad de demostrarle a nuestras personas importantes y personas que nos quieren cuánto los apreciamos si es que nosotros queremos hacerlo. El tiempo no sabemos, pero siempre podremos ser capaces de demostrarlo, también puedes considerarlo como una oportunidad para poder acercarte a familiares y amistades que siempre te han apoyado y que sientes igual estima por ellos.",
  imagen: "./static/uploads/dia_18_6cbdcdf2cc1d8a11b9fdf6ca4e807c3d.jpg",
  audio: "./static/uploads/dia_18_20261209_215746.m4a"
},
  
19: {
  titulo: "¿Un día simple?",
  carta: "Independientemente de qué puedas estar pasando por estos días exactamente, recuerda que te escribo desde incluso semanas atrás así que trato de conectar contigo de algo que incluso va más allá del tiempo. Tal vez por tu cabeza haya pasado unos días ¿Qué estoy haciendo? ¿Hacia dónde voy? y es normal hacerlo la verdad, como manera de animarte yo creo y te comparto esto: a veces en los días más ordinarios suelen ocurrir cosas que cambian tu vida por completo, mientras tanto puedes vivir tu vida de la manera que te guste y te sientas más cómoda siendo tú misma. Una prueba de ello es el día en que te conocí por Roblox, no hacía nada más que probar jugar algo y estaba siendo yo mismo hasta que hablamos y estaría mintiendo si te dijera que eso no me cambió la vida, hoy en día puedes tener en claro la estima que te tengo y cómo siempre me puedo preocupar por ti.",
  imagen: "./static/uploads/dia_19_dia_18.jpg",
  audio: "./static/uploads/dia_19_20261209_212444.m4a"
},
  
20: {
  titulo: "El día numero 20",
  carta: "Tal vez es un número común para ti. Quiero explicarte esta importancia y poder transmitírtela en estas letras. Este número por mi parte me ha acompañado en tantos lados, en tantas cosas y en cada etapa de mi vida y todavía no sé la razón del porqué. En cada ejercicio que resuelvo, los cálculos que hago, lo que pasó en mis relaciones sociales, fechas, o hasta en mi día a día con rutas, carteles, el dinero que tengo a diario, y más coincidencias, suele aparecer más seguido de lo que me pongo a pensar, tal vez no logre conectarte mucho con lo que quiero decir, pero tener esas coincidencias me hace sentir que mi vida tiene una identidad por sí misma, que cada cosa que hago es por razones y están destinadas a algo, es una sensación de reconfortancia y ser único que podría decir que también puedes tenerla tú. No con un número necesariamente, si no con más cosas de la vida, una canción, un juego, algo que te de identidad a ti misma y no te haga sentir perdida entre todo lo extenso que puede haber, te ayuda a saber mucho de ti misma.",
  imagen: "./static/uploads/dia_20_dia_20.jpg",
  audio: "./static/uploads/dia_20_20261209_233622.m4a"
},

21: {
  titulo: "A tan pocos días",
  carta: "Es increíble pensar como avanza el tiempo, incluso datando el día en que te escribo esta carta puedo sentir como avanza rápido. Es probable que a este punto hayas pasado por muchas cosas en este mes que te den una idea de cómo te pudo haber ido esta vez en este mes, incluso si lo consideras una mala racha eso no tiene derecho a quitarte la oportunidad de cerrar el año de buena manera, siempre valorando lo que tienes ahora y apuntando siempre a ser mejor que ayer. Con este discurso no busco ser genérico en decir que a pesar de todo lo malo que pueda pasar siempre habrá algo bueno por mínimo que sea, busco conectar contigo e intentar comprenderte, la vida muchas veces no es de color rosa y eso lo entendimos bien este año. Aún con todo eso encima sin importar lo golpeados o dolidos que estemos, te invito a intentarlo una vez más, siempre tomándote un tiempo para ti en seguir teniendo esas energías para buscar mejorar, ya que uno solo mejora si es que toma acciones desde su propia voluntad.",
  imagen: "./static/uploads/dia_21_dia_21.jpg",
  audio: "./static/uploads/dia_21_20261216_012728.m4a"
},

22: {
  titulo: "¿Qué piensas acerca de estas letras?",
  carta: "El propósito de escribirte esto, con este título en singular es a manera de retroalimentación y juicio crítico sobre cómo voy dirigiendo esto o si es que estas disfrutándolo o si no te conecta tanto. Me alegraría y me esfuerzo por el hecho de que, si pueda ser de tu agrado, ya que, si bien esto lo hice desde cero y trato de hacerlo todo lo más manual posible, quiero que tenga un significado real para ti, toda imagen, todo audio lo pienso y lo hago en específico, aunque haya veces que algunos días no concuerden tanto en carta, texto u audio, todo está hecho con un propósito o una razón de antemano, eso es lo que creo especial, porque son cosas que te dije que podría hacer y también cosas que tú me cuentas y me gusta poder recordártelo de una forma que a ti te haga sentir cómoda. Al momento de escribir las cartas siempre trato de hacerlas de modo que me guste y disfrute y no me fuerce a hacerlas, por el caso contrario te pido disculpas y más que eso lo tomaré en cuenta en mente fría para poder hacerlo mejor una próxima vez si me lo permites, el objetivo no es hacerme sentir bien por algo que te estoy dando sin algo a cambio, el objetivo es que te guste a ti, a fin de cuentas, lo hice con el mero propósito de buscar acompañarte y conectar contigo mediante este detalle.",
  imagen: "./static/uploads/dia_22_dia_22.jpg",
  audio: "./static/uploads/dia_22_20261215_122051.m4a"
},
  
23: {
  titulo: "¿Cosas sin sentido?",
  carta: "Si bien todos los días pueden tratar de algo que te acompañen durante el día no necesariamente deben centrarse en una sola cosa específica o hablar estrictamente de algo. Por ejemplo, siempre me acuerdo de cada que pueda y me acuerde decirte que cuides mucho tu bienestar, lo que engloba tu salud mental, física, emocional y más, aunque me digas que estás bien y que lo puedes tomar en cuenta. Sé cómo podemos ser, esa es la razón por la cual te lo repito. Y no lo hago como para molestarte o sin sentirlo de verdad, cuando te digo en serio que tu bienestar es importante es porque en serio lo es, tanto en tu cuerpo comiendo bien o lo que requieres durante el día y a tus horas, además de beber agua o un refresco que te ayude a hidratarte incluso si son solo sorbos, hasta incluso pasar a tu bienestar mental y psíquico, haciendo actividades que te ayuden a no solo distraerte, sino a aclarar tu panorama y poder hacer mejor las cosas y cuidar bien tus ciclos de sueños para que no te afecte en ambos sentidos, puedes recibir ayuda de seres a quienes les importas si es que lo quieres así y te puedo asegurar también que podrás contar mi apoyo si lo decides así, más que preocuparme demás, se trata de que puedas quererte más a ti misma y cuides un mejor futuro para ti también, eres alguien muy valiosa y tú misma debes saberlo mejor que nadie.",
  imagen: "./static/uploads/dia_23_dia_23.jpg",
  audio: "./static/uploads/dia_23_20261215_121235.m4a"
},
  
24: {
  titulo: "Unas felices nochebuenas",
  carta: "Supongo que sabes el porqué de esta carta. Y es que es la antesala a lo que son las fiestas de Navidad. Es algo la verdad, conmovedor, cómo hay ciertas tradiciones que independientemente de lo que signifique para unos y para otros se pueda mantener tanto tiempo incluso perdurar a varias generaciones como la nuestra. Estas fiestas nos recuerdan lo que es la unión con los seres que queremos y de cómo podemos estar agradecidos de poder haber pasado por todo un camino para llegar a un momento de paz como este. Capaz la preparación para este día pueda ser un poco más tortuoso pero el esfuerzo valdrá la pena si es que puedes ver a personas que más quieres también poder disfrutar una noche así y mientras más sean mejor. Lucero, yo de verdad deseo que puedas pasar muy bien este 24 y 25 de diciembre, este detalle trata de englobarlo todo y también ambientarlo a lo que son estas fechas, espero de verdad puedas estar disfrutando de esto o al menos tener una buena sensación de lo que va a ser estas fiestas en este justo instante cuando lo leas, probablemente yo también esté con un entusiasmo o con expectativas a lo que pueda ser este día si es que contamos la madrugada del 24, de todas formas, en lo que pase del día siempre te lo podré avisar y de todo corazón si te deseo muy buena suerte para estos días la verdad.",
  imagen: "./static/uploads/dia_24_dia_24.jpg",
  audio: "./static/uploads/dia_24_20261216_013600.m4a"
},
  
25: {
  titulo: "Navidad, una noche especial",
  carta: "FELIZ FELIZ MUY NAVIDADDD, quiero enfatizarte lo que puede sentirse justo en ese momento de la madrugada del 25, talvez varios fuegos artificiales y el cielo lleno de colores y estallidos, que, si bien son ruidosos, ponerse a mirar lo que forma ese paisaje alrededor de ti puede darte una sensación de reflexión para ti misma, talvez estés con familiares disfrutando de la escena o lo hayas pasado así, yo talvez también estaré así y te lo contaré. Sea cual sea la hora a la que puedas leer esto quiero que sepas que si bien es cierto la emoción es de las primeras horas del 25, esa sensación y ese recuerdo no te lo pude borrar nadie y eso es incomparable, y talvez pueda reconfortarte en lo que va del día, aunque no te miento al decir que, si me gustaría poder acompañarte en físico esa noche, estaré desde aquí, desde mi casa animándote y apoyándote siempre que lo necesites sin pedir a cambio. De todo corazón espero que puedas pasar unas dulces fiestas este año y que estos días para ti puedan significar unión y mucha paz, te lo mereces de verdad.",
  imagen: "./static/uploads/dia_25_dia_25.jpg",
  audio: "./static/uploads/dia_25_20261216_015145.m4a"
},
26: {
  titulo: "Un día para poder ordenar y limpiar",
  carta: "¿Un día después de navidad verdad? Se siente raro y un poco desordenado si es que hubo fiesta antes, en ese sentido podemos sentirnos más perdidos o \"aturdidos\" de retomar nuestras metas y nuestras responsabilidades. Probablemente este día esté descansando también o buscando algo que hacer, lo que sí sé es que podrás contar siempre con mi apoyo en lo necesario y siempre cuando tú quieras, incluso a estas alturas del año, quiero mandarte un abrazo muy fuerte para este día y unos buenos días, buenas tardes, buenas noches y buenas madrugadas para cada momento, y que sea cual sea la situación tanto para mí como para ti, sepas que nunca estarás sola y siempre podrás tener un momento para hablar y compartir tiempo si lo deseas así.",
  imagen: "./static/uploads/dia_26_dia_26.jpg",
  audio: "./static/uploads/dia_26_20261225_205126.m4a"
},
27: {
  titulo: "Algo por hacer",
  carta: "Es algo que creo que creo que si dije antes, pero mientras estemos vivos y podamos siempre habrá tiempo para buscar ser mejores, siempre habrá el momento para intentarlo, lo peor que puede hacerse es pensarlo y pensarlo hasta que ese tiempo no se va y poder desaprovechar una situación. No te desanimes si es que ya es casi fin de año y sientes que no pudiste avanzar mucho y que el año acabe te da una sensación mayor sobre eso. Recuerda que cada quien puede avanzar a su propio ritmo y autocriticarse si está yendo de la mejor manera o si lo está haciendo bien, habrán días de todo tipo o incluso habrá momentos en los que te cuestiones el tener que seguir con tus metas de vida y del cómo estás avanzando, no es algo que podamos controlar o prevenir que no suceda pero aquello que si podemos controlar es nuestra reacción y quiero que sepas que yo creo y confío en ti en que lo puedes hacer bien, nunca dudes de ti misma, sí?",
  imagen: "./static/uploads/dia_27_68aa85abe19c4085a3c27f439e25dabd.jpg",
  audio: "./static/uploads/dia_27_20261225_211211.m4a"
},
28: {
  titulo: "¿Cómo te sientes?",
  carta: "¿Llegaron a ser buenos días para ti? ¿Días corrientes, difíciles o aburridos? El ánimo y las ganas pueden subir o bajar, te puedes sentir bien o mal, sea cual sea el estado en el que te puedas encontrar y obviamente sin menospreciar, quisiera dedicar esta carta para ti, como un espacio para poder sentirte \"escuchada\" dentro lo posible. Se que no todo el tiempo te lo pregunto, pero siempre intentaré saber cómo te encuentras, te sientes capaz de poder manejarte bien estos días? Has sobre pensado estas noches? Sientes tranquilidad en lo profundo cuando llevas tu día como siempre lo haces? No es tanto de ser metiche, si no de poder expresarte ese interés de saber de ti, y a su misma vez cuando hables, también puedas saber más de ti misma para poder autoevaluarte. Cuídate mucho, si? Si sientes alguna incomodidad o algo que se come tu mente y tu paz puedes siempre escribirme por si necesitas alguien que te quiera escuchar, cuida tu alimentación y tus horarios de sueño, lo que más importa no es lo que puedas hacer, es tu propio ser, importas mucho y debes saberlo mejor que nadie. Nunca lo olvides porfavor.",
  imagen: "./static/uploads/dia_28_dia_28.jpg",
  audio: "./static/uploads/dia_28_20261225_210002.m4a"
},
29: {
  titulo: "Nuevas cosas y metas por hacer",
  carta: "Muchas veces está ese dicho, \"año nuevo, vida nueva\", pero muchas veces no pensamos de verdad en lo que implica ese significado y la voluntad que necesitamos para poder cumplir con esa palabra. La verdad es que puede decir muchas cosas distintas entre sí, puede significar dejar unas cosas, recibir otras cosas, reordenar algunas cosas más o incluso rehacer la manera en la que vives, pero quien decide eso y ve de qué forma se debe hacer ese dicho eres tú misma ya que situaciones puede haber muchas y cada una necesita cosas diferentes para poder afrontarse pero quien las enfrenta y decide dar cara y crecer a pesar de esas situaciones es solo una persona y en este caso eres tú. Yo sé que eres capaz de todo, eres fuerte, eres disciplinada, eres responsable y tratas siempre de poder estar bien, incluso a pesar de los defectos, tener más o menos no va a cambiar tu valor porque tú misma como persona, como alguien humano y que siente y tiene emociones ya vales mucho y eso nada ni nadie lo va a cambiar. El camino de la vida suele tener muchos baches y ser muy errado bastantes veces, no va a ser fácil lo sé, pero por algo somos humanos, por algo nos comunicamos con los demás, siempre es bueno ese apoyo incondicional y compañía de seres cercanos, incluso cuando no queramos nos puede ayudar mucho, independientemente de qué pase o si algo pasó antes. Te invito a poder hacer ese cambio para tu vida y de buena manera, al inicio puede ser difícil o que no hay un rumbo exacto, incluso así con perseverancia podrás ver las cosechas de lo que sembraste, podrás disfrutar de una vida en base al esfuerzo que diste, todo aquello que sembramos lo cosechamos más adelante, suena amenazante y hasta repetitivo y varias veces lo notamos como algo que no nos importe en el momento que nos dicen, pero llega a ser cierto así no queramos y hasta muchas veces es lo que determina que tan bien nos sentimos o nos va a lo largo de nuestras vidas, con todo corazón quiero que siempre en tu vida puedas cosechar buenas cosas para ti, se que lo harás.",
  imagen: "./static/uploads/dia_29_dia_29.jpg",
  audio: "./static/uploads/dia_29_20261225_212403.m4a"
},
30: {
  titulo: "Penúltimo día del año",
  carta: "¿Es increíble no? El tiempo la verdad pasa muy rápido y por más que pasen cosas, estemos estresados, felices, tristes, enojados o tranquilos estemos el tiempo y el mundo seguirá avanzando y muy a pesar de sonar triste, podría animarnos a no solo seguirle el ritmo al mundo y al tiempo, si no superarlos. Puedes ser tu mejor versión cada día, cada segundo que pasa, nadie más quien tú sabe lo capaz que eres y que puedes lograr todo lo que te puedes proponer, aún con baches, aún con traspiés, admiro como lo demuestras a la vida que sigues adelante y sigues esforzándote, no solo a la vida y a los demás, si no que en especial a ti, te demuestras cada día lo capaz que eres, lo reconozco y lo valoro mucho, estoy orgulloso de ti y deberías estarlo también de ti, por lo que avanzaste por cómo lo avanzaste y por el ritmo al que estás yendo siendo tú misma. Estos dos últimos días, te había avisado previamente que haría un detalle para ti, en especial estos días para que puedas empezar el año que viene de la mejor forma, este año me contaste lo que te apasiona la naturaleza en específico la paz y tranquilidad que te da las olas del mar y divertirte en la playa, es una experiencia que puedo decir que sí te puedo compartir ya que también estuve ahí, incluso siéndote sincero me gustaría el hecho de que estés ahí también y podamos compartir un rato totalmente en paz.",
  imagen: "./static/uploads/dia_30_1000149841.jpg",
  audio: "./static/uploads/dia_30_20261225_212949.m4a"
},
31: {
  titulo: "Un final con broche de oro",
  carta: "Buenas noches, buenos días, buenas tardes, buenas madrugadas, no importa qué hora puedas leer esto. Primero que todo después del saludo te doy mil gracias y te las seguiré dando por leer esto, tomarte tu tiempo y recibirlo de buena manera, este detalle que te hice para ti fue hecho con esmero, con mis técnicas que aprendí y con cariño y estima que te tengo, te agradezco también por cada momento de este año, por cada día, tarde y noche que nos acompañamos jugando y compartiendo tiempo, por cada risa y por cada lección y por cada momento cercano que pudimos tener ya sea yo contándote mis cosas de mi día a día o que nos escuchemos cada vez que había un problema. Este año la verdad hubo de todo, sorpresas, tragedias, días buenos, días malos, alegrías, tristezas, risas, llantos, diversión, discusiones, días emocionantes o días donde uno de los dos nos sentíamos en el fondo, días aburridos y días muy ocupados, y es que algo es cierto, con cada año que pasa crecemos más queramos o no, y experimentamos más lo que es la vida real, no sé qué vaya a pasar el otro año, no sé cómo avanzarán nuestros estudios y metas el año que viene, lo que sí sé es que sea la situación que pasemos, pondrás contar conmigo para poder crecer aún más y perseguir tus sueños, que quiero acompañarte en cada logro celebrándotelo, ayudarte a levantar en cada caída y animándote cada que sientas que no puedes dar más, porque sé lo perfectamente que eres capaz. Así que, Lucero, este año nuevo para ti, te deseo, aires renovados, metas cumplidas, sueños cada vez más cerca, una mejor estabilidad en todo, que lo que te hacía mal el año pasado (2026), este año (2027) puedas superarlo y sobre todo superarte a ti misma y demostrarte a ti una versión que soñabas pero que nunca imaginarías que si pudiste llegar a ser, mi afán y mis objetivos contigo es que siempre puedas progresar, nunca lo olvides si? estaré siempre aquí.\r\nComo detalle extra te dejé esta foto de un detalle que te hice en la playa ese día, perdón si es que no se nota mucho, pero lo hice con la intención de que te pueda gustar, si quieres apreciarlo mejor puedes darle clic derecho a la imagen y según tu navegador ya sea Chrome o Edge u otro más le des a una opción que diga \"Abrir imagen en una nueva pestaña\" o similar para que ahí puedas dar zoom y mirar mejor. Es un apodo que te llegué a dar en su momento y tiene que ver con tus dos nombres BALU, la verdad llegué a dejarlo ahí en la playa, no sé si alguien más lo haya movido después o si pasó algo más, pero en pos de que no se notaba mucho decidí trazar mi intención para que puedas visualizarlo mejor, el significado que le di a esto es mucho e incluso le llegue a poner canciones de melanie martinez unos minutos para que pueda tener tu esencia, para que de alguna forma también puedas disfrutar de la emoción y la tranquilidad que estaba dando el mar en ese instante en el que estaba ahí, gracias por leer hasta el final, te deseo un feliz cierre de año y próspero año nuevo!",
  imagen: "./static/uploads/dia_31_dia_31_final.png",
  audio: "./static/uploads/dia_31_20261225_213713.m4a"
}

};



function getLimaNowParts() {

const now = new Date();

const formatter = new Intl.DateTimeFormat("en-CA", {

timeZone: "America/Lima",

year: "numeric",

month: "2-digit",

day: "2-digit",

hour: "2-digit",

minute: "2-digit",

hour12: false

});

const parts = Object.fromEntries(

formatter.formatToParts(now)

.filter(p => p.type !== "literal")

.map(p => [p.type, Number(p.value)])

);

return {

year: parts.year,

month: parts.month,

day: parts.day,

hour: parts.hour,

minute: parts.minute

};

}



function isDayUnlockedInLima(dayNum, lima) {

if (dayNum > PUBLISHED_UP_TO_DAY) return false;

if (lima.month > 12 || lima.year > 2026) return true;

if (lima.month < 12) return false;



if (lima.day > dayNum) return true;

if (lima.day < dayNum) return false;



// En el mismo día, se desbloquea a partir de las 00:20 hora Lima

return lima.hour > 0 || (lima.hour === 0 && lima.minute >= 20);

}



function fetchViewerData() {

const lima = getLimaNowParts();

const isFirstLoad = state.serverMonth === null;

const builtDays = {};

let maxUnlocked = 0;



for (let day = 1; day <= TOTAL_DAYS; day++) {

const key = String(day);

const raw = STATIC_DAYS_1_TO_31[key] || {};

const inCurrentBatch = day <= PUBLISHED_UP_TO_DAY;

const unlocked = isDayUnlockedInLima(day, lima);



if (unlocked) maxUnlocked = day;



builtDays[key] = {

titulo: raw.titulo || `Recuerdo del día ${day}`,

carta: raw.carta || "",

imagen: raw.imagen || "",

audio: raw.audio || "",

unlocked,

lock_reason: !inCurrentBatch ? "pending" : "time",

unlock_label: `${String(day).padStart(2, "0")}/12 a las 00:20`

};

}



state.daysData = builtDays;

state.maxUnlocked = maxUnlocked;

state.serverMonth = lima.month;

state.serverDay = lima.day;



updateStatusPill();

renderCalendarGrid();



if (isFirstLoad) {

triggerSpecialDateCelebration(lima.month, lima.day);

}

}

function updateStatusPill() {

const pill = document.getElementById('unlock-status-pill');

const unlockedCount = Object.values(state.daysData).filter(d => d.unlocked).length;

pill.textContent = `✦ ${unlockedCount} de ${TOTAL_DAYS} sobres abiertos`;

}



function renderCalendarGrid() {

const grid = document.getElementById('days-grid');

grid.innerHTML = '';



for (let day = 1; day <= TOTAL_DAYS; day++) {

const entry = state.daysData[String(day)] || { unlocked: false };

const isUnlocked = Boolean(entry.unlocked);

const sealIcon = isUnlocked ? (SPECIAL_DAYS.includes(day) ? '🦋' : '❄') : '🔒';



const card = document.createElement('button');

card.type = 'button';

card.className = `envelope-card ${isUnlocked ? '' : 'locked'}`;



if (isUnlocked) {

card.innerHTML = `

<div class="card-tape"></div>

<div class="card-top-row">

<span class="env-number">${String(day).padStart(2, '0')}</span>

<span class="wax-seal">${sealIcon}</span>

</div>

<p class="env-preview-title">${entry.titulo}</p>

<span class="env-cta">

ABRIR CARTA →

${entry.imagen ? '📷' : ''}

${entry.audio ? '🎵' : ''}

</span>

`;

card.addEventListener('click', () => openDayModal(day));

} else {

const subLabel = entry.lock_reason === 'time'

? `Disponible ${entry.unlock_label}`

: 'Aún escribiéndose con cariño...';

card.innerHTML = `

<div class="card-tape"></div>

<div class="card-top-row">

<span class="env-number">${String(day).padStart(2, '0')}</span>

<span class="wax-seal">${sealIcon}</span>

</div>

<p class="env-preview-title">${subLabel}</p>

<span class="env-cta">SOBRE SELLADO</span>

`;

card.addEventListener('click', () => handleLockedClick(card, day, entry));

}



grid.appendChild(card);

}

}



let toastTimer = null;

function handleLockedClick(cardEl, day, entry) {

cardEl.classList.remove('shake');

void cardEl.offsetWidth;

cardEl.classList.add('shake');



const toast = document.getElementById('locked-toast');

if (entry.lock_reason === 'time') {

toast.textContent = `🔒 El sobre ${String(day).padStart(2, '0')} se abre el ${day} de diciembre a partir de las 00:20.`;

} else {

toast.textContent = `🕯️ Este sobre se habilitará en orden cuando los días anteriores estén listos.`;

}



toast.classList.remove('hidden');

clearTimeout(toastTimer);

toastTimer = setTimeout(() => toast.classList.add('hidden'), 3800);

}



/* Animación de 1 minuto (60,000 ms) para 5 dic, 25 dic y 1 ene */

function triggerSpecialDateCelebration(month, day) {

let config = null;



if (month === 12 && day === 5) {

config = {

tag: '05 DE DICIEMBRE · TU DÍA',

title: '¡Feliz Cumpleaños, Lucero! 🎂',

subtitle: 'Hoy celebramos tu vida, tu camino y todo lo increíble que eres.',

colors: ['#f4b8c8', '#d6cdea', '#ffe599', '#ffffff']

};

} else if (month === 12 && day === 25) {

config = {

tag: '25 DE DICIEMBRE · NAVIDAD',

title: '¡Feliz Navidad! 🎄✨',

subtitle: 'Que esta noche esté llena de paz, luz cálida y momentos bonitos.',

colors: ['#b8e0d2', '#f4b8c8', '#ffe599', '#ffffff']

};

} else if (month === 1 && day === 1) {

config = {

tag: '01 DE ENERO · NUEVO COMIENZO',

title: '¡Feliz Año Nuevo! 🎆✨',

subtitle: 'Por un año lleno de metas cumplidas, salud y mucha felicidad.',

colors: ['#ffe599', '#d6cdea', '#f4b8c8', '#b8e0d2']

};

}



if (!config) return;



const overlay = document.getElementById('celebration-overlay');

const closeBtn = document.getElementById('close-celebration-btn');

document.getElementById('celebration-tag').textContent = config.tag;

document.getElementById('celebration-title').textContent = config.title;

document.getElementById('celebration-subtitle').textContent = config.subtitle;



overlay.classList.remove('hidden');

const stopParticles = startCelebrationParticles(config.colors);



const dismiss = () => {

stopParticles();

overlay.classList.add('hidden');

};



closeBtn.addEventListener('click', dismiss, { once: true });

// Se cierra automáticamente tras 1 minuto exacto (60,000 ms)

setTimeout(dismiss, 60000);

}



function startCelebrationParticles(colors) {

const canvas = document.getElementById('celebration-canvas');

const ctx = canvas.getContext('2d');

let running = true;



const resize = () => {

canvas.width = window.innerWidth;

canvas.height = window.innerHeight;

};

resize();

window.addEventListener('resize', resize);



const particles = Array.from({ length: 75 }, () => ({

x: Math.random() * canvas.width,

y: Math.random() * canvas.height - canvas.height,

r: Math.random() * 4 + 2,

speedY: Math.random() * 1.6 + 0.7,

speedX: (Math.random() - 0.5) * 0.8,

color: colors[Math.floor(Math.random() * colors.length)],

alpha: Math.random() * 0.6 + 0.4

}));



function animate() {

if (!running) return;

ctx.clearRect(0, 0, canvas.width, canvas.height);



for (const p of particles) {

p.y += p.speedY;

p.x += p.speedX;

if (p.y > canvas.height) {

p.y = -10;

p.x = Math.random() * canvas.width;

}

ctx.beginPath();

ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);

ctx.fillStyle = p.color;

ctx.globalAlpha = p.alpha;

ctx.fill();

}

requestAnimationFrame(animate);

}



animate();



return () => {

running = false;

window.removeEventListener('resize', resize);

};

}



function formatSeconds(sec) {

if (!Number.isFinite(sec)) return '0:00';

const mins = Math.floor(sec / 60);

const secs = Math.floor(sec % 60);

return `${mins}:${String(secs).padStart(2, '0')}`;

}



function initModalControls() {

const modal = document.getElementById('letter-modal');

const closeBtn = document.getElementById('close-modal-btn');

const audio = document.getElementById('modal-audio');

const playBtn = document.getElementById('play-pause-btn');

const progress = document.getElementById('audio-progress');

const timeLabel = document.getElementById('audio-time');



const closeModal = () => {

audio.pause();

playBtn.textContent = '▶';

modal.classList.add('hidden');

};



closeBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {

if (e.target === modal) closeModal();

});



playBtn.addEventListener('click', () => {

if (audio.paused) {

audio.play();

playBtn.textContent = '❚❚';

} else {

audio.pause();

playBtn.textContent = '▶';

}

});



audio.addEventListener('loadedmetadata', () => {

timeLabel.textContent = `0:00 / ${formatSeconds(audio.duration)}`;

});



audio.addEventListener('timeupdate', () => {

if (audio.duration) {

progress.value = (audio.currentTime / audio.duration) * 100;

timeLabel.textContent = `${formatSeconds(audio.currentTime)} / ${formatSeconds(audio.duration)}`;

}

});



audio.addEventListener('ended', () => {

playBtn.textContent = '▶';

progress.value = 0;

});



progress.addEventListener('input', () => {

if (audio.duration) {

audio.currentTime = (progress.value / 100) * audio.duration;

}

});

}



function openDayModal(day) {

const entry = state.daysData[String(day)];

if (!entry || !entry.unlocked) return;



state.currentDay = day;

const paddedDay = String(day).padStart(2, '0');

const titleText = entry.titulo || `Recuerdo del día ${day}`;



document.getElementById('modal-day-seal').textContent = day;

document.getElementById('modal-day-badge').textContent = `NOCHE ${paddedDay} · DICIEMBRE`;

document.getElementById('modal-title').textContent = titleText;

document.getElementById('modal-letter-text').textContent = entry.carta;



const polaroid = document.getElementById('polaroid-wrapper');

const imgEl = document.getElementById('modal-image');

const captionEl = document.getElementById('polaroid-caption');

if (entry.imagen) {

imgEl.src = entry.imagen;

captionEl.textContent = `Noche ${paddedDay} · ${titleText}`;

polaroid.classList.remove('hidden');

} else {

polaroid.classList.add('hidden');

}



const audioBox = document.getElementById('audio-box');

const audioEl = document.getElementById('modal-audio');

const playBtn = document.getElementById('play-pause-btn');

const trackTitle = document.getElementById('audio-track-title');

const timeLabel = document.getElementById('audio-time');



audioEl.pause();

playBtn.textContent = '▶';

timeLabel.textContent = '0:00 / 0:00';



if (entry.audio) {

audioEl.src = entry.audio;

trackTitle.textContent = `Nota de voz #${day} · ${titleText}`;

audioBox.classList.remove('hidden');

} else {

audioEl.removeAttribute('src');

audioBox.classList.add('hidden');

}



document.getElementById('letter-modal').classList.remove('hidden');

}
