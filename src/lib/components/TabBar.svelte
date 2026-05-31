<script lang="ts">
    import {app, Tab} from "$lib/stores/state.svelte";

    type tabDef = { id: Tab; icon: string; labelKey: string; accent: string } //TODO: Add missing one

    const TABS: tabDef[] = [
        { id: Tab.Scp, icon: 'ti-alert-hexagon', labelKey: 'scp', accent: 'accent-scp'},
        { id: Tab.Mtf, icon: 'ti-shield-half', labelKey: 'mtf', accent: 'accent-mtf'},
        { id: Tab.Chaos, icon: 'ti-flame', labelKey: 'chaos', accent: 'accent-chaos'},
        { id: Tab.Cassie, icon: 'ti-wave-square', labelKey: 'cassie', accent: 'accent-cassie'},
        { id: Tab.Intercom, icon: 'ti-microphone', labelKey: 'intercom', accent: 'accent-intercom'},
        { id: Tab.Settings, icon: 'ti-adjustments-horizontal', labelKey: 'settings', accent: ''},
    ]
</script>

<!-- TODO: Uncomment, remove undefined and implement functions -->
<nav class="tabs" role="tablist" aria-label="Sections">
    {#each TABS as tab}
        <button class="tab {tab.accent}" class:active={app.activeTab === tab.id} onclick={() => app.setTab(tab.id)} role="tab" aria-selected={app.activeTab === tab.id} aria-controls="panel-{tab.id}">
            <i class="ti {tab.icon}" aria-hidden="true"></i>
            {tab.labelKey}
        </button>
    {/each}
</nav>

<style>
    .tabs {
        display: flex;
        gap: 4px;
        margin-bottom: .7rem;
        flex-wrap: wrap;
    }

    .tab {
        display: flex;
        align-items: center;
        gap: 5px;
        font-size: 11px;
        padding: 5px 13px;
        border: .5px solid var(--border);
        border-radius: 7px;
        background: transparent;
        color: var(--text-sec);
        letter-spacing: .05em;
        transition: border-color .15s, color .15s, background .15s;
        white-space: nowrap;
    }

    .tab:hover {
        background: var(--surface-2);
        color: var(--text-pri);
        border-color: var(--border-md);
    }

    /* Active state per section accent */
    .tab.accent-scp.active      { border-color: var(--scp-border); color: var(--scp-text); background: var(--surface-1); }
    .tab.accent-mtf.active      { border-color: var(--mtf-border); color: var(--mtf-text); background: var(--surface-1); }
    .tab.accent-chaos.active       { border-color: var(--chaos-border);  color: var(--chaos-text);  background: var(--surface-1); }
    .tab.accent-cassie.active   { border-color: var(--cassie-border);   color: var(--cassie-text);   background: var(--surface-1); }
    .tab.accent-intercom.active { border-color: var(--intercom-border); color: var(--intercom-text); background: var(--surface-1); }
    .tab.active:not([class*="accent-"]) {
        border-color: var(--border-hi);
        color: var(--text-pri);
        background: var(--surface-1);
    }
</style>