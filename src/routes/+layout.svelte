<script lang="ts">

    import TopBar from "$lib/components/TopBar.svelte"
    import TabBar from "$lib/components/TabBar.svelte"
    import SubtitleBar from "$lib/components/SubtitleBar.svelte"
    import {app, Tab} from "$lib/stores/state.svelte"
    import {initShortcuts} from "$lib/utils/shortcuts";

    let { children } = $props()

    const theme = $derived(app.theme);

    $effect(() => {
        document.documentElement.setAttribute('data-theme', theme)
    })

    $effect(initShortcuts)
</script>

<div class="layout">
    <TopBar />
    <TabBar />

    <main class="content">
        {@render children()}
    </main>
    <SubtitleBar />
</div>

<style>
    .layout {
        display: flex;
        flex-direction: column;
        height: 100vh;
        padding: .75rem;
        gap: 0;
        overflow: hidden;
    }

    .content {
        flex: 1;
        overflow-y: auto;
        overflow-x: hidden;
    }

    .content > div {
        height: 100%;
    }
</style>