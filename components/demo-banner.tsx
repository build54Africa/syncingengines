"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DEMO_USERS, getCurrentDemoUser, setCurrentDemoUser } from "@/lib/demo"
import { RefreshCw, Users } from "lucide-react"

export function DemoBanner() {
  const [isOpen, setIsOpen] = useState(false)
  const currentUser = getCurrentDemoUser()

  const handleSwitchUser = (userId: string) => {
    setCurrentDemoUser(userId)
    setIsOpen(false)
    window.location.reload()
  }

  const handleSeedData = () => {
    // In a real app, this would call an API to reseed data
    window.location.reload()
  }

  return (
    <div className="demo-banner border-b px-4 py-2 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Badge variant="outline" className="bg-warning/20 text-warning-foreground border-warning/30">
          Demo Mode (no login)
        </Badge>
        {currentUser && (
          <div className="flex items-center gap-2 text-sm">
            <Avatar className="h-6 w-6">
              <AvatarImage src={currentUser.avatar || "/placeholder.svg"} alt={currentUser.name} />
              <AvatarFallback className="text-xs">
                {currentUser.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <span className="font-medium">{currentUser.name}</span>
            <span className="text-muted-foreground">• {currentUser.trade}</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm" className="h-8 bg-transparent">
              <Users className="h-4 w-4 mr-1" />
              Switch Demo User
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Choose Demo User</DialogTitle>
            </DialogHeader>
            <div className="grid gap-3">
              {DEMO_USERS.map((user) => (
                <Button
                  key={user.id}
                  variant={currentUser?.id === user.id ? "default" : "outline"}
                  className="justify-start h-auto p-3"
                  onClick={() => handleSwitchUser(user.id)}
                >
                  <Avatar className="h-8 w-8 mr-3">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                    <AvatarFallback>
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-left">
                    <div className="font-medium">{user.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {user.trade} • {user.location}
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        <Button variant="outline" size="sm" className="h-8 bg-transparent" onClick={handleSeedData}>
          <RefreshCw className="h-4 w-4 mr-1" />
          Seed Fresh Data
        </Button>
      </div>
    </div>
  )
}
