import { ExportBackupSection } from "../components/backup/ExportBackupSection"
import { ImportBackupSection } from "../components/backup/ImportBackupSection"
import { StorageSection } from "../components/backup/StorageSection"

export function BackupPage() {
  return (
    <div className="max-w-2xl p-6">
      <h2 className="mb-1 text-lg font-semibold text-(--text)">Respaldo</h2>
      <p className="mb-5 text-sm text-(--text-muted)">
        Tus notas viven solo en este navegador. Protege los datos y guarda
        respaldos fuera de aquí: ninguna protección sustituye a una copia.
      </p>

      <div className="flex flex-col gap-4">
        <StorageSection />
        <ExportBackupSection />
        <ImportBackupSection />
      </div>
    </div>
  )
}
