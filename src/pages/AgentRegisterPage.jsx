import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Home, User, Phone, Mail, Lock, Eye, EyeOff,
  BadgeCheck, MapPin, FileText, ArrowRight, ArrowLeft,
  AlertCircle, CheckCircle, Upload
} from 'lucide-react'
import styles from './AgentRegister.module.css'
import authStyles from './AgentAuth.module.css'

// ─── Step definitions ─────────────────────────────────────────
const STEPS = [
  { num: 1, label: 'Personal Info',   icon: User },
  { num: 2, label: 'RERA & Location', icon: BadgeCheck },
  { num: 3, label: 'Documents',       icon: FileText },
  { num: 4, label: 'Set Password',    icon: Lock },
]

const PUNE_AREAS = [
  'Aundh', 'Baner', 'Bavdhan', 'Balewadi', 'Bhosari',
  'Camp', 'Chinchwad', 'Deccan', 'Hadapsar', 'Hinjewadi',
  'Kharadi', 'Kondhwa', 'Koregaon Park', 'Kothrud', 'Magarpatta',
  'Mundhwa', 'Pashan', 'Pimpri', 'Shivajinagar', 'Sinhagad Road',
  'Viman Nagar', 'Vishrantwadi', 'Wakad', 'Wanowrie', 'Warje',
]

// ─── Helpers ──────────────────────────────────────────────────
function Field({ label, required, error, hint, children }) {
  return (
    <div className="form-group">
      <label className="form-label">{label}{required && <span className="required"> *</span>}</label>
      {children}
      {error && <span className="form-error"><AlertCircle size={12} />{error}</span>}
      {hint && !error && <span className="form-hint">{hint}</span>}
    </div>
  )
}

