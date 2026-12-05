import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import * as api from './api'
import type { Course, CourseInput } from './Course'
import NavBar from './components/NavBar'
import CourseIndex from './pages/CourseIndex'
import CourseForm from './pages/CourseForm'
import CourseDetail from './pages/CourseDetail'
import MySchedule from './pages/MySchedule'

export default function App() {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [schedule, setSchedule] = useState<Course[]>([])

  useEffect(() => {
    api
      .getCourses()
      .then(setCourses)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    api
      .getSchedule()
      .then(setSchedule)
      .catch(() => {
        /*no sign in just yet, so there will be no schedule*/
      })
  }, [])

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

  const deleteCourse = async (id: string) => {
    try {
      setError('')
      await api.deleteCourse(id)
      setCourses((prev) => prev.filter((c) => c.id !== id))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not delete course')
    }
  }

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
  const dropFromSchedule = async (id: string) => {
    try {
      setError('')
      await api.dropFromSchedule(id)
      setSchedule((prev) => prev.filter((c) => c.id !== id))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not drop course')
    }
  }
  return (
    <>
      <NavBar />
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
              element={<CourseForm courses={courses} onSave={saveCourse} />}
            />
            <Route
              path="/courses/:id"
              element={
                <CourseDetail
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
              element={<CourseForm courses={courses} onSave={saveCourse} />}
            />
            <Route
              path="/schedule"
              element={
                <MySchedule schedule={schedule} onDrop={dropFromSchedule} />
              }
            />
          </Routes>
        )}
      </div>
    </>
  )
}
