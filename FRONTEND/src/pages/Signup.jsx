import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { AuthLayout } from "./Login"

export default function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: "", email: "", password: "" })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError("")
    setLoading(true)
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      const payload = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(payload.detail || "Unable to create account")
      navigate("/login")
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Create your account" subtitle="Start building a guitar practice habit that sticks.">
      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          ["Name", "username", "Your name"],
          ["Email", "email", "you@example.com"],
          ["Password", "password", "At least 6 characters"],
        ].map(([label, key, placeholder]) => (
          <label key={key} className="block text-sm font-medium text-foreground">
            {label}
            <input
              required
              minLength={key === "password" ? 6 : undefined}
              type={key === "password" ? "password" : key === "email" ? "email" : "text"}
              value={form[key]}
              onChange={(event) => setForm({ ...form, [key]: event.target.value })}
              placeholder={placeholder}
              className="mt-2 h-12 w-full rounded-xl border border-border bg-background px-4 text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/40"
            />
          </label>
        ))}

        {error && <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm font-medium text-destructive">{error}</p>}

        <button disabled={loading} className="primary-button h-12 w-full rounded-xl px-4 text-base font-semibold disabled:opacity-60">
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account? <Link to="/login" className="font-semibold text-primary hover:underline">Sign in</Link>
      </p>
    </AuthLayout>
  )
}
