import {getLocale, setLocale} from "$src/paraglide/runtime";
import {log} from "$lib/utils/logger";
import {LazyStore} from "@tauri-apps/plugin-store";
const store = new LazyStore('settings.json');

export enum Tab {
    Scp= 'scp',
    Mtf = 'mtf',
    Chaos = 'chaos',
    Cassie = 'C.A.S.S.I.E',
    Intercom = 'intercom',
    Settings = 'settings'
}

export enum Theme {
    Amber = 'amber',
    Phosphor = 'phosphor',
    Cobalt = 'cobalt'
}

export enum Language {
    English = 'en',
    Italian = 'it'
}

class SubtitleState {
    text = $state('- awaiting playback -')
    active = $state(false)

    private timer: ReturnType<typeof setTimeout> | null = null

    clear() {
        if (this.timer) {
            clearTimeout(this.timer)
            this.timer = null
        }
        this.text = '- awaiting playback -'
        this.active = false
    }

    show(text: string, duration = 5500) {
        if (this.timer) clearTimeout(this.timer)
        this.text = text
        this.active = true
        this.timer = setTimeout(() => this.clear(), duration)
    }
}

class AppState {
    #activeTab = $state<Tab>(Tab.Scp)
    #language = $state<Language>(Language.English)
    #theme = $state<Theme>(Theme.Amber)
    #volume = $state(50)
    #showSubtitles = $state(true)
    #assetFolder = $state<string | null>(null)

    isReady = $state(false)
    subtitle = new SubtitleState()

    playing = $state<string | null>(null)

    async init() {
        const tab = await store.get<Tab>('activeTab')
        if (tab) {
            this.#activeTab = tab;
        }

        const lang = await store.get<Language>('language');
        if (lang) {
            this.#language = lang;
            setLocale(lang);
        }

        const theme = await store.get<Theme>('theme');
        if (theme) this.#theme = theme;

        const volume = await store.get<number>('volume');
        if (volume !== undefined) this.#volume = volume;

        const subtitles = await store.get<boolean>('showSubtitles');
        if (subtitles !== undefined) this.#showSubtitles = subtitles;

        const folder = await store.get<string>('assetFolder');
        if (folder) this.#assetFolder = folder;

        this.isReady = true;
    }

    get activeTab() { return this.#activeTab; }
    set activeTab(val: Tab) {
        this.#activeTab = val;
        store.set('activeTab', val).then(() => store.save());
    }

    get language() { return this.#language; }
    set language(val: Language) {
        this.#language = val;
        setLocale(val);
        store.set('language', val).then(() => store.save())

        /*this.#language = val;
        store.set('language', val).then(async () => {
            await store.save();
            setLocale(val);
        });*/


        // Save to disk BEFORE firing setLocale so state survives the reload
        /*store.set('language', val).then(async () => {
            await store.save();
            setLocale(val);
        });*/
    }

    get theme() { return this.#theme; }
    set theme(val: Theme) {
        this.#theme = val;
        store.set('theme', val).then(() => store.save());
    }

    get volume() { return this.#volume; }
    set volume(val: number) {
        const v = Math.max(0, Math.min(100, val));
        this.#volume = v;
        store.set('volume', v).then(() => store.save());
    }

    get showSubtitles() { return this.#showSubtitles; }
    set showSubtitles(val: boolean) {
        this.#showSubtitles = val;
        store.set('showSubtitles', val).then(() => store.save());
    }

    get assetFolder() { return this.#assetFolder; }
    set assetFolder(val: string | null) {
        this.#assetFolder = val;
        store.set('assetFolder', val).then(() => store.save());
    }

    /*setTab(tab: Tab) { this.#activeTab = tab }
    setLanguage(language: Language) {
        this.#language = language
        setLocale(language)
        log(`language: ${language}`)
        log(`getLocale(): ${getLocale()}`)
        log(`this.language: ${this.#language}`)
    }
    setTheme(theme: Theme) { this.#theme = theme }
    setVolume(volume: number) { this.#volume = Math.max(0, Math.min(100, volume)) }*/
}

export const app = new AppState()