import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Icon } from "@/components/icon"
import { Clock, Loader2, CheckCircle, XCircle } from "lucide-react"

export function OrderCard({ title, value, icon, description, className, ...props }) {
  const getIcon = (iconName) => {
    switch (iconName) {
      case "clock":
        return Clock
      case "loader-2":
        return Loader2
      case "check-circle":
        return CheckCircle
      case "x-circle":
        return XCircle
      default:
        return Clock
    }
  }

  return (
    <Card className={className} {...props}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          {title}
        </CardTitle>
        <Icon iconNode={getIcon(icon)} className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">
          {description}
        </p>
      </CardContent>
    </Card>
  )
}
