import { invoke } from '@tauri-apps/api/core';

export const playSound = (section: string, key: string, volume: number) =>
    invoke<void>('play_sound', { section, key, volume})

export const cassieSpeak = (text: string, volume: number) => invoke<void>('cassie_speak', { text, volume })

export const intercomProcess = (effects: boolean[], volume: number) => invoke<void>('intercom_process', { effects, volume })

export const intercomExport = () => invoke<void>('intercom_export')

export const startRecording = () => invoke<void>('start_recording')

export const stopRecording = () => invoke<void>('stop_recording')

