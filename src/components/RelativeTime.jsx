import { useEffect, useState } from 'react'
import { formatExactDateTime, formatRelativeTime } from '../utils/time.js'

export default function RelativeTime({ date, className = 'relative-time' }) {
  const [, setTick] = useState(0)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTick((tick) => tick + 1)
    }, 30000)
    return () => window.clearInterval(intervalId)
  }, [])

  if (!date || !formatRelativeTime(date)) return null

  return (
    <time
      className={className}
      dateTime={date}
      title={formatExactDateTime(date)}
    >
      {formatRelativeTime(date)}
    </time>
  )
}
