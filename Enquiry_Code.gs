/**
 * ITIC Academy - enquiry receiver (Google Apps Script)
 * Every enquiry from the website form is:
 *   1) saved as a new row in this Google Sheet  (your "folder" of all enquiries)
 *   2) emailed to your Gmail
 *   3) (optional) sent to your WhatsApp through the free CallMeBot service
 * The student does NOT need to press send or use any app: it all happens on Google's server.
 */

const OWNER_EMAIL   = 'harshkumar338855@gmail.com';   // enquiries are emailed here
const SHEET_NAME    = 'Enquiries';

// Optional WhatsApp alert (free CallMeBot, personal use only). Leave both empty to skip.
//   1. Save +34 623 78 64 49 in your phone contacts (check callmebot.com for the current number)
//   2. WhatsApp it:  I allow callmebot to send me messages
//   3. It replies with your API key. Paste your number and key below.
const WA_PHONE      = '';   // e.g. '+919411243885'
const WA_APIKEY     = '';   // e.g. '1234567'

function clean(v, max) {
  let s = String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, max || 300);
  if (/^[=+\-@]/.test(s)) s = "'" + s;          // stop spreadsheet formula injection
  return s;
}

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.hp) return ok_();                       // hidden spam-trap field was filled: ignore bots

    const row = {
      name:   clean(d.name, 80),
      phone:  clean(d.phone, 15),
      email:  clean(d.email, 120),
      course: clean(d.course, 60),
      msg:    clean(d.msg, 500)
    };
    if (row.name.length < 2 || !/^\d{10}$/.test(row.phone)) return ok_();   // incomplete: ignore

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) sh.appendRow(['Date', 'Name', 'Mobile', 'Email', 'Course', 'Message']);
    sh.appendRow([new Date(), row.name, row.phone, row.email, row.course, row.msg]);

    const text = 'New enquiry - ITIC Academy\n' +
      'Name: ' + row.name + '\nMobile: ' + row.phone + '\nCourse: ' + row.course +
      (row.email ? '\nEmail: ' + row.email : '') + (row.msg ? '\nMessage: ' + row.msg : '');

    MailApp.sendEmail({ to: OWNER_EMAIL, subject: 'New enquiry: ' + row.course + ' - ' + row.name, body: text });

    if (WA_PHONE && WA_APIKEY) {
      UrlFetchApp.fetch('https://api.callmebot.com/whatsapp.php?phone=' + encodeURIComponent(WA_PHONE) +
        '&text=' + encodeURIComponent(text) + '&apikey=' + encodeURIComponent(WA_APIKEY), { muteHttpExceptions: true });
    }
  } catch (err) {
    console.error(err);
  }
  return ok_();
}

function doGet() { return ContentService.createTextOutput('ITIC enquiry receiver is running.'); }
function ok_() { return ContentService.createTextOutput('ok'); }
