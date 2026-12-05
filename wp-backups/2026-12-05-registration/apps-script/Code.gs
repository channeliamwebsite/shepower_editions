/**
 * ShePower Summit 2027 – Registrations (Apps Script, bound to the existing spreadsheet)
 *
 * Receives signed registration rows from the shepower.in WordPress server and writes each one
 * to its tab: Delegate, Partner, Media or Masterclass.
 *
 *  - Requests must carry an HMAC-SHA256 signature made with SHARED_SECRET (Script properties).
 *  - Headers: written to row 1 only where missing; existing headers and data are never changed.
 *  - Values are placed by header name, so column order can change later without breaking anything.
 *  - Idempotent: a Submission ID that already exists is never written twice (safe for retries).
 */

var TABS = {
  Delegate:    ['Full Name', 'Email', 'Phone', 'Organization / Venture', 'Primary Leadership Track', 'Note to Curators'],
  Partner:     ['Full Name', 'Email', 'Phone', 'Organization / Brand', 'Partnership Track Alignment', 'Note to Curators'],
  Media:       ['Full Name', 'Email', 'Phone', 'Media Organisation / Publication', 'Role / Designation', 'Media Type', 'Portfolio or Press ID Link', 'Coverage Plans'],
  Masterclass: ['City', 'Full Name', 'Mobile Number', 'Email']
};
var LEAD = ['Submission ID', 'Submitted At (IST)', 'Registration Type', 'Form Name'];
var TAIL = ['Source Page', 'Page URL', 'UTM Source', 'UTM Medium', 'UTM Campaign', 'UTM Term', 'UTM Content', 'Additional Fields'];
var MAX_AGE_SECONDS = 600;
var TEST_MARKER = '[TEST]';

function headersFor(tab) {
  return LEAD.concat(TABS[tab], TAIL);
}

/** Run once from the editor (Run ▸ initializeHeaders) to authorize the script and set up all four tabs. */
function initializeHeaders() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var out = {};
  Object.keys(TABS).forEach(function (tab) {
    var sheet = ss.getSheetByName(tab);
    if (!sheet) { out[tab] = 'missing tab (not created)'; return; }
    out[tab] = ensureHeaders(sheet, headersFor(tab));
  });
  Logger.log(JSON.stringify(out));
  return out;
}

/** Adds any missing headers to the right of row 1. Never overwrites a non-empty header cell. */
function ensureHeaders(sheet, wanted) {
  var lastCol = Math.max(sheet.getLastColumn(), 1);
  var row1 = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(function (v) { return String(v).trim(); });
  var hasAny = row1.some(function (v) { return v !== ''; });
  var added = [];
  if (!hasAny) {
    // Row 1 is empty, so writing the headers there cannot overwrite anything.
    sheet.getRange(1, 1, 1, wanted.length).setValues([wanted]);
    added = wanted.slice();
  } else {
    var missing = wanted.filter(function (h) { return row1.indexOf(h) === -1; });
    if (missing.length) {
      var start = row1.length;
      while (start > 0 && row1[start - 1] === '') start--; // first free column after the last header
      sheet.getRange(1, start + 1, 1, missing.length).setValues([missing]);
      added = missing;
    }
  }
  if (added.length) {
    sheet.getRange(1, 1, 1, sheet.getLastColumn()).setFontWeight('bold');
  }
  if (sheet.getFrozenRows() < 1) sheet.setFrozenRows(1);
  return added.length ? ('added: ' + added.join(', ')) : 'already complete';
}

function doGet() {
  return json_({ ok: true, status: 'alive' }); // No data is ever returned on GET.
}

function doPost(e) {
  try {
    var outer = JSON.parse(e && e.postData && e.postData.contents || '{}');
    var body = String(outer.body || '');
    var sig = String(outer.sig || '');
    var secret = PropertiesService.getScriptProperties().getProperty('SHARED_SECRET');
    if (!secret) return json_({ ok: false, error: 'not_configured' });
    if (!body || !sig || !safeEqual_(hmacHex_(body, secret), sig)) return json_({ ok: false, error: 'bad_signature' });

    var msg = JSON.parse(body);
    var now = Math.floor(Date.now() / 1000);
    if (!msg.ts || Math.abs(now - Number(msg.ts)) > MAX_AGE_SECONDS) return json_({ ok: false, error: 'stale' });
    var cache = CacheService.getScriptCache();
    if (msg.nonce) {
      if (cache.get('n:' + msg.nonce)) return json_({ ok: false, error: 'replay' });
      cache.put('n:' + msg.nonce, '1', MAX_AGE_SECONDS + 60);
    }

    var p = msg.payload || {};
    switch (msg.action) {
      case 'ping':        return json_({ ok: true, status: 'pong' });
      case 'init':        return json_({ ok: true, status: 'initialized', data: initializeHeaders() });
      case 'submit':      return json_(withLock_(function () { return submit_(p); }));
      case 'lookup':      return json_({ ok: true, status: 'found', data: lookup_(p.ids || []) });
      case 'delete_test': return json_(withLock_(function () { return deleteTest_(p.ids || []); }));
      default:            return json_({ ok: false, error: 'unknown_action' });
    }
  } catch (err) {
    console.error('doPost error: ' + (err && err.message)); // No submitted values in logs.
    return json_({ ok: false, error: 'server_error' });
  }
}

