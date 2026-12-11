import {
  getDashboardData
} from "@/lib/dashboard";
import DashboardLists from "./components/dashboard-lists";

export const dynamic = "force-dynamic";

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

export default async function DashboardPage() {
  const dashboard = await getDashboardData();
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

        <DashboardLists activities={dashboard.activities} schedules={dashboard.schedules} />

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
