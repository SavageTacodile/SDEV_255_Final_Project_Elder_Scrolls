import type { Course } from './Course'
import { getStoredToken } from './auth'
import type { AuthResponse, AuthUser, Role } from './auth'

const API = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api'

/**
 * Send an HTTP request to the backend API, attaching the Bearer token when signed in.
 */
async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const token = getStoredToken()
  const headers = new Headers(options?.headers)

  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  const res = await fetch(`${API}${path}`, {
    ...options,
    headers,
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.error ?? 'Request failed')
  }
  return (res.status === 204 ? undefined : await res.json()) as T
}

export type NewCourse = Omit<Course, 'id' | 'createdBy' | 'createdByUsername'>

type RawCourse = Omit<Course, 'id' | 'createdBy' | 'createdByUsername'> & {
  id?: string | number
  _id?: string
  created_by?: string | number | null
  created_by_username?: string | null
}

type RawUser = {
  id: string | number
  username: string
  role: Role
}

type RawAuthResponse = {
  token: string
  user: RawUser
}

/**
 * Normalize backend course records so id and creator fields are consistent strings.
 */
const toCourse = (c: RawCourse): Course => ({
  id: String(c.id ?? c._id),
  number: c.number,
  name: c.name,
  description: c.description,
  subject: c.subject,
  credits: c.credits,
  createdBy:
    c.created_by !== undefined && c.created_by !== null
      ? String(c.created_by)
      : null,
  createdByUsername: c.created_by_username ?? null,
})

/**
 * Normalize backend user records so id is always a string.
 */
const toUser = (u: RawUser): AuthUser => ({
  id: String(u.id),
  username: u.username,
  role: u.role,
})

/**
 * Authenticate an existing user and return a JWT and user profile.
 */
export const login = (username: string, password: string, role?: Role) =>
  request<RawAuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password, role }),
  }).then(
    (res): AuthResponse => ({
      token: res.token,
      user: toUser(res.user),
    }),
  )

/**
 * Register a new student or teacher account and return a JWT and user profile.
 */
export const register = (username: string, password: string, role: Role) =>
  request<RawAuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ username, password, role }),
  }).then(
    (res): AuthResponse => ({
      token: res.token,
      user: toUser(res.user),
    }),
  )

/**
 * Fetch the currently authenticated user's profile using the stored JWT.
 */
export const getCurrentUser = () =>
  request<{ user: RawUser }>('/auth/me').then((res) => toUser(res.user))

/**
 * Fetch all available courses.
 */
export const getCourses = () =>
  request<RawCourse[]>('/courses').then((list) => list.map(toCourse))

/**
 * Fetch a single course by id.
 */
export const GetCourse = (id: number | string) =>
  request<RawCourse>(`/courses/${id}`).then(toCourse)

/**
 * Create a new course (teacher only).
 */
export const createCourse = (c: NewCourse) =>
  request<RawCourse>('/courses', {
    method: 'POST',
    body: JSON.stringify(c),
  }).then(toCourse)

/**
 * Update an existing course by id (teacher only).
 */
export const updateCourse = (id: number | string, c: Partial<NewCourse>) =>
  request<RawCourse>(`/courses/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(c),
  }).then(toCourse)

/**
 * Delete a course by id (teacher creator only).
 */
export const deleteCourse = (id: number | string) =>
  request<void>(`/courses/${id}`, { method: 'DELETE' })

/**
 * Fetch the signed-in student's enrolled courses.
 */
export const getSchedule = () =>
  request<RawCourse[]>('/schedule').then((list) => list.map(toCourse))

/**
 * Add a course to the signed-in student's schedule.
 */
export const addToSchedule = (courseId: string) =>
  request<void>('/schedule', {
    method: 'POST',
    body: JSON.stringify({ courseId }),
  })

/**
 * Drop a course from the signed-in student's schedule.
 */
export const dropFromSchedule = (courseId: string) =>
  request<void>(`/schedule/${courseId}`, { method: 'DELETE' })
