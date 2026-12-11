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
  }>;
};

function formatDate(value: string | null): string {
  if (!value) return "-";

  const date = new Date(`${value.slice(0, 10)}T12:00:00`);
  if (Number.isNaN(date.getTime())) return "-";

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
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
      <strong className="stat-number">{number(value)}</strong>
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

  return (
    <div className="activity-item">
      <div className="activity-icon">
        <Icon name={icon} />
      </div>
      <div className="activity-info">
        <strong>{item.assetName}</strong>
        <small>{item.serial || "-"}</small>
        <div className="activity-meta">
          <span className="type-chip">{item.activity}</span>
          <span>{item.condition || "Kondisi belum dicatat"}</span>
          <time>{formatDate(item.date)}</time>
        </div>
      </div>
    </div>
  );
}

function ScheduleGroup({
  title,
  status,
  items
}: {
  title: string;
  status: ScheduleItem["status"];
  items: ScheduleItem[];
}) {
  return (
    <div className="schedule-group">
      <h3 className={`schedule-${status}`}>{title}</h3>
      {items.length ? (
        items.map((item) => (
          <div className="schedule-item" key={item.id}>
            <strong>{item.assetName}</strong>
            <small>{item.serial || "-"}</small>
            <time>{formatDate(item.schedule)}</time>
          </div>
        ))
      ) : (
        <p className="schedule-empty">Tidak ada jadwal.</p>
      )}
    </div>
  );
}

