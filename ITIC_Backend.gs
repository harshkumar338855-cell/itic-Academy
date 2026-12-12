/**
 * ITIC Academy - BACKEND (Google Apps Script + Google Sheet)
 *
 * This one script is the "server" of your website:
 *   - keeps ALL students, exam results, question bank and settings in this Google Sheet (central data)
 *   - public certificate search      (anyone, shows only safe details)
 *   - student login + online exam    (student sees only his own data)
 *   - teacher portal sync            (needs your ADMIN_KEY)
 *   - website enquiry form           (saved in sheet + mailed to your Gmail, optional WhatsApp alert)
 *
 * SETUP: paste this whole file in  Extensions > Apps Script,  change ADMIN_KEY,  Deploy > New deployment >
 * Web app > Execute as: Me > Who has access: Anyone > Deploy.  Copy the web app link.
 */

const OWNER_EMAIL = 'harshkumar338855@gmail.com';        // enquiries are emailed here
const ADMIN_KEY   = 'CHANGE-THIS-TO-A-LONG-SECRET-KEY';  // teacher portal key (you type it once in Portal > Settings)

// Optional WhatsApp alert for new enquiries (free CallMeBot, personal use). Leave empty to skip.
const WA_PHONE  = '';   // e.g. '+919411243885'
const WA_APIKEY = '';

const CHUNK = 45000;    // a Google Sheet cell holds max 50000 characters
const COURSE = { excel: 'Advanced Excel', adca: 'ADCA', adit: 'ADIT', dca: 'DCA' };

/* ---------- small helpers ---------- */
function ss_() { return SpreadsheetApp.getActiveSpreadsheet(); }
function sheet_(name, headers) {
  let sh = ss_().getSheetByName(name);
  if (!sh) { sh = ss_().insertSheet(name); if (headers) sh.appendRow(headers); }
  return sh;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function clean_(v, max) {
  let s = String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, max || 300);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}
function slug_(n) { return String(n || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, ''); }
function isAdmin_(d) { return ADMIN_KEY.indexOf('CHANGE-THIS') !== 0 && d.key === ADMIN_KEY; }

/* ---------- record collections: one row per record (id | json) ---------- */
function colRead_(name) {
  const sh = sheet_(name, ['id', 'json']), n = sh.getLastRow();
  if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, 2).getValues().map(r => JSON.parse(r[1]));
}
function colUpsert_(name, recs) {
  if (!recs || !recs.length) return;
  const sh = sheet_(name, ['id', 'json']), n = sh.getLastRow(), rows = {};
  if (n >= 2) sh.getRange(2, 1, n - 1, 1).getValues().forEach((r, i) => { rows[String(r[0])] = i + 2; });
  const add = [];
  recs.forEach(r => {
    const id = String(r.id), js = JSON.stringify(r);
    if (rows[id]) sh.getRange(rows[id], 1, 1, 2).setValues([[id, js]]); else add.push([id, js]);
  });
  if (add.length) sh.getRange(sh.getLastRow() + 1, 1, add.length, 2).setValues(add);
}
function colDelete_(name, ids) {
  if (!ids || !ids.length) return;
  const sh = sheet_(name, ['id', 'json']), n = sh.getLastRow();
  if (n < 2) return;
  const del = {}; ids.forEach(i => { del[String(i)] = 1; });
  const vals = sh.getRange(2, 1, n - 1, 1).getValues();
  for (let i = vals.length - 1; i >= 0; i--) if (del[String(vals[i][0])]) sh.deleteRow(i + 2);
}

/* ---------- blobs: long text (photos, misc data) split in cell-size parts ---------- */
function blobDel_(key) {
  const sh = sheet_('db_blobs', ['key', 'part', 'data']), n = sh.getLastRow();
  if (n < 2) return;
  const vals = sh.getRange(2, 1, n - 1, 1).getValues();
  for (let i = vals.length - 1; i >= 0; i--) if (vals[i][0] === key) sh.deleteRow(i + 2);
}
function blobPut_(key, str) {
  blobDel_(key);
  const sh = sheet_('db_blobs', ['key', 'part', 'data']), rows = [];
  str = String(str);
  for (let i = 0, p = 0; i < str.length || p === 0; i += CHUNK, p++) rows.push([key, p, str.slice(i, i + CHUNK)]);
  sh.getRange(sh.getLastRow() + 1, 1, rows.length, 3).setValues(rows);
}
function blobsGet_(keys) {
  const sh = sheet_('db_blobs', ['key', 'part', 'data']), n = sh.getLastRow(), want = {}, parts = {};
  keys.forEach(k => { want[k] = 1; });
  if (n >= 2) sh.getRange(2, 1, n - 1, 3).getValues().forEach(r => { if (want[r[0]]) (parts[r[0]] = parts[r[0]] || []).push([Number(r[1]), String(r[2])]); });
  const res = {};
  Object.keys(parts).forEach(k => { res[k] = parts[k].sort((a, b) => a[0] - b[0]).map(x => x[1]).join(''); });
  return res;
}

