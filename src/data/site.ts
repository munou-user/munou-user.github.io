/**
 * Endpoint del formulario de contacto (servicio externo gratuito, compatible con
 * Formspree: recibe un POST con JSON y reenvía el mensaje al correo del dueño).
 * Estas URLs son públicas por diseño; NO pongas aquí claves secretas.
 * Vacío = el formulario muestra un aviso en lugar de enviar.
 */
export const contactEndpoint: string = 'https://formspree.io/f/xvkrwajn'

/** Ruta del CV público (sin datos sensibles) dentro de /public. */
export const cvUrl = './cv.pdf'
