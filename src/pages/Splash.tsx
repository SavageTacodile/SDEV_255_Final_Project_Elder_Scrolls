import { useState } from 'react'
import type { SyntheticEvent } from 'react'

export type Role = 'student' | 'teacher'

type Props = { onEnter: (role: Role) => void }

export default function Splash({ onEnter }: Props) {
  const [choice, setChoice] = useState<Role | null>(null)
  const [notice, setNotice] = useState('')

  function pick(role: Role) {
    setChoice(role)
    setNotice('')
  }

  function handleLogin(e: SyntheticEvent) {
    e.preventDefault()
    // TODO check username and password
    setNotice('Login not connected yet. Use demo buttons below')
  }

  return (
    <div className="container min-vh-100 d-flex align-items-center justify-content-center py-5">
      <div
        className="card shadow-sm splash-card w-100"
        style={{ maxWidth: 520 }}
      >
        <div className="card-body p-4 text-center">
          <h1 className="page-title splash-title mb-1">Welcome to CourseHub</h1>
          <p className="text-muted mb-4">Who are you?</p>

          <div className="d-flex gap-2 justify-content-center mb-3">
            <button
              className={`btn btn-lg ${choice === 'student' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => pick('student')}
            >
              Student
            </button>
            <button
              className={`btn btn-lg ${choice === 'teacher' ? 'btn-accent' : 'btn-outline-primary'}`}
              onClick={() => pick('teacher')}
            >
              Teacher
            </button>
          </div>

          {choice && (
            <form onSubmit={handleLogin} className="text-start">
              <label className="form-label">Username</label>
              <input className="form-control mb-2" type="text" />
              <label className="form-label">Password</label>
              <input className="form-control mb-3" type="password" />
              <button className="btn btn-accent w-100" type="submit">
                Log in as {choice}
              </button>
              {notice && (
                <div className="alert alert-info mt-3 mb-0">{notice}</div>
              )}
            </form>
          )}

          <hr className="my-4" />
          <p className="small text-muted mb-2">Demo only (temporary)</p>
          <div className="d-flex gap-2 justify-content-center">
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => onEnter('student')}
            >
              Student
            </button>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => onEnter('teacher')}
            >
              Teacher
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
