const DEFAULT_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbz7eF7ck14l0z1Px2sQCb6ZCqhFYWh0hn38blUryHgQ8Ja6C2rDm0ykttth-zmgCAD9/exec';

export const APPS_SCRIPT_URL =
  import.meta.env.VITE_APPS_SCRIPT_URL || DEFAULT_APPS_SCRIPT_URL;

async function apiGet(params = {}) {
  const url = new URL(APPS_SCRIPT_URL);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') {
      url.searchParams.set(k, String(v));
    }
  });

  const res = await fetch(url.toString(), {
    method: 'GET',
    redirect: 'follow',
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const data = await res.json();
  if (!data.ok) {
    throw new Error(data.error || 'Gagal mengambil data dari server.');
  }
  return data;
}

async function apiPost(payload = {}) {
  // Menggunakan text/plain agar Google Apps Script tidak terkena CORS preflight OPTIONS
  const res = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify(payload),
    redirect: 'follow',
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const data = await res.json();
  if (!data.ok) {
    throw new Error(data.error || 'Gagal menyimpan data ke server.');
  }
  return data;
}

export function pingApi() {
  return apiGet({ action: 'ping' });
}

export function loginAccount({ kode_atau_wa, pin }) {
  return apiPost({
    action: 'login',
    kode_atau_wa,
    pin,
  });
}

export function registerAccount({
  kode_atau_wa,
  pin,
  nama_pesantren,
  kecamatan,
  nama_pj,
}) {
  return apiPost({
    action: 'register',
    kode_atau_wa,
    pin,
    nama_pesantren,
    kecamatan,
    nama_pj,
  });
}

export function getMyProgress(pesantren_id, week_id = '') {
  return apiGet({
    action: 'getMyProgress',
    pesantren_id,
    week_id,
  });
}

export function saveProgress({
  pesantren_id,
  pin_hash,
  week_id,
  pilar_konten,
  checked_steps,
  post_link,
}) {
  return apiPost({
    action: 'saveProgress',
    pesantren_id,
    pin_hash,
    week_id,
    pilar_konten,
    checked_steps,
    post_link,
  });
}

export function getDashboard(week_id = '') {
  return apiGet({
    action: 'getDashboard',
    week_id,
  });
}

export function toggleRepost({ admin_id, pin_hash, record_id }) {
  return apiPost({
    action: 'toggleRepost',
    admin_id,
    pin_hash,
    record_id,
  });
}
