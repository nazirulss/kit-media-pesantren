import { useState } from 'react';
import { X, LogIn, UserPlus, Loader2, AlertCircle } from 'lucide-react';
import { loginAccount, registerAccount } from '../services/sheetsApi';

const DEMAK_DISTRICTS = [
  'Mranggen',
  'Karangawen',
  'Guntur',
  'Sayung',
  'Karangtengah',
  'Bonang',
  'Demak',
  'Wonosalam',
  'Dempet',
  'Gajah',
  'Karanganyar',
  'Mijen',
  'Wedung',
  'Kebonagung',
];

export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [kodeAtauWa, setKodeAtauWa] = useState('');
  const [pin, setPin] = useState('');
  const [namaPesantren, setNamaPesantren] = useState('');
  const [kecamatan, setKecamatan] = useState(DEMAK_DISTRICTS[0]);
  const [namaPj, setNamaPj] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'login') {
        const res = await loginAccount({
          kode_atau_wa: kodeAtauWa,
          pin,
        });
        onAuthSuccess({ user: res.user, pin_hash: res.pin_hash });
        onClose();
      } else {
        const res = await registerAccount({
          kode_atau_wa: kodeAtauWa,
          pin,
          nama_pesantren: namaPesantren,
          kecamatan,
          nama_pj: namaPj,
        });
        onAuthSuccess({ user: res.user, pin_hash: res.pin_hash });
        onClose();
      }
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-surface shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h3 className="text-base font-bold text-ink">
              Akun Tim Media Pesantren
            </h3>
            <p className="text-xs text-slate-500">
              1 akun bisa dipakai bersama oleh seluruh tim pondok Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 gap-1 border-b border-slate-100 bg-background p-1.5">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
              mode === 'login'
                ? 'bg-surface text-primary shadow-sm'
                : 'text-slate-600 hover:text-ink'
            }`}
          >
            <LogIn className="h-3.5 w-3.5" />
            <span>Masuk Tim</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
              mode === 'register'
                ? 'bg-surface text-primary shadow-sm'
                : 'text-slate-600 hover:text-ink'
            }`}
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>Daftar Baru</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          {mode === 'register' && (
            <>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700">
                  Nama Pesantren <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={namaPesantren}
                  onChange={(e) => setNamaPesantren(e.target.value)}
                  placeholder="Contoh: PP. Futuhiyyah Mranggen"
                  className="w-full rounded-lg border border-slate-300 bg-background px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700">
                    Kecamatan
                  </label>
                  <select
                    value={kecamatan}
                    onChange={(e) => setKecamatan(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-background px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    {DEMAK_DISTRICTS.map((kec) => (
                      <option key={kec} value={kec}>
                        {kec}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700">
                    Nama Pengelola (PJ)
                  </label>
                  <input
                    type="text"
                    value={namaPj}
                    onChange={(e) => setNamaPj(e.target.value)}
                    placeholder="Contoh: Kang Ahmad"
                    className="w-full rounded-lg border border-slate-300 bg-background px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>
            </>
          )}

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">
              No. WA atau Kode Pesantren <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={kodeAtauWa}
              onChange={(e) => setKodeAtauWa(e.target.value)}
              placeholder="Contoh: 081234567890"
              className="w-full rounded-lg border border-slate-300 bg-background px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">
              PIN Tim (4–6 Digit) <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              inputMode="numeric"
              required
              minLength={4}
              maxLength={8}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Minimal 4 angka/karakter"
              className="w-full rounded-lg border border-slate-300 bg-background px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>
              {mode === 'login' ? 'Masuk Sekarang' : 'Daftar & Masuk'}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
