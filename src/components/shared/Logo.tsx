interface LogoProps {
    size?: 'sm' | 'md' | 'lg'
}

const sizes = {
    sm: 'text-[18px]',
    md: 'text-[22px]',
    lg: 'text-[36px]',
}

export default function Logo({ size = 'md' }: LogoProps) {
    return (
        <div className="flex flex-col items-center gap-0">
        <span
            className={`font-serif text-text-primary tracking-tight ${sizes[size]}`}
    style={{ letterSpacing: '-0.02em' }}
>
    Quill
    </span>
    <div
    className="bg-gold opacity-60"
    style={{ height: '1px', width: '28px', marginTop: '2px' }}
    />
    </div>
)
}