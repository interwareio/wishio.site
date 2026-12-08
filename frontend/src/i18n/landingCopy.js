import { landingCopyMore } from './landingCopyMore';

const baseCopy = {
  en: {
    nav: ['Discover', 'The app', 'Questions'], download: 'Get Wishio', eyebrow: 'FOR THE PEOPLE WHO MATTER',
    title: 'Remember the date.', highlight: 'Make their day.',
    intro: 'Birthdays, thoughtful gifts, heartfelt cards and celebrations. Bring all the little things that mean a lot together in Wishio.',
    explore: 'Meet your celebration companion', store: 'Download on the', devices: 'iPhone, iPad & Mac', free: 'Free to download · In-app purchases', android: 'Android coming soon',
    ribbon: ['Remember every occasion', 'Save the perfect gift', 'Send a little happiness', 'Bring everyone together'],
    featureLabel: 'A LITTLE THOUGHT GOES A LONG WAY', featureTitle: 'From “I remembered” to', featureHighlight: '“I made it special.”',
    featureIntro: 'One place for everything that happens before the candles are blown out.',
    tabs: ['Remember', 'Wishlists', 'Greeting cards', 'Gifts', 'Celebrate'],
    panels: [
      { title: 'Their big day. Already on your radar.', body: 'Keep birthdays, anniversaries, holidays and personal events together. Timely reminders help you make room for the moments that matter.', bullets: ['Import birthdays from your contacts', 'See upcoming dates in your calendar', 'Keep the next occasion on your Home Screen widget'], image: 'reminders' },
      { title: 'Good gift ideas deserve a place to stay.', body: 'Save the things you love, collect ideas for someone special and share a wishlist when the time is right.', bullets: ['Create lists for different people and occasions', 'Add products from a link', 'Share your wishlist with a public link'], image: 'wishlists' },
      { title: 'Find the words. Add your own magic.', body: 'Create a personal message with a little help from AI, choose an image and turn it into a card that feels like you.', bullets: ['Personalize the tone and relationship', 'Choose images for the occasion', 'Share a ready-to-send greeting card'], image: 'greetings' },
      { title: 'A little inspiration. A thoughtful surprise.', body: 'Explore gift ideas with the person and occasion in mind. Keep your favorites close for the next celebration.', bullets: ['Discover ideas for different occasions', 'Explore gifts that suit the person', 'Keep inspiration in your wishlists'], image: 'gifts' },
      { title: 'Less juggling. More celebrating.', body: 'Give every celebration a home. Organize your plans, invitations and guests so you can enjoy being together.', bullets: ['Plan birthdays and special get-togethers', 'Organize invitations and guest responses', 'Keep tasks and gifts in one place'], image: 'celebrate' },
    ],
    galleryLabel: 'FEELS LIKE WISHIO', galleryTitle: 'A brighter way to stay close.', galleryIntro: 'Expressive themes, thoughtful details and room for every occasion. Take a look around.',
    devicesLabel: 'AT HOME ON YOUR SCREEN', devicesTitle: 'Little screen. Big plans.', devicesBody: 'Keep your next occasion close on iPhone, spread out on iPad, or plan from your Mac. Wishio adapts to the way you celebrate.',
    details: [['Make it yours', 'Choose color themes and a light or dark appearance.'], ['Your language, your words', 'The app supports 16 languages for more personal moments.'], ['Start on your device', 'Local-first features, with optional cloud sync through Wishio Pro.']],
    faqLabel: 'GOOD TO KNOW', faqTitle: 'A few things you might be wondering.',
    faqs: [ ['Is Wishio free?', 'Wishio is free to download, with optional in-app purchases. Check the App Store for the features and subscription options available in your region.'], ['Which devices can I use?', 'Wishio is available for iPhone and iPad, and for Macs with Apple silicon. See the App Store for system requirements. Android is coming soon.'], ['What can I do beyond birthday reminders?', 'Create wishlists, save gift ideas, make AI-assisted greeting cards and organize celebrations with invitations, guests and tasks.'], ['Can I share a wishlist?', 'Yes. Create a wishlist in the app and share its public link so others can see your gift ideas.'], ['Does everything stay on my device?', 'Wishio includes local-first features. Optional cloud sync, public wishlists and AI features use online services. See the privacy policy for details.'] ],
    ctaLabel: 'MAKE THE NEXT MOMENT COUNT', ctaTitle: 'A date on the calendar.', ctaHighlight: 'A smile in real life.', ctaBody: 'Start with the next person you want to celebrate.', scan: 'Scan to download', privacy: 'Privacy policy', terms: 'Terms of service', contact: 'Say hello', by: 'A little thought, by', rights: 'All rights reserved.', menu: 'Open navigation', close: 'Close navigation', language: 'Language', galleryHint: 'Swipe to explore', skip: 'Skip to content', mainNav: 'Main', legalNav: 'Legal', ipadAlt: 'Wishio on iPad: calendar and upcoming events',
  },
  es: {
    nav: ['Descubre', 'La app', 'Preguntas'], download: 'Descarga Wishio', eyebrow: 'CUMPLEAÑOS, REGALOS Y PLANES EN UNA APP',
    title: 'Recuerda la fecha.', highlight: 'Alégrales el día.',
    intro: 'Que el próximo cumpleaños no te agarre sin regalo ni plan. Guarda ideas, comparte tu lista de deseos, crea una tarjeta y organiza la celebración con Wishio.',
    explore: 'Descubre todo lo que puedes hacer', store: 'Descárgala en el', devices: 'iPhone, iPad y Mac', free: 'Descarga gratis · Compras dentro de la app', android: 'Android próximamente',
    ribbon: ['Recuerda cada ocasión', 'Guarda el regalo ideal', 'Haz que su día sea especial', 'Reúne a quienes quieres'],
    featureLabel: 'DEL RECORDATORIO AL PLAN', featureTitle: 'De «me acordé» a', featureHighlight: '«lo hice especial».', featureIntro: 'La fecha, el regalo, la tarjeta y los invitados. Resuélvelo desde una sola app.',
    tabs: ['Recordatorios', 'Listas de deseos', 'Tarjetas', 'Regalos', 'Celebraciones'],
    panels: [
      { title: 'Llega con un plan, no con un «me olvidé».', body: 'Recibe recordatorios de cumpleaños y fechas importantes para elegir un regalo y armar el plan con tiempo.', bullets: ['Importa cumpleaños de tus contactos', 'Consulta las próximas fechas en el calendario', 'Mira lo que viene desde el widget de inicio'], image: 'reminders' },
      { title: 'Menos «¿qué quieres?». Más wishlist.', body: '¿Viste algo que quieres? Guárdalo en tu lista y comparte el enlace con quienes te preguntan qué regalarte. También puedes reunir ideas para tus amigos.', bullets: ['Crea listas para distintas personas y ocasiones', 'Agrega productos desde un enlace', 'Comparte tu lista con un enlace público'], image: 'wishlists' },
      { title: 'Una tarjeta con más onda que «feliz cumple».', body: 'Crea un mensaje con ayuda de IA, ajusta el tono y elige una imagen. Comparte una tarjeta pensada para esa persona, sin quedarte mirando la pantalla en blanco.', bullets: ['Personaliza el tono y la relación', 'Elige imágenes para cada ocasión', 'Comparte una tarjeta lista para enviar'], image: 'greetings' },
      { title: 'Sal del «no sé qué regalarle».', body: 'Encuentra inspiración según la persona y la ocasión. Guarda las ideas que te gusten y ten opciones listas antes de que llegue el día.', bullets: ['Descubre ideas para distintas ocasiones', 'Explora regalos para esa persona especial', 'Guarda la inspiración en tus listas de deseos'], image: 'gifts' },
      { title: 'Menos pendientes. Más celebración.', body: 'Convierte el «hay que hacer algo» en un plan. Organiza invitaciones, confirmaciones, tareas y regalos en un solo lugar.', bullets: ['Planea cumpleaños y encuentros especiales', 'Organiza invitaciones y confirmaciones', 'Reúne tareas y regalos en un solo lugar'], image: 'celebrate' },
    ],
    galleryLabel: 'ASÍ SE ARMA UN BUEN CUMPLE', galleryTitle: 'El regalo que quiere. La tarjeta que sorprende. El plan que sale.', galleryIntro: 'Guarda lo que te gusta, comparte tu wishlist y organiza la próxima celebración. Mira cómo hacerlo con Wishio.',
    devicesLabel: 'EN TU PANTALLA FAVORITA', devicesTitle: 'Tus planes van contigo.', devicesBody: 'Guarda una idea desde el iPhone, prepara una tarjeta en el iPad o arma la celebración desde el Mac. Elige la pantalla que tengas a mano.',
    details: [['Hazla tuya', 'Elige temas de color y una apariencia clara u oscura.'], ['Tu idioma, tus palabras', 'Usa Wishio en tu idioma: tienes 16 para elegir.'], ['Empieza en tu dispositivo', 'Funciones locales y sincronización opcional con Wishio Pro.']],
    faqLabel: 'BUENO SABERLO', faqTitle: 'Quizás te estás preguntando…',
    faqs: [['¿Wishio es gratis?', 'Puedes descargar Wishio gratis, con compras opcionales dentro de la app. Consulta en el App Store las funciones y suscripciones disponibles en tu región.'], ['¿En qué dispositivos funciona?', 'Wishio está disponible para iPhone, iPad y Mac con chip de Apple. Consulta los requisitos del sistema en el App Store. Android llegará próximamente.'], ['¿Qué puedo hacer además de recordar cumpleaños?', 'Crear listas de deseos, guardar ideas de regalos, hacer tarjetas con ayuda de IA y organizar celebraciones con invitaciones, invitados y tareas.'], ['¿Puedo compartir una lista de deseos?', 'Sí. Crea una lista en la app y comparte su enlace público para que otras personas puedan ver tus ideas de regalos.'], ['¿Todo queda en mi dispositivo?', 'Wishio incluye funciones que trabajan localmente. La sincronización opcional, las listas públicas y las funciones de IA utilizan servicios en línea. Consulta la política de privacidad para más información.']],
    ctaLabel: 'EL PRÓXIMO CUMPLE YA TIENE APP', ctaTitle: 'Que llegue el cumpleaños.', ctaHighlight: 'Tú ya tienes el plan.', ctaBody: 'Descarga Wishio gratis y empieza con una fecha, una wishlist o tu próxima celebración.', scan: 'Escanea para descargar', privacy: 'Privacidad', terms: 'Términos de servicio', contact: 'Escríbenos', by: 'Creada por', rights: 'Todos los derechos reservados.', menu: 'Abrir navegación', close: 'Cerrar navegación', language: 'Idioma', galleryHint: 'Desliza para explorar', skip: 'Ir al contenido', mainNav: 'Principal', legalNav: 'Legal', ipadAlt: 'Wishio en iPad: calendario y próximos eventos',
  },
};

// Languages with a landing page: each also has localized screenshots.
export const landingCopy = { ...baseCopy, ...landingCopyMore };
export const LANDING_LANGUAGES = Object.keys(landingCopy);
