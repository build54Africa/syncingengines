"use client"

import { useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { initializeDemoUser, setCurrentDemoUser, getDemoUser } from "@/lib/demo"

export default function HomePage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    // Check for ?as=<userId> query parameter for deep-link override
    const asUserId = searchParams.get("as")
    if (asUserId && getDemoUser(asUserId)) {
      setCurrentDemoUser(asUserId)
      router.replace("/app/dashboard")
      return
    }

    // Initialize demo user and redirect to dashboard
    const user = initializeDemoUser()
    if (user) {
      router.replace("/app/dashboard")
    }
  }, [router, searchParams])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Setting up your demo account...</p>
      </div>
    </div>
  )
}
