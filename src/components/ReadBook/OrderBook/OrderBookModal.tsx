import { Button, CircularProgress, Dialog, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import readStyles from '../../Read/read.module.css';
import styles from './order-book.module.css';
import useOrderBook from './use-order-book';

interface OrderBookModalProps {
    open: boolean;
    onClose: () => void;
    title: string;
    author: string;
    categories: string[];
    coverImageUrl: string;
}

function OrderBookModal({ open, onClose, title, author, categories, coverImageUrl }: OrderBookModalProps) {
    const { isSubmitting, handlePlaceOrder } = useOrderBook({ title, author }, onClose);

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="xs"
            slotProps={{ paper: { className: styles.paper } }}
        >
            <IconButton aria-label="Close" onClick={onClose} className={styles.closeButton} size="small">
                <CloseIcon fontSize="small" />
            </IconButton>

            <article className={`${readStyles.dayCard} ${styles.card}`}>
                <div className={readStyles.dayCover}>
                    {coverImageUrl ? (
                        <img src={coverImageUrl} alt={title} className={readStyles.coverImage} />
                    ) : (
                        <MenuBookOutlinedIcon className={readStyles.coverPlaceholderIcon} />
                    )}
                </div>
                <h3 className={readStyles.dayTitle}>{title}</h3>
                {categories.length > 0 && <p className={readStyles.dayMeta}>{categories.join(' · ')}</p>}
            </article>

            <p className={styles.message}>
                Inventory is coming up soon, for now, just place the order here and we'll reach out to you with more details.
            </p>

            <Button
                className={styles.orderButton}
                onClick={handlePlaceOrder}
                disabled={isSubmitting}
                startIcon={isSubmitting ? <CircularProgress size={16} color="inherit" /> : null}
            >
                Place order
            </Button>
        </Dialog>
    );
}

export default OrderBookModal;
