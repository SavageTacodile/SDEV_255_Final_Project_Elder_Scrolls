export type Role = 'student' | 'teacher'

export interface AuthUser {
  id: string
  username: string
  role: Role
}

export interface AuthResponse {
  token: string
  user: AuthUser
}

const TOKEN_KEY = 'auth_token'

/**
 * Retrieve the JWT stored for the current browser tab session.
 */
export function getStoredToken(): string | null {
  return sessionStorage.getItem(TOKEN_KEY)
}

/**
 * Persist a JWT in sessionStorage so each browser tab can maintain its own login.
 */
export function setStoredToken(token: string): void {
  sessionStorage.setItem(TOKEN_KEY, token)
}

/**
 * Remove the stored JWT when logging out or when a token fails verification.
 */
export function clearStoredToken(): void {
  sessionStorage.removeItem(TOKEN_KEY)
}