function submit_(p) {
  var tab = String(p.tab || '');
  if (!TABS[tab]) return { ok: false, error: 'unknown_tab' };
  var row = p.row || {};
  var id = String(row['Submission ID'] || '').trim();
  if (!id) return { ok: false, error: 'missing_submission_id' };

  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(tab);
  if (!sheet) return { ok: false, error: 'missing_tab' };
  ensureHeaders(sheet, headersFor(tab));

  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
  var idCol = headers.indexOf('Submission ID') + 1;
  if (findRow_(sheet, idCol, id)) return { ok: true, status: 'duplicate' };

  // Any value whose key has no column goes to "Additional Fields" so nothing is lost.
  var extra = [];
  Object.keys(row).forEach(function (k) {
    if (headers.indexOf(k) === -1 && row[k] !== '' && row[k] != null) extra.push(k + ': ' + row[k]);
  });
  if (extra.length) row['Additional Fields'] = [row['Additional Fields'] || ''].concat(extra).filter(String).join('\n');

  var values = headers.map(function (h) { return row[h] == null ? '' : String(row[h]); });
  var r = sheet.getLastRow() + 1;
  var range = sheet.getRange(r, 1, 1, headers.length);
  range.setNumberFormat('@'); // plain text: keeps +91 numbers, leading zeros, and stops formulas
  range.setValues([values]);
  return { ok: true, status: 'created' };
}

function findRow_(sheet, col, id) {
  if (col < 1 || sheet.getLastRow() < 2) return 0;
  var hit = sheet.getRange(2, col, sheet.getLastRow() - 1, 1).createTextFinder(id).matchEntireCell(true).findNext();
  return hit ? hit.getRow() : 0;
}

function lookup_(ids) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var out = {};
  Object.keys(TABS).forEach(function (tab) {
    var sheet = ss.getSheetByName(tab);
    if (!sheet || sheet.getLastColumn() < 1) return;
    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
    out['_headers_' + tab] = headers;
    var idCol = headers.indexOf('Submission ID') + 1;
    ids.forEach(function (id) {
      var r = findRow_(sheet, idCol, String(id));
      if (!r) return;
      var vals = sheet.getRange(r, 1, 1, headers.length).getDisplayValues()[0];
      var obj = { _tab: tab, _row: r };
      headers.forEach(function (h, i) { obj[h] = vals[i]; });
      (out[String(id)] = out[String(id)] || []).push(obj);
    });
  });
  return out;
}

/** Deletes only rows whose Submission ID is listed AND whose name contains the [TEST] marker. */
function deleteTest_(ids) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var deleted = 0;
  Object.keys(TABS).forEach(function (tab) {
    var sheet = ss.getSheetByName(tab);
    if (!sheet || sheet.getLastRow() < 2) return;
    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
    var idCol = headers.indexOf('Submission ID') + 1, nameCol = headers.indexOf('Full Name') + 1;
    ids.forEach(function (id) {
      var r;
      while ((r = findRow_(sheet, idCol, String(id)))) {
        if (String(sheet.getRange(r, nameCol).getValue()).indexOf(TEST_MARKER) === -1) break;
        sheet.deleteRow(r); deleted++;
      }
    });
  });
  return { ok: true, status: 'deleted', data: { deleted: deleted } };
}

function withLock_(fn) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { ok: false, error: 'busy' };
  try { return fn(); } finally { lock.releaseLock(); }
}

function hmacHex_(text, secret) {
  return Utilities.computeHmacSha256Signature(text, secret, Utilities.Charset.UTF_8)
    .map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); }).join('');
}

function safeEqual_(a, b) {
  if (a.length !== b.length) return false;
  var x = 0;
  for (var i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return x === 0;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
