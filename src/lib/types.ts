export type Page = 'landing' | 'main' | 'game' | 'payment' | 'confirmation' | 'crash-game';
export type Casino = '1xBet' | 'MelBet' | 'LineBet' | '';
export type Game = 'apples' | 'crash' | '';
export type Plan = '1hour' | '2hours' | '';

export interface AuthData {
    casino: Casino;
    casinoId: string;
    password?: string;
}
