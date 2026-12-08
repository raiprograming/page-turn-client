import { Box, Typography } from '@mui/material';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import useNewsDetail from './use-news-detail';
import styles from './NewsDetails.module.css';

function NewsDetail() {
    const { news, loading, errorMessage, getCoverImageUrl, handleSave, handleShare } = useNewsDetail();

    if (loading) {
        return (
            <Box className={styles.page}>
                <Typography className={styles.statusText}>Loading news...</Typography>
            </Box>
        );
    }

    if (errorMessage) {
        return (
            <Box className={styles.page}>
                <Typography className={styles.statusText} color="error">
                    {errorMessage}
                </Typography>
            </Box>
        );
    }

    if (!news) {
        return (
            <Box className={styles.page}>
                <Typography className={styles.statusText}>News not found.</Typography>
            </Box>
        );
    }

    return (
        <Box className={styles.page}>
            <Box className={styles.card}>
                <Box className={styles.categoryRow}>
                    <Typography className={styles.category}>{news.category}</Typography>
                    <span className={styles.liveDot} />
                </Box>

                <Box className={styles.titleRow}>
                    <Typography className={styles.title}>{news.title}</Typography>
                    <Typography className={styles.meta}>{news.readDuration}</Typography>
                </Box>

                <Box className={styles.coverImageWrapper}>
                    <img src={getCoverImageUrl(news)} alt={news.title} className={styles.coverImage} />
                </Box>

                <Box className={styles.contentWrapper}>
                    <p className={styles.content}>{news.audienceDescription}</p>
                </Box>

                <Box className={styles.tipBox}>
                    <LightbulbOutlinedIcon className={styles.tipIcon} />
                    <Typography className={styles.tipText}>{news.whyItMatters}</Typography>
                </Box>

                <Box className={styles.footer}>
                    <button type="button" aria-label="Save" className={`${styles.footerAction} pressable`} onClick={handleSave}>
                        <BookmarkBorderIcon fontSize="small" />
                    </button>
                    <button type="button" aria-label="Share" className={`${styles.footerAction} pressable`} onClick={handleShare}>
                        <ShareOutlinedIcon fontSize="small" />
                    </button>
                </Box>
            </Box>
        </Box>
    );
}

export default NewsDetail;
