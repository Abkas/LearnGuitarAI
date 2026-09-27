import { ArrowLeft, Music } from 'lucide-react'
import { Link, Routes as RouterRoutes, Route } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import Bottomnav from '../components/Bottomnav'
import Analyzer from '../pages/Analyzer'
import Practise from '../pages/Practise'
import Progress from '../pages/Progress'
import Login from '../pages/Login'
import Signup from '../pages/Signup'
import Account from '../pages/Account'

function FeaturePage({ icon: Icon, title, description }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 px-6 pb-24">
            <header className="mx-auto flex max-w-md items-center gap-3 pb-8 pt-10">
                <Link to="/" aria-label="Back to home" className="rounded-full border border-border bg-card p-2 text-muted-foreground hover:text-foreground">
                    <ArrowLeft className="h-5 w-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-foreground">{title}</h1>
                    <p className="mt-1 text-sm text-muted-foreground">{description}</p>
                </div>
            </header>
            <main className="mx-auto max-w-md">
                <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-soft">
                    <Icon className="mx-auto mb-4 h-12 w-12 text-primary" />
                    <p className="text-muted-foreground">This feature is ready for your next guitar session.</p>
                </div>
            </main>
            <Bottomnav />
        </div>
    )
}

const AppRoutes = () => {
  return (
        <RouterRoutes>
            <Route path="/" element={<HomePage />} />
            <Route path="/analyzer" element={<Analyzer />} />
            <Route path="/practice" element={<Practise />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/account" element={<Account />} />
            <Route path="*" element={<HomePage />} />
        </RouterRoutes>
    )
}

export default AppRoutes