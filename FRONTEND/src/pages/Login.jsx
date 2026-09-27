import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError("")
    setLoading(true)
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })
      const payload = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(payload.detail || "Unable to sign in")
      localStorage.setItem("access_token", payload.access_token)
      navigate("/account")
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue your guitar journey.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthInput label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
        <AuthInput label="Password" type="password" value={password} onChange={setPassword} placeholder="Your password" />
        {error && <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm font-medium text-destructive">{error}</p>}
        <button disabled={loading} className="primary-button h-12 w-full rounded-xl px-4 text-base font-semibold disabled:opacity-60">
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        New here? <Link to="/signup" className="font-semibold text-primary hover:underline">Create an account</Link>
      </p>
    </AuthLayout>
  )
}

function AuthInput({ label, type, value, onChange, placeholder }) {
  return (
    <label className="block text-sm font-medium text-foreground">
      {label}
      <input
        required
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="mt-2 h-12 w-full rounded-xl border border-border bg-background px-4 text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/40"
      />
    </label>
  )
}

export function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-muted/50 px-6 py-12">
      <div className="glass-panel w-full max-w-md rounded-[28px] p-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary">
          <span aria-hidden="true">←</span>
          Back to dashboard
        </Link>
        <div className="mt-10 inline-flex rounded-full bg-primary/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
          GuitarVision
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground">{title}</h1>
        <p className="mt-2 mb-8 text-base text-muted-foreground">{subtitle}</p>
        {children}
      </div>
    </div>
  )
}
