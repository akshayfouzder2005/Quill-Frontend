import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../api/auth'
import { useAuthStore } from '../store/authStore'
import Logo from '../components/shared/Logo'
import Input from '../components/shared/Input'
import Button from '../components/shared/Button'

export default function LoginPage() {
    const navigate = useNavigate()
    const setAuthenticated = useAuthStore((s) => s.setAuthenticated)

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            await login(email, password)
            setAuthenticated(true)
            navigate('/dashboard')
        } catch (err: any) {
            const msg = err.response?.data?.detail
            setError(msg || 'Invalid email or password')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-bg-base flex items-center justify-center px-4">

            {/* Background dot grid */}
            <div
                className="fixed inset-0 pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.025) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                }}
            />

            {/* Card */}
            <div
                className="relative w-full max-w-[400px] bg-bg-1 border border-border-subtle rounded-2xl p-[36px] animate-fade-in"
            >
                {/* Logo */}
                <div className="flex justify-center mb-[32px]">
                    <Logo size="lg"/>
                </div>

                {/* Heading */}
                <h1 className="font-serif text-[24px] text-text-primary text-center mb-[4px]"
                    style={{letterSpacing: '-0.01em'}}>
                    Welcome back
                </h1>
                <p className="font-sans text-[13px] text-text-tertiary text-center mb-[28px]">
                    Sign in to your workspace
                </p>

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-[14px]">
                    <Input
                        label="Email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoFocus
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {/* Error */}
                    {error && (
                        <div
                            className="flex items-center gap-2 px-[12px] py-[10px] bg-danger/[0.08] border border-danger/25 rounded-lg">
                            <span className="text-danger text-[12px] font-sans">{error}</span>
                        </div>
                    )}

                    <Button
                        type="submit"
                        variant="primary"
                        fullWidth
                        loading={loading}
                        className="mt-[6px] py-[12px] text-[14px]"
                    >
                        Sign in →
                    </Button>
                </form>

                {/* Divider */}
                <div className="flex items-center gap-3 my-[24px]">
                    <div className="flex-1 h-px bg-border-subtle"/>
                    <span className="font-tech text-[10px] text-text-tertiary">OR</span>
                    <div className="flex-1 h-px bg-border-subtle"/>
                </div>

                {/* Register link */}
                <p className="font-sans text-[13px] text-text-tertiary text-center">
                    Don't have an account?{' '}
                    <Link
                        to="/register"
                        className="text-gold hover:text-gold-light transition-colors duration-150"
                    >
                        Create one
                    </Link>
                </p>
            </div>
        </div>
    )
}