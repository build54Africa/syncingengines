// Demo user management utilities
export const DEMO_USERS = [
  {
    id: "demo-user-1",
    name: "Musa Kiprotich.",
    trade: "Boda Rider",
    location: "Nairobi",
    avatar: "/african-man-motorcycle-rider.jpg",
  },
  {
    id: "demo-user-2",
    name: "Grace Wanjiku",
    trade: "House Cleaner",
    location: "Kiambu",
    avatar: "/african-woman-cleaner.jpg",
  },
  {
    id: "demo-user-3",
    name: "James Otieno",
    trade: "Plumber",
    location: "Kisumu",
    avatar: "/african-man-plumber.jpg",
  },
  {
    id: "demo-user-4",
    name: "Sarah Mutindi",
    trade: "Hair Stylist",
    location: "Mombasa",
    avatar: "/african-woman-hairstylist.jpg",
  },
]

export function getDemoUser(userId?: string) {
  if (!userId) return null
  return DEMO_USERS.find((user) => user.id === userId) || null
}

export function getRandomDemoUser() {
  return DEMO_USERS[Math.floor(Math.random() * DEMO_USERS.length)]
}

export function getCurrentDemoUser() {
  if (typeof window === "undefined") return null
  const userId = localStorage.getItem("demo_user_id")
  return getDemoUser(userId || "") || getRandomDemoUser()
}

export function setCurrentDemoUser(userId: string) {
  if (typeof window === "undefined") return
  localStorage.setItem("demo_user_id", userId)
}

export function initializeDemoUser() {
  if (typeof window === "undefined") return null

  let userId = localStorage.getItem("demo_user_id")

  // Check if user exists in our demo users
  if (!userId || !getDemoUser(userId)) {
    const randomUser = getRandomDemoUser()
    userId = randomUser.id
    setCurrentDemoUser(userId)
  }

  return getDemoUser(userId)
}
