import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { User } from "lucide-react"
import Bottomnav from "../components/Bottomnav"

export default function Account() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const token = localStorage.getItem("access_token")
    if (!token) {
      setLoading(false)
      return
    }
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"
    fetch(`${import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"}/get-user`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (response) => {
        const payload = await response.json().catch(() => ({}))
        if (!response.ok) throw new Error(payload.detail || "Unable to load your account")
        setUser(payload)
      })
      .catch((requestError) => {
        setError(requestError.message || `Unable to connect to ${apiBaseUrl}`)
        if (requestError.message === "Invalid token" || requestError.message === "Could not validate credentials") {
          localStorage.removeItem("access_token")
        }
      })
      .finally(() => setLoading(false))
  }, [])

  function logout() {
    localStorage.removeItem("access_token")
    navigate("/")
  }

  return (
    <div className="page-shell pb-24">
      <main className="mx-auto max-w-2xl px-6 pt-12 sm:pt-16">
        <div className="title-block mb-8">
          <p className="section-kicker">Your profile</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">Account</h1>
          <p className="mt-2 text-muted-foreground">Manage your GuitarVision account.</p>
        </div>

        <section className="glass-panel rounded-[28px] p-6">
          {loading ? (
            <p className="text-muted-foreground">Loading account...</p>
          ) : error ? (
            <div>
              <h2 className="text-xl font-semibold text-foreground">Account unavailable</h2>
              <p role="alert" className="mt-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm font-medium text-destructive">
                {error}
              </p>
            </div>
          ) : user ? (
            <>
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <User className="h-7 w-7" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">{user.username}</h2>
                  <p className="text-muted-foreground">{user.email}</p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-muted/70 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Plan</p>
                  <p className="mt-2 font-semibold text-foreground">{user.plan || "Free"}</p>
                </div>
                <div className="rounded-2xl bg-muted/70 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Level</p>
                  <p className="mt-2 font-semibold text-foreground">{user.progress_level || "Beginner"}</p>
                </div>
              </div>

              <button onClick={logout} className="mt-6 rounded-xl border border-destructive/30 px-4 py-2.5 font-semibold text-destructive hover:bg-destructive/10">
                Sign out
              </button>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-semibold text-foreground">Sign in to your account</h2>
              <p className="mt-2 text-muted-foreground">
                Save songs, track progress, and upload music for analysis.
              </p>
              <Link to="/login" className="primary-button mt-6 inline-flex rounded-xl px-5 py-3 font-semibold">
                Sign in
              </Link>
            </>
          )}
        </section>
      </main>
      <Bottomnav />
    </div>
  )
}