/* ---------- student helpers ---------- */
function findStudent_(u, p) {
  u = String(u || '').trim().toLowerCase(); p = String(p || '');
  if (!u || !p) return null;
  return colRead_('db_students').find(s => {
    const un = String(s.username || slug_(s.name) + '@itic.com').toLowerCase();
    const pw = String(s.password || slug_(s.name) + '@123');
    return (un === u || String(s.roll).toLowerCase() === u) && pw === p;
  }) || null;
}
function publicStudent_(s) {
  const o = {}; Object.keys(s).forEach(k => { if (k !== 'password') o[k] = s[k]; });
  return o;
}
function certNo_(s, r) { return 'ITIC/' + new Date(r.date).getFullYear() + '/' + s.roll; }
function grade_(p) { return p >= 90 ? 'A+' : p >= 80 ? 'A' : p >= 70 ? 'B+' : p >= 60 ? 'B' : p >= 50 ? 'C' : 'D'; }

/* ---------- entry point ---------- */
function doGet() { return out_({ ok: true, msg: 'ITIC backend is running' }); }

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, error: 'bad request' }); }
  try {
    switch (d.a || 'enquiry') {
      case 'enquiry':    return enquiry_(d);
      case 'search':     return search_(d);
      case 'login':      return login_(d);
      case 'exam_start': return examStart_(d);
      case 'exam_submit': return examSubmit_(d);
      case 'pull':       return pull_(d);
      case 'photos':     return photos_(d);
      case 'push':       return push_(d);
      default:           return out_({ ok: false, error: 'unknown action' });
    }
  } catch (err) {
    console.error(err);
    return out_({ ok: false, error: 'server error' });
  }
}

/* ---------- public: certificate search (safe details only) ---------- */
function search_(d) {
  const q = String(d.q || '').trim().toLowerCase();
  if (q.length < 2) return out_({ ok: true, items: [] });
  const students = colRead_('db_students'), byId = {};
  students.forEach(s => { byId[String(s.id)] = s; });
  const items = [];
  colRead_('db_results').forEach(r => {
    const s = byId[String(r.studentId)];
    if (!r.passed || !s) return;
    const no = certNo_(s, r);
    if (String(s.roll).toLowerCase() === q || no.toLowerCase() === q) {
      items.push({ name: s.name, fatherName: s.fatherName || '', roll: s.roll, course: COURSE[s.certCourse] || s.group || '',
        marks: r.marks, total: r.total, percentage: r.percentage, grade: grade_(r.percentage), date: r.date, certNo: no });
    }
  });
  return out_({ ok: true, items: items.slice(0, 10) });
}

/* ---------- student: login (own data only) ---------- */
function login_(d) {
  const s = findStudent_(d.u, d.p);
  if (!s) return out_({ ok: false, error: 'login' });
  const ph = s.photoHash ? blobsGet_(['photo:' + s.id])['photo:' + s.id] : '';
  const me = publicStudent_(s); if (ph) me.photo = ph;
  const results = colRead_('db_results').filter(r => String(r.studentId) === String(s.id));
  return out_({ ok: true, student: me, results: results });
}

/* ---------- student: exam ---------- */
function examStart_(d) {
  const s = findStudent_(d.u, d.p);
  if (!s) return out_({ ok: false, error: 'login' });
  const st = blobsGet_(['settings']).settings;
  return out_({ ok: true, student: publicStudent_(s), settings: st ? JSON.parse(st) : null, questions: colRead_('db_questions') });
}
function examSubmit_(d) {
  const s = findStudent_(d.u, d.p);
  if (!s) return out_({ ok: false, error: 'login' });
  const answers = Array.isArray(d.answers) ? d.answers.slice(0, 300) : [];
  if (!answers.length) return out_({ ok: false, error: 'no answers' });
  const qs = {}; colRead_('db_questions').forEach(q => { qs[String(q.id)] = q; });
  const stRaw = blobsGet_(['settings']).settings, st = stRaw ? JSON.parse(stRaw) : {};
  let attempted = 0, correct = 0;
  answers.forEach(x => {
    if (x.a !== -1 && x.a !== null && x.a !== undefined) attempted++;
    const q = qs[String(x.id)];
    if (q && x.a === q.correct) correct++;
  });
  const total = answers.length, pct = Math.round((correct / total) * 10000) / 100, pass = Number(st.passingPercentage || 40);
  const rec = { id: 'r_' + Date.now() + '_' + Math.floor(Math.random() * 1000), studentId: s.id, studentName: s.name, fatherName: s.fatherName || '',
    examName: st.examName || 'Exam', date: new Date().toISOString(), total: total, attempted: attempted, correct: correct,
    wrong: attempted - correct, unattempted: total - attempted, marks: correct, percentage: pct, passed: pct >= pass,
    timeSpent: Math.max(0, Math.min(600, Number(d.timeSpent) || 0)) };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try { colUpsert_('db_results', [rec]); mirror_(); } finally { lock.releaseLock(); }
  return out_({ ok: true, result: rec });
}

