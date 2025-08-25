import { cn } from "@/lib/utils"

export function ChartTooltip({
  active,
  payload,
  className,
  type = "default",
  ...props
}) {
  if (!active || !payload || !payload.length) {
    return null
  }

  const data = payload[0].payload

  return (
    <div
      className={cn(
        "bg-background border border-border rounded-lg p-3 shadow-lg z-50",
        className
      )}
      {...props}
    >
      <p className="font-medium text-foreground">{data.name}</p>

      {type === "products" && data.amount && (
        <p className="text-sm text-muted-foreground">
          Ingresos: ${data.amount.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
        </p>
      )}

      <p className="text-sm text-muted-foreground">
        {type === "products" ? "Unidades vendidas" : "Órdenes"}: {data.total}
      </p>
    </div>
  )
}
