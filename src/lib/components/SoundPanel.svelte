<script lang="ts">
    import * as m from '../../paraglide/messages.js';
    import type {Section, SoundEntry} from "$lib/types/sounds";
    import {app} from "$lib/stores/state.svelte";
    import {playSound} from "$lib/utils/commands";
    import ErrorAlert from "$components/ErrorAlert.svelte";
    import {error} from "@sveltejs/kit";
    import {log} from "$lib/utils/logger";

    const { section }: { section: Section} = $props()

    let playingKey = $state<string | null>(null)
    let playTimer: ReturnType<typeof setTimeout> | null = null
    let uiError = $state<string | null>(null)
    let errorTimer: ReturnType<typeof setTimeout> | null = null

    //TODO: Remove
    /*function clearAlert() {
        uiError = null
        if (errorTimer) {
            clearTimeout(errorTimer)
            errorTimer = null
        }
    }*/

    async function play(entityId: string, sound: SoundEntry) {
        if (playTimer) {
            clearTimeout(playTimer)
        }

        uiError = null //clearAlert()
        playingKey = sound.key

        app.subtitle.clear()
        app.subtitle.text = sound.subtitle
        app.subtitle.active = true
        //app.subtitle.show(sound.subtitle, 60000)

        const startTime = performance.now()

        try {
            /* await invoke<void>('play_sound', {
                section: section.id,
                key,
                volume: app.volume / 100,
            }) */ //TODO: Remove use function in commands.ts instead
            app.subtitle.text = sound.subtitle
            const durationMs = await playSound(section.game, section.id, entityId, sound.fileName, app.volume / 100) //TODO: That 100 like a magic number
            log(`durationMs: ${durationMs}`)

            //app.subtitle.clear() //app.subtitle.show(sound.subtitle)
            playTimer = setTimeout(() => { playingKey = null; app.subtitle.clear() }, durationMs) //TODO: That 5500 like a magic number
        } catch (err) {
            uiError = String(err)
            playingKey = null
            //app.subtitle.clear()
            // errorTimer = setTimeout(() => { uiError = null }, 5000) //TODO: Remove
            console.warn('[SoundPanel] play_sound not available:', err)
        }

        // playTimer = setTimeout(() => { playingKey = null }, 5500) //TODO: That 5500 like a magic number
    }
</script>

{#if uiError}
    <ErrorAlert message={uiError} onclose={() => uiError = null} autoClose={true} displayTime={6000} />
{/if}

<div class="notice" role="alert">
    <i class="ti ti-alert-triangle" style="font-size:14px;flex-shrink:0;margin-top:1px" aria-hidden="true"></i>
    <span>Copyright</span> <!-- TODO: Use paraglide -->
</div>

<div class="panel">
    <div class="sec-label">
        <span>{section.headerKey}</span>
        <div class="rule"></div>
    </div>

    <div class="grid">
        {#each section.entities as entity}
            {#each entity.sounds as sound}
        <button class="sbtn {section.accentClass}" class:playing={playingKey === sound.key} onclick={() => play(entity.id, sound)} aria-pressed={playingKey === sound.key} aria-label="{sound.label} — {entity.description}">
            <span class="lbl">
                <i class="ti {entity.icon}" style="font-size: 13px" aria-hidden="true"></i>
                {entity.label}
            </span>
            <span class="desc">{sound.label}</span>
        </button>
            {/each}
        {/each}
    </div>
</div>

<style>
    .notice {
        font-size: 11px;
        color: var(--danger);
        padding: 7px 11px;
        border: .5px solid rgba(226, 75, 74, .35);
        border-radius: 6px;
        margin-bottom: .7rem;
        display: flex;
        align-items: flex-start;
        gap: 8px;
        line-height: 1.5;
        background: var(--danger-dim);
    }

    .panel {
        border: .5px solid var(--border);
        border-radius: 10px;
        padding: 1.1rem;
        min-height: 240px;
        background: var(--surface-1);
    }

    .sec-label {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 10px;
        letter-spacing: .12em;
        text-transform: uppercase;
        color: var(--text-ter);
        margin-bottom: .9rem;
    }

    .rule {
        flex: 1;
        height: .5px;
        background: var(--border);
    }

    .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(155px, 1fr));
        gap: 7px;
    }

    .sbtn {
        padding: 11px 13px;
        border: .5px solid var(--border-md);
        border-radius: 7px;
        background: var(--surface-2);
        color: var(--text-pri);
        text-align: left;
        transition: border-color .15s, background .15s, color .15s;
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-size: 12px;
    }

    .sbtn:hover {
        border-color: var(--border-hi);
        background: var(--surface-3);
    }

    /* ── Section accent colours when playing ─────────────────── */
    .sbtn.accent-scp.playing { border-color: var(--scp-border); color: var(--scp-text); }
    .sbtn.accent-mtf.playing { border-color: var(--mtf-border); color: var(--mtf-text); }
    .sbtn.accent-chaos.playing  { border-color: var(--chaos-border);  color: var(--chaos-text);  }

    .lbl {
        font-weight: 500;
        font-size: 11px;
        letter-spacing: .04em;
        display: flex;
        align-items: center;
        gap: 5px;
    }

    .desc {
        font-size: 10px;
        color: var(--text-ter);
        transition: color .15s;
    }

    .sbtn.playing .desc { color: inherit; opacity: .6; }
</style>