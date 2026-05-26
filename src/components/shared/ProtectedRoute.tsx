import { Navigate } from 'react-router-dom'
import { getAccessToken } from '../../lib/axios'

interface Props {
    children: React.ReactNode
}

export default function ProtectedRoute({ children }: Props) {
    const token = getAccessToken()
    if (!token) return <Navigate to="/login" replace />
    return <>{children}</>
}