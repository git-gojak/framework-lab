import { getDatabase } from "@/lib/db";

export type DashboardStats = {
  computers: number;
  computersNew: number;
  computersArchived: number;
  printers: number;
  printersNew: number;
  printersArchived: number;
  maintenance: number;
  care: number;
  repair: number;
};

export type UnitSummary = {
  name: string;
  computers: number;
  printers: number;
};

export type ActivityItem = {
  id: string;
  date: string | null;
  assetType: string;
  assetName: string;
  brand: string;
  model: string;
  serial: string | null;
  activity: string;
  condition: string | null;
};

export type ScheduleItem = {
  id: string;
  assetType: string;
  assetName: string;
  brand: string;
  model: string;
  serial: string | null;
  schedule: string;
  status: "overdue" | "soon" | "upcoming";
};

export type ConditionSummary = {
  condition: string;
  computers: number;
  printers: number;
};

export type DashboardData = {
  connected: boolean;
  error: string | null;
  stats: DashboardStats;
  units: UnitSummary[];
  activities: ActivityItem[];
  schedules: ScheduleItem[];
  conditions: ConditionSummary[];
};

const emptyStats: DashboardStats = {
  computers: 0,
  computersNew: 0,
  computersArchived: 0,
  printers: 0,
  printersNew: 0,
  printersArchived: 0,
  maintenance: 0,
  care: 0,
  repair: 0
};

const conditionNames = [
  "Baik",
  "Perlu Perhatian",
  "Rusak",
  "Belum Ada Data Kondisi"
] as const;

function emptyConditions(): ConditionSummary[] {
  return conditionNames.map((condition) => ({
    condition,
    computers: 0,
    printers: 0
  }));
}

