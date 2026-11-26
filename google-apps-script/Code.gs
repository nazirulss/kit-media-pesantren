/**
 * Kit Media Pesantren — RMI PCNU Demak
 * Google Apps Script Web App Backend (Spreadsheet API)
 *
 * Sheet yang otomatis dibuat jika belum ada:
 * 1. Pesantren    : pesantren_id, kode_atau_wa, pin_hash, nama_pesantren, kecamatan, nama_pj, role, created_at
 * 2. RTL_Progress : record_id, week_id, pesantren_id, nama_pesantren, kecamatan, pilar_konten, checked_steps, progress_count, post_link, is_reposted, updated_at
 * 3. Settings     : key, value
 */

const SHEET_PESANTREN = 'Pesantren';
const SHEET_PROGRESS = 'RTL_Progress';
const SHEET_SETTINGS = 'Settings';

const PESANTREN_HEADERS = [
  'pesantren_id',
  'kode_atau_wa',
  'pin_hash',
  'nama_pesantren',
  'kecamatan',
  'nama_pj',
  'role',
  'created_at',
];

const PROGRESS_HEADERS = [
  'record_id',
  'week_id',
  'pesantren_id',
  'nama_pesantren',
  'kecamatan',
  'pilar_konten',
  'checked_steps',
  'progress_count',
  'post_link',
  'is_reposted',
  'updated_at',
];

const SETTINGS_HEADERS = ['key', 'value'];

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function sha256Hex(text) {
  const bytes = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    String(text),
    Utilities.Charset.UTF_8
  );
  return bytes
    .map((b) => ('0' + ((b < 0 ? b + 256 : b) & 0xff).toString(16)).slice(-2))
    .join('');
}

function normalizeIdentifier(raw) {
  let clean = String(raw || '').trim().replace(/[\s\-().]/g, '');
  if (/^\+62/.test(clean)) {
    clean = '0' + clean.slice(3);
  } else if (/^628/.test(clean)) {
    clean = '0' + clean.slice(2);
  }
  return clean.toUpperCase();
}

function getOrInitSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let pesantrenSheet = ss.getSheetByName(SHEET_PESANTREN);
  if (!pesantrenSheet) {
    pesantrenSheet = ss.insertSheet(SHEET_PESANTREN);
    pesantrenSheet.appendRow(PESANTREN_HEADERS);
    pesantrenSheet.setFrozenRows(1);
    // Akun Admin default (Kode: ADMINRMI, PIN default: 123456) -> segera ubah PIN di Sheet jika perlu
    pesantrenSheet.appendRow([
      'ADM-001',
      'ADMINRMI',
      sha256Hex('123456'),
      'Koordinator RMI PCNU Demak',
      'Demak Kota',
      'Admin RMI',
      'admin',
      new Date().toISOString(),
    ]);
  }

  let progressSheet = ss.getSheetByName(SHEET_PROGRESS);
  if (!progressSheet) {
    progressSheet = ss.insertSheet(SHEET_PROGRESS);
    progressSheet.appendRow(PROGRESS_HEADERS);
    progressSheet.setFrozenRows(1);
  }

  let settingsSheet = ss.getSheetByName(SHEET_SETTINGS);
  if (!settingsSheet) {
    settingsSheet = ss.insertSheet(SHEET_SETTINGS);
    settingsSheet.appendRow(SETTINGS_HEADERS);
    settingsSheet.setFrozenRows(1);
    settingsSheet.appendRow(['active_week_id', '2026-W48']);
    settingsSheet.appendRow([
      'active_week_label',
      'Pekan 1 — Pasca Halaqah Futuhiyyah',
    ]);
  }

  return { pesantrenSheet, progressSheet, settingsSheet };
}

function sheetToObjects(sheet) {
  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) return [];
  const headers = data[0];
  return data.slice(1).map((row, idx) => {
    const obj = { _rowIndex: idx + 2 };
    headers.forEach((h, i) => {
      obj[h] = row[i];
    });
    return obj;
  });
}

function getSettingsMap(settingsSheet) {
  const rows = sheetToObjects(settingsSheet);
  const map = {
    active_week_id: '2026-W48',
    active_week_label: 'Pekan 1 — Pasca Halaqah Futuhiyyah',
  };
  rows.forEach((r) => {
    if (r.key) map[String(r.key)] = String(r.value || '');
  });
  return map;
}

function sanitizeUser(u) {
  return {
    pesantren_id: String(u.pesantren_id),
    kode_atau_wa: String(u.kode_atau_wa),
    nama_pesantren: String(u.nama_pesantren),
    kecamatan: String(u.kecamatan || ''),
    nama_pj: String(u.nama_pj || ''),
    role: String(u.role || 'peserta'),
  };
}

