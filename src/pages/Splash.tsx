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
    <div className="container py-5 text-center" style={{ maxWidth: 480 }}>
      <h1 className="mb-1">CourseHub</h1>
      <p className="text-muted mb-4">Who are you?</p>

      <div className="d-flex gap-2 justify-content-center mb-3">
        <button
          className={`btn btn-lg $choice === 'student ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => pick('student')}
        >
          Student
        </button>
        <button
          className={`btn btn-lg ${choice === 'teacher' ? 'btn-primary' : 'btn-outline-primary'}`}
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
          <button className="btn btn-primary w-100" type="submit">
            Log in as {choice}
          </button>
          {notice && <div className="alert alert-info mt-3 mb-0">{notice}</div>}
        </form>
      )}

      <hr className="my-4" />
      <p className="small text-muted mb-2">Demo only (temporary)</p>
      <div className="d-flex gap-2 justify-content-center">
        <button
          className="btn btn-secondary"
          onClick={() => onEnter('student')}
        >
          Student
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => onEnter('teacher')}
        >
          Teacher
        </button>
      </div>
    </div>
  )
}
