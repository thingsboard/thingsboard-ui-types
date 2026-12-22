import { Params } from '@angular/router';
import { Authority } from '@shared/models/authority.enum';
import { DocumentationLink, QuickLinks } from '@shared/models/user-settings.models';
import { MenuSection } from '@core/services/menu.models';
export declare const QUICK_LINKS_MAX = 12;
export declare const QUICK_LINK_ICONS: string[];
export interface QuickLinkPage {
    id: string;
    name: string;
    icon: string;
    path: string;
    queryParams?: Params;
    crumb: string;
}
export interface QuickLinkView {
    id: string;
    name: string;
    icon: string;
    page?: QuickLinkPage;
    web?: DocumentationLink;
}
export type QuickLinkDialogResult = {
    page: QuickLinkPage;
} | {
    web: DocumentationLink;
};
export declare const isQuickWebLinkId: (id: string) => boolean;
export declare const quickWebLinkId: () => string;
export declare const defaultQuickLinks: (authority: Authority, docsUrl: string, translate: (key: string) => string) => QuickLinks;
export declare const quickLinkPages: (sections: MenuSection[], translateName: (section: MenuSection) => string, result?: QuickLinkPage[], parents?: string[]) => QuickLinkPage[];
export declare const quickLinkIconFromUrl: (url: URL) => string;
export declare const quickLinkNameFromUrl: (url: URL) => string;
export declare const parseQuickWebLink: (raw: string) => {
    url?: URL;
    error?: "scheme" | "invalid";
};
