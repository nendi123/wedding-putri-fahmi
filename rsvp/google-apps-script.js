/**
 * ============================================================
 * Google Apps Script — RSVP / Wishes Backend
 * ============================================================
 * Cara setup:
 * 1. Buat Google Sheet baru dengan header di baris 1:
 *    name | attendance | guests | wishes | created_at
 * 2. Extensions → Apps Script → paste kode ini
 * 3. Ganti SPREADSHEET_ID di bawah (dari URL sheet)
 * 4. Deploy → New deployment → Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Salin Web App URL ke config.js → rsvp.appscriptUrl
 * 6. Set config.js → rsvp.mode = "appscript"
 */

const SPREADSHEET_ID = "YOUR_SPREADSHEET_ID";
const SHEET_NAME = "Sheet1";

function doGet() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
  const rows = sheet.getDataRange().getValues();
  const headers = rows.shift();
  const wishes = rows
    .map((row) => {
      const obj = {};
      headers.forEach((h, i) => {
        obj[String(h).trim()] = row[i];
      });
      return obj;
    })
    .reverse(); // terbaru di atas

  return ContentService.createTextOutput(JSON.stringify(wishes)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);

    sheet.appendRow([
      data.name || "",
      data.attendance || "",
      data.guests || 0,
      data.wishes || "",
      data.created_at || new Date().toISOString(),
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
