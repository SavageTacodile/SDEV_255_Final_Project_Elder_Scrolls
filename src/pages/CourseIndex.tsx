import { Link } from 'react-router-dom'
import { useState } from 'react'
import type { Course } from '../Course'
import type { AuthUser } from '../auth'

interface Props {
  user: AuthUser
  courses: Course[]
  schedule: Course[]
  onDelete: (id: string) => Promise<boolean>
  onAdd: (id: string) => void
  onDrop: (id: string) => void
}

/**
 * Display the searchable list of courses with role-gated actions for students and teachers.
 */
export default function CourseIndex({
  user,
  courses,
  schedule,
  onDelete,
  onAdd,
  onDrop,
}: Props) {
  const [query, setQuery] = useState('')
  const shown = courses.filter((c) => {
    const q = query.trim().toLowerCase()
    return (
      c.name.toLowerCase().includes(q) || c.number.toLowerCase().includes(q)
    )
  })

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="page-title">All Courses</h1>
        {user.role === 'teacher' && (
          <Link to="/courses/new" className="btn btn-accent">
            + Add Course
          </Link>
        )}
      </div>

      {courses.length === 0 && (
        <p>
          {user.role === 'teacher'
            ? 'No courses yet. Add one.'
            : 'No courses available yet.'}
        </p>
      )}
      <input
        type="search"
        className="form-control mb-3"
        placeholder="Search by course name or number"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="course-grid">
        {shown.map((c) => {
          const canDelete =
            user.role === 'teacher' && (!c.createdBy || c.createdBy === user.id)

          return (
            <div className="card shadow-sm course-box" key={c.id}>
              <div className="card-body">
                <span className="badge badge-subject mb-2">{c.subject}</span>
                <h5 className="card-title">{c.name}</h5>
                <h6 className="text-muted">{c.number}</h6>
                <p className="card-text">{c.description}</p>
                <p className="mb-0">
                  <strong>{c.credits}</strong> credits
                </p>
                {c.createdByUsername && (
                  <p className="text-muted small mb-0 mt-2">
                    Created by {c.createdByUsername}
                  </p>
                )}
              </div>
              <div className="card-footer d-flex gap-2">
                <Link
                  to={`/courses/${c.id}`}
                  className="btn btn-sm btn-outline-primary"
                >
                  View
                </Link>
                {user.role === 'teacher' && (
                  <Link
                    to={`/courses/${c.id}/edit`}
                    className="btn btn-sm btn-outline-secondary"
                  >
                    Edit
                  </Link>
                )}
                {user.role === 'student' &&
                  (schedule.some((s) => s.id === c.id) ? (
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onDrop(c.id)}
                    >
                      Drop
                    </button>
                  ) : (
                    <button
                      className="btn btn-sm btn-accent"
                      onClick={() => onAdd(c.id)}
                    >
                      Add to Schedule
                    </button>
                  ))}
                {canDelete && (
                  <button
                    className="btn btn-sm btn-outline-danger ms-auto"
                    onClick={() => onDelete(c.id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
