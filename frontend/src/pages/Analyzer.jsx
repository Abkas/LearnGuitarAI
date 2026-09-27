import { useState } from "react"
import { LinkIcon, Music, Upload } from "lucide-react"
import { Link } from "react-router-dom"
import { Card, CardContent } from "../components/ui/card"
import Bottomnav from "../components/Bottomnav"

export default function Analyzer() {
  const [uploadMethod, setUploadMethod] = useState("file")
  const [audioFile, setAudioFile] = useState(null)
  const [songUrl, setSongUrl] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState("")
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatusMessage("")
    setErrorMessage("")

    if (uploadMethod === "url") {
      setErrorMessage("URL uploads are not available yet. Please choose an audio file.")
      return
    }

    if (!audioFile) return

    const token = localStorage.getItem("access_token")
    if (!token) {
      setErrorMessage("Please log in before uploading a song.")
      return
    }

    setIsSubmitting(true)
    try {
      const formData = new FormData()
      formData.append("file", audioFile)
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"}/songs/upload`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      })
      const payload = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(payload.detail || "Song upload failed.")
      setStatusMessage(payload.message || "Song uploaded. Analysis has started.")
    } catch (error) {
      setErrorMessage(error.message || "Song upload failed. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="page-shell pb-24">
      <div className="mx-auto max-w-2xl px-6 pt-12 sm:pt-16">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary">
          <span aria-hidden="true">←</span>
          Back to dashboard
        </Link>

        <div className="title-block mb-8">
          <p className="section-kicker">AI workflow</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">Song Analyzer</h1>
          <p className="mt-2 text-muted-foreground">Upload a song to get AI-powered chord analysis</p>
        </div>

        <div className="mt-8 flex rounded-2xl border border-border bg-white/70 p-1 shadow-soft backdrop-blur-sm">
          <button
            type="button"
            className={`flex-1 rounded-xl px-4 py-2.5 font-semibold transition-all ${uploadMethod === "file" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            onClick={() => setUploadMethod("file")}
          >
            <Upload className="mr-2 inline h-4 w-4" />
            Upload File
          </button>
          <button
            type="button"
            className={`flex-1 rounded-xl px-4 py-2.5 font-semibold transition-all ${uploadMethod === "url" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            onClick={() => setUploadMethod("url")}
          >
            <LinkIcon className="mr-2 inline h-4 w-4" />
            From URL
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {uploadMethod === "file" ? (
            <Card className="border-2 border-dashed border-primary/25 bg-white/60 shadow-soft">
              <CardContent className="p-8 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Music className="h-8 w-8 text-primary" />
                </div>
                <h2 className="mb-2 text-lg font-semibold text-foreground">Drop your audio file here</h2>
                <p className="mb-5 text-sm text-muted-foreground">Supports MP3, WAV, M4A, AAC and FLAC files</p>
                <input id="audio-file" type="file" accept=".mp3,.wav,.m4a,.aac,.flac" className="sr-only" onChange={(event) => setAudioFile(event.target.files?.[0] || null)} />
                <label htmlFor="audio-file" className="inline-flex cursor-pointer rounded-xl bg-primary px-4 py-2.5 font-semibold text-primary-foreground shadow-sm hover:bg-primary/90">
                  Choose File
                </label>
                {audioFile && <p className="mt-4 text-sm font-medium text-primary">Selected: {audioFile.name}</p>}
              </CardContent>
            </Card>
          ) : (
            <div className="rounded-2xl border border-border bg-white/65 p-2 shadow-soft">
              <input
                type="url"
                value={songUrl}
                onChange={(event) => setSongUrl(event.target.value)}
                placeholder="Paste YouTube or Spotify URL here..."
                className="h-12 w-full rounded-xl border-0 bg-transparent px-4 text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
            </div>
          )}

          {statusMessage && (
            <p role="status" className="rounded-xl border border-primary/30 bg-primary/10 p-3 text-sm font-medium text-primary">
              {statusMessage}
            </p>
          )}
          {errorMessage && (
            <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm font-medium text-destructive">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting || (uploadMethod === "file" ? !audioFile : !songUrl)}
            className="primary-button h-12 w-full rounded-xl px-4 text-base font-semibold disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Uploading..." : "Analyze Song"}
          </button>
        </form>
      </div>
      <Bottomnav />
    </div>
  )
}
