import { HTMLAttributes } from 'react'

interface SplineSceneProps extends HTMLAttributes<HTMLDivElement> {
  scene: string
}

export function SplineScene({ scene, className, ...props }: SplineSceneProps) {
  return (
    <div
      className={className}
      {...props}
    >
      <iframe
        src={scene}
        frameBorder="0"
        width="100%"
        height="100%"
        style={{ border: 'none' }}
        allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; picture-in-picture"
        title="Spline scene"
      />
    </div>
  )
}
