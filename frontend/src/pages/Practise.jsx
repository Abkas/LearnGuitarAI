
// import { useState } from "react"
// import { Camera, Play, Pause, RotateCcw } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { BottomNav } from "@/components/bottom-nav"

// export default function PracticePage() {
//   const [isRecording, setIsRecording] = useState(false)
//   const [currentChord, setCurrentChord] = useState("Am")
//   const [accuracy, setAccuracy] = useState(78)
//   const [isCorrect, setIsCorrect] = useState(true)

//   return (
//     <div className="min-h-scareen bg-background pb-20">
//       {/* Header */}
//       <div className="px-6 pt-12 pb-6">
//         <h1 className="text-2xl font-bold text-foreground font-[family-name:var(--font-playfair)]">Practice Mode</h1>
//         <p className="text-muted-foreground mt-1">Real-time guitar chord detection</p>
//       </div>

//       <div className="px-6 space-y-6">
//         {/* Camera Preview */}
//         <Card>
//           <CardHeader className="pb-3">
//             <CardTitle className="text-lg flex items-center">
//               <Camera className="h-5 w-5 mr-2" />
//               Camera View
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="aspect-video bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
//               <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20" />
//               <div className="relative z-10 text-center">
//                 <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
//                 <p className="text-muted-foreground">{isRecording ? "Recording your guitar..." : "Camera ready"}</p>
//               </div>
//               {isRecording && (
//                 <div className="absolute top-4 right-4 w-3 h-3 bg-destructive rounded-full animate-pulse" />
//               )}
//             </div>
//             <div className="flex justify-center mt-4">
//               <Button
//                 onClick={() => setIsRecording(!isRecording)}
//                 variant={isRecording ? "destructive" : "default"}
//                 size="lg"
//               >
//                 {isRecording ? (
//                   <>
//                     <Pause className="h-4 w-4 mr-2" />
//                     Stop Practice
//                   </>
//                 ) : (
//                   <>
//                     <Play className="h-4 w-4 mr-2" />
//                     Start Practice
//                   </>
//                 )}
//               </Button>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Practice Song */}
//         <Card>
//           <CardHeader className="pb-3">
//             <CardTitle className="text-lg">Practice Song</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="flex items-center justify-between mb-4">
//               <div>
//                 <h3 className="font-semibold">Yesterday - The Beatles</h3>
//                 <p className="text-sm text-muted-foreground">Beginner Level</p>
//               </div>
//               <Button variant="outline" size="sm">
//                 <RotateCcw className="h-4 w-4 mr-2" />
//                 Restart
//               </Button>
//             </div>

//             {/* Chord Sequence */}
//             <div className="space-y-2">
//               <p className="text-sm text-muted-foreground">Next chords:</p>
//               <div className="flex space-x-2">
//                 {["Am", "F", "C", "G"].map((chord, index) => (
//                   <div
//                     key={index}
//                     className={`px-3 py-2 rounded-lg font-semibold ${
//                       index === 0 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
//                     }`}
//                   >
//                     {chord}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       <BottomNav />
//     </div>
//   )
// }
import { useState } from "react"
import { Camera, Pause, Play, RotateCcw } from "lucide-react"
import { Card, CardContent } from "../components/ui/card"
import Bottomnav from "../components/Bottomnav"

export default function Practise() {
	const [isRecording, setIsRecording] = useState(false)

	return (
		<div className="min-h-screen bg-background pb-24">
			<div className="mx-auto max-w-2xl space-y-6 px-6 pt-12 sm:pt-16">
				<header className="border-l-4 border-accent pl-4">
					<p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">Live coaching</p>
					<h1 className="text-3xl font-bold tracking-tight text-foreground">Practice Mode</h1>
					<p className="mt-1 text-muted-foreground">Real-time guitar chord detection</p>
				</header>
				<Card className="rounded-2xl border border-border bg-card shadow-soft">
					<CardContent className="p-6">
						<h2 className="mb-4 flex items-center text-lg font-semibold text-foreground"><Camera className="mr-2 h-5 w-5" />Camera View</h2>
						<div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-lg bg-muted">
							<div className="text-center"><Camera className="mx-auto mb-2 h-12 w-12 text-muted-foreground" /><p className="text-muted-foreground">{isRecording ? "Recording your guitar..." : "Camera ready"}</p></div>
							{isRecording && <div className="absolute right-4 top-4 h-3 w-3 animate-pulse rounded-full bg-destructive" />}
						</div>
						<button type="button" onClick={() => setIsRecording(!isRecording)} className="mx-auto mt-4 flex items-center rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90">
							{isRecording ? <><Pause className="mr-2 h-4 w-4" />Stop Practice</> : <><Play className="mr-2 h-4 w-4" />Start Practice</>}
						</button>
					</CardContent>
				</Card>
				<Card className="rounded-2xl border border-border bg-card shadow-soft">
					<CardContent className="p-6">
						<h2 className="mb-4 text-lg font-semibold text-foreground">Practice Song</h2>
						<div className="mb-5 flex items-center justify-between"><div><h3 className="font-semibold text-foreground">Yesterday - The Beatles</h3><p className="text-sm text-muted-foreground">Beginner Level</p></div><button type="button" className="flex items-center rounded-md border border-border px-3 py-2 text-sm text-foreground"><RotateCcw className="mr-2 h-4 w-4" />Restart</button></div>
						<p className="mb-2 text-sm text-muted-foreground">Next chords:</p>
						<div className="flex gap-2">{["Am", "F", "C", "G"].map((chord, index) => <div key={chord} className={`rounded-lg px-3 py-2 font-semibold ${index === 0 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{chord}</div>)}</div>
					</CardContent>
				</Card>
			</div>
			<Bottomnav />
		</div>
	)
}
