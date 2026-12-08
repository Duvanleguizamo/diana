// Configuración de la lista de espera de Diana.
// Llena al menos FORM_ENDPOINT o WHATSAPP antes de publicar el sitio.
window.DIANA_CONFIG = {
  // URL que recibe el formulario como JSON (POST). Por ejemplo, un formulario de Formspree
  // (https://formspree.io/f/xxxxxxx) o un Google Apps Script que escribe en una hoja de cálculo.
  FORM_ENDPOINT: '',

  // Si no usas FORM_ENDPOINT: tu número de WhatsApp con indicativo, sin espacios (ej.: 573001234567).
  // El visitante envía sus datos en un mensaje prellenado a ese número.
  WHATSAPP: '',

  // Datos del aviso de privacidad (Ley 1581 de 2012). Revisa el texto con un abogado antes de publicar.
  RESPONSABLE: '',
  CONTACTO: '',
}
