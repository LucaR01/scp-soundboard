import { invoke } from '@tauri-apps/api/core';

export const playSound = (game: string, section: string, key: string, fileName: string, volume: number, seconds?: number, extension?: string) =>
    invoke<number>('play_sound', { game, section, key, fileName, volume, seconds, extension})

export const cassieSpeak = (text: string, volume: number) => invoke<void>('cassie_speak', { text, volume })

export const intercomProcess = (effects: boolean[], volume: number) => invoke<void>('intercom_process', { effects, volume })

export const intercomExport = () => invoke<void>('intercom_export')

export const recording = () => invoke<void>('recording')

export const startRecording = () => invoke<void>('start_recording')

export const stopRecording = () => invoke<void>('stop_recording')

