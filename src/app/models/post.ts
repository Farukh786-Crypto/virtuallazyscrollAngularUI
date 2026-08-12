export interface Post {
    id: number;
    displayName: string;
    message: string;
}

export interface addPost {
    displayName: string;
    country: string;
    conflictZone: string;
    message: string;
    consent: string;
}