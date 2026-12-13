import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import * as api from './api'
import { clearStoredToken, getStoredToken, setStoredToken } from './auth'
import type { AuthResponse, AuthUser } from './auth'
import type { Course, CourseInput } from './Course'
import NavBar from './components/NavBar'
import CourseIndex from './pages/CourseIndex'
import CourseForm from './pages/CourseForm'
import CourseDetail from './pages/CourseDetail'
import MySchedule from './pages/MySchedule'
import Splash from './pages/Splash'

/**
 * Root application component managing session restoration, courses, and student schedule state.
 */
export default function App() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [authChecking, setAuthChecking] = useState(
    () => getStoredToken() !== null,
  )
  const [courses, setCourses] = useState<Course[]>([])
  const [loadedUserId, setLoadedUserId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [schedule, setSchedule] = useState<Course[]>([])
  const loading = Boolean(user && loadedUserId !== user.id)

  // Restore any active JWT session on initial page load.
  useEffect(() => {
    const token = getStoredToken()
    if (!token) return

    api
      .getCurrentUser()
      .then(setUser)
      .catch(() => {
        clearStoredToken()
        setUser(null)
      })
      .finally(() => setAuthChecking(false))
  }, [])

  // Load courses and the signed-in student's schedule whenever the active user changes.
  useEffect(() => {
    if (!user) return

    let cancelled = false
    const coursesPromise = api.getCourses()
    const schedulePromise =
      user.role === 'student' ? api.getSchedule() : Promise.resolve<Course[]>([])

    Promise.all([coursesPromise, schedulePromise])
      .then(([loadedCourses, loadedSchedule]) => {
        if (cancelled) return
        setCourses(loadedCourses)
        setSchedule(loadedSchedule)
      })
      .catch((e: Error) => {
        if (cancelled) return
        setError(e.message)
      })
      .finally(() => {
        if (!cancelled) setLoadedUserId(user.id)
      })

    return () => {
      cancelled = true
    }
  }, [user])

  /**
   * Persist the issued JWT and set the authenticated user after login or registration.
   */
  function handleAuth(res: AuthResponse) {
    setStoredToken(res.token)
    setError('')
    setUser(res.user)
  }

  /**
   * Clear the stored JWT and reset session-scoped state on logout.
   */
  function handleLogout() {
    clearStoredToken()
    setUser(null)
    setCourses([])
    setSchedule([])
    setLoadedUserId(null)
    setError('')
  }

  /**
   * Create or update a course and sync local course state.
   */
  const saveCourse = async (data: CourseInput, id?: string) => {
    setError('')
    if (id === undefined) {
      const created = await api.createCourse(data)
      setCourses((prev) => [...prev, created])
    } else {
      const updated = await api.updateCourse(id, data)
      setCourses((prev) => prev.map((c) => (c.id === id ? updated : c)))
    }
  }

  /**
   * Delete a course by id and return whether the deletion succeeded.
   */
  const deleteCourse = async (id: string): Promise<boolean> => {
    try {
      setError('')
      await api.deleteCourse(id)
      setCourses((prev) => prev.filter((c) => c.id !== id))
      return true
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not delete course')
      return false
    }
  }

  /**
   * Enroll the signed-in student in a course and update schedule state.
   */
  const addToSchedule = async (id: string) => {
    try {
      setError('')
      await api.addToSchedule(id)
      const course = courses.find((c) => c.id === id)
      if (course) {
        setSchedule((prev) =>
          prev.some((c) => c.id === id) ? prev : [...prev, course],
        )
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not add course')
    }
  }

  /**
   * Remove a course from the signed-in student's schedule.
   */
  const dropFromSchedule = async (id: string) => {
    try {
      setError('')
      await api.dropFromSchedule(id)
      setSchedule((prev) => prev.filter((c) => c.id !== id))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not drop course')
    }
  }

  if (authChecking) {
    return (
      <div className="container min-vh-100 d-flex align-items-center justify-content-center">
        <p className="text-muted mb-0">Checking session...</p>
      </div>
    )
  }

  if (!user) return <Splash onAuth={handleAuth} />

  return (
    <>
      <NavBar user={user} onLogout={handleLogout} />
      <div className="container py-4">
        {error && <div className="alert alert-danger">{error}</div>}
        {loading ? (
          <p>Loading courses...</p>
        ) : (
          <Routes>
            <Route
              path="/"
              element={
                <CourseIndex
                  user={user}
                  courses={courses}
                  schedule={schedule}
                  onDelete={deleteCourse}
                  onAdd={addToSchedule}
                  onDrop={dropFromSchedule}
                />
              }
            />
            <Route
              path="/courses/new"
              element={
                user.role === 'teacher' ? (
                  <CourseForm courses={courses} onSave={saveCourse} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
            <Route
              path="/courses/:id"
              element={
                <CourseDetail
                  user={user}
                  courses={courses}
                  schedule={schedule}
                  onDelete={deleteCourse}
                  onAdd={addToSchedule}
                  onDrop={dropFromSchedule}
                />
              }
            />
            <Route
              path="/courses/:id/edit"
              element={
                user.role === 'teacher' ? (
                  <CourseForm courses={courses} onSave={saveCourse} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
            <Route
              path="/schedule"
              element={
                user.role === 'student' ? (
                  <MySchedule schedule={schedule} onDrop={dropFromSchedule} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        )}
      </div>
    </>
  )
}
