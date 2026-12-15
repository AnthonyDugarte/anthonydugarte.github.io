import type { IconDefinition } from '@fortawesome/free-regular-svg-icons'

export default function Icon({
  icon,
  className,
}: {
  icon: IconDefinition
  className?: string
}) {
  const [width, height, , , pathData] = icon.icon

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      aria-hidden="true"
    >
      <path fill="currentColor" d={[pathData].flat().join(' ')} />
    </svg>
  )
}
