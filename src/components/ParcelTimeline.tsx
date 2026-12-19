import { format } from 'date-fns'

interface TimelineEvent {
  id: string
  type: 'received' | 'paid' | 'collected' | 'transferred'
  title: string
  description: string
  timestamp: number
  actor?: string
  location?: string
}

interface ParcelTimelineProps {
  events: TimelineEvent[]
}

export default function ParcelTimeline({ events }: ParcelTimelineProps) {
  const getIcon = (type: TimelineEvent['type']) => {
    switch (type) {
      case 'received': return '📦'
      case 'paid': return '💳'
      case 'collected': return '✅'
      case 'transferred': return '🔄'
      default: return '📍'
    }
  }

  const getColor = (type: TimelineEvent['type']) => {
    switch (type) {
      case 'received': return 'bg-blue-500'
      case 'paid': return 'bg-green-500'
      case 'collected': return 'bg-emerald-500'
      case 'transferred': return 'bg-purple-500'
      default: return 'bg-gray-500'
    }
  }

  const sortedEvents = [...events].sort((a, b) => b.timestamp - a.timestamp)

  return (
    <div className="space-y-4">
      {sortedEvents.map((event, index) => (
        <div key={event.id} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full ${getColor(event.type)} flex items-center justify-center text-white`}>
              {getIcon(event.type)}
            </div>
            {index < sortedEvents.length - 1 && (
              <div className="w-0.5 h-full bg-gray-200 dark:bg-gray-700 mt-2" />
            )}
          </div>
          <div className="flex-1 pb-6">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">{event.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{event.description}</p>
                {event.actor && (
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    By {event.actor}
                  </p>
                )}
                {event.location && (
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    at {event.location}
                  </p>
                )}
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-500 whitespace-nowrap ml-4">
                {format(new Date(event.timestamp), 'MMM d, HH:mm')}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
