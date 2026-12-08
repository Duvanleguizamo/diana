// Recibe los registros de la lista de espera de Diana y los guarda en una hoja de Google Sheets.
//
// Cómo usarlo:
// 1. Crea una hoja de cálculo nueva en Google Sheets.
// 2. Menú Extensiones > Apps Script. Borra lo que haya y pega este archivo.
// 3. Implementar > Nueva implementación > Tipo: Aplicación web.
//    Ejecutar como: tú. Quién tiene acceso: Cualquier usuario.
// 4. Copia la URL que termina en /exec y pégala en FORM_ENDPOINT dentro de config.js.

const COLUMNAS = ['fecha', 'nombre', 'whatsapp', 'correo', 'perfil', 'ayuda', 'plan', 'pago', 'consentimiento', 'origen'];

function doPost(e) {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (hoja.getLastRow() === 0) hoja.appendRow(COLUMNAS);
  const d = JSON.parse(e.postData.contents);
  // Se guarda como texto para que nadie pueda meter fórmulas en la hoja.
  hoja.appendRow(COLUMNAS.map((c) => {
    const v = String(d[c] ?? '');
    return /^[=+\-@]/.test(v) ? "'" + v : v;
  }));
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
