import { useRef } from 'react';
import TinderCard from 'react-tinder-card';
import { Link } from 'react-router';
import { Box, Typography } from '@mui/material';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import HpCategoryList from '../HpCategoryList/HpCategoryList';
import useNews from './use-news';
import styles from './news.module.css';

interface TinderCardApi {
    swipe: (dir?: 'left' | 'right' | 'up' | 'down') => Promise<void>;
    restoreCard: () => Promise<void>;
}

function News() {
    const {
        currentNews,
        hasMoreNews,
        isAtFirstItem,
        isSpecificView,
        loading,
        errorMessage,
        handleCardLeftScreen,
        handleScroll,
        handleSave,
        handleShare,
        getCoverImageUrl,
        startFresh,
        exitSpecificView,
    } = useNews();
    const cardRef = useRef<TinderCardApi | null>(null);

    const handleSwipeNext = () => {
        void cardRef.current?.swipe('left');
    };

    const handleFooterAction = () => {
        if (isSpecificView) {
            exitSpecificView();
            return;
        }

        handleSwipeNext();
    };

    const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
        handleScroll(event.deltaX);
    };

    const renderFilterRow = (showDot: boolean) => (
        <Box className={styles.filterRow}>
            <Box className={styles.filterList}>
                <HpCategoryList entity="news" type="category" itemBackground="#f3f4f6" />
            </Box>
            {showDot && currentNews && <span data-type={currentNews.criticality} className={styles.liveDot} />}
        </Box>
    );

    if (loading) {
        return (
            <Box className={styles.page}>
                {renderFilterRow(false)}
                <Typography className={styles.statusText}>Loading news feed...</Typography>
            </Box>
        );
    }

    if (errorMessage) {
        return (
            <Box className={styles.page}>
                {renderFilterRow(false)}
                <Typography className={styles.statusText} color="error">
                    {errorMessage}
                </Typography>
            </Box>
        );
    }

    if (!hasMoreNews || !currentNews) {
        return (
            <Box className={styles.page} onWheel={handleWheel}>
                {renderFilterRow(false)}
                <Typography className={styles.statusText}>You're all caught up. No more news for now.</Typography>
                <button type="button" className={`${styles.link} ${styles.startFreshAction}`} onClick={startFresh}>
                    Start fresh
                </button>
            </Box>
        );
    }

    return (
        <Box className={styles.page} onWheel={handleWheel}>
            {/* {renderFilterRow(true)} */}
            <Box className={styles.filterRow}>
            <Box className={styles.filterList}>
                <HpCategoryList entity="news" type="category" itemBackground="#f3f4f6" />
            </Box>
            {currentNews && <span data-type={currentNews.criticality} className={styles.liveDot} />}
        </Box>
            <Box className={styles.feed}>
            <TinderCard
                ref={cardRef}
                key={currentNews._id ?? currentNews.title}
                className={styles.tinderCard}
                onCardLeftScreen={handleCardLeftScreen}
                swipeRequirementType='position'
                swipeThreshold={100}
                preventSwipe={isAtFirstItem ? ['up', 'down', 'right'] : ['up', 'down']}
            >
                <Box className={styles.card}>
                    <Box className={styles.titleRow}>
                        <Typography className={styles.title}>{currentNews.title}</Typography>
                        <Box className={styles.metaRow}>
                            <Typography className={styles.category}>{currentNews.category}</Typography>
                            <Typography className={styles.meta}>{"- "}{currentNews.readDuration}</Typography>
                        </Box>
                    </Box>


                    <Box className={styles.coverImageWrapper}>
                        <img src={getCoverImageUrl(currentNews)} alt={currentNews.title} className={styles.coverImage} />
                    </Box>

                    <Box className={styles.contentWrapper}>
                        <p className={styles.content}>{currentNews.summary}</p>
                    </Box>

                    <Box className={styles.readMore}>
                        <Link to={`/news/${currentNews._id}`} className={`${styles.link} ${styles.readMoreLink}`}>
                            Click here to read more
                        </Link>
                    </Box>

                    <Box className={styles.tipBox}>
                        <LightbulbOutlinedIcon className={styles.tipIcon} />
                        <Typography className={styles.tipText}>{currentNews.whyItMatters}</Typography>
                    </Box>

                    <Box className={styles.footer}>
                        <button type="button" aria-label="Save" className={`${styles.footerAction} pressable`} onClick={handleSave}>
                            <BookmarkBorderIcon fontSize="small" />
                        </button>
                        <button type="button" aria-label="Share" className={`${styles.footerAction} pressable`} onClick={handleShare}>
                            <ShareOutlinedIcon fontSize="small" />
                        </button>
                        <button type="button" className={`${styles.swipeNextAction} pressable`} onClick={handleFooterAction}>
                            {isSpecificView ? 'Read more' : 'Swipe for next news'}
                            <ArrowForwardIcon fontSize="small" />
                        </button>
                    </Box>
                </Box>
            </TinderCard>
            </Box>
        </Box>
    );
}

export default News;
