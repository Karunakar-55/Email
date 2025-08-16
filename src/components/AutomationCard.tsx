import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Pause, MoreHorizontal } from "lucide-react"

interface AutomationCardProps {
  title: string
  description: string
  status: "active" | "paused" | "draft"
  trigger: string
  sent: number
  opened: number
  clicked: number
}

const AutomationCard = ({ title, description, status, trigger, sent, opened, clicked }: AutomationCardProps) => {
  const statusConfig = {
    active: { color: "bg-success", text: "Active" },
    paused: { color: "bg-warning", text: "Paused" },
    draft: { color: "bg-muted", text: "Draft" }
  }

  return (
    <Card className="hover:shadow-card transition-all duration-300">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{title}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">{description}</p>
          </div>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <Badge variant="secondary" className={statusConfig[status].color}>
            {statusConfig[status].text}
          </Badge>
          <span className="text-xs text-muted-foreground">Trigger: {trigger}</span>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <p className="text-lg font-semibold text-foreground">{sent}</p>
            <p className="text-xs text-muted-foreground">Sent</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold text-foreground">{opened}</p>
            <p className="text-xs text-muted-foreground">Opened</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold text-foreground">{clicked}</p>
            <p className="text-xs text-muted-foreground">Clicked</p>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button variant="email" size="sm" className="flex-1">
            {status === "active" ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {status === "active" ? "Pause" : "Start"}
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            Edit
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default AutomationCard