import { neon } from "@neondatabase/serverless";

export function getDatabase() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error(
      "DATABASE_URL belum diatur. Isi Environment Variables sebelum menguji koneksi Neon."
    );
  }

  return neon(connectionString);
}
