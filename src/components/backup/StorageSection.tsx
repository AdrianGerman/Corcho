import { ShieldAlert, ShieldCheck, ShieldQuestion } from "lucide-react"
import { formatBytes } from "../../lib/formatBytes"
import { useStorageStatus } from "../../hooks/useStorageStatus"
import { Button } from "../ui/Button"
import { BackupSection } from "./BackupSection"

export function StorageSection() {
  const { info, requestProtection } = useStorageStatus()

  return (
    <BackupSection
      title="Protección de datos"
      description="El navegador puede borrar los datos de un sitio cuando se queda sin espacio. La protección le pide que no lo haga con Corcho."
    >
      {!info && <p className="text-sm text-(--text-muted)">Comprobando...</p>}

      {info?.protection === "protected" && (
        <p className="flex items-center gap-2 text-sm text-(--text)">
          <ShieldCheck className="size-5 text-green-600" />
          Protegido: el navegador no borrará tus datos para liberar espacio.
        </p>
      )}

      {info?.protection === "unprotected" && (
        <div className="flex flex-col items-start gap-3">
          <p className="flex items-center gap-2 text-sm text-(--text)">
            <ShieldAlert className="size-5 text-amber-500" />
            Sin proteger: el navegador podría borrar tus datos si falta espacio.
          </p>
          <Button onClick={requestProtection}>Proteger mis datos</Button>
        </div>
      )}

      {info?.protection === "unsupported" && (
        <p className="flex items-center gap-2 text-sm text-(--text-muted)">
          <ShieldQuestion className="size-5" />
          Este navegador no permite proteger los datos. Usa los respaldos.
        </p>
      )}

      {info?.usage && (
        <p className="mt-3 text-xs text-(--text-muted)">
          Espacio usado por Corcho: {formatBytes(info.usage.used)} de{" "}
          {formatBytes(info.usage.quota)} disponibles.
        </p>
      )}
    </BackupSection>
  )
}
