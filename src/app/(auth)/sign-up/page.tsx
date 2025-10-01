"use client"
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import React, { use, useEffect, useState } from 'react'

// Simple PasswordInput component
const PasswordInput = ({
  id,
  label,
  value,
  onChange,
  placeholder,
}: {
  id: string
  label: string
  value: string
  onChange: (val: string) => void
  placeholder?: string
}) => (
  <div className="form-group">
    <label htmlFor={id} className="form-label">{label}</label>
    <input
      id={id}
      type="password"
      className="form-input"
      placeholder={placeholder}
      value={value}
      onChange={e => onChange(e.target.value)}
      required
    />
  </div>
)


const SignUpPage: React.FC = () => {
  // Auth mode
  const searchParams = useSearchParams()
  const [mode, setMode] = useState<'login' | 'signup'>('signup')

  useEffect(() => {
  const modeParam = searchParams.get('mode')  // ✅ re-use existing hook
  const modeValue = modeParam ? modeParam.toLowerCase() : null

  if (modeValue === 'login' || modeValue === 'signup') {
    setMode(modeValue)
  }
}, [searchParams])

  // Login state
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)

  // Signup state
  const [signupName, setSignupName] = useState('')
  const [signupEmail, setSignupEmail] = useState('')
  const [signupPhone, setSignupPhone] = useState('')
  const [signupPassword, setSignupPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [signupError, setSignupError] = useState('')
  const [signupSuccess, setSignupSuccess] = useState('')
  const [signupLoading, setSignupLoading] = useState(false)
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [emailUpdates, setEmailUpdates] = useState(false)
  const [selectedUserType, setSelectedUserType] = useState<'senior' | 'caregiver' | null>(null)
  const [showRegistration, setShowRegistration] = useState(false)

  // Handlers
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setLoginLoading(true)
    setLoginError('')
    // Simulate login
    setTimeout(() => {
      setLoginLoading(false)
      if (loginEmail === '' || loginPassword === '') {
        setLoginError('Please enter email and password.')
      } else {
        // Success logic here
      }
    }, 1000)
  }

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    setSignupLoading(true)
    setSignupError('')
    setSignupSuccess('')
    // Simulate signup
    setTimeout(() => {
      setSignupLoading(false)
      if (!signupName || !signupEmail || !signupPhone || !signupPassword || !confirmPassword) {
        setSignupError('Please fill all fields.')
      } else if (signupPassword !== confirmPassword) {
        setSignupError('Passwords do not match.')
      } else if (!agreeTerms) {
        setSignupError('You must agree to the terms.')
      } else {
        setSignupSuccess('Account created! Please check your email.')
      }
    }, 1000)
  }

  const showSignup = () => {
    setMode('signup')
    setSignupError('')
    setSignupSuccess('')
  }

  const showLogin = () => {
    setMode('login')
    setLoginError('')
  }

  const selectUserType = (type: 'senior' | 'caregiver') => setSelectedUserType(type)

  return (
    <div className="auth-page">
      <header className="header">
        <div className="header-content">
          <Link href="/" className="logo">
            <div className="logo-icon"></div>
            <span>June</span>
          </Link>
          <Link href="/" className="back-link">
            ← Back to Home
          </Link>
        </div>
      </header>

      <div className="main-container">
        <div className="auth-card">
          {mode === 'login' && (
            <div id="loginForm">
              <h1>Welcome Back</h1>
              <p className="subtitle">Sign in to continue your journey with June</p>

              {loginError && (
                <div className="error-message" role="alert">{loginError}</div>
              )}

              <form onSubmit={handleLogin}>
                <div className="form-group">
                  <label htmlFor="loginEmail" className="form-label">Email Address</label>
                  <input
                    id="loginEmail"
                    type="email"
                    className="form-input"
                    placeholder="your.email@example.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                  />
                </div>

                <PasswordInput
                  id="loginPassword"
                  label="Password"
                  value={loginPassword}
                  onChange={setLoginPassword}
                  placeholder="Enter your password"
                />

                <div className="form-checkbox">
                  <input id="rememberMe" type="checkbox" />
                  <label htmlFor="rememberMe">Remember me for 30 days</label>
                </div>

                <button type="submit" className={`btn btn-primary ${loginLoading ? 'loading' : ''}`}>
                  {loginLoading ? 'Signing in...' : 'Sign In'}
                </button>
              </form>

              <div className="toggle-section">
                <p>Don't have an account? <button type="button" className="toggle-link as-link" onClick={showSignup}>Get Started</button></p>
                <p><button type="button" className="toggle-link as-link">Forgot your password?</button></p>
              </div>
            </div>
          )}

          {mode === 'signup' && (
            <div id="signupForm">
              <h1>Join June</h1>
              <p className="subtitle">Create your account and start your journey</p>

              {signupError && (
                <div className="error-message" role="alert">{signupError}</div>
              )}
              {signupSuccess && (
                <div className="success-message" role="status">{signupSuccess}</div>
              )}

              {!showRegistration && (
                <div id="userTypeStep">
                  <div className="user-type-selection">
                    <button
                      type="button"
                      className={`user-type-card ${selectedUserType === 'senior' ? 'selected' : ''}`}
                      onClick={() => selectUserType('senior')}
                    >
                      <div className="user-type-icon">👤</div>
                      <h3>I'm a Senior</h3>
                      <p>Sign up for an AI assistant for yourself</p>
                    </button>

                    <button
                      type="button"
                      className={`user-type-card ${selectedUserType === 'caregiver' ? 'selected' : ''}`}
                      onClick={() => selectUserType('caregiver')}
                    >
                      <div className="user-type-icon">🤝</div>
                      <h3>I'm a Caregiver</h3>
                      <p>Sign up to support one or more seniors</p>
                    </button>
                  </div>

                  {selectedUserType === 'senior' && (
                    <div className="additional-info" id="seniorInfo">
                      <div className="info-title">For Seniors:</div>
                      <p>June will be your personal AI companion, providing daily check-ins, medication reminders, and friendly conversation. We'll keep your family informed about your wellbeing.</p>
                    </div>
                  )}

                  {selectedUserType === 'caregiver' && (
                    <div className="additional-info" id="caregiverInfo">
                      <div className="info-title">For Caregivers:</div>
                      <p>Monitor multiple seniors, receive wellness reports, and get notified about important health changes. You can invite seniors to join or add them directly.</p>
                    </div>
                  )}

                  <button
                    type="button"
                    id="continueBtn"
                    className="btn btn-primary"
                    disabled={!selectedUserType}
                    onClick={() => setShowRegistration(true)}
                  >
                    {selectedUserType ? `Continue as ${selectedUserType === 'senior' ? 'Senior' : 'Caregiver'}` : 'Continue'}
                  </button>
                </div>
              )}

              {showRegistration && (
                <div id="registrationStep">
                  <div style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
                    <button type="button" className="btn btn-secondary back-inline" onClick={() => setShowRegistration(false)}>← Back</button>
                  </div>

                  <form onSubmit={handleSignup}>
                    <div className="form-group">
                      <label htmlFor="signupName" className="form-label">Full Name</label>
                      <input
                        id="signupName"
                        type="text"
                        className="form-input"
                        placeholder="Enter your full name"
                        value={signupName}
                        onChange={(e) => setSignupName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="signupEmail" className="form-label">Email Address</label>
                      <input
                        id="signupEmail"
                        type="email"
                        className="form-input"
                        placeholder="your.email@example.com"
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="signupPhone" className="form-label">Phone Number</label>
                      <input
                        id="signupPhone"
                        type="tel"
                        className="form-input"
                        placeholder="+1 (555) 123-4567"
                        value={signupPhone}
                        onChange={(e) => setSignupPhone(e.target.value)}
                        required
                      />
                    </div>

                    <PasswordInput
                      id="signupPassword"
                      label="Create Password"
                      value={signupPassword}
                      onChange={setSignupPassword}
                      placeholder="Create a strong password"
                    />

                    <div className="form-group">
                      <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                      <div className="password-input-container">
                        <input
                          id="confirmPassword"
                          type="password"
                          className="form-input"
                          placeholder="Confirm your password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          style={{ borderColor: confirmPassword && signupPassword !== confirmPassword ? 'var(--error)' : 'var(--border)' }}
                          required
                        />
                        <span className="password-toggle" aria-hidden> </span>
                      </div>
                    </div>

                    <div className="form-checkbox">
                      <input id="agreeTerms" type="checkbox" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)} required />
                      <label htmlFor="agreeTerms">I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></label>
                    </div>

                    <div className="form-checkbox">
                      <input id="emailUpdates" type="checkbox" checked={emailUpdates} onChange={(e) => setEmailUpdates(e.target.checked)} />
                      <label htmlFor="emailUpdates">Send me helpful tips and updates about June</label>
                    </div>

                    <button type="submit" className={`btn btn-primary ${signupLoading ? 'loading' : ''}`}>
                      {signupLoading ? 'Creating account...' : 'Create Account'}
                    </button>
                  </form>
                </div>
              )}

              <div className="toggle-section">
                <p>Already have an account? <button type="button" className="toggle-link as-link" onClick={showLogin}>Sign in here</button></p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SignUpPage