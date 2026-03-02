import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Phone, Lock, Home, ArrowRight, AlertCircle } from 'lucide-react'
import styles from './AgentAuth.module.css'

export default function AgentLoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ phone: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [errors, setErrors]     = useState({})
  const [loading, setLoading]   = useState(false)

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const validate = () => {
    const e = {}
    if (!/^\d{10}$/.test(form.phone))    e.phone    = 'Enter a valid 10-digit mobile number'
    if (form.password.length < 6)        e.password = 'Password must be at least 6 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    // navigate('/agent/dashboard') — to be wired when backend ready
    alert('Login successful! (Dashboard coming soon)')
  }

  return (
    <div className={styles.authPage}>
      <div className={styles.leftPanel}>
        <div className={styles.leftInner}>
          <Link to="/" className={styles.logoBack}>
            <span className={styles.logoIcon}><Home size={16} /></span>
            Ghar<span>Deal</span>
          </Link>
          <div className={styles.leftContent}>
            <h1>Welcome back,<br />Agent</h1>
            <p>Sign in to manage your listings, leads, and client communications on Pune's most trusted platform.</p>
            <div className={styles.leftFeatures}>
              {['Access your full deal pipeline', 'Manage token & agreements', 'Connect with buyers & sellers', 'Track commission earned'].map(f => (
                <div key={f} className={styles.leftFeature}>
                  <span className={styles.featureDot} />
                  {f}
                </div>
              ))}
            </div>
          </div>
          <div className={styles.leftFooter}>
            Not an agent? <a href="#">Browse properties</a>
          </div>
        </div>
      </div>

      <div className={styles.rightPanel}>
        <div className={styles.formWrap}>
          <div className={styles.formHeader}>
            <h2>Agent Login</h2>
            <p>Enter your registered mobile number and password.</p>
          </div>

          <div className={styles.form}>
            {/* Phone */}
            <div className="form-group">
              <label className="form-label">Mobile Number <span className="required">*</span></label>
              <div className="form-input-icon">
                <Phone size={16} className="input-icon" />
                <input
                  type="tel"
                  className={`form-input ${errors.phone ? 'error' : ''}`}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  value={form.phone}
                  onChange={e => set('phone', e.target.value.replace(/\D/g, ''))}
                />
              </div>
              {errors.phone && <span className="form-error"><AlertCircle size={12} />{errors.phone}</span>}
            </div>

            {/* Password */}
            <div className="form-group">
              <label className="form-label">Password <span className="required">*</span></label>
              <div className="form-input-icon">
                <Lock size={16} className="input-icon" />
                <input
                  type={showPass ? 'text' : 'password'}
                  className={`form-input ${errors.password ? 'error' : ''}`}
                  placeholder="Your password"
                  value={form.password}
                  onChange={e => set('password', e.target.value)}
                />
                <button className="input-icon-right" onClick={() => setShowPass(p => !p)} type="button">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <span className="form-error"><AlertCircle size={12} />{errors.password}</span>}
              <div className={styles.forgotWrap}>
                <a href="#" className={styles.forgot}>Forgot password?</a>
              </div>
            </div>

            <button
              className={`btn btn-primary btn-full btn-lg ${styles.submitBtn}`}
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? <span className={styles.spinner} /> : <><span>Sign In</span><ArrowRight size={18} /></>}
            </button>

            <div className="divider-text">or</div>

            <button className={`btn btn-outline btn-full ${styles.otpBtn}`}>
              <Phone size={16} />
              Login with OTP
            </button>
          </div>

          <p className={styles.switchLink}>
            New agent? <Link to="/agent/register">Register for free →</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
