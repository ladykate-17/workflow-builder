import type { ButtonHTMLAttributes, ReactNode } from 'react'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
}

export function Button({ children, onClick, ...rest }: ButtonProps) {
  return (
    <button type="button" onClick={onClick} {...rest}>
      {children}
    </button>
  )
}
