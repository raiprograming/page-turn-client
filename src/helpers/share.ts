export interface ShareContent {
    title?: string;
    text?: string;
    url: string;
}

// Uses the native share sheet when available, otherwise copies the text (or url) to the clipboard.
// When `text` already contains the url, it is not sent separately (avoids duplicated links).
export async function shareContent({ title, text, url }: ShareContent) {
    const textHasUrl = !!text?.includes(url);
    const shareData: ShareData = textHasUrl ? { title, text } : { title, text, url };

    try {
        if (navigator.share && (!navigator.canShare || navigator.canShare(shareData))) {
            await navigator.share(shareData);
            return;
        }

        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(textHasUrl ? text! : url);
        }
    } catch (error: unknown) {
        if (error instanceof DOMException && error.name === 'AbortError') {
            return;
        }

        console.error('Failed to share:', error);
    }
}
