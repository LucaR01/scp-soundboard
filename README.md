# scp-soundboard

A desktop audio terminal for the SCP universe — built with **Rust**, **Tauri v2**, **Svelte 5**, **SvelteKit**, and **TypeScript**.

Play local sound effects from *SCP: Secret Laboratory* and *SCP: Containment Breach* with synchronized subtitles, process microphone recordings or imported audio clips through a pure-Rust intercom DSP pipeline, and manage settings and localization inside a terminal-inspired interface.

> **Copyright notice:** Audio assets from *SCP: Secret Laboratory* (Northwood Studios) and *SCP: Containment Breach* (Regalis) are **not** included in this repository. See [Sound Assets](#sound-assets) to supply your own local files.

---

## Screenshots

### Soundboard
![SCP Soundboard main panel](docs/screenshots/root.png)

### Missing Audio Error Handling
![Audio file not found error alert](docs/screenshots/file_not_found.png)

### C.A.S.S.I.E Panel
![C.A.S.S.I.E announcement panel](docs/screenshots/cassie_panel.png)

### Intercom Voice Processor
![Intercom DSP processor panel](docs/screenshots/intercom_panel.png)

### Settings
![Application settings panel](docs/screenshots/settings_panel.png)

---

## Features

### Work in Progress
* **Soundboard (`SCP`, `MTF`, `Chaos Insurgency`)** — Grouped entity sound buttons backed by a persistent, non-blocking `rodio` audio engine running on a dedicated Rust thread. Supports instant stop (`Space` / `Esc` or clicking the active button again), live master volume control during playback, custom asset directories, path-traversal checks, and graceful error alerts with subtitle preview fallback when local files are missing.
* **Intercom Voice Processor** — Non-blocking microphone capture via `cpal` (with multi-format sample conversion and live RMS level events driving the waveform meter), local audio import (`.wav`, `.mp3`, `.ogg`, `.flac`) via `rodio::Decoder`, a 6-stage pure-Rust DSP pipeline (band-pass filter, concrete-hallway Schroeder reverb, soft-clip harmonic distortion, −42 dB noise floor, 8-bit quantization, and −3 dBFS peak normalization), processed playback, and 16-bit mono PCM `.wav` export.
* **Persistent Settings & Themes** — Global volume, language, active tab, subtitle visibility, custom asset directory, and three terminal accent themes (*Amber*, *Phosphor*, *Cobalt*) persisted locally with `@tauri-apps/plugin-store`.
* **Instant Localization (`EN` / `IT`)** — Runtime English and Italian interface switching powered by Paraglide-JS v2 with no page reload, preserving playback and in-memory intercom buffers.
* **Unit-Tested DSP Module** — Pure-Rust DSP filters and WAV writer covered by `cargo test`.
* **C.A.S.S.I.E TTS Synthesis** — The announcement interface, keyboard shortcut (`Ctrl+Enter`), and SCP-themed presets are complete; text-to-speech synthesis is temporarily disabled while selecting an MIT-compatible TTS backend to avoid GPLv3 copyleft dependencies.
* **Audio Output Device Routing** — Selecting a specific output device (e.g., virtual audio cables) directly from Settings.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | Svelte 5 (runes), SvelteKit (SPA mode), TypeScript |
| Desktop Shell | Tauri v2 (`opener`, `store`, `dialog` plugins) |
| Audio Engine | Rust — `rodio 0.22`, `cpal 0.18` |
| DSP & Export | Pure Rust (`std`) — biquad filters, Schroeder reverb, PCM16 WAV writer |
| Localization | Paraglide-JS v2 (`en`, `it`) |
| UI & Icons | Custom terminal CSS theme tokens, Tabler Icons |

---

## Sound Assets

Because SCP:SL and SCP:CB audio files are copyrighted, the app does not bundle them. Place your own files in your chosen **Asset Folder** (configured in Settings), in `src-tauri/assets/` (for development), or inside the application's data directory under `assets/`, matching this structure:

```text
<assets-root>/
└── SCP-SL/
    └── sounds/
        ├── scp/
        │   ├── SCP-049/
        │   │   ├── cure.mp3
        │   │   └── scp-049-ringo-ring-oses.mp3
        │   ├── SCP-079/speech.mp3
        │   ├── SCP-096/scream.mp3
        │   ├── SCP-106/footsteps.mp3
        │   ├── SCP-173/scrape.mp3
        │   └── SCP-939/lure.mp3
        ├── mtf/
        │   ├── mtf/
        │   │   ├── mtf_spawn.mp3
        │   │   ├── mtf_evac.mp3
        │   │   └── mtf_recontain.mp3
        │   └── alpha1/mtf_alpha1.mp3
        └── chaos/
            └── insurgency/
                ├── chaos_breach.mp3
                ├── chaos_radio.mp3
                └── chaos_extract.mp3
```

If an audio file is missing, clicking its button shows a dismissible error banner while still displaying its subtitle preview.

---

## Building from Source

### Prerequisites
* [Rust](https://rustup.rs) (stable toolchain)
* Node.js 20+ and [pnpm](https://pnpm.io)
* Tauri CLI: `cargo install tauri-cli --locked`
* **Linux only:** `webkit2gtk`, `libasound2-dev`, `libayatana-appindicator3-dev` (see [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/))

### Development
```bash
git clone https://github.com/LucaR01/scp-soundboard.git
cd scp-soundboard
pnpm install
cargo tauri dev
```

### Checks & Tests
```bash
pnpm check            # SvelteKit sync + TypeScript / Svelte type checking
pnpm lint             # ESLint
cargo test --manifest-path src-tauri/Cargo.toml
```

### Production Build
```bash
cargo tauri build
```

---

## Project Structure

```text
scp-soundboard/
├── docs/screenshots/          # Application screenshots
├── messages/                  # Paraglide-JS translation files (en.json, it.json)
├── project.inlang/            # Inlang project configuration
├── src/
│   ├── app.html               # HTML shell
│   ├── routes/                # SvelteKit SPA layout & tab view router
│   └── lib/
│       ├── components/        # UI panels, bars, alerts
│       ├── stores/            # Svelte 5 runes global state & persistence
│       ├── styles/            # Terminal theme tokens & global CSS
│       ├── types/             # Sound metadata definitions
│       └── utils/             # Tauri command wrappers, shortcuts, logger
└── src-tauri/
    ├── capabilities/          # Tauri v2 capability permissions
    └── src/
        ├── lib.rs             # Plugin setup, managed state, command handler
        ├── audio.rs           # Dedicated-thread rodio playback engine
        ├── cassie.rs          # C.A.S.S.I.E TTS command stub
        ├── dsp.rs             # Intercom DSP effects, WAV writer, unit tests
        └── recording.rs       # Dedicated-thread cpal capture & audio import/export
```

---

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Space` / `Esc` | Stop active playback and clear subtitle (outside text fields) |
| `Ctrl+Enter` / `Cmd+Enter` | Trigger C.A.S.S.I.E announcement preview (inside C.A.S.S.I.E textarea) |

---

## License

MIT — see [LICENSE](LICENSE).

*SCP Foundation content is licensed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). SCP: Secret Laboratory and SCP: Containment Breach assets remain property of their respective owners and are not covered by this license.*