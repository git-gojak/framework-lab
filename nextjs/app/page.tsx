import Link from "next/link";
import {
  getDashboardData,
  type ActivityItem,
  type ScheduleItem
} from "@/lib/dashboard";

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams: Promise<{
    activity_page?: string;
    schedule_page?: string;
  }>;
};

function formatDate(value: string | null): string {
  if (!value) return "-";
  const date = new Date(`${value.slice(0, 10)}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta"
  }).format(date);
}

function formatDateTime(value: string | null): string {
  if (!value) return "Waktu tidak tersedia";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Waktu tidak tersedia";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta"
  }).format(date);
}

function number(value: number): string {
  return new Intl.NumberFormat("id-ID").format(value);
}

function Icon({ name }: { name: string }) {
  return <i className={`ti ${name}`} aria-hidden="true" />;
}

function StatCard({
  title,
  icon,
  value,
  details
}: {
  title: string;
  icon: string;
  value: number;
  details: Array<{ icon: string; label: string; value: number }>;
}) {
  return (
    <article className="stat-card">
      <div className="stat-heading">
        <span>{title}</span>
        <Icon name={icon} />
      </div>
      <strong className="stat-number">{number(value)} <small>Aktif</small></strong>
      <div className="stat-details">
        {details.map((detail) => (
          <span key={detail.label}>
            <Icon name={detail.icon} />
            {detail.label} <b>{number(detail.value)}</b>
          </span>
        ))}
      </div>
    </article>
  );
}

function ActivityRow({ item }: { item: ActivityItem }) {
  const icon = item.assetType.toLowerCase() === "printer"
    ? "ti-printer"
    : "ti-device-desktop";
  const detail = [item.brand, item.model, item.serial].filter(Boolean).join(" · ");

  return (
    <div className="activity-item">
      <div className="activity-icon"><Icon name={icon} /></div>
      <div className="activity-info">
        <strong>{detail || item.assetName}</strong>
        <small>
          {item.activity} · {item.condition || "Kondisi belum diisi"} · {formatDateTime(item.date)}
        </small>
      </div>
    </div>
  );
}

function ScheduleRow({ item }: { item: ScheduleItem }) {
  const icon = item.assetType.toLowerCase() === "printer"
    ? "ti-printer"
    : "ti-device-desktop";
  const detail = [item.brand, item.model, item.serial].filter(Boolean).join(" · ");

  return (
    <div className="schedule-item">
      <strong><Icon name={icon} /> {item.assetName}</strong>
      <small>{detail || "Detail perangkat tidak tersedia"}</small>
      <time>{formatDate(item.schedule)}</time>
    </div>
  );
}

function pageHref(activityPage: number, schedulePage: number): string {
  const params = new URLSearchParams();
  if (activityPage > 1) params.set("activity_page", String(activityPage));
  if (schedulePage > 1) params.set("schedule_page", String(schedulePage));
  const query = params.toString();
  return query ? `/?${query}` : "/";
}

function Pagination({
  currentPage,
  totalPages,
  start,
  end,
  total,
  kind,
  activityPage,
  schedulePage
}: {
  currentPage: number;
  totalPages: number;
  start: number;
  end: number;
  total: number;
  kind: "activity" | "schedule";
  activityPage: number;
  schedulePage: number;
}) {
  if (total === 0) return null;
  const previousActivity = kind === "activity" ? currentPage - 1 : activityPage;
  const nextActivity = kind === "activity" ? currentPage + 1 : activityPage;
  const previousSchedule = kind === "schedule" ? currentPage - 1 : schedulePage;
  const nextSchedule = kind === "schedule" ? currentPage + 1 : schedulePage;

  return (
    <div className="pagination dashboard-condition-footer">
      <small>Menampilkan {start}–{end} dari {total} {kind === "activity" ? "aktivitas" : "jadwal"}</small>
      {totalPages > 1 ? <div className="pagination-controls">
        {currentPage > 1 ? (
          <Link className="pagination-button" href={pageHref(previousActivity, previousSchedule)} aria-label="Halaman sebelumnya" title="Sebelumnya">
            <Icon name="ti-chevron-left" />
          </Link>
        ) : (
          <span className="pagination-button page-disabled" aria-disabled="true"><Icon name="ti-chevron-left" /></span>
        )}
        {currentPage < totalPages ? (
          <Link className="pagination-button" href={pageHref(nextActivity, nextSchedule)} aria-label="Halaman berikutnya" title="Berikutnya">
            <Icon name="ti-chevron-right" />
          </Link>
        ) : (
          <span className="pagination-button page-disabled" aria-disabled="true"><Icon name="ti-chevron-right" /></span>
        )}
      </div> : null}
    </div>
  );
}

export default async function DashboardPage({ searchParams }: PageProps) {
  const [dashboard, params] = await Promise.all([getDashboardData(), searchParams]);
  const requestedActivityPage = Number.parseInt(params.activity_page ?? "1", 10);
  const requestedSchedulePage = Number.parseInt(params.schedule_page ?? "1", 10);
  const activityPage = Number.isFinite(requestedActivityPage) ? Math.max(1, requestedActivityPage) : 1;
  const schedulePage = Number.isFinite(requestedSchedulePage) ? Math.max(1, requestedSchedulePage) : 1;
  const perPage = 5;

  const activityPages = Math.max(1, Math.ceil(dashboard.activities.length / perPage));
  const safeActivityPage = Math.min(activityPage, activityPages);
  const visibleActivities = dashboard.activities.slice((safeActivityPage - 1) * perPage, safeActivityPage * perPage);

  const overdue = dashboard.schedules.filter((item) => item.status === "overdue");
  const soon = dashboard.schedules.filter((item) => item.status === "soon");
  const upcoming = dashboard.schedules.filter((item) => item.status === "upcoming");
  const schedulePages = Math.max(1, Math.ceil(dashboard.schedules.length / perPage));
  const safeSchedulePage = Math.min(schedulePage, schedulePages);
  const visibleSchedules = dashboard.schedules.slice((safeSchedulePage - 1) * perPage, safeSchedulePage * perPage);
  const scheduleStart = dashboard.schedules.length ? (safeSchedulePage - 1) * perPage + 1 : 0;

  return (
    <div className="dashboard">
      <section className="welcome-panel">
        <div>
          <span className="eyebrow">APPLICATION OVERVIEW</span>
          <h1>Selamat datang di Framework Lab</h1>
          <p>Monitoring dan pengelolaan perangkat teknologi informasi.</p>
        </div>
        <div className="welcome-icon"><Icon name="ti-device-desktop-analytics" /></div>
      </section>

      {dashboard.error ? (
        <section className="error-panel" role="alert">
          <Icon name="ti-alert-circle" />
          <div><strong>Data belum dapat dimuat</strong><p>{dashboard.error}</p></div>
        </section>
      ) : null}

      <section className="stats-grid">
        <StatCard title="Total Komputer" icon="ti-device-desktop" value={dashboard.stats.computers} details={[
          { icon: "ti-plus", label: "Baru", value: dashboard.stats.computersNew },
          { icon: "ti-trash", label: "Arsip", value: dashboard.stats.computersArchived }
        ]} />
        <StatCard title="Total Printer" icon="ti-printer" value={dashboard.stats.printers} details={[
          { icon: "ti-plus", label: "Baru", value: dashboard.stats.printersNew },
          { icon: "ti-trash", label: "Arsip", value: dashboard.stats.printersArchived }
        ]} />
        <StatCard title="Total Maintenance" icon="ti-clipboard-list" value={dashboard.stats.maintenance} details={[
          { icon: "ti-tool", label: "Perawatan", value: dashboard.stats.care },
          { icon: "ti-settings", label: "Perbaikan", value: dashboard.stats.repair }
        ]} />
        <article className="stat-card connection-card">
          <div className="stat-heading"><span>Koneksi</span><Icon name="ti-database" /></div>
          <strong className={`connection-status ${dashboard.connected ? "is-connected" : "is-disconnected"}`}>
            <Icon name={dashboard.connected ? "ti-circle-check" : "ti-alert-circle"} />
            {dashboard.connected ? "Online" : "Tidak terhubung"}
          </strong>
          <div className="connection-detail"><span>PostgreSQL | Neon</span></div>
        </article>
      </section>

      <section className="dashboard-grid">
        <article className="panel unit-panel">
          <div className="panel-heading">
            <div><h2>Monitoring Perangkat</h2><p>Jumlah komputer dan printer pada setiap unit.</p></div>
            <Icon name="ti-building-community" />
          </div>
          <div className="unit-grid">
            {dashboard.units.length ? dashboard.units.map((unit) => (
              <div className="unit-item" key={unit.name}>
                <strong>{unit.name}</strong>
                <div className="unit-counts">
                  <span><Icon name="ti-device-desktop" /> {number(unit.computers)}</span>
                  <span><Icon name="ti-printer" /> {number(unit.printers)}</span>
                </div>
              </div>
            )) : <div className="empty-state">Belum ada data unit.</div>}
          </div>
        </article>

        <article className="panel activity-panel">
          <div className="panel-heading">
            <div><h2>Aktivitas Terbaru</h2><p>Catatan perawatan dan perbaikan perangkat | maks. 25 data.</p></div>
            <Icon name="ti-history" />
          </div>
          <div className="activity-list">
            {visibleActivities.length ? visibleActivities.map((item) => <ActivityRow item={item} key={item.id} />) : <div className="empty-state">Belum ada aktivitas Maintenance.</div>}
          </div>
          <Pagination currentPage={safeActivityPage} totalPages={activityPages} start={dashboard.activities.length ? (safeActivityPage - 1) * perPage + 1 : 0} end={Math.min(safeActivityPage * perPage, dashboard.activities.length)} total={dashboard.activities.length} kind="activity" activityPage={safeActivityPage} schedulePage={safeSchedulePage} />
        </article>

        <article className="panel schedule-panel">
          <div className="panel-heading">
            <div><h2>Monitoring Jadwal</h2><p>Jadwal perawatan terdekat di setiap perangkat.</p></div>
            <Icon name="ti-calendar-clock" />
          </div>
          <div className="schedule-grid">
            <div className="schedule-group"><h3 className="schedule-overdue">Terlambat</h3><strong>{number(overdue.length)}</strong></div>
            <div className="schedule-group"><h3 className="schedule-soon">Segera · 30 hari</h3><strong>{number(soon.length)}</strong></div>
            <div className="schedule-group"><h3 className="schedule-upcoming">Terjadwal</h3><strong>{number(upcoming.length)}</strong></div>
          </div>
          <div className="activity-list">
            {visibleSchedules.length ? visibleSchedules.map((item) => <ScheduleRow item={item} key={item.id} />) : <div className="empty-state">Belum ada jadwal perawatan.</div>}
          </div>
          <Pagination currentPage={safeSchedulePage} totalPages={schedulePages} start={scheduleStart} end={Math.min(safeSchedulePage * perPage, dashboard.schedules.length)} total={dashboard.schedules.length} kind="schedule" activityPage={safeActivityPage} schedulePage={safeSchedulePage} />
        </article>

        <article className="panel condition-panel">
          <div className="panel-heading">
            <div><h2>Kondisi Perangkat</h2><p>Monitoring kondisi komputer dan printer.</p></div>
            <Icon name="ti-clipboard-check" />
          </div>
          <div className="table-scroll">
            <table className="condition-table">
              <thead><tr><th>Kondisi</th><th><Icon name="ti-device-desktop" /></th><th><Icon name="ti-printer" /></th></tr></thead>
              <tbody>{dashboard.conditions.map((item) => (
                <tr key={item.condition}>
                  <td>{item.condition}</td><td>{number(item.computers)}</td><td>{number(item.printers)}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </article>
      </section>
    </div>
  );
}
