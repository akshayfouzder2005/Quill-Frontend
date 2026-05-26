import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../api/auth'
import { useAuthStore } from '../store/authStore'
import Logo from '../components/shared/Logo'
import Input from '../components/shared/Input'
import Button from '../components/shared/Button'

export default function RegisterPage() {
    const navigate = useNavigate()
    const setAuthenticated = useAuthStore((s) => s.setAuthenticated)

    const [email, setEmail]       = useState('')
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [errors, setErrors]     = useState<Record<string, string>>({})
    const [loading, setLoading]   = useState(false)

    function validate(): boolean {
        const e: Record<string, string> = {}
        if (!email) e.email = 'Email is required'
        if (!username) e.username = 'Username is required'
        else if (username.length < 3) e.username = 'At least 3 characters'
        if (!password) e.password = 'Password is required'
        else if (password.length < 8) e.password = 'At least 8 characters'
        setErrors(e)
        return Object.keys(e).length === 0
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (!validate()) return
        setLoading(true)

        try {
            await register(email, username, password)
            setAuthenticated(true)
            navigate('/dashboard')
        } catch (err: any) {
            const msg = err.response?.data?.detail
            setErrors({ general: msg || 'Registration failed. Try again.' })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-bg-base flex items-center justify-center px-4">

            <div
                className="fixed inset-0 pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.025) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                }}
            />

            <div className="relative w-full max-w-[400px] bg-bg-1 border border-border-subtle rounded-2xl p-[36px] animate-fade-in">

                <div className="flex justify-center mb-[32px]">
                    <Logo size="lg" />
                </div>

                <h1 className="font-serif text-[24px] text-text-primary text-center mb-[4px]"
                    style={{ letterSpacing: '-0.01em' }}>
                    Create your account
                </h1>
                <p className="font-sans text-[13px] text-text-tertiary text-center mb-[28px]">
                    Start writing together
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-[14px]">
                    <Input
                        label="Email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        error={errors.email}
                        autoFocus
                    />
                    <Input
                        label="Username"
                        type="text"
                        placeholder="akshay20"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        error={errors.username}
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="Min. 8 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        error={errors.password}
                    />

                    {errors.general && (
                        <div className="flex items-center gap-2 px-[12px] py-[10px] bg-danger/[0.08] border border-danger/25 rounded-lg">
                            <span className="text-danger text-[12px] font-sans">{errors.general}</span>
                        </div>
                    )}

                    <Button
                        type="submit"
                        variant="primary"
                        fullWidth
                        loading={loading}
                        className="mt-[6px] py-[12px] text-[14px]"
                    >
                        Create account →
                    </Button>
                </form>

                <div className="flex items-center gap-3 my-[24px]">
                    <div className="flex-1 h-px bg-border-subtle" />
                    <span className="font-tech text-[10px] text-text-tertiary">OR</span>
                    <div className="flex-1 h-px bg-border-subtle" />
                </div>

                <p className="font-sans text-[13px] text-text-tertiary text-center">
                    Already have an account?{' '}
                    <Link
                        to="/login"
                        className="text-gold hover:text-gold-light transition-colors duration-150"
                    >
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    )
}