export default async function DashboardPage({ searchParams }: PageProps) {
  const [dashboard, params] = await Promise.all([
    getDashboardData(),
    searchParams
  ]);

  const requestedPage = Number.parseInt(params.activity_page ?? "1", 10);
  const currentPage = Number.isFinite(requestedPage)
    ? Math.max(1, requestedPage)
    : 1;
  const perPage = 5;
  const totalPages = Math.max(1, Math.ceil(dashboard.activities.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const visibleActivities = dashboard.activities.slice(
    (safePage - 1) * perPage,
    safePage * perPage
  );

  const overdue = dashboard.schedules.filter((item) => item.status === "overdue");
  const soon = dashboard.schedules.filter((item) => item.status === "soon");
  const upcoming = dashboard.schedules.filter((item) => item.status === "upcoming");

  return (
    <div className="dashboard">
      <section className="welcome-panel">
        <div>
          <span className="eyebrow">APPLICATION OVERVIEW</span>
          <h1>Selamat datang di Framework Lab</h1>
          <p>Monitoring dan pengelolaan perangkat teknologi informasi.</p>
        </div>
        <div className="welcome-icon">
          <Icon name="ti-device-desktop-analytics" />
        </div>
      </section>

      {dashboard.error ? (
        <section className="error-panel" role="alert">
          <Icon name="ti-alert-circle" />
          <div>
            <strong>Data belum dapat dimuat</strong>
            <p>{dashboard.error}</p>
          </div>
        </section>
      ) : null}

      <section className="stats-grid">
        <StatCard
          title="Total Komputer"
          icon="ti-device-desktop"
          value={dashboard.stats.computers}
          details={[
            { icon: "ti-plus", label: "Baru", value: dashboard.stats.computersNew },
            { icon: "ti-archive", label: "Arsip", value: dashboard.stats.computersArchived }
          ]}
        />
        <StatCard
          title="Total Printer"
          icon="ti-printer"
          value={dashboard.stats.printers}
          details={[
            { icon: "ti-plus", label: "Baru", value: dashboard.stats.printersNew },
            { icon: "ti-archive", label: "Arsip", value: dashboard.stats.printersArchived }
          ]}
        />
        <StatCard
          title="Total Maintenance"
          icon="ti-clipboard-list"
          value={dashboard.stats.maintenance}
          details={[
            { icon: "ti-tool", label: "Perawatan", value: dashboard.stats.care },
            { icon: "ti-settings", label: "Perbaikan", value: dashboard.stats.repair }
          ]}
        />
        <article className="stat-card connection-card">
          <div className="stat-heading">
            <span>Koneksi Database</span>
            <Icon name="ti-database" />
          </div>
          <strong className={`connection-status ${dashboard.connected ? "is-connected" : "is-disconnected"}`}>
            <Icon name={dashboard.connected ? "ti-circle-check" : "ti-alert-circle"} />
            {dashboard.connected ? "Terhubung" : "Terputus"}
          </strong>
          <div className="connection-detail">
            <span>PostgreSQL</span>
            <span className={`connection-dot ${dashboard.connected ? "is-connected" : "is-disconnected"}`} />
            <span>Neon · inventory-lab</span>
          </div>
        </article>
      </section>

      <section className="dashboard-grid">
        <article className="panel unit-panel">
          <div className="panel-heading">
            <div>
              <h2>Monitoring Perangkat per Unit</h2>
              <p>Jumlah komputer dan printer di setiap unit.</p>
            </div>
            <Icon name="ti-building-community" />
          </div>

          <div className="unit-grid">
            {dashboard.units.length ? (
              dashboard.units.map((unit) => (
                <div className="unit-item" key={unit.name}>
                  <strong>{unit.name}</strong>
                  <div className="unit-counts">
                    <span><Icon name="ti-device-desktop" /> {number(unit.computers)}</span>
                    <span><Icon name="ti-printer" /> {number(unit.printers)}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">Belum ada data unit.</div>
            )}
          </div>
        </article>

        <article className="panel activity-panel">
          <div className="panel-heading">
            <div>
              <h2>Aktivitas Maintenance Terbaru</h2>
              <p>Maksimal 25 aktivitas terakhir.</p>
            </div>
            <Icon name="ti-history" />
          </div>

          <div className="activity-list">
            {visibleActivities.length ? (
              visibleActivities.map((item) => <ActivityRow item={item} key={item.id} />)
            ) : (
              <div className="empty-state">Belum ada aktivitas maintenance.</div>
            )}
          </div>

          {dashboard.activities.length > perPage ? (
            <nav className="pagination" aria-label="Navigasi aktivitas">
              {safePage > 1 ? (
                <Link href={`/?activity_page=${safePage - 1}`}>Sebelumnya</Link>
              ) : (
                <span className="page-disabled">Sebelumnya</span>
              )}
              <span>Halaman {safePage} / {totalPages}</span>
              {safePage < totalPages ? (
                <Link href={`/?activity_page=${safePage + 1}`}>Berikutnya</Link>
              ) : (
                <span className="page-disabled">Berikutnya</span>
              )}
            </nav>
          ) : null}
        </article>
      </section>

      <section className="panel schedule-panel">
        <div className="panel-heading">
          <div>
            <h2>Jadwal Maintenance</h2>
            <p>Jadwal perawatan berdasarkan catatan Perawatan terbaru setiap perangkat.</p>
          </div>
          <Icon name="ti-calendar-clock" />
        </div>

        <div className="schedule-grid">
          <ScheduleGroup title="Terlambat" status="overdue" items={overdue} />
          <ScheduleGroup title="Segera Jatuh Tempo" status="soon" items={soon} />
          <ScheduleGroup title="Jadwal Berikutnya" status="upcoming" items={upcoming} />
        </div>
      </section>

      <section className="panel condition-panel">
        <div className="panel-heading">
          <div>
            <h2>Ringkasan Kondisi Perangkat</h2>
            <p>Kondisi berdasarkan riwayat maintenance terakhir perangkat aktif.</p>
          </div>
          <Icon name="ti-clipboard-check" />
        </div>

        <div className="table-scroll">
          <table className="condition-table">
            <thead>
              <tr>
                <th>Kondisi</th>
                <th>Komputer</th>
                <th>Printer</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {dashboard.conditions.map((item) => (
                <tr key={item.condition}>
                  <td>{item.condition}</td>
                  <td>{number(item.computers)}</td>
                  <td>{number(item.printers)}</td>
                  <td>{number(item.computers + item.printers)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
