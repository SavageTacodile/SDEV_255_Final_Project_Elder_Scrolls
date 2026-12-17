import { useState } from 'react'
import type { SyntheticEvent } from 'react'
import * as api from '../api'
import type { AuthResponse, Role } from '../auth'

export type { Role }

type Mode = 'login' | 'register'

type Props = { onAuth: (auth: AuthResponse) => void }

/**
 * Render the role selection and login/registration screen for students and teachers.
 */
export default function Splash({ onAuth }: Props) {
  const [choice, setChoice] = useState<Role | null>(null)
  const [mode, setMode] = useState<Mode>('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  /**
   * Select a portal role and reset any previous validation error.
   */
  function pick(role: Role) {
    setChoice(role)
    setError('')
  }

  /**
   * Switch between Log In and Sign Up modes and clear password inputs.
   */
  function switchMode(nextMode: Mode) {
    setMode(nextMode)
    setError('')
    setPassword('')
    setConfirmPassword('')
  }

  /**
   * Validate credentials and submit login or registration to the backend API.
   */
  async function handleSubmit(e: SyntheticEvent) {
    e.preventDefault()
    if (!choice) return

    const trimmedUsername = username.trim()
    if (trimmedUsername.length < 3) {
      setError('Username must be at least 3 characters')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    if (mode === 'register' && password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setError('')
    setSubmitting(true)
    try {
      const auth =
        mode === 'login'
          ? await api.login(trimmedUsername, password, choice)
          : await api.register(trimmedUsername, password, choice)
      onAuth(auth)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed')
    } finally {
      setSubmitting(false)
    }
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
              type="button"
              className={`btn btn-lg ${choice === 'student' ? 'btn-accent' : 'btn-outline-primary'}`}
              onClick={() => pick('student')}
            >
              Student
            </button>
            <button
              type="button"
              className={`btn btn-lg ${choice === 'teacher' ? 'btn-accent' : 'btn-outline-primary'}`}
              onClick={() => pick('teacher')}
            >
              Teacher
            </button>
          </div>

          {choice && (
            <>
              <div className="btn-group w-100 mb-3" role="group">
                <button
                  type="button"
                  className={`btn ${mode === 'login' ? 'btn-accent' : 'btn-outline-secondary'}`}
                  onClick={() => switchMode('login')}
                >
                  Log In
                </button>
                <button
                  type="button"
                  className={`btn ${mode === 'register' ? 'btn-accent' : 'btn-outline-secondary'}`}
                  onClick={() => switchMode('register')}
                >
                  Sign Up
                </button>
              </div>

              <form onSubmit={handleSubmit} className="text-start">
                <label className="form-label" htmlFor="auth-username">
                  Username
                </label>
                <input
                  id="auth-username"
                  className="form-control mb-2"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={submitting}
                  required
                />

                <label className="form-label" htmlFor="auth-password">
                  Password
                </label>
                <input
                  id="auth-password"
                  className="form-control mb-3"
                  type="password"
                  autoComplete={
                    mode === 'login' ? 'current-password' : 'new-password'
                  }
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={submitting}
                  required
                />

                {mode === 'register' && (
                  <>
                    <label
                      className="form-label"
                      htmlFor="auth-confirm-password"
                    >
                      Confirm Password
                    </label>
                    <input
                      id="auth-confirm-password"
                      className="form-control mb-3"
                      type="password"
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      disabled={submitting}
                      required
                    />
                  </>
                )}

                <p className="text-muted small mb-2">
                  The first login may take about a minute while the server wakes
                  up.
                </p>

                <button
                  className="btn btn-accent w-100"
                  type="submit"
                  disabled={submitting}
                >
                  {submitting
                    ? 'Please wait...'
                    : mode === 'login'
                      ? `Log in as ${choice}`
                      : `Create ${choice} account`}
                </button>

                {error && (
                  <div className="alert alert-danger mt-3 mb-0">{error}</div>
                )}
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
