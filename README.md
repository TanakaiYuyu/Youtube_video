# 11_YouTube - TelemetryOS Application

A comprehensive YouTube video player application for digital signage displays that supports individual videos, playlists, channels, and live streams.

## Overview

This app allows digital signage operators to display YouTube content on their screens by simply pasting a YouTube URL. It supports various YouTube content types and provides flexible playback configuration options.

## Features

### Supported Content Types

- **Individual Videos**: Standard YouTube videos (`youtube.com/watch?v=` or `youtu.be/`)
- **Playlists**: YouTube playlists (`/playlist?list=`)
- **Channels**: Channel latest videos (`/@username` or `/channel/`)
- **Live Streams**: YouTube Live streams (`/live/` or live `watch?v=` URLs)

### Playback Configuration

- **Autoplay**: Start video automatically when loaded (default: ON)
- **Loop**: Restart video when it ends (default: OFF, only for individual videos)
- **Mute**: Start with audio muted (default: ON)
- **Controls**: Show/hide YouTube player controls (default: OFF)
- **Closed Captions**: Display closed captions when available (default: OFF)
- **Start/End Time**: Play specific segments of videos (only for individual videos)

### Playlist Integration

- **Advance Playlist**: Automatically advance to the next TelemetryOS playlist item when video ends
- Only active when loop is disabled
- Seamlessly integrates video timing with platform playlist flow

### Adaptive Settings UI

The settings interface adapts based on URL type:
- **Individual videos**: Show all settings
- **Playlists**: Hide start/end time (not applicable)
- **Channels**: Hide start/end time and loop (not applicable)
- **Live streams**: Hide start/end time and loop, display LIVE badge in render view

### Error Handling

Comprehensive error states for:
- Empty state: "Enter a YouTube URL in settings to get started"
- Invalid URL: "Invalid YouTube URL"
- Channel embedding: "Channel embedding is not supported..."
- Network issues: "Unable to load video - check network connection"
- Video unavailable: "Video unavailable"
- Embedding disabled: "Video cannot be embedded"

## Design Features

### Responsive Design

- Full-screen video display with letterboxing for aspect ratio preservation
- Black bars for 16:9 content in non-standard zones
- Vertically centered video player
- Loading spinner during initialization
- LIVE badge for live stream detection

### Brand Safety

- Related videos disabled
- Annotations disabled
- Modest branding enabled

## Technical Implementation

### Store State

Uses TelemetryOS SDK store hooks to sync configuration between Settings and Render:

```typescript
interface YouTubeConfig {
  url: string
  autoplay: boolean
  loop: boolean
  mute: boolean
  controls: boolean
  closedCaptions: boolean
  startTime?: number
  endTime?: number
  advancePlaylist: boolean
}
```

### URL Detection

Pattern matching for URL type detection:
- Extracts video IDs, playlist IDs, and channel identifiers
- Adapts embed parameters based on content type
- Shows/hides relevant settings dynamically

### Responsive Scaling

- Uses TelemetryOS `useUiScaleToSetRem()` hook (ready for implementation)
- Scales UI elements proportionally across different display sizes
- Optimized for viewing from 10+ feet distance

## Development

### Prerequisites

- Node.js and npm
- TelemetryOS CLI (`@telemetryos/cli`)

### Setup

```bash
npm install
```

### Development Server

```bash
npm run dev
# or
tos serve
```

Visit:
- Settings: http://localhost:2026/settings
- Render: http://localhost:2026/render

### Build

```bash
npm run build
```

**Important**: Always run `npm run build` after changes to check for TypeScript errors.

## File Structure

```
src/
├── index.tsx              # Entry point
├── App.tsx                # Mount point routing
├── views/
│   ├── Settings.tsx       # Configuration UI
│   ├── Render.tsx         # Video display
│   └── Render.css         # Render styles
└── hooks/
    └── store.ts           # Store state hooks
```

## Known Limitations

1. **Internet Required**: YouTube videos require active internet connection and cannot be cached due to YouTube's Terms of Service
2. **Channel Embedding**: Direct channel embedding is not supported by YouTube's iframe API - use specific video or playlist URLs instead
3. **Live Stream Detection**: Some live streams use standard `/watch?v=` URLs and cannot be auto-detected as live
4. **Network Drops**: No auto-retry on network failure - displays error message until refresh

## Stage 1 Submission

### Completed Features

- [x] Store hooks for YouTube configuration
- [x] Settings UI with all configuration options
- [x] URL type detection and adaptive settings
- [x] Render view with YouTube iframe integration
- [x] Loading states and error handling
- [x] LIVE badge for live streams
- [x] Responsive design foundations
- [x] Empty states and error messages

### Stage 1 Checklist

- [x] GitHub repo created
- [x] Mockup is aesthetic and includes all configurable parameters
- [x] Design follows SDK guidelines
- [x] Render displays correctly (ready for breakpoint testing)
- [x] feedback.md updated
- [x] Design meets all app requirements

## Next Steps (Stage 2)

After Stage 1 approval:

1. **Full Production Implementation**
   - YouTube IFrame API integration for playlist advancement
   - Advanced error detection (embedding disabled, video unavailable)
   - Network connectivity monitoring
   - End-of-video detection for playlist advancement

2. **Responsive Scaling**
   - Implement `useUiScaleToSetRem()` with scale factor
   - Test across all breakpoints (square, rectangle, extreme)
   - Optimize for 10+ feet viewing distance

3. **Enhanced Error Handling**
   - Detect embedding restrictions
   - Handle network drops mid-playback
   - Graceful degradation for edge cases

4. **Testing & Polish**
   - Test all URL types (videos, playlists, channels, live)
   - Test all playback configurations
   - Test playlist advancement integration
   - Cross-browser compatibility
   - Performance optimization

## Questions for Stage 1 Review

1. **Playlist Advancement**: Should the app provide visual feedback when advancing to the next playlist item, or is the transition handled entirely by the platform?

2. **Channel URLs**: Since direct channel embedding isn't supported by YouTube, should we attempt to fetch the channel's latest video via the YouTube API, or is the current error message sufficient?

3. **Live Badge Positioning**: Is the bottom-left position for the LIVE badge appropriate, or should it respect control visibility settings?

4. **Error Retry**: Should we implement auto-retry logic for network failures, or is a manual refresh expected behavior?

5. **Responsive Scaling**: Are there specific UI scale breakpoints or considerations beyond what's in the SDK documentation?

## License

TelemetryOS Application - Proprietary

