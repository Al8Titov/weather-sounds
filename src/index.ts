import './styles/main.scss'

import summerBg from './assets/summer-bg.jpg'
import rainyBg from './assets/rainy-bg.jpg'
import winterBg from './assets/winter-bg.jpg'

import summerSound from './assets/sounds/summer.mp3'
import rainSound from './assets/sounds/rain.mp3'
import winterSound from './assets/sounds/winter.mp3'

interface SoundConfig {
  label: string
  background: string
  audio: HTMLAudioElement
}

type SoundKey = 'summer' | 'rain' | 'winter'
type SoundMode = 'playing' | 'paused' | 'idle'

const sounds: Record<SoundKey, SoundConfig> = {
  summer: {
    label: 'Летний лес',
    background: summerBg,
    audio: new Audio(summerSound),
  },
  rain: {
    label: 'Дождливая ночь',
    background: rainyBg,
    audio: new Audio(rainSound),
  },
  winter: {
    label: 'Зимний ветер',
    background: winterBg,
    audio: new Audio(winterSound),
  },
}

const volumeSlider = document.querySelector<HTMLInputElement>('[data-volume]')
const volumeValue = document.querySelector<HTMLElement>('[data-volume-value]')
const soundButtons = Array.from(
  document.querySelectorAll<HTMLButtonElement>('[data-sound]')
)
const stateLabels = new Map<SoundKey, HTMLElement>()

let currentKey: SoundKey | null = null

function setVolume(value: string | number): void {
  const safeValue = Number.parseFloat(String(value)) || 0
  Object.values(sounds).forEach(({ audio }) => {
    audio.volume = safeValue
  })
  if (volumeValue) {
    volumeValue.textContent = `${Math.round(safeValue * 100)}%`
  }
}

function setBackground(imageUrl: string): void {
  if (!imageUrl) return
  document.body.style.setProperty('--bg-image', `url(${imageUrl})`)
}

function setButtonState(key: SoundKey, mode: SoundMode): void {
  const button = soundButtons.find((item) => item.dataset.sound === key)
  if (!button) return

  button.classList.toggle('is-active', mode === 'playing')
  button.classList.toggle('is-paused', mode === 'paused')

  const label = stateLabels.get(key)
  if (label) {
    const textByMode: Record<SoundMode, string> = {
      playing: 'Играет',
      paused: 'Пауза',
      idle: 'Готово',
    }
    label.textContent = textByMode[mode] ?? textByMode.idle
  }
}

function stopSound(key: SoundKey): void {
  const sound = sounds[key]
  if (!sound) return

  sound.audio.pause()
  sound.audio.currentTime = 0
  setButtonState(key, 'idle')
}

function playSound(key: SoundKey): void {
  const sound = sounds[key]
  if (!sound) return

  if (currentKey && currentKey !== key) {
    stopSound(currentKey)
  }

  if (currentKey === key && sound.audio.paused && sound.audio.currentTime > 0) {
    sound.audio.play()
    setButtonState(key, 'playing')
    setBackground(sound.background)
    return
  }

  if (currentKey === key && !sound.audio.paused) {
    sound.audio.pause()
    setButtonState(key, 'paused')
    return
  }

  currentKey = key
  sound.audio.currentTime = 0
  sound.audio.play()
  setBackground(sound.background)
  setButtonState(key, 'playing')
}

function init(): void {
  Object.entries(sounds).forEach(([key, { audio, background }]) => {
    audio.loop = true
    const button = soundButtons.find(
      (item) => item.dataset.sound === key
    ) as HTMLButtonElement | undefined
    if (button) {
      const label = button.querySelector<HTMLElement>('[data-state]')
      if (label) stateLabels.set(key as SoundKey, label)
      button.addEventListener('click', () => {
        playSound(key as SoundKey)
      })
    }
    if (!currentKey) {
      currentKey = key as SoundKey
      setBackground(background)
    }
  })

  setVolume(volumeSlider?.value ?? 0.5)
  if (volumeSlider) {
    volumeSlider.addEventListener('input', (event: Event) => {
      const target = event.target as HTMLInputElement
      setVolume(target.value)
    })
  }
}

document.addEventListener('DOMContentLoaded', init)