function toNumber(value: unknown): number {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

function getUnitName(value: unknown): string {
  const raw = String(value ?? "").trim();
  if (!raw || raw.includes("*")) return "";
  const unit = raw.split("-")[0].trim();
  return unit.toLocaleUpperCase("id-ID");
}

function getScheduleStatus(dateValue: string): ScheduleItem["status"] {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
  const date = dateValue.slice(0, 10);
  const soonLimit = new Date(`${today}T00:00:00Z`);
  soonLimit.setUTCDate(soonLimit.getUTCDate() + 30);
  const limit = soonLimit.toISOString().slice(0, 10);

  if (date < today) return "overdue";
  if (date <= limit) return "soon";
  return "upcoming";
}

function normalizeCondition(value: unknown): string {
  const raw = String(value ?? "").trim().toLocaleLowerCase("id-ID");
  const match = conditionNames.slice(0, 3).find(
    (item) => item.toLocaleLowerCase("id-ID") === raw
  );
  return match ?? "Belum Ada Data Kondisi";
}

function safeErrorMessage(error: unknown): string {
  if (process.env.NODE_ENV !== "production" && error instanceof Error) {
    return error.message;
  }
  return "Data Dashboard gagal dimuat. Periksa koneksi dan hak akses database latihan.";
}

export async function getDashboardData(): Promise<DashboardData> {
  const fallback: DashboardData = {
    connected: false,
    error: null,
    stats: { ...emptyStats },
    units: [],
    activities: [],
    schedules: [],
    conditions: emptyConditions()
  };

  let sql: ReturnType<typeof getDatabase>;
  try {
    sql = getDatabase();
    await sql`SELECT 1 AS connected`;
  } catch (error) {
    return { ...fallback, error: safeErrorMessage(error) };
  }

  try {
    const [
      statRows,
      computerRows,
      printerRows,
      activityRows,
      scheduleRows,
      latestConditionRows
    ] = await Promise.all([
      sql`
        SELECT
          (SELECT COUNT(*)::int FROM computers_public_data) AS computers,
          (
            SELECT COUNT(*)::int
            FROM computers_public_data
            WHERE tahun = EXTRACT(YEAR FROM CURRENT_DATE)::int
          ) AS computers_new,
          (
            SELECT COUNT(*)::int FROM computers
            WHERE archived_at IS NOT NULL OR LOWER(COALESCE(status, '')) = 'arsip'
          ) AS computers_archived,
          (SELECT COUNT(*)::int FROM printers_public_data) AS printers,
          (
            SELECT COUNT(*)::int
            FROM printers_public_data
            WHERE ftp IS NOT NULL
              AND EXTRACT(YEAR FROM ftp) = EXTRACT(YEAR FROM CURRENT_DATE)
          ) AS printers_new,
          (
            SELECT COUNT(*)::int FROM printers
            WHERE archived_at IS NOT NULL OR LOWER(COALESCE(status, '')) = 'arsip'
          ) AS printers_archived,
          (SELECT COUNT(*)::int FROM maintenance) AS maintenance,
          (SELECT COUNT(*)::int FROM maintenance WHERE LOWER(kegiatan) = 'perawatan') AS care,
          (SELECT COUNT(*)::int FROM maintenance WHERE LOWER(kegiatan) = 'perbaikan') AS repair
      `,
      sql`
        SELECT id, pengguna
        FROM computers_public_data
      `,
      sql`
        SELECT id, unit
        FROM printers_public_data
      `,
      sql`
        SELECT
          m.id,
          COALESCE(m.created_at, m.tanggal::timestamp) AS activity_at,
          m.created_at,
          m.jenis_aset,
          COALESCE(cp.komputer, pp.unit, m.nama_aset, 'Perangkat') AS asset_name,
          COALESCE(cp.merek, pp.merek, '') AS brand,
          COALESCE(cp.model, pp.model, '') AS model,
          COALESCE(cp.serial, pp.serial, m.serial) AS serial,
          m.kegiatan,
          m.kondisi
        FROM maintenance_public_data AS m
        LEFT JOIN computers_public_data AS cp ON cp.id = m.computer_id
        LEFT JOIN printers_public_data AS pp ON pp.id = m.printer_id
        ORDER BY COALESCE(m.created_at, m.tanggal::timestamp) DESC
        LIMIT 25
      `,
      sql`
        SELECT DISTINCT ON (
          COALESCE(m.computer_id::text, m.printer_id::text, m.id::text)
        )
          m.id,
          m.jenis_aset,
          COALESCE(cp.komputer, pp.unit, m.nama_aset, 'Perangkat') AS asset_name,
          COALESCE(cp.merek, pp.merek, '') AS brand,
          COALESCE(cp.model, pp.model, '') AS model,
          COALESCE(cp.serial, pp.serial, m.serial) AS serial,
          m.jadwal
        FROM maintenance_public_data AS m
        LEFT JOIN computers_public_data AS cp ON cp.id = m.computer_id
        LEFT JOIN printers_public_data AS pp ON pp.id = m.printer_id
        WHERE LOWER(m.kegiatan) = 'perawatan'
          AND m.jadwal IS NOT NULL
        ORDER BY
          COALESCE(m.computer_id::text, m.printer_id::text, m.id::text),
          m.tanggal DESC NULLS LAST,
          m.created_at DESC
      `,
      sql`
        SELECT DISTINCT ON (
          COALESCE(computer_id::text, printer_id::text)
        )
          computer_id,
          printer_id,
          kondisi
        FROM maintenance_public_data
        ORDER BY
          COALESCE(computer_id::text, printer_id::text),
          tanggal DESC NULLS LAST,
          created_at DESC
      `
    ]);

    const stat = statRows[0] as Record<string, unknown> | undefined;
    const stats: DashboardStats = {
      computers: toNumber(stat?.computers),
      computersNew: toNumber(stat?.computers_new),
      computersArchived: toNumber(stat?.computers_archived),
      printers: toNumber(stat?.printers),
      printersNew: toNumber(stat?.printers_new),
      printersArchived: toNumber(stat?.printers_archived),
      maintenance: toNumber(stat?.maintenance),
      care: toNumber(stat?.care),
      repair: toNumber(stat?.repair)
    };

    const unitMap = new Map<string, UnitSummary>();
    for (const row of computerRows as Array<{ pengguna: string | null }>) {
      const name = getUnitName(row.pengguna);
      if (!name) continue;
      const current = unitMap.get(name) ?? { name, computers: 0, printers: 0 };
      current.computers += 1;
      unitMap.set(name, current);
    }
    for (const row of printerRows as Array<{ unit: string | null }>) {
      const name = getUnitName(row.unit);
      if (!name) continue;
      const current = unitMap.get(name) ?? { name, computers: 0, printers: 0 };
      current.printers += 1;
      unitMap.set(name, current);
    }

    const activities = (activityRows as Array<Record<string, unknown>>).map(
      (row): ActivityItem => ({
        id: String(row.id),
        date: row.activity_at ? String(row.activity_at) : null,
        assetType: String(row.jenis_aset ?? ""),
        assetName: String(row.asset_name ?? "Perangkat"),
        brand: String(row.brand ?? ""),
        model: String(row.model ?? ""),
        serial: row.serial ? String(row.serial) : null,
        activity: String(row.kegiatan ?? "Maintenance"),
        condition: row.kondisi ? String(row.kondisi) : null
      })
    );

    const schedules = (scheduleRows as Array<Record<string, unknown>>)
      .filter((row) => row.jadwal)
      .map((row): ScheduleItem => ({
        id: String(row.id),
        assetType: String(row.jenis_aset ?? ""),
        assetName: String(row.asset_name ?? "Perangkat"),
        brand: String(row.brand ?? ""),
        model: String(row.model ?? ""),
        serial: row.serial ? String(row.serial) : null,
        schedule: String(row.jadwal).slice(0, 10),
        status: getScheduleStatus(String(row.jadwal))
      }))
      .sort((a, b) => a.schedule.localeCompare(b.schedule));

    const conditionCounts = new Map<string, ConditionSummary>(
      emptyConditions().map((item) => [item.condition, item])
    );
    const latestByComputer = new Map<string, string>();
    const latestByPrinter = new Map<string, string>();

    for (const row of latestConditionRows as Array<Record<string, unknown>>) {
      const condition = normalizeCondition(row.kondisi);
      if (row.computer_id) latestByComputer.set(String(row.computer_id), condition);
      if (row.printer_id) latestByPrinter.set(String(row.printer_id), condition);
    }

    for (const row of computerRows as Array<{ id: string }>) {
      const condition = latestByComputer.get(String(row.id)) ?? "Belum Ada Data Kondisi";
      conditionCounts.get(condition)!.computers += 1;
    }
    for (const row of printerRows as Array<{ id: string }>) {
      const condition = latestByPrinter.get(String(row.id)) ?? "Belum Ada Data Kondisi";
      conditionCounts.get(condition)!.printers += 1;
    }

    // GoJak memasukkan perangkat arsip ke kelompok Rusak pada ringkasan kondisi.
    conditionCounts.get("Rusak")!.computers += stats.computersArchived;
    conditionCounts.get("Rusak")!.printers += stats.printersArchived;

    return {
      connected: true,
      error: null,
      stats,
      units: [...unitMap.values()].sort((a, b) => a.name.localeCompare(b.name, "id")),
      activities,
      schedules,
      conditions: [...conditionCounts.values()]
    };
  } catch (error) {
    return { ...fallback, connected: true, error: safeErrorMessage(error) };
  }
}
