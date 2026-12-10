/**
 * Shaarmika's Bridal Studio — website enquiries → Google Sheet
 *
 * Every form submission on the website is appended as one row in the
 * "Enquiries" tab of the spreadsheet this script is attached to.
 *
 * ─────────────────────────────────────────────────────────────────────────
 *  ONE-TIME SETUP (about 5 minutes)
 *
 *  1. Create a Google Sheet (e.g. "Website Enquiries") in the studio's account.
 *  2. In the sheet: Extensions → Apps Script. Delete the sample code and paste
 *     this whole file in. Save.
 *  3. Change SECRET below to a long random string (it must match
 *     GOOGLE_SHEETS_WEBHOOK_SECRET on Railway). Optionally set NOTIFY_EMAIL.
 *  4. Select the function "setup" in the toolbar and click Run. Google asks
 *     you to authorise the script for your own account — allow it. This
 *     creates the Enquiries tab with its header row.
 *  5. Deploy → New deployment → type "Web app".
 *       Execute as:      Me
 *       Who has access:  Anyone
 *     Click Deploy and copy the Web app URL (ends in /exec).
 *     "Anyone" is required so the website's server can call it; requests
 *     without the correct SECRET are rejected and write nothing.
 *  6. In Railway → the service → Variables, add:
 *       GOOGLE_SHEETS_WEBHOOK_URL    = the /exec URL from step 5
 *       GOOGLE_SHEETS_WEBHOOK_SECRET = the same SECRET as below
 *     and redeploy.
 *
 *  If you edit this script later, publish it with Deploy → Manage
 *  deployments → (pencil) → Version: New version. The /exec URL stays the
 *  same. A plain "Save" does NOT update the live web app.
 * ─────────────────────────────────────────────────────────────────────────
 */

const SECRET = 'CHANGE-ME-to-a-long-random-string';
const SHEET_NAME = 'Enquiries';
/** Optional: an address to email on every new enquiry. Leave '' to turn off. */
const NOTIFY_EMAIL = '';

const HEADERS = [
  'Received at',
  'Name',
  'Mobile',
  'Event date',
  'Package type',
  'Page',
  'Came from',
  'Status',
];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (!data || data.secret !== SECRET) return json_({ ok: false, error: 'unauthorised' });

    const row = [
      new Date(),
      data.name,
      data.phone,
      data.eventDate,
      data.service,
      data.page,
      data.referrer,
      'New',
    ].map(safe_);

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      getSheet_().appendRow(row);
    } finally {
      lock.releaseLock();
    }

    if (NOTIFY_EMAIL) notify_(data);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

/** Run once from the editor to authorise the script and create the tab. */
function setup() {
  getSheet_();
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#FDF1E9');
    sheet.getRange('A:A').setNumberFormat('dd mmm yyyy, h:mm am/pm');
  }
  return sheet;
}

/**
 * Anything starting with = + - @ would be run by Sheets as a formula, so a
 * visitor could type a formula into the form. Prefixing an apostrophe stores
 * it as plain text. (It also keeps "+91 …" numbers as text.)
 */
function safe_(v) {
  if (v instanceof Date) return v;
  const s = v == null ? '' : String(v);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function notify_(d) {
  const lines = [
    'Name: ' + d.name,
    'Mobile: ' + d.phone,
    'Event date: ' + d.eventDate,
    'Package type: ' + d.service,
    '',
    'Sent from: ' + (d.page || '/'),
    'Sheet: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
  ];
  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: 'New enquiry: ' + d.name + ' — ' + d.eventDate,
    body: lines.join('\n'),
  });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
