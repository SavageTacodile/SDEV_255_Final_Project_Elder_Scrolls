import { Link, NavLink } from 'react-router-dom'
import type { AuthUser } from '../auth'

type Props = { user: AuthUser; onLogout: () => void }

/**
 * Render the top navigation bar with role-specific links and logout action.
 */
export default function NavBar({ user, onLogout }: Props) {
  const roleLabel = user.role === 'teacher' ? 'Teacher' : 'Student'

  return (
    <nav className="navbar navbar-expand navbar-dark app-navbar">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          CourseHub
        </Link>
        <div className="navbar-nav">
          <NavLink className="nav-link" to="/" end>
            Courses
          </NavLink>
          {user.role === 'teacher' && (
            <NavLink className="nav-link" to="/courses/new">
              Add Course
            </NavLink>
          )}
          {user.role === 'student' && (
            <NavLink className="nav-link" to="/schedule">
              My Schedule
            </NavLink>
          )}
        </div>
        <div className="d-flex align-items-center gap-2 ms-auto">
          <span className="text-light small">
            {user.username}{' '}
            <span className="badge bg-secondary ms-1">{roleLabel}</span>
          </span>
          <button
            className="btn btn-outline-light btn-sm"
            onClick={onLogout}
            type="button"
          >
            Log Out
          </button>
        </div>
      </div>
    </nav>
  )
}
