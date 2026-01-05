import { useEffect, useRef, useState } from 'react'
import { useYouTubeConfigState } from '../hooks/store'
import './Render.css'

// Utility to extract video ID from various YouTube URL formats
function extractVideoId(url: string): string | null {
  if (!url) return null
  
  // Standard watch URL: youtube.com/watch?v=VIDEO_ID
  const watchMatch = url.match(/[?&]v=([^&#]+)/)
  if (watchMatch) return watchMatch[1]
  
  // Short URL: youtu.be/VIDEO_ID
  const shortMatch = url.match(/youtu\.be\/([^?&#]+)/)
  if (shortMatch) return shortMatch[1]
  
  // Live URL: youtube.com/live/VIDEO_ID
  const liveMatch = url.match(/\/live\/([^?&#]+)/)
  if (liveMatch) return liveMatch[1]
  
  return null
}

// Extract playlist ID
function extractPlaylistId(url: string): string | null {
  if (!url) return null
  const match = url.match(/[?&]list=([^&#]+)/)
  return match ? match[1] : null
}

// Extract channel ID or username
function extractChannelId(url: string): string | null {
  if (!url) return null
  
  // @username format
  const usernameMatch = url.match(/@([^/?&#]+)/)
  if (usernameMatch) return usernameMatch[1]
  
  // /channel/ID format
  const channelMatch = url.match(/\/channel\/([^/?&#]+)/)
  if (channelMatch) return channelMatch[1]
  
  return null
}

// Detect URL type
function detectURLType(url: string): 'video' | 'playlist' | 'channel' | 'live' | 'unknown' {
  if (!url) return 'unknown'
  if (url.includes('/live/')) return 'live'
  if (url.includes('/playlist?list=') || url.includes('&list=')) return 'playlist'
  if (url.includes('/@') || url.includes('/channel/')) return 'channel'
  if (url.includes('/watch?v=') || url.includes('youtu.be/')) return 'video'
  return 'unknown'
}

export function Render() {
  const [isLoading, config] = useYouTubeConfigState()
  const [playerReady, setPlayerReady] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const playerRef = useRef<any>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  const urlType = detectURLType(config.url)
  const isLive = urlType === 'live'

  // Build embed URL
  const buildEmbedUrl = (): string | null => {
    if (!config.url) return null

    const videoId = extractVideoId(config.url)
    const playlistId = extractPlaylistId(config.url)
    const channelId = extractChannelId(config.url)

    let embedUrl = 'https://www.youtube.com/embed/'
    const params = new URLSearchParams()

    if (urlType === 'playlist' && playlistId) {
      embedUrl += `videoseries`
      params.append('list', playlistId)
    } else if (urlType === 'channel' && channelId) {
      // For channels, we can't directly embed - show error
      return null
    } else if (videoId) {
      embedUrl += videoId
      if (playlistId) {
        params.append('list', playlistId)
      }
    } else {
      return null
    }

    // Add parameters
    params.append('autoplay', config.autoplay ? '1' : '0')
    params.append('mute', config.mute ? '1' : '0')
    params.append('controls', config.controls ? '1' : '0')
    params.append('loop', config.loop ? '1' : '0')
    params.append('cc_load_policy', config.closedCaptions ? '1' : '0')
    params.append('rel', '0') // Don't show related videos
    params.append('modestbranding', '1')
    params.append('iv_load_policy', '3') // Disable annotations
    params.append('enablejsapi', '1') // Enable JS API for playlist advancement

    if (config.startTime && urlType === 'video') {
      params.append('start', config.startTime.toString())
    }
    if (config.endTime && urlType === 'video') {
      params.append('end', config.endTime.toString())
    }

    if (config.loop && videoId) {
      params.append('playlist', videoId) // Required for loop to work
    }

    return `${embedUrl}?${params.toString()}`
  }

  const embedUrl = buildEmbedUrl()

  useEffect(() => {
    if (embedUrl) {
      setError(null)
      // Simulate loading
      const timer = setTimeout(() => setPlayerReady(true), 500)
      return () => clearTimeout(timer)
    } else if (config.url) {
      if (urlType === 'channel') {
        setError('Channel embedding is not supported. Please use a specific video, playlist, or live stream URL.')
      } else {
        setError('Invalid YouTube URL')
      }
    }
  }, [embedUrl, config.url, urlType])

  // Empty state
  if (!config.url) {
    return (
      <div className="render">
        <div className="render__message">
          <div className="render__message-icon">▶️</div>
          <div className="render__message-text">
            Enter a YouTube URL in settings to get started
          </div>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="render">
        <div className="render__message render__message--error">
          <div className="render__message-icon">⚠️</div>
          <div className="render__message-text">{error}</div>
        </div>
      </div>
    )
  }

  // Loading state
  if (!playerReady) {
    return (
      <div className="render">
        <div className="render__spinner">
          <div className="render__spinner-circle"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="render">
      {isLive && (
        <div className="render__live-badge">
          <span className="render__live-badge-dot"></span>
          LIVE
        </div>
      )}
      <iframe
        ref={iframeRef}
        className="render__youtube-iframe"
        src={embedUrl!}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        title="YouTube Video Player"
      />
    </div>
  )
}
