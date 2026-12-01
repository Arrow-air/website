import { REST, Routes } from 'discord.js'
import { promises as fs } from 'fs'
import { join } from 'path'

async function main() {
  const token = process.env.DISCORD_TOKEN
  if (!token) {
    throw new Error('Missing DISCORD_TOKEN environment variable')
  }

  const rest = new REST({ version: '10' }).setToken(token)
  
  try {
    // Get all scheduled events for the guild
    const events = await rest.get(Routes.guildScheduledEvents('GUILD_ID'), {
      query: {
        // Filter for upcoming events only
        // See: https://discord.com/developers/docs/resources/guild-scheduled-event#get-guild-scheduled-events
        // Replace GUILD_ID with actual guild ID
      }
    })

    // Transform events to our data format
    const formattedEvents = events.map(event => ({
      id: event.id,
      title: event.name,
      description: event.description || '',
      startTime: event.scheduledStartTimestamp,
      endTime: event.scheduledEndTimestamp || null,
      status: event.status,
      entityType: event.entityType,
      entityMetadata: event.entityMetadata,
      creator: {
        id: event.creator.id,
        username: event.creator.username,
        discriminator: event.creator.discriminator
      }
    }))

    // Write to JSON file
    await fs.writeFile(
      join(__dirname, '../../data/discord-events.json'),
      JSON.stringify(formattedEvents, null, 2)
    )
    
    console.log(`Synced ${events.length} events`)
  } catch (error) {
    console.error('Failed to sync Discord events:', error)
    process.exit(1)
  }
}

main()
import { REST, Routes } from 'discord.js'
import { promises as fs } from 'fs'
import { join } from 'path'

async function main() {
  const token = process.env.DISCORD_TOKEN
  if (!token) {
    throw new Error('Missing DISCORD_TOKEN environment variable')
  }

  const rest = new REST({ version: '10' }).setToken(token)
  
  try {
    // Get all scheduled events for the guild
    const events = await rest.get(Routes.guildScheduledEvents('GUILD_ID'), {
      query: {
        // Filter for upcoming events only
        // See: https://discord.com/developers/docs/resources/guild-scheduled-event#get-guild-scheduled-events
        // Replace GUILD_ID with actual guild ID
      }
    })

    // Transform events to our data format
    const formattedEvents = events.map(event => ({
      id: event.id,
      title: event.name,
      description: event.description || '',
      startTime: event.scheduledStartTimestamp,
      endTime: event.scheduledEndTimestamp || null,
      status: event.status,
      entityType: event.entityType,
      entityMetadata: event.entityMetadata,
      creator: {
        id: event.creator.id,
        username: event.creator.username,
        discriminator: event.creator.discriminator
      }
    }))

    // Write to JSON file
    await fs.writeFile(
      join(__dirname, '../../data/discord-events.json'),
      JSON.stringify(formattedEvents, null, 2)
    )
    
    console.log(`Synced ${events.length} events`)
  } catch (error) {
    console.error('Failed to sync Discord events:', error)
    process.exit(1)
  }
}

main()
