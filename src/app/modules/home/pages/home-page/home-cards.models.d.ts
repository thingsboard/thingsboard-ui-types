import { HomeCardId, HomeCardsSettings } from '@shared/models/user-settings.models';
export interface HomeCardDefinition {
    id: HomeCardId;
    icon: string;
    name: string;
    link?: string;
    height?: number;
}
export declare const HOME_CARDS: Record<HomeCardId, HomeCardDefinition>;
export declare const isHomeCardShown: (settings: HomeCardsSettings, id: HomeCardId) => boolean;
