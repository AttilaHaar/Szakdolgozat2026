export interface Match {
    id?: string;
    champion: string;
    enemy: string;
    win: boolean;
    notes: string;
    playedAt: number;
}