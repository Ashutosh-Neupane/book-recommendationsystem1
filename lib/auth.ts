export interface User {
  id: number
  username: string
  email: string
  avatar?: string
  readBooks: number[]
  wishlist: number[]
}

// Mock user data
export const users: User[] = [
  {
    id: 1,
    username: "BookLover123",
    email: "booklover@example.com",
    readBooks: [1, 2, 3, 15, 25],
    wishlist: [10, 20, 30, 40],
  },
]

// Simple auth state management
let currentUser: User | null = null

export const getCurrentUser = (): User | null => {
  if (typeof window !== "undefined") {
    const userData = localStorage.getItem("currentUser")
    if (userData) {
      currentUser = JSON.parse(userData)
    }
  }
  return currentUser
}

export const login = (email: string, password: string): User | null => {
  // Mock login - in real app, this would validate against a backend
  if (email === "demo@example.com" && password === "password") {
    const user = users[0]
    currentUser = user
    if (typeof window !== "undefined") {
      localStorage.setItem("currentUser", JSON.stringify(user))
    }
    return user
  }
  return null
}

export const logout = (): void => {
  currentUser = null
  if (typeof window !== "undefined") {
    localStorage.removeItem("currentUser")
  }
}

export const signup = (username: string, email: string, password: string): User | null => {
  // Mock signup
  const newUser: User = {
    id: users.length + 1,
    username,
    email,
    readBooks: [],
    wishlist: [],
  }
  users.push(newUser)
  currentUser = newUser
  if (typeof window !== "undefined") {
    localStorage.setItem("currentUser", JSON.stringify(newUser))
  }
  return newUser
}
