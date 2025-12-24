export type QuestionType = 'selection' | 'slider';

export interface QuestionOption {
    text: string;
    icon?: string; // FontAwesome icon class
    scores: string; // Comma-separated genre keys
    imageUrl?: string;
    svg?: string; // SVG content
    description?: string;
}

export interface Question {
    id: number;
    text: string;
    type: QuestionType;
    options?: QuestionOption[];
    sliderLabels?: {
        left: string;
        right: string;
        subLeft?: string;
        subCenter?: string;
        subRight?: string;
    };
}

export const questions: Question[] = [
    {
        id: 1,
        text: "Which of these scenes feels most like 'you' right now? Choose wisely...",
        type: 'selection',
        options: [
            {
                text: "Neon-drenched cityscape",
                imageUrl: "https://www.superjumpmagazine.com/content/images/2021/11/Cyberpunk-2077-Wallpaper-4-1.jpg",
                scores: "synthwave,cyberpunk,darkwave,outrun,electropop,futurebass,techno,phonk"
            },
            {
                text: "Cozy room with fairy lights",
                imageUrl: "https://images.stockcake.com/public/5/8/4/58416d38-182a-4cf0-a353-512151d3776d_large/cozy-reading-nook-stockcake.jpg",
                scores: "lofi,indiefolk,bedroompop,ambient,chillhop,dreampop,midwestemo,animeost"
            },
            {
                text: "Sun-drenched beach with waves",
                imageUrl: "https://images.stockcake.com/public/8/f/5/8f5b4cda-098d-48e8-8e1d-636261fa50d1_large/waves-meet-shore-stockcake.jpg",
                scores: "surfrock,reggae,tropicalhouse,chillwave,indiepop,bossa nova,jpop"
            },
            {
                text: "Grungy club with peeling posters",
                imageUrl: "https://thumbs.dreamstime.com/b/old-weathered-wood-billboard-torn-posters-vintage-background-texture-text-image-55220691.jpg",
                scores: "punk,grunge,industrial,hardcore,postpunk,noise rock,ukdrill,metal"
            }
        ]
    },
    {
        id: 2,
        text: "Choose the shape that resonates with your current energy level:",
        type: 'selection',
        options: [
            {
                text: "Sharp, Pulsing Crystal (High Energy!)",
                svg: `<svg class="mx-auto pointer-events-none" width="120" height="120" viewBox="0 0 120 120">
                        <polygon points="60,10 90,40 90,80 60,110 30,80 30,40" fill="none" stroke="#EC4899" stroke-width="3" />
                        <polygon points="60,20 85,45 85,75 60,100 35,75 35,45" fill="none" stroke="#EC4899" stroke-width="2">
                            <animate attributeName="stroke-dasharray" from="0,500" to="500,0" dur="2s" repeatCount="indefinite" />
                        </polygon>
                    </svg>`,
                scores: "hardrock,techno,dnb,poppunk,hardcore,metal,edm,futurebass,kpop,jpop,phonk"
            },
            {
                text: "Slow, Undulating Blob (Chilllll)",
                svg: `<svg class="mx-auto pointer-events-none" width="120" height="120" viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r="50" fill="none" stroke="#3B82F6" stroke-width="3" />
                        <path d="M 30,70 Q 45,90 60,65 Q 75,40 90,60" fill="none" stroke="#3B82F6" stroke-width="3">
                            <animate attributeName="d" values="M 30,70 Q 45,90 60,65 Q 75,40 90,60; M 30,60 Q 45,40 60,75 Q 75,90 90,50; M 30,70 Q 45,90 60,65 Q 75,40 90,60" dur="4s" repeatCount="indefinite" />
                        </path>
                    </svg>`,
                scores: "ambient,downtempo,chillhop,lofi,minimaltechno,dub,vaporwave"
            },
            {
                text: "Complex Rotating Form (Big Brain Time)",
                svg: `<svg class="mx-auto pointer-events-none" width="120" height="120" viewBox="0 0 120 120">
                        <rect x="35" y="35" width="50" height="50" fill="none" stroke="#8B5CF6" stroke-width="2" />
                        <rect x="45" y="45" width="30" height="30" fill="none" stroke="#8B5CF6" stroke-width="2" />
                        <circle cx="60" cy="60" r="35" fill="none" stroke="#8B5CF6" stroke-width="2" />
                        <polygon points="60,25 75,45 75,75 60,95 45,75 45,45" fill="none" stroke="#8B5CF6" stroke-width="2">
                            <animateTransform attributeName="transform" type="rotate" from="0 60 60" to="360 60 60" dur="10s" repeatCount="indefinite" />
                        </polygon>
                    </svg>`,
                scores: "progrock,idm,mathrock,jazzfusion,experimentalelectronic,avantgarde,midwestemo"
            },
            {
                text: "Softly Glowing Orb (Warm & Fuzzy)",
                svg: `<svg class="mx-auto pointer-events-none" width="120" height="120" viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r="45" fill="none" stroke="#F59E0B" stroke-width="3" />
                        <circle cx="60" cy="60" r="35" fill="none" stroke="#F59E0B" stroke-width="2" opacity="0.7">
                            <animate attributeName="r" values="30;45;30" dur="3s" repeatCount="indefinite" />
                            <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite" />
                        </circle>
                    </svg>`,
                scores: "soul,rnb,singersongwriter,dreampop,neosoul,softrock,jpop,indiefolk"
            }
        ]
    },
    {
        id: 3,
        text: "Drag the slider: Are you looking for lyrics that tell a story, or vibes that create a mood?",
        type: 'slider',
        sliderLabels: {
            left: "Storytelling Lyrics",
            right: "Pure Sonic Vibes",
            subLeft: "(Folk, Hip Hop, Emo...)",
            subCenter: "(Pop, R&B, Indie...)",
            subRight: "(Ambient, Techno, Phonk...)"
        }
    },
    {
        id: 4,
        text: "You find a dusty, unlabeled vinyl at a thrift store. What cover art screams \"BUY ME\"?",
        type: 'selection',
        options: [
            {
                text: "Moody B&W photo of a lone figure",
                scores: "jazz,blues,noirambient,classichiphop,darkjazz,triphop,phonk,ukdrill",
                // Simulate the custom HTML for this question using a renderer or simplified object
                description: "moody-bw" // Custom marker for rendering
            },
            {
                text: "Psychedelic swirls of vibrant color",
                scores: "psychedelicrock,neopsychedelia,trance,dreampop,spacerock,chillwave,futurebass",
                description: "psychedelic-swirls"
            },
            {
                text: "Minimalist design",
                scores: "minimaltechno,idm,postpunk,krautrock,industrial,ebm,techno",
                description: "minimalist-design"
            },
            {
                text: "Epic fantasy landscape (with dragons!)",
                scores: "powermetal,dungeonsynth,folkmetal,progressiverock,neoclassical,symphonicmetal,animeost,filmmusic",
                description: "fantasy-landscape"
            }
        ]
    },
    {
        id: 5,
        text: "Pick your ideal concert venue:",
        type: 'selection',
        options: [
            {
                text: "Massive Stadium",
                description: "Huge crowds, lasers, epicness",
                icon: "fas fa-building", // We will map these to lucide-react icons or use FontAwesome via CDN if easier
                scores: "classicrock,edm,pop,kpop,arena rock,electropop,futurebass,jpop"
            },
            {
                text: "Sweaty Basement / Dive Bar",
                description: "Raw, loud, might lose a shoe",
                icon: "fas fa-warehouse",
                scores: "punk,hardcore,grunge,metal,noisecore,grindcore,ukdrill,phonk,midwestemo"
            },
            {
                text: "Outdoor Festival",
                description: "Good vibes, questionable weather",
                icon: "fas fa-tree",
                scores: "indierock,folk,reggae,alternativehiphop,jam band,worldmusic,jpop,edm,kpop"
            },
            {
                text: "Intimate Theater / Listening Room",
                description: "Shhh! People are *listening*",
                icon: "fas fa-masks-theater",
                scores: "jazz,classicalmusic,singersongwriter,neosoul,chamberpop,ambient,midwestemo,indiefolk"
            }
        ]
    },
    {
        id: 6,
        text: "How do you take your morning (or afternoon, or midnight) fuel?",
        type: 'selection',
        options: [
            {
                text: "Strong & Black",
                description: "Intense, no-nonsense",
                icon: "fas fa-mug-hot",
                scores: "hardrock,darkambient,industrial,hiphop,techno,metal,phonk,ukdrill"
            },
            {
                text: "Sweet & Creamy",
                description: "Smooth, comforting",
                icon: "fas fa-mug-saucer",
                scores: "pop,rnb,kpop,indiefolk,soul,bedroompop,jpop,futurebass"
            },
            {
                text: "Herbal Infusion",
                description: "Natural, calming",
                icon: "fas fa-leaf",
                scores: "newage,ambient,classicalmusic,folkmusic,worldmusic,neoclassical,lofi"
            },
            {
                text: "Iced & Experimental",
                description: "Modern, unexpected twists",
                icon: "fas fa-martini-glass-citrus",
                scores: "hyperpop,experimentalelectronic,jazzfusion,avantgarde,idm,glitch,futurebass"
            }
        ]
    },
    {
        id: 7,
        text: "If your emotions were a weather pattern today, what are we talkin'?",
        type: 'selection',
        options: [
            {
                text: "Thunderstorm",
                description: "Powerful, dramatic, intense",
                icon: "fas fa-cloud-bolt",
                scores: "metal,dubstep,hardtechno,punkrock,industrial,noise,phonk,ukdrill,hardrock"
            },
            {
                text: "Gentle Sunshine",
                description: "Warm, positive, uplifting",
                icon: "fas fa-sun",
                scores: "pop,reggae,soulmusic,bossa nova,indiepop,funk,jpop,kpop,edm"
            },
            {
                text: "Fog",
                description: "Mysterious, introspective, dreamy",
                icon: "fas fa-smog",
                scores: "ambient,vaporwave,triphop,shoegaze,dreampop,darkambient,lofi"
            },
            {
                text: "Crisp Autumn Air",
                description: "Nostalgic, thoughtful, balanced",
                icon: "fas fa-wind",
                scores: "indiefolk,alternativerock,lofi,jazz,chamberpop,midwestemo,classicrock"
            }
        ]
    },
    {
        id: 8,
        text: "What's your preferred way to travel? Be honest.",
        type: 'selection',
        options: [
            {
                text: "Fast Car (Need for Speed!)",
                description: "Energetic, modern, windows down",
                icon: "fas fa-car-side",
                scores: "synthwave,techno,hardrock,hiphop,outrun,eurobeat,phonk,edm,ukdrill"
            },
            {
                text: "Slow Train (Scenic Route)",
                description: "Contemplative, steady, romantic",
                icon: "fas fa-train",
                scores: "folkrock,classical,downtempo,jazz,ambient,blues,lofi,indiefolk"
            },
            {
                text: "Hiking / Bicycle (Leg Power!)",
                description: "Independent, eco-conscious, gritty",
                icon: "fas fa-person-hiking",
                scores: "indierock,folkpunk,alternativehiphop,worldmusic,reggae,ska,midwestemo,punk"
            },
            {
                text: "Spaceship / Teleporter (Beam me up!)",
                description: "Futuristic, imaginative, slightly unrealistic",
                icon: "fas fa-rocket",
                scores: "spacerock,experimentalelectronic,psychedelicrock,progrock,idm,glitch,futurebass,animeost,cyberpunk"
            }
        ]
    },
    {
        id: 9,
        text: "What time of day brings out your best self? (Or at least, your most *awake* self)",
        type: 'selection',
        options: [
            {
                text: "Early Morning / Daytime",
                description: "Fresh, motivated, possibly caffeinated",
                icon: "fas fa-sun",
                scores: "edm,dancepop,house,disco,funk,indiepop,jpop,futurebass,kpop"
            },
            {
                text: "Afternoon / Golden Hour",
                description: "Social, focused, cruising vibe",
                icon: "fas fa-cloud-sun",
                scores: "indierock,classicrock,pop,soulmusic,alternativerock,hiphop,kpop"
            },
            {
                text: "Evening / Sunset",
                description: "Relaxed, reflective, unwinding",
                icon: "fas fa-cloud-moon",
                scores: "lofi,triphop,chillhop,jazz,neosoul,rnb,midwestemo,dreampop"
            },
            {
                text: "Late Night / Midnight",
                description: "Creative, mysterious, maybe slightly nocturnal",
                icon: "fas fa-moon",
                scores: "darkambient,synthwave,darkjazz,idm,techno,ebm,phonk,ukdrill,cyberpunk,ambient"
            }
        ]
    },
    {
        id: 10,
        text: "Last one! What movie genre usually grabs your attention?",
        type: 'selection',
        options: [
            {
                text: "Epic Fantasy / Sci-Fi",
                description: "Grand adventures, other worlds",
                icon: "fas fa-jedi",
                scores: "epicorchestral,neoclassical,filmmusic,powermetal,progrock,spacerock,animeost,cyberpunk"
            },
            {
                text: "Indie / Drama / Arthouse",
                description: "Thoughtful, character-driven, feelings",
                icon: "fas fa-film",
                scores: "indiefolk,singersongwriter,shoegaze,indierock,ambient,postrock,midwestemo,dreampop"
            },
            {
                text: "Comedy / Action / Blockbuster",
                description: "Fun, entertaining, explosions?",
                icon: "fas fa-bomb",
                scores: "hiphop,trap,rnb,pop,funk,classicrock,kpop,jpop,edm,punk"
            },
            {
                text: "Horror / Thriller / Mystery",
                description: "Intense, atmospheric, don't look behind you",
                icon: "fas fa-ghost",
                scores: "darkambient,industrial,postpunk,experimentalelectronic,drone,noiserock,phonk,dubstep,metal"
            }
        ]
    }
];
