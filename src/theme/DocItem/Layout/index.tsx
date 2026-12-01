import React, {type ReactNode} from 'react';
import Layout from '@theme-original/DocItem/Layout';
import type LayoutType from '@theme/DocItem/Layout';
import type {WrapperProps} from '@docusaurus/types';
import MarkdownToggle from './MarkdownToggle';
import EndBar from './EndBar';

type Props = WrapperProps<typeof LayoutType>;

export default function LayoutWrapper(props: Props): ReactNode {
  return (
    <MarkdownToggle>
      <Layout {...props} />
      <EndBar />
    </MarkdownToggle>
  );
}
import { useLoaderData } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { fetchDiscordEvents } from '../components/CommunityCalls'

export default function Layout({ children }) {
  const [events, setEvents] = useState([])
  
  useEffect(() => {
    async function loadEvents() {
      try {
        const data = await fetchDiscordEvents()
        setEvents(data)
      } catch (error) {
        console.error('Failed to load events:', error)
      }
    }
    
    loadEvents()
  }, [])
  
  return (
    <div>
      {children}
      <div className="community-calls-sidebar">
        <h3>Upcoming Events</h3>
        {events.length > 0 ? (
          <ul>
            {events.map(event => (
              <li key={event.id}>
                <strong>{event.title}</strong>
                <span>{new Date(event.startTime).toLocaleString()}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>No events scheduled</p>
        )}
      </div>
    </div>
  )
}
