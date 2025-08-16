import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Eye, Copy, Edit3 } from "lucide-react"

interface TemplateCardProps {
  title: string
  category: string
  description: string
  preview: string
  used: number
}

const TemplateCard = ({ title, category, description, preview, used }: TemplateCardProps) => {
  return (
    <Card className="hover:shadow-card transition-all duration-300 group">
      <CardContent className="p-0">
        <div className="relative overflow-hidden rounded-t-lg bg-gradient-card h-32 p-4">
          <div className="text-xs text-muted-foreground mb-2">{preview}</div>
          <div className="absolute inset-0 bg-gradient-email opacity-0 group-hover:opacity-10 transition-all duration-300" />
        </div>
        
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-semibold text-foreground">{title}</h3>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
            <Badge variant="secondary">{category}</Badge>
          </div>
          
          <p className="text-xs text-muted-foreground mb-4">Used {used} times</p>
          
          <div className="flex gap-2">
            <Button variant="email" size="sm" className="flex-1">
              <Eye className="w-3 h-3" />
              Preview
            </Button>
            <Button variant="outline" size="sm">
              <Copy className="w-3 h-3" />
            </Button>
            <Button variant="outline" size="sm">
              <Edit3 className="w-3 h-3" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default TemplateCard