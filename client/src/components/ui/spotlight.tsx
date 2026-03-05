import { HTMLAttributes } from 'react'

interface SpotlightProps extends HTMLAttributes<HTMLDivElement> {
  fill?: string
}

export function Spotlight({ className, fill = 'white', ...props }: SpotlightProps) {
  return (
    <div
      className={className}
      {...props}
      style={{
        position: 'absolute',
        background: `radial-gradient(600px at 50% 0%, ${fill}15, transparent 80%)`,
        pointerEvents: 'none',
        width: '100%',
        height: '100%',
        ...props.style,
      }}
    />
  )
}