/* ---------- teacher portal sync (ADMIN_KEY) ---------- */
function pull_(d) {
  if (!isAdmin_(d)) return out_({ ok: false, error: 'bad key' });
  const b = blobsGet_(['settings', 'misc']);
  return out_({ ok: true, students: colRead_('db_students'), results: colRead_('db_results'), questions: colRead_('db_questions'),
    settings: b.settings ? JSON.parse(b.settings) : null, misc: b.misc || null });
}
function photos_(d) {
  if (!isAdmin_(d)) return out_({ ok: false, error: 'bad key' });
  const keys = (d.ids || []).slice(0, 20).map(i => 'photo:' + i), got = blobsGet_(keys), res = {};
  keys.forEach(k => { if (got[k]) res[k.slice(6)] = got[k]; });
  return out_({ ok: true, photos: res });
}
function push_(d) {
  if (!isAdmin_(d)) return out_({ ok: false, error: 'bad key' });
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    colUpsert_('db_students', d.students); colDelete_('db_students', d.delStudents);
    colUpsert_('db_results', d.results);   colDelete_('db_results', d.delResults);
    colUpsert_('db_questions', d.questions); colDelete_('db_questions', d.delQuestions);
    if (d.photos) Object.keys(d.photos).forEach(id => blobPut_('photo:' + id, d.photos[id]));
    (d.delPhotos || []).forEach(id => blobDel_('photo:' + id));
    if (d.misc != null) blobPut_('misc', d.misc);
    if (d.settings != null) blobPut_('settings', JSON.stringify(d.settings));
    mirror_();
  } finally { lock.releaseLock(); }
  return out_({ ok: true });
}

/* Readable copies for you: sheets "Students" and "Results" (rewritten after every change) */
function mirror_() {
  try {
    const st = colRead_('db_students'), by = {};
    st.forEach(s => { by[String(s.id)] = s; });
    const a = sheet_('Students'); a.clear();
    a.getRange(1, 1, st.length + 1, 8).setValues([['Name', "Father's Name", 'Roll No', 'Group', 'Session', 'Mobile', 'Address', 'Username']]
      .concat(st.map(s => [clean_(s.name), clean_(s.fatherName), clean_(s.roll), clean_(s.group), clean_(s.session), clean_(s.phone), clean_(s.address, 200), clean_(s.username)])));
    const rs = colRead_('db_results');
    const b = sheet_('Results'); b.clear();
    b.getRange(1, 1, rs.length + 1, 8).setValues([['Date', 'Name', 'Roll No', 'Exam', 'Marks', 'Total', 'Percentage', 'Result']]
      .concat(rs.map(r => [r.date, clean_(r.studentName), (by[String(r.studentId)] || {}).roll || '', clean_(r.examName), r.marks, r.total, r.percentage, r.passed ? 'PASS' : 'FAIL'])));
  } catch (err) { console.error(err); }
}

/* ---------- website enquiry form ---------- */
function enquiry_(d) {
  if (d.hp) return out_({ ok: true });
  const row = { name: clean_(d.name, 80), phone: clean_(d.phone, 15), email: clean_(d.email, 120), course: clean_(d.course, 60), msg: clean_(d.msg, 500) };
  if (row.name.length < 2 || !/^\d{10}$/.test(row.phone)) return out_({ ok: true });
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = sheet_('Enquiries', ['Date', 'Name', 'Mobile', 'Email', 'Course', 'Message']);
    sh.appendRow([new Date(), row.name, row.phone, row.email, row.course, row.msg]);
  } finally { lock.releaseLock(); }
  const text = 'New enquiry - ITIC Academy\nName: ' + row.name + '\nMobile: ' + row.phone + '\nCourse: ' + row.course +
    (row.email ? '\nEmail: ' + row.email : '') + (row.msg ? '\nMessage: ' + row.msg : '');
  MailApp.sendEmail({ to: OWNER_EMAIL, subject: 'New enquiry: ' + row.course + ' - ' + row.name, body: text });
  if (WA_PHONE && WA_APIKEY) {
    UrlFetchApp.fetch('https://api.callmebot.com/whatsapp.php?phone=' + encodeURIComponent(WA_PHONE) + '&text=' + encodeURIComponent(text) +
      '&apikey=' + encodeURIComponent(WA_APIKEY), { muteHttpExceptions: true });
  }
  return out_({ ok: true });
}
