export interface Track {
    title: string;
    artist: string;
}

export interface RelatedGenre {
    name: string;
    description: string;
}

export interface Genre {
    name: string;
    description: string;
    icon: string;
    color: string;
    vibe: string;
    tracks: Track[];
    related: RelatedGenre[];
}

export interface GenreDatabase {
    [key: string]: Genre;
}
