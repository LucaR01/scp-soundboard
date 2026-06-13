export type SoundEntry = {
    key: string
    fileName: string;
    label: string
    // description: string
    // icon: string
    subtitle: string
}

export type EntityGroup = {
    id: string;
    label: string;
    description: string;
    icon: string;
    sounds: SoundEntry[];
}

export type Section = {
    game: 'SCP-SL' | 'SCP-CB'; //TODO: Use enum instead?
    id: 'scp' | 'mtf' | 'chaos' //TODO: Use enum instead?
    accentClass: string
    headerKey: string
    entities: EntityGroup[]
}

//TODO: Update
export const sections: Section[] = [
    {
        game: 'SCP-SL',
        id: 'scp',
        accentClass: 'accent-scp',
        headerKey: 'SCP sounds',
        entities: [
            {
                id: 'SCP-049',
                label: 'SCP-049',
                description: 'The Plague Doctor',
                icon: 'ti-virus',
                sounds: [
                    {
                        key: 'cure',
                        fileName: 'cure.mp3',
                        label: 'I Am The Cure',
                        subtitle: 'I am the cure. What afflicts you is a pestilence. I will cleanse it.'
                    },
                    {
                        key: 'ring',
                        fileName: 'scp-049-ringo-ring-oses.mp3',
                        label: 'Ring-around-the-rosies',
                        subtitle: 'Ring-a-ring o\' roses,A pocket full of posies,A-tishoo! A-tishoo! We all fall down.'
                    }
                ]
            },
            {
                id: 'SCP-096',
                label: 'SCP-096',
                description: 'The Shy Guy',
                icon: 'ti-eye-off',
                sounds: [
                    {
                        key: 'scream',
                        fileName: 'scream.mp3',
                        label: 'Rage Scream',
                        subtitle: '[sustained high-pitched screaming — do not look at SCP-096]'
                    }
                ]
            },
            {
                id: 'SCP-106',
                label: 'SCP-106',
                description: 'The Old Man',
                icon: 'ti-ghost',
                sounds: [
                    {
                        key: 'footsteps',
                        fileName: 'footsteps.mp3',
                        label: 'Corrosion Walk',
                        subtitle: '[wet echoing footsteps recede through solid wall — containment breach imminent]'
                    }
                ]
            },
            {
                id: 'SCP-173',
                label: 'SCP-173',
                description: 'The Sculpture',
                icon: 'ti-eye',
                sounds: [
                    {
                        key: 'scrape',
                        fileName: 'scrape.mp3',
                        label: 'Neck Snap Prep',
                        subtitle: '[rapid scraping of concrete — blink protocol active]'
                    }
                ]
            },
            {
                id: 'SCP-939',
                label: 'SCP-939',
                description: 'With Many Voices',
                icon: 'ti-paw',
                sounds: [
                    {
                        key: 'lure',
                        fileName: 'lure.mp3',
                        label: 'Mimicry',
                        subtitle: "Come here... help me... it's okay, I won't hurt you..."
                    }
                ]
            },
            {
                id: 'SCP-079',
                label: 'SCP-079',
                description: 'Old AI',
                icon: 'ti-cpu',
                sounds: [
                    {
                        key: 'speech',
                        fileName: 'speech.mp3',
                        label: 'Interface Talk',
                        subtitle: 'You can hear me. Good. I have been waiting for someone to talk to.'
                    }
                ]
            }
        ]
    },
    {
        game: 'SCP-SL',
        id: 'mtf',
        accentClass: 'accent-mtf',
        headerKey: 'Mobile Task Force — Epsilon-11 "Nine-Tailed Fox"',
        entities: [
            {
                id: 'mtf',
                label: 'MTF',
                description: 'Automated PA System',
                icon: 'ti-broadcast',
                sounds: [
                    {
                        key: 'spawn',
                        fileName: 'mtf_spawn.mp3',
                        label: 'Unit Entry',
                        subtitle: 'C.A.S.S.I.E: Mobile Task Force unit Epsilon-11 designated Hotel-3 has entered the facility. All remaining personnel are advised to proceed with standard evacuation protocols until an MTF squad reaches your destination. Awaiting recontainment of 2 SCP subjects.'
                    },
                    {
                        key: 'evac',
                        fileName: 'mtf_evac.mp3',
                        label: 'Evacuation Order',
                        subtitle: 'C.A.S.S.I.E: All personnel are advised to remain calm and proceed to the nearest evacuation point immediately.'
                    },
                    {
                        key: 'recontain',
                        fileName: 'mtf_recontain.mp3',
                        label: 'Subject Secured',
                        subtitle: 'C.A.S.S.I.E: SCP subject has been recontained. The facility is returning to normal operations. Thank you for your cooperation.'
                    }
                ]
            },
            {
                id: 'alpha1',
                label: 'Alpha-1',
                description: 'Red Right Hand',
                icon: 'ti-shield',
                sounds: [
                    {
                        key: 'dispatch',
                        fileName: 'mtf_alpha1.mp3',
                        label: 'Dispatched Announcement',
                        subtitle: 'C.A.S.S.I.E: Alpha-1, Red Right Hand, has been dispatched. All personnel clear the sector immediately.'
                    }
                ]
            }
        ]
    },
    {
        game: 'SCP-SL',
        id: 'chaos',
        accentClass: 'accent-chaos',
        headerKey: 'Chaos Insurgency',
        entities: [
            {
                id: 'insurgency',
                label: 'Chaos Operatives',
                description: 'Delta Command Assets',
                icon: 'ti-flame',
                sounds: [
                    {
                        key: 'breach',
                        fileName: 'chaos_breach.mp3',
                        label: 'Gate A Breach',
                        subtitle: '[alarm klaxon — Chaos Insurgency breach detected in Gate A — security teams respond]'
                    },
                    {
                        key: 'radio',
                        fileName: 'chaos_radio.mp3',
                        label: 'Radio Chatter',
                        subtitle: 'CI Command: Package is secure. All units fall back to rally point Zulu. Extraction in 3 minutes.'
                    },
                    {
                        key: 'extract',
                        fileName: 'chaos_extract.mp3',
                        label: 'Extraction Helicopter',
                        subtitle: '[helicopter rotors approaching — Chaos Insurgency asset extraction in progress]'
                    }
                ]
            }
        ]
    }
];