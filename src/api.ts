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


export const getCourses = () => request<Course[]>('/courses')
export const getCourse = (id: number | string) => request<Course>(`/courses/${id}`)
export const createCourse = (c: NewCourse) =>
    request<Course>('/courses', { method: 'POST', body: JSON.stringify(c) })
export const updateCourse = (id: number | string, c: Partial<NewCourse>) =>
  request<Course>(`/courses/${id}`, { method: 'PATCH', body: JSON.stringify(c) })
export const deleteCourse = (id: number | string) =>
  request<void>(`/courses/${id}`, { method: 'DELETE' })