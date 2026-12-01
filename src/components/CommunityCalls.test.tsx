import React from 'react'
import { render, screen } from '@testing-library/react'
import { useLoaderData } from 'react-router-dom'
import CommunityCalls from '../CommunityCalls'

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useLoaderData: jest.fn()
}))

describe('CommunityCalls', () => {
  beforeEach(() => {
    useLoaderData.mockReturnValue([])
  })

  it('shows empty state when no events are available', () => {
    render(<CommunityCalls />)
    expect(screen.getByText(/No events scheduled/i)).toBeInTheDocument()
    expect(screen.getByText(/Check back later/i)).toBeInTheDocument()
  })

  it('shows events when available', () => {
    const mockEvents = [
      {
        id: '123',
        title: 'Test Event',
        description: 'A test event description',
        startTime: Date.now() + 3600000, // 1 hour from now
        endTime: Date.now() + 7200000, // 2 hours from now
        status: 1,
        entityType: 'EXTERNAL',
        entityMetadata: { location: 'Zoom' },
        creator: {
          id: 'user123',
          username: 'testuser',
          discriminator: '1234'
        }
      }
    ]
    
    useLoaderData.mockReturnValue(mockEvents)
    
    render(<CommunityCalls />)
    
    expect(screen.getByText(/Test Event/i)).toBeInTheDocument()
    expect(screen.getByText(/A test event description/i)).toBeInTheDocument()
    expect(screen.getByText(/in about 1 hour/i)).toBeInTheDocument()
  })
})