import React from 'react'
import { useLoaderData } from 'react-router-dom'
import { formatDistanceToNow } from 'date-fns'

interface Event {
  id: string
  title: string
  description: string
  startTime: number
  endTime: number | null
  status: number
  entityType: string
  entityMetadata: any
  creator: {
    id: string
    username: string
    discriminator: string
  }
}

export default function CommunityCalls() {
  const events = useLoaderData() as Event[]
  
  // Filter for upcoming events
  const upcomingEvents = events
    .filter(event => event.status === 1) // 1 = scheduled
    .sort((a, b) => a.startTime - b.startTime)
  
  return (
    <div className="community-calls">
      <h1>Community Calls & Events</h1>
      
      {upcomingEvents.length > 0 ? (
        <div className="event-list">
          {upcomingEvents.map(event => (
            <div key={event.id} className="event-card">
              <h2>{event.title}</h2>
              <p>{event.description}</p>
              <div className="event-meta">
                <span>
                  {formatDistanceToNow(new Date(event.startTime), { addSuffix: true })}
                </span>
                {event.endTime && (
                  <span>
                    until {formatDistanceToNow(new Date(event.endTime), { addSuffix: true })}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No events scheduled right now. Check back later or join our Discord server to see what's happening!</p>
          <p>Questions? Just drop them in the #general channel on Discord - we're always happy to help.</p>
        </div>
      )}
    </div>
  )
}