import { create } from 'zustand'

interface AppState {
  isPreloaderComplete: boolean
  setPreloaderComplete: (state: boolean) => void
  activeStyle: 'Japandi' | 'Modern' | 'Coastal' | 'Minimal' | 'Luxury'
  setActiveStyle: (style: 'Japandi' | 'Modern' | 'Coastal' | 'Minimal' | 'Luxury') => void
  isTransitioning: boolean
  setTransitioning: (state: boolean) => void
  heroAudioPlayed: boolean
  setHeroAudioPlayed: (played: boolean) => void
  isLuxuryMode: boolean
  setLuxuryMode: (state: boolean) => void
  isStoryMode: boolean
  setStoryMode: (state: boolean) => void
  currentRoomIndex: number
  setCurrentRoomIndex: (index: number) => void
}

export const useAppStore = create<AppState>((set) => ({
  isLuxuryMode: false,
  setLuxuryMode: (state) => set({ isLuxuryMode: state }),
  isStoryMode: false,
  setStoryMode: (state) => set({ isStoryMode: state }),
  currentRoomIndex: 0,
  setCurrentRoomIndex: (index) => set({ currentRoomIndex: index }),
  isPreloaderComplete: false,
  setPreloaderComplete: (state) => set({ isPreloaderComplete: state }),
  activeStyle: 'Japandi',
  setActiveStyle: (style) => set({ activeStyle: style }),
  isTransitioning: false,
  setTransitioning: (state) => set({ isTransitioning: state }),
  heroAudioPlayed: false,
  setHeroAudioPlayed: (played) => set({ heroAudioPlayed: played })
}))
