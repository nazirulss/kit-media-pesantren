import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  RefreshCw,
  Download,
  ExternalLink,
  MessageCircle,
  CheckCircle2,
  Search,
  Loader2,
  Repeat,
} from 'lucide-react';
import { getDashboard, toggleRepost } from '../services/sheetsApi';

function formatWaNumber(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.startsWith('0')) return '62' + digits.slice(1);
  if (digits.startsWith('62')) return digits;
  return digits;
}

export default function AdminDashboard({ authSession }) {
  const [rows, setRows] = useState([]);
  const [summary, setSummary] = useState({
    total_registered: 0,
    tuntas: 0,
    proses: 0,
    belum: 0,
  });
  const [weekInfo, setWeekInfo] = useState({
    week_id: '2026-W48',
    week_label: 'Pekan 1 — Pasca Halaqah Futuhiyyah',
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState('');
  const [error, setError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [kecamatanFilter, setKecamatanFilter] = useState('all');
  const [togglingId, setTogglingId] = useState('');

  const fetchDashboard = useCallback(async (isManual = false) => {
    if (isManual) setRefreshing(true);
    try {
      const data = await getDashboard();
      setRows(data.rows || []);
      setSummary(
        data.summary || {
          total_registered: 0,
          tuntas: 0,
          proses: 0,
          belum: 0,
        }
      );
      if (data.week) setWeekInfo(data.week);
      setLastUpdated(
        new Date().toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
      setError('');
    } catch (err) {
      setError(err.message || 'Gagal memuat data dashboard.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard(false);
    const interval = setInterval(() => {
      fetchDashboard(false);
    }, 20000); // Auto-polling setiap 20 detik
    return () => clearInterval(interval);
  }, [fetchDashboard]);

  const kecamatanList = useMemo(() => {
    const set = new Set(rows.map((r) => r.kecamatan).filter(Boolean));
    return Array.from(set).sort();
  }, [rows]);

  const filteredRows = useMemo(() => {
    return rows.filter((r) => {
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        r.nama_pesantren.toLowerCase().includes(q) ||
        (r.nama_pj || '').toLowerCase().includes(q) ||
        (r.kecamatan || '').toLowerCase().includes(q);
      const matchStatus =
        statusFilter === 'all' || r.status === statusFilter;
      const matchKec =
        kecamatanFilter === 'all' || r.kecamatan === kecamatanFilter;
      return matchQuery && matchStatus && matchKec;
    });
  }, [rows, searchQuery, statusFilter, kecamatanFilter]);

  const handleToggleRepost = async (recordId) => {
    if (!recordId || !authSession?.user) return;
    setTogglingId(recordId);
    try {
      const res = await toggleRepost({
        admin_id: authSession.user.pesantren_id,
        pin_hash: authSession.pin_hash,
        record_id: recordId,
      });
      setRows((prev) =>
        prev.map((r) =>
          r.record_id === recordId ? { ...r, is_reposted: res.is_reposted } : r
        )
      );
    } catch (err) {
      setError(err.message || 'Gagal mengubah status repost.');
    } finally {
      setTogglingId('');
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Nama Pesantren',
      'Kecamatan',
      'Pengelola (PJ)',
      'No WA',
      'Status',
      'Progres',
      'Pilar Konten',
      'Link Postingan',
      'Repost RMI',
      'Terakhir Update',
    ];
    const csvRows = [
      headers.join(','),
      ...filteredRows.map((r) =>
        [
          `"${(r.nama_pesantren || '').replace(/"/g, '""')}"`,
          `"${(r.kecamatan || '').replace(/"/g, '""')}"`,
          `"${(r.nama_pj || '').replace(/"/g, '""')}"`,
          `"${(r.no_wa || '').replace(/"/g, '""')}"`,
          r.status,
          `${r.progress_count}/5`,
          `"${(r.pilar_konten || '').replace(/"/g, '""')}"`,
          `"${(r.post_link || '').replace(/"/g, '""')}"`,
          r.is_reposted ? 'Sudah' : 'Belum',
          `"${r.updated_at || ''}"`,
        ].join(',')
      ),
    ];

    const blob = new Blob([csvRows.join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rekap-rtl-${weekInfo.week_id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-primary">
            Koordinator RMI PCNU Demak • {weekInfo.week_label}
          </p>
          <h2 className="mt-1 font-serif text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Pantau RTL Peserta (Realtime)
          </h2>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Data otomatis diperbarui setiap 20 detik dari Google Spreadsheet.
            {lastUpdated ? ` Terakhir diperbarui: ${lastUpdated}` : ''}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fetchDashboard(true)}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-surface px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-primary hover:text-primary"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
            />
            <span>Segarkan</span>
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredRows.length === 0}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-bold text-white transition hover:bg-primary-dark disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5 text-secondary" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* 4 Summary Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <div className="rounded-xl border border-slate-200 bg-surface p-4 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">
            Pesantren Terdaftar
          </p>
          <p className="mt-1 text-2xl font-extrabold tabular-nums text-ink">
            {summary.total_registered}
          </p>
        </div>
        <div className="rounded-xl border border-primary/20 bg-primary-light/40 p-4 shadow-sm">
          <p className="text-xs font-semibold text-primary">
            Tuntas (5/5 + Link)
          </p>
          <p className="mt-1 text-2xl font-extrabold tabular-nums text-primary">
            {summary.tuntas}
          </p>
        </div>
        <div className="rounded-xl border border-secondary/40 bg-secondary-light/60 p-4 shadow-sm">
          <p className="text-xs font-semibold text-secondary-dark">
            Sedang Proses
          </p>
          <p className="mt-1 text-2xl font-extrabold tabular-nums text-ink">
            {summary.proses}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-surface p-4 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Belum Mulai</p>
          <p className="mt-1 text-2xl font-extrabold tabular-nums text-slate-600">
            {summary.belum}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-surface p-4 shadow-sm sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama pesantren, pengelola, atau kecamatan..."
            className="w-full rounded-lg border border-slate-300 bg-background py-2 pl-9 pr-3 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-background px-3 py-2 text-xs font-semibold text-ink focus:border-primary focus:outline-none"
          >
            <option value="all">Semua Status</option>
            <option value="tuntas">Tuntas (5/5)</option>
            <option value="proses">Sedang Proses</option>
            <option value="belum">Belum Mulai</option>
          </select>

          <select
            value={kecamatanFilter}
            onChange={(e) => setKecamatanFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-background px-3 py-2 text-xs font-semibold text-ink focus:border-primary focus:outline-none"
          >
            <option value="all">Semua Kecamatan</option>
            {kecamatanList.map((kec) => (
              <option key={kec} value={kec}>
                {kec}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-surface shadow-sm">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-500">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <span>Memuat data dari Google Spreadsheet...</span>
          </div>
        ) : filteredRows.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-500">
            Belum ada data pesantren yang sesuai filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-background text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-4 py-3">Pesantren</th>
                  <th className="px-4 py-3">Progres</th>
                  <th className="px-4 py-3">Pilar &amp; Tautan</th>
                  <th className="px-4 py-3">Aksi Koordinator</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRows.map((row) => {
                  const waNum = formatWaNumber(row.no_wa);
                  const waGreeting = `Assalamu'alaikum Kang/Mbak ${row.nama_pj || 'Tim Media'} (${row.nama_pesantren}). Bagaimana progres tantangan konten rutin pekan ini? Jika ada kendala AI/Canva bisa diskusi di grup ya.`;
                  return (
                    <tr key={row.pesantren_id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3.5 align-top">
                        <p className="font-bold text-ink">
                          {row.nama_pesantren}
                        </p>
                        <p className="text-xs text-slate-500">
                          Kec. {row.kecamatan || '-'} • PJ:{' '}
                          {row.nama_pj || '-'}
                        </p>
                      </td>

                      <td className="px-4 py-3.5 align-top">
                        <span
                          className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-bold ${
                            row.status === 'tuntas'
                              ? 'bg-primary-light text-primary'
                              : row.status === 'proses'
                                ? 'bg-secondary-light text-secondary-dark'
                                : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {row.status === 'tuntas' && (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          )}
                          {row.progress_count}/5
                        </span>
                      </td>

                      <td className="px-4 py-3.5 align-top">
                        {row.pilar_konten ? (
                          <p className="text-xs font-semibold text-slate-700">
                            {row.pilar_konten}
                          </p>
                        ) : (
                          <p className="text-xs text-slate-400">
                            Belum memilih pilar
                          </p>
                        )}
                        {row.post_link && (
                          <a
                            href={row.post_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                          >
                            <span>Buka Postingan</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </td>

                      <td className="px-4 py-3.5 align-top">
                        <div className="flex flex-wrap items-center gap-2">
                          {row.record_id && row.post_link && (
                            <button
                              type="button"
                              disabled={togglingId === row.record_id}
                              onClick={() => handleToggleRepost(row.record_id)}
                              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                                row.is_reposted
                                  ? 'border-primary bg-primary text-white'
                                  : 'border-slate-200 bg-background text-slate-600 hover:border-primary hover:text-primary'
                              }`}
                            >
                              <Repeat className="h-3 w-3" />
                              <span>
                                {row.is_reposted
                                  ? 'Sudah Repost'
                                  : 'Tandai Repost'}
                              </span>
                            </button>
                          )}

                          {waNum.length >= 10 && (
                            <a
                              href={`https://wa.me/${waNum}?text=${encodeURIComponent(waGreeting)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-surface px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-primary hover:text-primary"
                            >
                              <MessageCircle className="h-3 w-3 text-primary" />
                              <span>Sapa WA</span>
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
