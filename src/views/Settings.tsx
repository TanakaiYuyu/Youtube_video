import {
  SettingsContainer,
  SettingsDivider,
  SettingsField,
  SettingsInputFrame,
  SettingsLabel,
} from '@telemetryos/sdk/react'
import { useYouTubeConfigState } from '../hooks/store'

// Custom toggle component since SettingsToggle is not exported from SDK
function SettingsToggle({ 
  checked, 
  onChange, 
  disabled 
}: { 
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean 
}) {
  return (
    <label style={{ 
      display: 'inline-flex', 
      alignItems: 'center', 
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1
    }}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        style={{
          width: '40px',
          height: '20px',
          cursor: disabled ? 'not-allowed' : 'pointer'
        }}
      />
    </label>
  )
}

// URL type detection
function detectURLType(url: string): 'video' | 'playlist' | 'channel' | 'live' | 'unknown' {
  if (!url) return 'unknown'
  
  // Live streams (/live/)
  if (url.includes('/live/')) return 'live'
  
  // Playlists (/playlist?list=)
  if (url.includes('/playlist?list=') || url.includes('&list=')) return 'playlist'
  
  // Channels (/@username or /channel/)
  if (url.includes('/@') || url.includes('/channel/')) return 'channel'
  
  // Individual videos (/watch?v= or youtu.be/)
  if (url.includes('/watch?v=') || url.includes('youtu.be/')) return 'video'
  
  return 'unknown'
}

export function Settings() {
  const [isLoading, config, setConfig] = useYouTubeConfigState()

  const urlType = detectURLType(config.url)
  
  // Hide certain settings based on URL type
  const showStartEndTime = urlType === 'video'
  const showLoop = urlType === 'video'

  const updateConfig = (updates: Partial<typeof config>) => {
    setConfig({ ...config, ...updates })
  }

  return (
    <SettingsContainer>
      <SettingsField>
        <SettingsLabel>YouTube URL</SettingsLabel>
        <SettingsInputFrame>
          <input
            type="text"
            placeholder="https://www.youtube.com/watch?v=..."
            value={config.url}
            onChange={(e) => updateConfig({ url: e.target.value })}
            disabled={isLoading}
          />
        </SettingsInputFrame>
        <div style={{ fontSize: '0.875rem', color: '#666', marginTop: '0.5rem' }}>
          Supports individual videos, playlists, channels, and live streams
        </div>
      </SettingsField>

      <SettingsDivider />

      <SettingsField>
        <SettingsLabel>Autoplay</SettingsLabel>
        <SettingsToggle
          checked={config.autoplay}
          onChange={(checked: boolean) => updateConfig({ autoplay: checked })}
          disabled={isLoading}
        />
      </SettingsField>

      {showLoop && (
        <SettingsField>
          <SettingsLabel>Loop</SettingsLabel>
          <SettingsToggle
            checked={config.loop}
            onChange={(checked: boolean) => updateConfig({ loop: checked })}
            disabled={isLoading}
          />
        </SettingsField>
      )}

      <SettingsField>
        <SettingsLabel>Mute</SettingsLabel>
        <SettingsToggle
          checked={config.mute}
          onChange={(checked: boolean) => updateConfig({ mute: checked })}
          disabled={isLoading}
        />
      </SettingsField>

      <SettingsField>
        <SettingsLabel>Show Controls</SettingsLabel>
        <SettingsToggle
          checked={config.controls}
          onChange={(checked: boolean) => updateConfig({ controls: checked })}
          disabled={isLoading}
        />
      </SettingsField>

      <SettingsField>
        <SettingsLabel>Closed Captions</SettingsLabel>
        <SettingsToggle
          checked={config.closedCaptions}
          onChange={(checked: boolean) => updateConfig({ closedCaptions: checked })}
          disabled={isLoading}
        />
      </SettingsField>

      <SettingsDivider />

      <SettingsField>
        <SettingsLabel>Advance Playlist When Video Ends</SettingsLabel>
        <SettingsToggle
          checked={config.advancePlaylist}
          onChange={(checked: boolean) => updateConfig({ advancePlaylist: checked })}
          disabled={isLoading}
        />
        <div style={{ fontSize: '0.875rem', color: '#666', marginTop: '0.5rem' }}>
          When enabled (and loop is off), advances to next playlist item after video ends
        </div>
      </SettingsField>

      {showStartEndTime && (
        <>
          <SettingsDivider />

          <SettingsField>
            <SettingsLabel>Start Time (seconds)</SettingsLabel>
            <SettingsInputFrame>
              <input
                type="number"
                placeholder="Optional"
                min="0"
                value={config.startTime ?? ''}
                onChange={(e) => updateConfig({ 
                  startTime: e.target.value ? parseInt(e.target.value) : undefined 
                })}
                disabled={isLoading}
              />
            </SettingsInputFrame>
          </SettingsField>

          <SettingsField>
            <SettingsLabel>End Time (seconds)</SettingsLabel>
            <SettingsInputFrame>
              <input
                type="number"
                placeholder="Optional"
                min="0"
                value={config.endTime ?? ''}
                onChange={(e) => updateConfig({ 
                  endTime: e.target.value ? parseInt(e.target.value) : undefined 
                })}
                disabled={isLoading}
              />
            </SettingsInputFrame>
          </SettingsField>
        </>
      )}
    </SettingsContainer>
  )
}
