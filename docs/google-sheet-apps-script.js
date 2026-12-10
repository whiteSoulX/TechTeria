/**
 * Google Apps Script: receives TechTeria leads and adds a row per lead.
 * Paste into Extensions → Apps Script of your Google Sheet, then
 * Deploy → New deployment → Web app (Execute as: Me, Access: Anyone).
 * Put the web app URL in Netlify as SHEETS_WEBHOOK_URL.
 */
const HEADERS = ['Received', 'Name', 'Phone', 'Business', 'Plan', 'Wants', 'Call slot', 'Link', 'Details', 'Note', 'Email', 'Source', 'For', 'Ref', 'UTM', 'Language', 'Page'];

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  const l = JSON.parse(e.postData.contents || '{}');
  sheet.appendRow([
    new Date(l.at || Date.now()), l.name, "'" + (l.phone || ''), l.business, l.plan, l.reach, l.callSlot,
    l.link, l.details, l.note, l.email, l.source, l.industry, l.ref, l.utm, l.lang, l.page,
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