function FileUploadBox({ label, hint, name, value, onChange }) {
  return (
    <div className={styles.fileBox} onClick={() => document.getElementById(name).click()}>
      <input id={name} type="file" accept=".pdf,.jpg,.jpeg,.png" hidden onChange={e => onChange(e.target.files[0])} />
      {value ? (
        <div className={styles.fileSelected}>
          <CheckCircle size={18} color="var(--success)" />
          <span>{value.name}</span>
        </div>
      ) : (
        <>
          <Upload size={22} color="var(--text-muted)" />
          <span>{label}</span>
          <small>{hint}</small>
        </>
      )}
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────
export default function AgentRegisterPage() {
  const [step, setStep]     = useState(1)
  const [done, setDone]     = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const [form, setForm] = useState({
    // Step 1
    fullName: '', mobile: '', altMobile: '', email: '', agencyName: '',
    experience: '', languages: [],
    // Step 2
    reraNo: '', reraExpiry: '', operatingCity: 'Pune',
    areas: [], pincodes: '',
    // Step 3
    panFile: null, aadhaarFile: null, reraFile: null, photoFile: null,
    // Step 4
    password: '', confirmPassword: '',
  })

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const toggleArea = (area) => {
    setForm(p => ({
      ...p,
      areas: p.areas.includes(area) ? p.areas.filter(a => a !== area) : [...p.areas, area]
    }))
  }

  const toggleLang = (lang) => {
    setForm(p => ({
      ...p,
      languages: p.languages.includes(lang) ? p.languages.filter(l => l !== lang) : [...p.languages, lang]
    }))
  }

  // ─── Validation per step ──────────────────────────────────
  const validate = (s) => {
    const e = {}
    if (s === 1) {
      if (!form.fullName.trim())            e.fullName  = 'Full name is required'
      if (!/^\d{10}$/.test(form.mobile))   e.mobile    = 'Enter valid 10-digit number'
      if (!form.email.includes('@'))        e.email     = 'Enter a valid email'
      if (!form.experience)                 e.experience= 'Years of experience is required'
      if (form.languages.length === 0)      e.languages = 'Select at least one language'
    }
    if (s === 2) {
      if (form.reraNo.length < 8)           e.reraNo   = 'Enter valid RERA agent number'
      if (!form.reraExpiry)                 e.reraExpiry= 'RERA expiry date required'
      if (form.areas.length === 0)          e.areas    = 'Select at least one area'
    }
    if (s === 3) {
      if (!form.panFile)    e.panFile    = 'PAN card copy required'
      if (!form.aadhaarFile) e.aadhaarFile = 'Aadhaar copy required'
      if (!form.reraFile)   e.reraFile   = 'RERA certificate required'
      if (!form.photoFile)  e.photoFile  = 'Profile photo required'
    }
    if (s === 4) {
      if (form.password.length < 8)                      e.password       = 'Minimum 8 characters'
      if (form.password !== form.confirmPassword)        e.confirmPassword= 'Passwords do not match'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => { if (validate(step)) setStep(s => s + 1) }
  const back = () => { setErrors({}); setStep(s => s - 1) }

  const submit = async () => {
    if (!validate(4)) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1800))
    setLoading(false)
    setDone(true)
  }

  // ─── Success Screen ───────────────────────────────────────
  if (done) {
    return (
      <div className={styles.successPage}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}><CheckCircle size={52} /></div>
          <h2>Registration Submitted!</h2>
          <p>
            Thank you, <strong>{form.fullName}</strong>! Your agent registration has been received.
            Our team will verify your RERA number and documents within <strong>24–48 hours</strong>.
            You'll receive confirmation on <strong>{form.mobile}</strong> & <strong>{form.email}</strong>.
          </p>
          <div className={styles.successMeta}>
            <div><span>RERA No.</span><strong>{form.reraNo}</strong></div>
            <div><span>Agency</span><strong>{form.agencyName || 'Individual'}</strong></div>
            <div><span>Areas</span><strong>{form.areas.slice(0,3).join(', ')}{form.areas.length > 3 ? ` +${form.areas.length - 3}` : ''}</strong></div>
          </div>
          <Link to="/agent/login" className="btn btn-primary btn-lg">Go to Agent Login</Link>
          <Link to="/" className="btn btn-ghost">← Back to Home</Link>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      {/* Left Side */}
      <div className={authStyles.leftPanel}>
        <div className={authStyles.leftInner}>
          <Link to="/" className={authStyles.logoBack}>
            <span className={authStyles.logoIcon}><Home size={16} /></span>
            Ghar<span>Deal</span>
          </Link>
          <div className={authStyles.leftContent}>
            <h1>Join as a<br />GharDeal Agent</h1>
            <p>Get your RERA-verified badge, manage unlimited listings, and grow your real estate business in Pune.</p>
          </div>
          {/* Step Sidebar */}
          <div className={styles.stepSidebar}>
            {STEPS.map(s => (
              <div key={s.num} className={`${styles.sideStep} ${step === s.num ? styles.sideStepActive : ''} ${step > s.num ? styles.sideStepDone : ''}`}>
                <div className={styles.sideStepNum}>
                  {step > s.num ? <CheckCircle size={16} /> : <s.icon size={15} />}
                </div>
                <div className={styles.sideStepInfo}>
                  <span className={styles.sideStepLabel}>Step {s.num}</span>
                  <span className={styles.sideStepTitle}>{s.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className={styles.rightPanel}>
        <div className={styles.formWrap}>
          {/* Progress bar */}
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${(step / STEPS.length) * 100}%` }} />
          </div>

          <div className={styles.stepHeader}>
            <span className={styles.stepCount}>Step {step} of {STEPS.length}</span>
            <h2>{STEPS[step - 1].label}</h2>
          </div>

          {/* ─── STEP 1: Personal Info ─── */}
          {step === 1 && (
            <div className={styles.stepBody}>
              <div className={styles.row2}>
                <Field label="Full Name" required error={errors.fullName}>
                  <div className="form-input-icon">
                    <User size={15} className="input-icon" />
                    <input className={`form-input ${errors.fullName ? 'error' : ''}`} placeholder="As per PAN / Aadhaar"
                      value={form.fullName} onChange={e => set('fullName', e.target.value)} />
                  </div>
                </Field>
                <Field label="Agency / Firm Name" hint="Leave blank if individual">
                  <input className="form-input" placeholder="Optional"
                    value={form.agencyName} onChange={e => set('agencyName', e.target.value)} />
                </Field>
              </div>

              <div className={styles.row2}>
                <Field label="Mobile Number" required error={errors.mobile}>
                  <div className="form-input-icon">
                    <Phone size={15} className="input-icon" />
                    <input type="tel" maxLength={10} className={`form-input ${errors.mobile ? 'error' : ''}`}
                      placeholder="10-digit number" value={form.mobile}
                      onChange={e => set('mobile', e.target.value.replace(/\D/g, ''))} />
                  </div>
                </Field>
                <Field label="Alternate Mobile" hint="Optional">
                  <div className="form-input-icon">
                    <Phone size={15} className="input-icon" />
                    <input type="tel" maxLength={10} className="form-input" placeholder="Optional"
                      value={form.altMobile} onChange={e => set('altMobile', e.target.value.replace(/\D/g, ''))} />
                  </div>
                </Field>
              </div>

              <Field label="Email Address" required error={errors.email}>
                <div className="form-input-icon">
                  <Mail size={15} className="input-icon" />
                  <input type="email" className={`form-input ${errors.email ? 'error' : ''}`}
                    placeholder="you@example.com" value={form.email}
                    onChange={e => set('email', e.target.value)} />
                </div>
              </Field>

              <div className={styles.row2}>
                <Field label="Years of Experience" required error={errors.experience}>
                  <select className="form-input form-select" value={form.experience} onChange={e => set('experience', e.target.value)}>
                    <option value="">Select</option>
                    <option>Less than 1 year</option>
                    <option>1–3 years</option>
                    <option>3–5 years</option>
                    <option>5–10 years</option>
                    <option>10+ years</option>
                  </select>
                </Field>
                <Field label="Languages Known" required error={errors.languages}>
                  <div className={styles.chips}>
                    {['English', 'Hindi', 'Marathi', 'Gujarati', 'Kannada'].map(l => (
                      <button key={l} type="button"
                        className={`${styles.chip} ${form.languages.includes(l) ? styles.chipActive : ''}`}
                        onClick={() => toggleLang(l)}>{l}</button>
                    ))}
                  </div>
                </Field>
              </div>
            </div>
          )}

          {/* ─── STEP 2: RERA & Location ─── */}
          {step === 2 && (
            <div className={styles.stepBody}>
              <div className={styles.row2}>
                <Field label="RERA Agent Registration No." required error={errors.reraNo}
                  hint="Find it on your state RERA portal">
                  <div className="form-input-icon">
                    <BadgeCheck size={15} className="input-icon" />
                    <input className={`form-input ${errors.reraNo ? 'error' : ''}`}
                      placeholder="e.g. A51900000001" value={form.reraNo}
                      onChange={e => set('reraNo', e.target.value.toUpperCase())} />
                  </div>
                </Field>
                <Field label="RERA Expiry Date" required error={errors.reraExpiry}>
                  <input type="date" className={`form-input ${errors.reraExpiry ? 'error' : ''}`}
                    value={form.reraExpiry} onChange={e => set('reraExpiry', e.target.value)} />
                </Field>
              </div>

              <Field label="Operating City">
                <div className="form-input-icon">
                  <MapPin size={15} className="input-icon" />
                  <input className="form-input" value="Pune, Maharashtra" readOnly
                    style={{ background: 'var(--cream)', cursor: 'default' }} />
                </div>
              </Field>

              <Field label="Areas / Localities Covered in Pune" required error={errors.areas}
                hint={`${form.areas.length} selected`}>
                <div className={styles.areaGrid}>
                  {PUNE_AREAS.map(area => (
                    <button key={area} type="button"
                      className={`${styles.chip} ${form.areas.includes(area) ? styles.chipActive : ''}`}
                      onClick={() => toggleArea(area)}>{area}</button>
                  ))}
                </div>
              </Field>

              <Field label="Pincodes Covered" hint="Comma-separated, e.g. 411007, 411021">
                <input className="form-input" placeholder="411007, 411021, 411045..."
                  value={form.pincodes} onChange={e => set('pincodes', e.target.value)} />
              </Field>
            </div>
          )}

          {/* ─── STEP 3: Documents ─── */}
          {step === 3 && (
            <div className={styles.stepBody}>
              <p className={styles.docNote}>
                All documents are stored securely and used only for RERA verification purposes.
                Accepted formats: JPG, PNG, PDF (max 5MB each).
              </p>

              <div className={styles.docGrid}>
                <Field label="PAN Card Copy" required error={errors.panFile}>
                  <FileUploadBox label="Upload PAN Card" hint="JPG / PNG / PDF, max 5MB"
                    name="panFile" value={form.panFile} onChange={v => set('panFile', v)} />
                </Field>
                <Field label="Aadhaar Card Copy" required error={errors.aadhaarFile}>
                  <FileUploadBox label="Upload Aadhaar" hint="Front & back (merge into 1 PDF)"
                    name="aadhaarFile" value={form.aadhaarFile} onChange={v => set('aadhaarFile', v)} />
                </Field>
                <Field label="RERA Registration Certificate" required error={errors.reraFile}>
                  <FileUploadBox label="Upload RERA Certificate" hint="Downloaded from RERA portal"
                    name="reraFile" value={form.reraFile} onChange={v => set('reraFile', v)} />
                </Field>
                <Field label="Profile Photo" required error={errors.photoFile}>
                  <FileUploadBox label="Upload Profile Photo" hint="Clear face photo, min 200×200px"
                    name="photoFile" value={form.photoFile} onChange={v => set('photoFile', v)} />
                </Field>
              </div>
            </div>
          )}

          {/* ─── STEP 4: Set Password ─── */}
          {step === 4 && (
            <div className={styles.stepBody}>
              <div className={styles.reviewBox}>
                <h4>Review Your Details</h4>
                <div className={styles.reviewGrid}>
                  <div><span>Name</span><strong>{form.fullName}</strong></div>
                  <div><span>Mobile</span><strong>{form.mobile}</strong></div>
                  <div><span>Email</span><strong>{form.email}</strong></div>
                  <div><span>RERA No.</span><strong>{form.reraNo}</strong></div>
                  <div><span>Areas</span><strong>{form.areas.length} selected</strong></div>
                  <div><span>Documents</span><strong>4 of 4 uploaded</strong></div>
                </div>
              </div>

              <Field label="Create Password" required error={errors.password}
                hint="Minimum 8 characters. Use letters, numbers & symbols.">
                <div className="form-input-icon">
                  <Lock size={15} className="input-icon" />
                  <input type={showPass ? 'text' : 'password'}
                    className={`form-input ${errors.password ? 'error' : ''}`}
                    placeholder="Create a strong password"
                    value={form.password} onChange={e => set('password', e.target.value)} />
                  <button type="button" className="input-icon-right" onClick={() => setShowPass(p => !p)}>
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </Field>

              <Field label="Confirm Password" required error={errors.confirmPassword}>
                <div className="form-input-icon">
                  <Lock size={15} className="input-icon" />
                  <input type={showConfirm ? 'text' : 'password'}
                    className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                    placeholder="Re-enter password"
                    value={form.confirmPassword} onChange={e => set('confirmPassword', e.target.value)} />
                  <button type="button" className="input-icon-right" onClick={() => setShowConfirm(p => !p)}>
                    {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </Field>

              <p className={styles.termsNote}>
                By registering, you agree to our <a href="#">Terms of Service</a> and{' '}
                <a href="#">Privacy Policy</a>. Your data is protected as per IT Act 2000.
              </p>
            </div>
          )}

          {/* Navigation */}
          <div className={styles.navRow}>
            {step > 1 ? (
              <button className="btn btn-outline" onClick={back}>
                <ArrowLeft size={16} /> Back
              </button>
            ) : <div />}

            {step < STEPS.length ? (
              <button className="btn btn-primary" onClick={next}>
                Continue <ArrowRight size={16} />
              </button>
            ) : (
              <button className="btn btn-primary btn-lg" onClick={submit} disabled={loading}>
                {loading
                  ? <span className={styles.spinner} />
                  : <><CheckCircle size={18} /> Submit Registration</>
                }
              </button>
            )}
          </div>

          <p className={styles.loginLink}>
            Already registered? <Link to="/agent/login">Sign in →</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
