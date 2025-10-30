import React from 'react'

interface VisuallyHiddenProps {
  children: React.ReactNode
  as?: keyof JSX.IntrinsicElements
  className?: string
}

// A small accessibility utility component that hides content visually but keeps it available to screen readers.
// Uses the .visually-hidden class defined in src/index.css which applies Tailwind's sr-only utility.
// Default element is a <span>, but you can change it via `as` prop (e.g. 'div', 'label').
export default function VisuallyHidden({ children, as: Component = 'span', className = '' }: VisuallyHiddenProps) {
  return (
    // eslint-disable-next-line react/jsx-no-useless-fragment
    <Component className={`visually-hidden ${className}`}>
      {children}
    </Component>
  )
}
