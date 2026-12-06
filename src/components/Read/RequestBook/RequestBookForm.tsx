import { Button, CircularProgress, InputBase, Typography } from '@mui/material';
import AutoStoriesOutlinedIcon from '@mui/icons-material/AutoStoriesOutlined';
import NotificationsActiveOutlinedIcon from '@mui/icons-material/NotificationsActiveOutlined';
import styles from './request-book.module.css';
import useRequestBook from './use-request-book';
import { CheckCircleOutlineOutlined } from '@mui/icons-material';

interface RequestBookFormProps {
    initialTitle?: string;
}

function RequestBookForm({ initialTitle = '' }: RequestBookFormProps) {
    const {
        title,
        author,
        errorMessage,
        isSubmitting,
        isSuccess,
        handleTitleChange,
        handleAuthorChange,
        handleSubmit,
    } = useRequestBook(initialTitle);

    if (isSuccess) {
        return (
            <div className={`${styles.card} ${styles.successCard}`} role="status">
                <CheckCircleOutlineOutlined className={styles.successIcon} />
                <Typography className={styles.successText}>
                    We have received your request, we will make this book available as soon as possible and notify you.
                </Typography>
            </div>
        );
    }

    return (
        <form className={styles.card} onSubmit={handleSubmit} noValidate>
            <div className={styles.iconBadge}>
                <AutoStoriesOutlinedIcon fontSize="small" />
            </div>
            <h3 className={styles.heading}>Can't find your book?</h3>
            <p className={styles.subheading}>Tell us what you're looking for and we'll add it to the Readers Room.</p>

            <label className={styles.field}>
                <span className={styles.label}>Book title</span>
                <InputBase
                    fullWidth
                    value={title}
                    onChange={handleTitleChange}
                    placeholder="e.g. The Psychology of Money"
                    className={styles.input}
                    inputProps={{ 'aria-label': 'Book title', maxLength: 150 }}
                />
            </label>

            <label className={styles.field}>
                <span className={styles.label}>
                    Author <span className={styles.optional}>(optional)</span>
                </span>
                <InputBase
                    fullWidth
                    value={author}
                    onChange={handleAuthorChange}
                    placeholder="e.g. Morgan Housel"
                    className={styles.input}
                    inputProps={{ 'aria-label': 'Author', maxLength: 100 }}
                />
            </label>

            {errorMessage && (
                <Typography color="error" className={styles.errorText}>
                    {errorMessage}
                </Typography>
            )}

            <Button
                type="submit"
                disabled={isSubmitting}
                className={styles.submitButton}
                startIcon={
                    isSubmitting ? <CircularProgress size={16} color="inherit" /> : <NotificationsActiveOutlinedIcon />
                }
            >
                Make it available &amp; Notify me
            </Button>
        </form>
    );
}

export default RequestBookForm;
