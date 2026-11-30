export interface ShareContent {
    title?: string;
    text?: string;
    url: string;
}

// Uses the native share sheet when available, otherwise copies the url to the clipboard.
export async function shareContent({ title, text, url }: ShareContent) {
    const shareData: ShareData = { title, text, url };

    try {
        if (navigator.share && (!navigator.canShare || navigator.canShare(shareData))) {
            await navigator.share(shareData);
            return;
        }

        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(url);
        }
    } catch (error: unknown) {
        if (error instanceof DOMException && error.name === 'AbortError') {
            return;
        }

        console.error('Failed to share:', error);
    }
}
