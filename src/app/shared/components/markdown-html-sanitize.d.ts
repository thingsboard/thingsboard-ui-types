/**
 * Sanitizes HTML that is not trusted, such as AI content, for rendering with innerHTML. Only an allowlist of elements
 * and attributes is kept: scripts, event handlers, SVG, forms and frames are dropped, and ids only stay on the copy-code
 * markup of the markdown renderer. Images load only from this origin or from inline image data; an image from another
 * host becomes a link to it, so nothing is fetched until the person opens it. Styles keep only text and box properties
 * with plain values.
 */
export declare function sanitizeMarkdownHtml(html: string): string;
