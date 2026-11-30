import type { NewsListItem } from '../../api';
import { shareContent } from '../../helpers/share';

const META_PARAM = 'meta';

export async function shareNews(news: NewsListItem, newsId: string) {
    const shareUrl = new URL(window.location.href);
    shareUrl.search = '';
    shareUrl.searchParams.set(META_PARAM, newsId);

    await shareContent({ title: news.title, text: news.summary, url: shareUrl.toString() });
}
