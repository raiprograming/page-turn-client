import TinderCard from 'react-tinder-card';
import { Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import type { BookPage } from '../../api';
import { buildAssetUrl } from '../Admin/Books/use-books';
import readStyles from '../Read/read.module.css';
import styles from './ReadingView.module.css';
import PageturnTextIcon from '../../assets/pageturn-text-icon.svg';
import useReadingView from './use-reading-view';
import OrderBookModal from './OrderBook/OrderBookModal';

interface ReadingViewProps {
    pages: BookPage[];
    totalPages: number;
    coverImageUrl: string;
    readDuration: string;
    bookName: string;
    authorName: string;
    categories: string[];
}

function ReadingView({ pages, totalPages, coverImageUrl, readDuration, bookName, authorName, categories }: ReadingViewProps) {
    const {
        cardRef,
        bodyRef,
        currentPage,
        isLastPage,
        showCompletion,
        progressPercent,
        pageLabel,
        preventSwipe,
        handleCardLeftScreen,
        handleTurnPage,
        handleWheel,
        handleExit,
        isOrderOpen,
        handleOrderOpen,
        handleOrderClose,
    } = useReadingView(pages, totalPages);

    const imageName = currentPage?.image?.[0]?.name;

    if (showCompletion && currentPage) {
        const lastImageUrl = imageName ? buildAssetUrl(imageName) : coverImageUrl;

        return (
            <div className={styles.root}>
                <div className={styles.completeHeader}>
                    <span className={styles.completeHeaderLabel}>Readers Room</span>
                </div>
                <div className={styles.completeBody}>
                    {lastImageUrl && <img src={lastImageUrl} alt={bookName} className={styles.completeImage} draggable={false} />}
                    <p className={styles.completeLabel}>Your Journey is complete</p>
                    <p className={styles.completeQuote}>{currentPage.summary}</p>
                    <img src={PageturnTextIcon} alt="PageTurn" className={styles.completeIcon} />
                    <div className={styles.journeyStats}>
                        <div className={styles.journeyStat}>
                            <span className={styles.journeyLabel}>The full novel</span>
                            <span className={styles.journeyValue}>A few hours</span>
                        </div>
                        <div className={styles.journeyStat}>
                            <span className={styles.journeyLabel}>Your PageTurn Journey</span>
                            <span className={styles.journeyValue}>{readDuration}</span>
                        </div>
                    </div>
                    <p className={styles.fullStory}>Want the full story?</p>
                    <button type="button" className={styles.originalButton} onClick={handleOrderOpen}>
                        Read the Original Book <ArrowForwardIcon fontSize="small" />
                    </button>
                    <button type="button" className={styles.backLink} onClick={handleExit}>
                        Back to Readers Room
                    </button>
                </div>
                <OrderBookModal
                    open={isOrderOpen}
                    onClose={handleOrderClose}
                    title={bookName}
                    author={authorName}
                    categories={categories}
                    coverImageUrl={coverImageUrl}
                />
            </div>
        );
    }

    return (
        <div className={styles.root} onWheel={handleWheel}>
            <div className={styles.progressSection}>
                <div className={styles.progressTrack}>
                    <div className={styles.progressFill} style={{ width: `${progressPercent}%` }} />
                </div>
                <div className={styles.progressMeta}>
                    <span className={styles.pageLabel}>{pageLabel}</span>
                    <span className={styles.percent}>{progressPercent}% complete</span>
                </div>
            </div>

            {currentPage ? (
                <TinderCard
                    ref={cardRef}
                    key={currentPage._id}
                    className={styles.tinderCard}
                    onCardLeftScreen={handleCardLeftScreen}
                    swipeRequirementType="position"
                    swipeThreshold={100}
                    preventSwipe={preventSwipe}
                >
                    <div className={styles.card}>
                        <div ref={bodyRef} className={`${styles.cardBody} pressable`}>
                            {imageName && (
                                <img
                                    src={buildAssetUrl(imageName)}
                                    alt={currentPage.title}
                                    className={`${styles.pageImage} pressable`}
                                    draggable={false}
                                />
                            )}
                            <h2 className={`${styles.pageTitle} pressable`}>{currentPage.title}</h2>
                            <p className={`${styles.summary} pressable`}>{currentPage.summary}</p>
                            {currentPage.highlight && (
                                <p className={`${styles.highlight} pressable`}>{currentPage.highlight}</p>
                            )}
                        </div>
                    </div>
                </TinderCard>
            ) : (
                <Typography className={readStyles.pageSubtitle}>This book has no pages yet.</Typography>
            )}

            <div className={styles.footer}>
                <button type="button" className={styles.exitButton} onClick={handleExit}>
                    Exit Reading View
                </button>
                {!isLastPage && (
                    <button type="button" className={styles.turnButton} onClick={handleTurnPage}>
                        Turn the page <ArrowForwardIcon fontSize="small" />
                    </button>
                )}
            </div>
        </div>
    );
}

export default ReadingView;
