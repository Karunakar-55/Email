import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Header from "@/components/Header"
import MetricCard from "@/components/MetricCard"
import AutomationCard from "@/components/AutomationCard"
import TemplateCard from "@/components/TemplateCard"
import { Mail, Users, TrendingUp, Zap, Plus, Filter, Search } from "lucide-react"
import heroImage from "@/assets/email-automation-hero.jpg"
import templatesImage from "@/assets/email-templates.jpg"

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard")

  const metrics = [
    {
      title: "Total Emails Sent",
      value: "24,891",
      change: "+12.5% from last month",
      changeType: "positive" as const,
      icon: Mail
    },
    {
      title: "Active Subscribers",
      value: "8,432",
      change: "+5.2% from last month",
      changeType: "positive" as const,
      icon: Users
    },
    {
      title: "Open Rate",
      value: "24.6%",
      change: "+2.1% from last month",
      changeType: "positive" as const,
      icon: TrendingUp
    },
    {
      title: "Active Automations",
      value: "12",
      change: "3 new this month",
      changeType: "neutral" as const,
      icon: Zap
    }
  ]

  const automations = [
    {
      title: "Welcome Series",
      description: "3-email welcome sequence for new subscribers",
      status: "active" as const,
      trigger: "New Signup",
      sent: 1247,
      opened: 892,
      clicked: 234
    },
    {
      title: "Abandoned Cart",
      description: "Recover lost sales with targeted reminders",
      status: "active" as const,
      trigger: "Cart Abandonment",
      sent: 856,
      opened: 542,
      clicked: 178
    },
    {
      title: "Re-engagement Campaign",
      description: "Win back inactive subscribers",
      status: "paused" as const,
      trigger: "30 days inactive",
      sent: 445,
      opened: 123,
      clicked: 45
    },
    {
      title: "Birthday Campaign",
      description: "Personal birthday wishes with special offer",
      status: "draft" as const,
      trigger: "Birthday",
      sent: 0,
      opened: 0,
      clicked: 0
    }
  ]

  const templates = [
    {
      title: "Welcome Email",
      category: "Onboarding",
      description: "Clean welcome template with CTA",
      preview: "Subject: Welcome to our community!",
      used: 45
    },
    {
      title: "Newsletter",
      category: "Newsletter",
      description: "Modern newsletter layout",
      preview: "Subject: Your weekly digest",
      used: 123
    },
    {
      title: "Product Launch",
      category: "Marketing",
      description: "Announcement template for new products",
      preview: "Subject: Introducing our latest...",
      used: 67
    },
    {
      title: "Cart Reminder",
      category: "E-commerce",
      description: "Persuasive cart abandonment email",
      preview: "Subject: You left something behind",
      used: 234
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="automations">Automations</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Hero Section */}
            <div className="relative overflow-hidden rounded-xl bg-gradient-email p-8 text-white">
              <div className="relative z-10 max-w-2xl">
                <h1 className="text-3xl font-bold mb-4">
                  Email Automation Made Simple
                </h1>
                <p className="text-lg opacity-90 mb-6">
                  Create, automate, and optimize your email campaigns with powerful tools that drive results.
                </p>
                <div className="flex gap-4">
                  <Button variant="hero" size="lg">
                    Create Automation
                  </Button>
                  <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10">
                    View Templates
                  </Button>
                </div>
              </div>
              <div className="absolute right-8 top-8 opacity-30">
                <img 
                  src={heroImage} 
                  alt="Email Automation" 
                  className="w-64 h-40 object-cover rounded-lg"
                />
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((metric, index) => (
                <MetricCard
                  key={index}
                  {...metric}
                  className="animate-slide-up"
                />
              ))}
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Automations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {automations.slice(0, 3).map((automation, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                      <div>
                        <p className="font-medium">{automation.title}</p>
                        <p className="text-sm text-muted-foreground">{automation.description}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{automation.sent} sent</p>
                        <p className="text-xs text-muted-foreground">{automation.opened} opened</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Popular Templates</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {templates.slice(0, 3).map((template, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                      <div>
                        <p className="font-medium">{template.title}</p>
                        <p className="text-sm text-muted-foreground">{template.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{template.used} uses</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="automations" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Email Automations</h2>
                <p className="text-muted-foreground">Set up automated email sequences that work while you sleep</p>
              </div>
              <Button variant="email">
                <Plus className="w-4 h-4" />
                New Automation
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {automations.map((automation, index) => (
                <AutomationCard
                  key={index}
                  {...automation}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="templates" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Email Templates</h2>
                <p className="text-muted-foreground">Beautiful, responsive templates for every occasion</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Filter className="w-4 h-4" />
                  Filter
                </Button>
                <Button variant="outline">
                  <Search className="w-4 h-4" />
                  Search
                </Button>
                <Button variant="email">
                  <Plus className="w-4 h-4" />
                  Create Template
                </Button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl bg-gradient-card p-6 mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Template Gallery</h3>
                  <p className="text-muted-foreground">Choose from our collection of professionally designed templates</p>
                </div>
                <img 
                  src={templatesImage} 
                  alt="Email Templates" 
                  className="w-32 h-20 object-cover rounded-lg opacity-80"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {templates.map((template, index) => (
                <TemplateCard
                  key={index}
                  {...template}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="campaigns" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Email Campaigns</h2>
                <p className="text-muted-foreground">Create and send one-time email campaigns</p>
              </div>
              <Button variant="email">
                <Plus className="w-4 h-4" />
                New Campaign
              </Button>
            </div>

            <Card className="text-center py-16">
              <CardContent>
                <Mail className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">Ready to Create Your First Campaign?</h3>
                <p className="text-muted-foreground mb-6">
                  Design beautiful email campaigns that engage your audience and drive conversions
                </p>
                <Button variant="email" size="lg">
                  Create Campaign
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

export default Index
