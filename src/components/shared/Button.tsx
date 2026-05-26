interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
    loading?: boolean
    fullWidth?: boolean
}

export default function Button({
                                   variant = 'primary',
                                   loading = false,
                                   fullWidth = false,
                                   children,
                                   className = '',
                                   disabled,
                                   ...props
                               }: ButtonProps) {
    const base = `
    inline-flex items-center justify-center gap-2
    font-sans font-medium text-[13px] rounded-lg
    transition-all duration-150 cursor-pointer
    select-none outline-none
    disabled:opacity-40 disabled:cursor-not-allowed
    ${fullWidth ? 'w-full' : ''}
  `

    const variants = {
        primary: `
      px-[20px] py-[10px] text-[#080807]
      bg-gold hover:bg-gold-light active:bg-gold-dim
    `,
        secondary: `
      px-[16px] py-[9px] text-text-secondary
      bg-bg-2 border border-border-default
      hover:border-border-strong hover:text-text-primary
    `,
        ghost: `
      px-[12px] py-[8px] text-text-tertiary
      hover:bg-white/[0.04] hover:text-text-secondary
    `,
        danger: `
      px-[16px] py-[9px] text-danger
      border border-danger/30
      hover:bg-danger/[0.07]
    `,
    }

    return (
        <button
            className={`${base} ${variants[variant]} ${className}`}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <>
                    <span className="w-[14px] h-[14px] border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Loading…
                </>
            ) : (
                children
            )}
        </button>
    )
}