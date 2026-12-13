import { useParams, Link, useNavigate } from 'react-router-dom'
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
 * Display full details for a single course with role-appropriate edit/delete or schedule actions.
 */
export default function CourseDetail({
  user,
  courses,
  schedule,
  onDelete,
  onAdd,
  onDrop,
}: Props) {
  const { id } = useParams()
  const navigate = useNavigate()
  const course = courses.find((c) => c.id === id)

  if (!course) {
    return (
      <p>
        Course not found. <Link to="/">Back</Link>
      </p>
    )
  }

  const canDelete =
    user.role === 'teacher' &&
    (!course.createdBy || course.createdBy === user.id)

  return (
    <div className="card card-body shadow-sm">
      <span className="badge badge-subject align-self-start mb-2">
        {course.subject}
      </span>
      <h1 className="page-title">{course.name}</h1>
      <h5 className="text-muted">{course.number}</h5>
      <p className="lead">{course.description}</p>
      <p>
        <strong>Credits:</strong> {course.credits}
      </p>
      {course.createdByUsername && (
        <p className="text-muted small">
          <strong>Created by:</strong> {course.createdByUsername}
        </p>
      )}
      <div className="d-flex gap-2">
        {user.role === 'teacher' && (
          <Link to={`/courses/${course.id}/edit`} className="btn btn-accent">
            Edit
          </Link>
        )}
        {canDelete && (
          <button
            className="btn btn-outline-danger"
            onClick={async () => {
              const deleted = await onDelete(course.id)
              if (deleted) navigate('/')
            }}
          >
            Delete
          </button>
        )}
        {user.role === 'student' &&
          (schedule.some((s) => s.id === course.id) ? (
            <button
              className="btn btn-outline-danger"
              onClick={() => onDrop(course.id)}
            >
              Drop
            </button>
          ) : (
            <button className="btn btn-accent" onClick={() => onAdd(course.id)}>
              Add to schedule
            </button>
          ))}
        <Link to="/" className="btn btn-outline-secondary ms-auto">
          Back to courses
        </Link>
      </div>
    </div>
  )
}
