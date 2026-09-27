import { useState } from "react"
import { LinkIcon, Music, Upload } from "lucide-react"
import { Link } from "react-router-dom"
import { Card, CardContent } from "../components/ui/card"
import Bottomnav from "../components/Bottomnav"

export default function Analyzer() {
	const [uploadMethod, setUploadMethod] = useState("file")
	const [audioFile, setAudioFile] = useState(null)
	const [songUrl, setSongUrl] = useState("")

	return (
		<div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 pb-24">
			<div className="mx-auto max-w-2xl px-6 pt-12 sm:pt-16">
								<Link to="/" className="mb-8 inline-flex text-sm font-semibold text-muted-foreground transition-colors hover:text-primary">← Back to dashboard</Link>
				<div className="mb-8 border-l-4 border-primary pl-4">
					<h1 className="text-3xl font-bold tracking-tight text-foreground">Song Analyzer</h1>
				<p className="mt-1 text-muted-foreground">Upload a song to get AI-powered chord analysis</p>
				</div>
				<div className="mt-8 flex rounded-xl border border-border bg-card/80 p-1 shadow-soft">
					<button type="button" className={`flex-1 rounded-md px-4 py-2 font-medium ${uploadMethod === "file" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`} onClick={() => setUploadMethod("file")}>
						<Upload className="mr-2 inline h-4 w-4" />Upload File
					</button>
					<button type="button" className={`flex-1 rounded-md px-4 py-2 font-medium ${uploadMethod === "url" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`} onClick={() => setUploadMethod("url")}>
						<LinkIcon className="mr-2 inline h-4 w-4" />From URL
					</button>
				</div>
				<form onSubmit={(event) => event.preventDefault()} className="mt-6 space-y-6">
					{uploadMethod === "file" ? (
							<Card className="border-2 border-dashed border-primary/30 bg-card shadow-soft">
							<CardContent className="p-8 text-center">
								<div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10"><Music className="h-8 w-8 text-primary" /></div>
								<h2 className="mb-2 font-semibold text-foreground">Drop your audio file here</h2>
								<p className="mb-5 text-muted-foreground">Supports MP3, WAV, M4A files</p>
								<input id="audio-file" type="file" accept=".mp3,.wav,.m4a,.aac,.flac" className="sr-only" onChange={(event) => setAudioFile(event.target.files?.[0] || null)} />
								<label htmlFor="audio-file" className="inline-flex cursor-pointer rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground hover:bg-primary/90">Choose File</label>
								{audioFile && <p className="mt-4 text-sm text-primary">Selected: {audioFile.name}</p>}
							</CardContent>
						</Card>
					) : (
						<input type="url" value={songUrl} onChange={(event) => setSongUrl(event.target.value)} placeholder="Paste YouTube or Spotify URL here..." className="h-12 w-full rounded-md border border-border bg-card px-4 text-foreground outline-none focus:ring-2 focus:ring-primary" />
					)}
					<button type="submit" disabled={uploadMethod === "file" ? !audioFile : !songUrl} className="h-12 w-full rounded-md bg-primary px-4 font-semibold text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50">Analyze Song</button>
				</form>
			</div>
			<Bottomnav />
		</div>
	)
}

// import { useState } from "react"
// import { Upload, LinkIcon, Play, Pause, Music } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { BottomNav } from "@/components/bottom-nav"

// const dummyChords = ["Am", "F", "C", "G", "Em", "Dm"]
// const dummyLyrics = [
//   { time: "0:00", chord: "Am", lyric: "Sample lyric line with chord progression" },
//   { time: "0:08", chord: "F", lyric: "Another line showing timing and chords" },
//   { time: "0:15", chord: "C", lyric: "Demonstrating the analysis feature" },
//   { time: "0:22", chord: "G", lyric: "With synchronized chord changes" },
// ]

// export default function AnalyzerPage() {
//   const [isPlaying, setIsPlaying] = useState(false)
//   const [uploadMethod, setUploadMethod] = useState("file")
//   const [hasAnalyzed, setHasAnalyzed] = useState(false)

//   const handleAnalyze = () => {
//     setHasAnalyzed(true)
//   }

