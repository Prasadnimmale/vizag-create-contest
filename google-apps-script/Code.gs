/**
 * GOOGLE APPS SCRIPT — VIZAG CREATOR CONTEST REGISTRATION
 * ---------------------------------------------------------------------------
 * Paste this exact code into Extensions -> Apps Script in your Google Sheet,
 * save (Ctrl+S), and Deploy -> Manage deployments -> Edit -> New version -> Deploy
 * (Execute as: Me | Who has access: Anyone).
 */

var SPREADSHEET_ID = '1h1F_VXs4KQKQVcmSBCHPx2KXbimb0XfL8GVNZ9pWdb8';
var SHEET_NAME = 'Registrations';
var HEADERS = [
  'Registration ID',
  'Name',
  'City',
  'Phone Number',
  'Email',
  'Social Media Platform',
  'Social Media Handle',
  'Registration Date',
];

/**
 * Prevents spreadsheet formula injection (=, +, -, @, tab, CR)
 * while preserving readable display in Google Sheets.
 */
function sanitizeForSheet(value) {
  var str = String(value == null ? '' : value).trim();
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  return jsonResponse({
    success: true,
    status: 'Vizag Creator Contest Registration Web App is active.',
    sheetName: SHEET_NAME,
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);

    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({
        success: false,
        message: 'Empty request payload.',
      });
    }

    var data = JSON.parse(e.postData.contents);

    var name = String(data.name || '').trim();
    var city = String(data.city || '').trim();
    var phone = String(data.phone || '').trim();
    var email = String(data.email || '').trim();
    var platform = String(data.platform || '').trim();
    var handle = String(data.handle || '').trim();

    // Server-side validation
    if (!name || !city || !phone || !email || !platform || !handle) {
      return jsonResponse({
        success: false,
        message: 'All registration fields are required.',
      });
    }

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return jsonResponse({
        success: false,
        message: 'Please enter a valid email address.',
      });
    }

    var phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      return jsonResponse({
        success: false,
        message: 'Please enter a valid phone number (10-15 digits).',
      });
    }

    // Open target spreadsheet and ensure Registrations sheet exists
    var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    var sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    // Create headers automatically if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }

    // Generate unique Registration ID & formatted IST Registration Date
    var now = new Date();
    var nextNumber = Math.max(1, sheet.getLastRow());
    var randomSuffix = Math.floor(100 + Math.random() * 900);
    var registrationId =
      'VCC-' +
      Utilities.formatDate(now, 'Asia/Kolkata', 'yyyy') +
      '-' +
      String(nextNumber).padStart(4, '0') +
      '-' +
      randomSuffix;
    var registrationDate = Utilities.formatDate(
      now,
      'Asia/Kolkata',
      'dd-MM-yyyy hh:mm:ss a'
    );

    sheet.appendRow([
      registrationId,
      sanitizeForSheet(name),
      sanitizeForSheet(city),
      sanitizeForSheet(phone),
      sanitizeForSheet(email),
      sanitizeForSheet(platform),
      sanitizeForSheet(handle),
      registrationDate,
    ]);

    return jsonResponse({
      success: true,
      registrationId: registrationId,
      registrationDate: registrationDate,
      message: 'Registration saved successfully.',
    });
  } catch (err) {
    return jsonResponse({
      success: false,
      message: err && err.message ? err.message : String(err),
    });
  } finally {
    lock.releaseLock();
  }
}
