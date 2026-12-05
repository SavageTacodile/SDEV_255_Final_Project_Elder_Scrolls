import type { Course } from './Course'
const API = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api'

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.error ?? 'Request failed')
  }
  return (res.status === 204 ? undefined : await res.json()) as T
}

export type NewCourse = Omit<Course, 'id'>

type RawCourse = Omit<Course, 'id'> & { id?: string | number; _id?: string }

const toCourse = (c: RawCourse): Course => ({
  ...c,
  id: String(c.id ?? c._id),
})

export const getCourses = () =>
  request<RawCourse[]>('/courses').then((list) => list.map(toCourse))

export const GetCourse = (id: number | string) =>
  request<RawCourse>(`/courses/${id}`).then(toCourse)

export const createCourse = (c: NewCourse) =>
  request<RawCourse>('/courses', {
    method: 'POST',
    body: JSON.stringify(c),
  }).then(toCourse)

export const updateCourse = (id: number | string, c: Partial<NewCourse>) =>
  request<RawCourse>(`/courses/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(c),
  }).then(toCourse)

export const deleteCourse = (id: number | string) =>
  request<void>(`/courses/${id}`, { method: 'DELETE' })

export const getSchedule = () =>
  request<RawCourse[]>('/schedule').then((list) => list.map(toCourse))
export const addToSchedule = (courseId: string) =>
  request<void>('/schedule', {
    method: 'POST',
    body: JSON.stringify({ courseId }),
  })
export const dropFromSchedule = (courseId: string) =>
  request<void>(`/schedule/${courseId}`, { method: 'DELETE' })