function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    const action = params.action || 'ping';
    const { pesantrenSheet, progressSheet, settingsSheet } = getOrInitSheets();
    const settings = getSettingsMap(settingsSheet);
    const weekId = params.week_id || settings.active_week_id;

    if (action === 'ping') {
      return jsonResponse({
        ok: true,
        message: 'Kit Media Pesantren API aktif',
        week: {
          week_id: settings.active_week_id,
          week_label: settings.active_week_label,
        },
      });
    }

    if (action === 'getMyProgress') {
      const pid = String(params.pesantren_id || '').trim();
      const rows = sheetToObjects(progressSheet);
      const match = rows.find(
        (r) => String(r.pesantren_id) === pid && String(r.week_id) === weekId
      );
      return jsonResponse({
        ok: true,
        week: {
          week_id: settings.active_week_id,
          week_label: settings.active_week_label,
        },
        progress: match
          ? {
              record_id: String(match.record_id),
              week_id: String(match.week_id),
              pilar_konten: String(match.pilar_konten || ''),
              checked_steps: String(match.checked_steps || '')
                .split(',')
                .filter(Boolean),
              progress_count: Number(match.progress_count || 0),
              post_link: String(match.post_link || ''),
              is_reposted:
                match.is_reposted === true ||
                String(match.is_reposted).toUpperCase() === 'TRUE',
              updated_at: String(match.updated_at || ''),
            }
          : null,
      });
    }

    if (action === 'getDashboard') {
      const pesantrenRows = sheetToObjects(pesantrenSheet).filter(
        (p) => String(p.role || 'peserta') !== 'admin'
      );
      const progressRows = sheetToObjects(progressSheet).filter(
        (r) => String(r.week_id) === weekId
      );

      const progressByPid = {};
      progressRows.forEach((r) => {
        progressByPid[String(r.pesantren_id)] = r;
      });

      const merged = pesantrenRows.map((p) => {
        const prog = progressByPid[String(p.pesantren_id)];
        const count = prog ? Number(prog.progress_count || 0) : 0;
        const postLink = prog ? String(prog.post_link || '') : '';
        const isDone = count >= 5 && Boolean(postLink.trim());
        const status = isDone
          ? 'tuntas'
          : count > 0 || postLink.trim()
            ? 'proses'
            : 'belum';

        return {
          record_id: prog ? String(prog.record_id) : '',
          pesantren_id: String(p.pesantren_id),
          nama_pesantren: String(p.nama_pesantren),
          kecamatan: String(p.kecamatan || ''),
          nama_pj: String(p.nama_pj || ''),
          no_wa: String(p.kode_atau_wa || ''),
          pilar_konten: prog ? String(prog.pilar_konten || '') : '',
          checked_steps: prog
            ? String(prog.checked_steps || '').split(',').filter(Boolean)
            : [],
          progress_count: count,
          post_link: postLink,
          is_reposted: prog
            ? prog.is_reposted === true ||
              String(prog.is_reposted).toUpperCase() === 'TRUE'
            : false,
          status,
          updated_at: prog ? String(prog.updated_at || '') : '',
        };
      });

      const summary = {
        total_registered: merged.length,
        tuntas: merged.filter((m) => m.status === 'tuntas').length,
        proses: merged.filter((m) => m.status === 'proses').length,
        belum: merged.filter((m) => m.status === 'belum').length,
      };

      return jsonResponse({
        ok: true,
        week: {
          week_id: settings.active_week_id,
          week_label: settings.active_week_label,
        },
        summary,
        rows: merged,
      });
    }

    return jsonResponse({ ok: false, error: 'Action GET tidak dikenal.' });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err.message || err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const rawBody = (e && e.postData && e.postData.contents) || '{}';
    const body = JSON.parse(rawBody);
    const action = body.action;

    const { pesantrenSheet, progressSheet, settingsSheet } = getOrInitSheets();
    const settings = getSettingsMap(settingsSheet);

    if (action === 'register') {
      const identifier = normalizeIdentifier(body.kode_atau_wa);
      const pin = String(body.pin || '').trim();
      const namaPesantren = String(body.nama_pesantren || '').trim();
      const kecamatan = String(body.kecamatan || '').trim();
      const namaPj = String(body.nama_pj || '').trim();

      if (!identifier || pin.length < 4 || !namaPesantren) {
        return jsonResponse({
          ok: false,
          error: 'No. WA/Kode, PIN (min 4 digit), dan Nama Pesantren wajib diisi.',
        });
      }

      const existing = sheetToObjects(pesantrenSheet).find(
        (u) => normalizeIdentifier(u.kode_atau_wa) === identifier
      );
      if (existing) {
        return jsonResponse({
          ok: false,
          error: 'No. WA atau Kode Pesantren sudah terdaftar. Silakan langsung Masuk.',
        });
      }

      const pesantrenId = 'PST-' + Date.now().toString(36).toUpperCase();
      const pinHash = sha256Hex(pin);
      const now = new Date().toISOString();

      pesantrenSheet.appendRow([
        pesantrenId,
        identifier,
        pinHash,
        namaPesantren,
        kecamatan,
        namaPj,
        'peserta',
        now,
      ]);

      return jsonResponse({
        ok: true,
        pin_hash: pinHash,
        user: {
          pesantren_id: pesantrenId,
          kode_atau_wa: identifier,
          nama_pesantren: namaPesantren,
          kecamatan,
          nama_pj: namaPj,
          role: 'peserta',
        },
      });
    }

    if (action === 'login') {
      const identifier = normalizeIdentifier(body.kode_atau_wa);
      const pin = String(body.pin || '').trim();
      const pinHash = sha256Hex(pin);

      const user = sheetToObjects(pesantrenSheet).find(
        (u) =>
          normalizeIdentifier(u.kode_atau_wa) === identifier &&
          String(u.pin_hash) === pinHash
      );

      if (!user) {
        return jsonResponse({
          ok: false,
          error: 'No. WA/Kode atau PIN tidak cocok.',
        });
      }

      return jsonResponse({
        ok: true,
        pin_hash: pinHash,
        user: sanitizeUser(user),
      });
    }

    if (action === 'saveProgress') {
      const pid = String(body.pesantren_id || '').trim();
      const pinHash = String(body.pin_hash || '').trim();
      const weekId = String(body.week_id || settings.active_week_id).trim();

      const user = sheetToObjects(pesantrenSheet).find(
        (u) => String(u.pesantren_id) === pid && String(u.pin_hash) === pinHash
      );
      if (!user) {
        return jsonResponse({
          ok: false,
          error: 'Sesi tidak valid. Silakan masuk ulang.',
        });
      }

      const checkedSteps = Array.isArray(body.checked_steps)
        ? body.checked_steps
        : [];
      const pilarKonten = String(body.pilar_konten || '').trim();
      const postLink = String(body.post_link || '').trim();
      const now = new Date().toISOString();

      const progressRows = sheetToObjects(progressSheet);
      const existing = progressRows.find(
        (r) => String(r.pesantren_id) === pid && String(r.week_id) === weekId
      );

      if (existing) {
        const rowNum = existing._rowIndex;
        progressSheet
          .getRange(rowNum, 4, 1, 8)
          .setValues([
            [
              String(user.nama_pesantren),
              String(user.kecamatan || ''),
              pilarKonten,
              checkedSteps.join(','),
              checkedSteps.length,
              postLink,
              existing.is_reposted === true ||
                String(existing.is_reposted).toUpperCase() === 'TRUE',
              now,
            ],
          ]);

        return jsonResponse({
          ok: true,
          record_id: String(existing.record_id),
          updated_at: now,
        });
      } else {
        const recordId = 'RTL-' + Date.now().toString(36).toUpperCase();
        progressSheet.appendRow([
          recordId,
          weekId,
          pid,
          String(user.nama_pesantren),
          String(user.kecamatan || ''),
          pilarKonten,
          checkedSteps.join(','),
          checkedSteps.length,
          postLink,
          false,
          now,
        ]);

        return jsonResponse({
          ok: true,
          record_id: recordId,
          updated_at: now,
        });
      }
    }

    if (action === 'toggleRepost') {
      const adminId = String(body.admin_id || '').trim();
      const pinHash = String(body.pin_hash || '').trim();
      const recordId = String(body.record_id || '').trim();

      const admin = sheetToObjects(pesantrenSheet).find(
        (u) =>
          String(u.pesantren_id) === adminId &&
          String(u.pin_hash) === pinHash &&
          String(u.role) === 'admin'
      );
      if (!admin) {
        return jsonResponse({ ok: false, error: 'Akses khusus Admin RMI.' });
      }

      const target = sheetToObjects(progressSheet).find(
        (r) => String(r.record_id) === recordId
      );
      if (!target) {
        return jsonResponse({ ok: false, error: 'Data laporan tidak ditemukan.' });
      }

      const currentVal =
        target.is_reposted === true ||
        String(target.is_reposted).toUpperCase() === 'TRUE';
      const nextVal = !currentVal;

      progressSheet.getRange(target._rowIndex, 10).setValue(nextVal);
      return jsonResponse({ ok: true, is_reposted: nextVal });
    }

    return jsonResponse({ ok: false, error: 'Action POST tidak dikenal.' });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err.message || err) });
  } finally {
    lock.releaseLock();
  }
}