//   return (
//     <div className="min-h-screen bg-background pb-20">
//       {/* Header */}
//       <div className="px-6 pt-12 pb-6">
//         <h1 className="text-2xl font-bold text-foreground font-[family-name:var(--font-playfair)]">Song Analyzer</h1>
//         <p className="text-muted-foreground mt-1">Upload a song to get AI-powered chord analysis</p>
//       </div>

//       {!hasAnalyzed ? (
//         /* Upload Section */
//         <div className="px-6 space-y-6">
//           {/* Upload Method Toggle */}
//           <div className="flex bg-muted rounded-lg p-1">
//             <Button
//               variant={uploadMethod === "file" ? "default" : "ghost"}
//               className="flex-1"
//               onClick={() => setUploadMethod("file")}
//             >
//               <Upload className="h-4 w-4 mr-2" />
//               Upload File
//             </Button>
//             <Button
//               variant={uploadMethod === "url" ? "default" : "ghost"}
//               className="flex-1"
//               onClick={() => setUploadMethod("url")}
//             >
//               <LinkIcon className="h-4 w-4 mr-2" />
//               From URL
//             </Button>
//           </div>

//           {uploadMethod === "file" ? (
//             <Card className="border-2 border-dashed border-border">
//               <CardContent className="p-8 text-center">
//                 <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <Music className="h-8 w-8 text-primary" />
//                 </div>
//                 <h3 className="font-semibold text-foreground mb-2">Drop your audio file here</h3>
//                 <p className="text-muted-foreground mb-4">Supports MP3, WAV, M4A files</p>
//                 <Button onClick={handleAnalyze}>Choose File</Button>
//               </CardContent>
//             </Card>
//           ) : (
//             <div className="space-y-4">
//               <Input placeholder="Paste YouTube or Spotify URL here..." className="h-12" />
//               <Button onClick={handleAnalyze} className="w-full">
//                 Analyze Song
//               </Button>
//             </div>
//           )}
//         </div>
//       ) : (
//         /* Analysis Results */
//         <div className="px-6 space-y-6">
//           {/* Song Info */}
//           <Card>
//             <CardHeader className="pb-3">
//               <CardTitle className="text-lg">Sample Song - Demo Artist</CardTitle>
//               <p className="text-muted-foreground">Analysis complete</p>
//             </CardHeader>
//           </Card>

//           {/* Chord Progression */}
//           <Card>
//             <CardHeader className="pb-3">
//               <CardTitle className="text-lg">Chord Progression</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="grid grid-cols-3 gap-2">
//                 {dummyChords.map((chord, index) => (
//                   <div
//                     key={index}
//                     className="bg-primary/10 text-primary font-semibold py-3 px-4 rounded-lg text-center"
//                   >
//                     {chord}
//                   </div>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>

//           {/* Strumming Pattern */}
//           <Card>
//             <CardHeader className="pb-3">
//               <CardTitle className="text-lg">Strumming Pattern</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="flex items-center justify-center space-x-2 text-2xl">
//                 <span>↓</span>
//                 <span>↓</span>
//                 <span>↑</span>
//                 <span>↓</span>
//                 <span>↑</span>
//                 <span>↓</span>
//                 <span>↑</span>
//               </div>
//               <p className="text-center text-muted-foreground mt-2">Down-Down-Up-Down-Up-Down-Up</p>
//             </CardContent>
//           </Card>

//           {/* Lyrics with Chords */}
//           <Card>
//             <CardHeader className="pb-3 flex flex-row items-center justify-between">
//               <CardTitle className="text-lg">Lyrics & Chords</CardTitle>
//               <Button size="sm" variant="outline" onClick={() => setIsPlaying(!isPlaying)}>
//                 {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
//               </Button>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-4">
//                 {dummyLyrics.map((line, index) => (
//                   <div key={index} className="border-l-2 border-primary/20 pl-4">
//                     <div className="flex items-center space-x-2 mb-1">
//                       <span className="text-xs text-muted-foreground font-mono">{line.time}</span>
//                       <span className="bg-primary/10 text-primary px-2 py-1 rounded text-sm font-semibold">
//                         {line.chord}
//                       </span>
//                     </div>
//                     <p className="text-foreground">{line.lyric}</p>
//                   </div>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       )}

//       <BottomNav />
//     </div>
//   )
// }
