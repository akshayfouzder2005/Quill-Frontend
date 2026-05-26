import { forwardRef } from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, className = '', ...props }, ref) => {
        return (
            <div className="flex flex-col gap-[6px]">
                {label && (
                    <label className="font-sans text-[11px] font-medium text-text-tertiary uppercase tracking-wider">
                        {label}
                    </label>
                )}
                <input
                    ref={ref}
                    className={`
            w-full px-[12px] py-[10px] rounded-lg
            bg-bg-2 border text-[13px] font-sans text-text-primary
            placeholder:text-text-tertiary outline-none
            transition-all duration-150
            ${error
                        ? 'border-danger'
                        : 'border-border-default focus:border-[rgba(200,169,110,0.4)]'
                    }
            ${className}
          `}
                    style={
                        !error
                            ? undefined
                            : { boxShadow: '0 0 0 3px rgba(224,112,112,0.10)' }
                    }
                    {...props}
                />
                {error && (
                    <span className="font-sans text-[11px] text-danger">{error}</span>
                )}
            </div>
        )
    }
)

Input.displayName = 'Input'
export default Input