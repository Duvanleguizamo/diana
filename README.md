# Diana · landing y lista de espera

Página para validar el interés en Diana, una asistente tributaria por WhatsApp para independientes y pequeños negocios en Colombia, con revisión de contador. Mide quién se apunta, qué necesita y cuánto pagaría.

Es un sitio estático: `index.html` + `config.js`. No necesita servidor ni compilación.

## Antes de publicar

1. **Conecta la lista de espera** en `config.js` (elige una):
   - **Google Sheets (gratis):** sigue los pasos de `google-apps-script.gs` y pega la URL `/exec` en `FORM_ENDPOINT`.
   - **Formspree u otro servicio de formularios:** pega la URL del formulario en `FORM_ENDPOINT`.
   - **Solo WhatsApp:** pon tu número con indicativo en `WHATSAPP` (ej.: `573001234567`). El visitante te envía sus datos en un mensaje prellenado.
   - Sin nada configurado, el formulario funciona en modo de vista previa y no guarda nada.
2. **Completa el aviso de privacidad:** `RESPONSABLE` y `CONTACTO` en `config.js`. Revisa el texto con un abogado (Ley 1581 de 2012).
3. **Revisa el nombre:** antes de invertir en la marca, consulta la disponibilidad de "Diana" en la Superintendencia de Industria y Comercio y confirma con un abogado que no genera confusión con la DIAN. La página ya aclara en varios lugares que Diana no es la DIAN.

## Publicar gratis

- **Vercel o Netlify:** sube la carpeta (o conecta el repositorio de GitHub) y publica. No hay comando de build.
- **GitHub Pages:** en el repositorio, Settings > Pages > Deploy from branch > `main` / raíz.

## Qué mide

Cada registro guarda: nombre, WhatsApp, correo, perfil, con qué quiere ayuda, plan que le interesa, cuánto pagaría al mes, consentimiento, fecha y página de origen. Señales útiles para decidir:

- Cuántas personas se registran por cada 100 visitas.
- Qué perfil y qué ayuda se repiten más (para elegir el primer caso de uso).
- La distribución de cuánto pagarían (para fijar el precio de fundador).
- Cuántos contadores se apuntan como aliados.

## Archivos

| Archivo | Para qué |
| --- | --- |
| `index.html` | La página completa (estilos y código incluidos) |
| `config.js` | Destino del formulario y datos del aviso de privacidad |
| `google-apps-script.gs` | Script para recibir los registros en Google Sheets |
| `assets/diana-logo.svg` | Logo de Diana en vector (para web, impresos o editar) |
| `assets/diana-logo-640.png` | Logo en 640×640 para la foto de perfil de WhatsApp Business y redes |
| `assets/apple-touch-icon.png` | Ícono para cuando guardan la página en el celular |
