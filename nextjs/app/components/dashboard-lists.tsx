"use client";

import Pagination from "./pagination";
import type { ActivityItem, ScheduleItem } from "@/lib/dashboard";

type DashboardListsProps = {
  activities: ActivityItem[];
  schedules: ScheduleItem[];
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

function Icon({ name }: { name: string }) {
  return <i className={`ti ${name}`} aria-hidden="true" />;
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

export default function DashboardLists({ activities, schedules }: DashboardListsProps) {
  return (
    <>
      <article className="panel activity-panel">
        <div className="panel-heading">
          <div><h2>Aktivitas Terbaru</h2><p>Catatan perawatan dan perbaikan perangkat | maks. 25 data.</p></div>
          <Icon name="ti-history" />
        </div>
        <Pagination
          items={activities}
          pageSize={5}
          itemLabel="aktivitas"
          emptyMessage="Belum ada aktivitas Maintenance."
          renderItem={(item) => <ActivityRow item={item} key={item.id} />}
        />
      </article>

      <article className="panel schedule-panel">
        <div className="panel-heading">
          <div><h2>Monitoring Jadwal</h2><p>Jadwal perawatan terdekat di setiap perangkat.</p></div>
          <Icon name="ti-calendar-clock" />
        </div>
        <Pagination
          items={schedules}
          pageSize={5}
          itemLabel="jadwal"
          emptyMessage="Belum ada jadwal perawatan."
          renderItem={(item) => <ScheduleRow item={item} key={item.id} />}
        />
      </article>
    </>
  );
}
