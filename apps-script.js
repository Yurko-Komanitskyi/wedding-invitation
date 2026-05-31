/**
 * Google Apps Script — Wedding RSVP → Google Sheets
 * Вставити в Apps Script таблиці (Extensions → Apps Script)
 */

const SHEET_ID = 'YOUR_GOOGLE_SHEET_ID_HERE'

function doPost(e) {
  const data = JSON.parse(e.postData.contents)
  const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet()

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Час", "Ім'я", "Телефон (WhatsApp)", "Ночує", "Алергії", "Коментар"])
    sheet.getRange(1, 1, 1, 6).setFontWeight('bold')
  }

  sheet.appendRow([
    data.timestamp || new Date().toLocaleString('uk-UA'),
    data.name       || '—',
    data.phone      || '—',
    data.overnight === 'yes' ? 'Так' : data.overnight === 'no' ? 'Ні' : data.overnight === 'maybe' ? 'Можливо' : '—',
    data.dietary    || '—',
    data.comment    || '—',
  ])

  return ContentService
    .createTextOutput(JSON.stringify({ result: 'success' }))
    .setMimeType(ContentService.MimeType.JSON)
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON)
}
