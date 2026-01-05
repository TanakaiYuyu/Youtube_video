import { createUseInstanceStoreState } from '@telemetryos/sdk/react'

export interface YouTubeConfig {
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

export const defaultYouTubeConfig: YouTubeConfig = {
  url: '',
  autoplay: true,
  mute: true,
  controls: false,
  loop: false,
  closedCaptions: false,
  startTime: undefined,
  endTime: undefined,
  advancePlaylist: false,
}

export const useYouTubeConfigState = createUseInstanceStoreState<YouTubeConfig>(
  'youtube-config',
  defaultYouTubeConfig
)
