import { Link, NavLink } from 'react-router-dom'
import type { Role } from '../pages/Splash'

type Props = { role: Role; onSwitch: () => void }

export default function NavBar({ role, onSwitch }: Props) {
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
          {role === 'teacher' && (
            <NavLink className="nav-link" to="/courses/new">
              Add Course
            </NavLink>
          )}
          {role === 'student' && (
            <NavLink className="nav-link" to="/schedule">
              My Schedule
            </NavLink>
          )}
        </div>
        <button
          className="btn btn-outline-light btn-sm ms-auto"
          onClick={onSwitch}
        >
          {role === 'teacher' ? 'Teacher' : 'Student'} - Switch role
        </button>
      </div>
    </nav>
  )
}
