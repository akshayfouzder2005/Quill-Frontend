export interface User {
    id: string
    email: string
    username: string
    is_active: boolean
    created_at: string
}

export interface Document {
    id: string
    title: string
    owner_id: string
    is_public: boolean
    share_token: string | null
    version: number
    created_at: string
    updated_at: string
    content_text: string | null
    role: 'owner' | 'editor' | 'commenter' | 'viewer'
}

export interface Collaborator {
    user_id: string
    username: string
    email: string
    role: 'owner' | 'editor' | 'commenter' | 'viewer'
    invited_at: string
}

export interface DocumentVersion {
    id: string
    document_id: string
    version_number: number
    content_text: string | null
    saved_by_id: string
    created_at: string
}

export interface TokenResponse {
    access_token: string
    refresh_token: string
}

export interface ChatMessage {
    id: string
    role: 'user' | 'assistant'
    content: string
    sources?: ChunkSource[]
    streaming?: boolean
}

export interface ChunkSource {
    index: number
    excerpt: string
}