import { ref, onMounted } from 'vue'

export interface UserSession {
  name: string
  email: string
}

interface StoredUser {
  name: string
  email: string
  pass: string
}

const USERS_KEY = 'madko-users'
const SESSION_KEY = 'madko-session'

export function useAuth() {
  const user = useState<UserSession | null>('auth_user', () => null)
  const isReady = useState<boolean>('auth_ready', () => false)

  async function hashPassword(text: string): Promise<string> {
    if (typeof window !== 'undefined' && window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
    }
    return 'plain:' + text
  }

  function readUsers(): StoredUser[] {
    if (typeof window === 'undefined') return []
    try {
      const raw = localStorage.getItem(USERS_KEY)
      const list = raw ? JSON.parse(raw) : []
      return Array.isArray(list) ? list : []
    } catch {
      return []
    }
  }

  function writeUsers(list: StoredUser[]) {
    if (typeof window === 'undefined') return
    localStorage.setItem(USERS_KEY, JSON.stringify(list))
  }

  function readSession(): UserSession | null {
    if (typeof window === 'undefined') return null
    try {
      const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY)
      if (!raw) return null
      const data = JSON.parse(raw)
      if (data && typeof data.email === 'string' && typeof data.name === 'string') {
        return data
      }
      return null
    } catch {
      return null
    }
  }

  function checkSession() {
    user.value = readSession()
    isReady.value = true
  }

  function login(email: string, passHash: string, remember: boolean): boolean {
    const users = readUsers()
    const found = users.find((u) => u.email === email && u.pass === passHash)
    if (!found) return false

    const payload = JSON.stringify({ name: found.name, email: found.email })
    localStorage.removeItem(SESSION_KEY)
    sessionStorage.removeItem(SESSION_KEY)
    if (remember) {
      localStorage.setItem(SESSION_KEY, payload)
    } else {
      sessionStorage.setItem(SESSION_KEY, payload)
    }
    user.value = { name: found.name, email: found.email }
    return true
  }

  function registerUser(name: string, email: string, passHash: string): boolean {
    const users = readUsers()
    if (users.some((u) => u.email === email)) {
      return false
    }
    const newUser: StoredUser = { name, email, pass: passHash }
    users.push(newUser)
    writeUsers(users)

    const payload = JSON.stringify({ name, email })
    localStorage.setItem(SESSION_KEY, payload)
    user.value = { name, email }
    return true
  }

  function logout() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(SESSION_KEY)
      sessionStorage.removeItem(SESSION_KEY)
    }
    user.value = null
  }

  onMounted(() => {
    checkSession()
  })

  return {
    user,
    isReady,
    checkSession,
    hashPassword,
    login,
    registerUser,
    logout,
  }
}
