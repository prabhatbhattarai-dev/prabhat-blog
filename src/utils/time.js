export function parseDate(input) {
  if (!input) return null
  const date = new Date(input)
  return Number.isNaN(date.getTime()) ? null : date
}

export function formatRelativeTime(input, now = Date.now()) {
  const date = parseDate(input)
  if (!date) return ''

  const diffMs = now - date.getTime()
  const future = diffMs < 0
  const absMs = Math.abs(diffMs)
  const seconds = Math.floor(absMs / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  const weeks = Math.floor(days / 7)
  const months = Math.floor(days / 30)
  const years = Math.floor(days / 365)
  let value
  let unit

  if (seconds < 10) return future ? 'in a few seconds' : 'just now'
  if (seconds < 60) {
    value = seconds
    unit = 'second'
  } else if (minutes < 60) {
    value = minutes
    unit = 'minute'
  } else if (hours < 24) {
    value = hours
    unit = 'hour'
  } else if (days < 7) {
    value = days
    unit = 'day'
  } else if (weeks < 5) {
    value = weeks
    unit = 'week'
  } else if (months < 12) {
    value = months
    unit = 'month'
  } else {
    value = years
    unit = 'year'
  }

  const duration = `${value} ${unit}${value === 1 ? '' : 's'}`
  return future ? `in ${duration}` : `posted ${duration} ago`
}

export function formatExactDate(input) {
  const date = parseDate(input)
  if (!date) return ''
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export function formatExactDateTime(input) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(input || '')) {
    return formatExactDate(input)
  }
  const date = parseDate(input)
  if (!date) return ''
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
