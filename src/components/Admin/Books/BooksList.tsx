import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    IconButton,
    Pagination,
    Rating,
    Typography,
} from '@mui/material';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import ScheduleOutlinedIcon from '@mui/icons-material/ScheduleOutlined';
import type { ChangeEvent } from 'react';
import { Link } from 'react-router';
import type { Book } from '../../../api';
import styles from './books.module.css';
import { buildAssetUrl } from './use-books';
import { DeleteOutlineOutlined } from '@mui/icons-material';

interface BooksListProps {
    booksList: Book[];
    page: number;
    totalPages: number;
    loading: boolean;
    errorMessage: string;
    handlePageChange: (event: ChangeEvent<unknown>, nextPage: number) => void;
    bookToDelete: Book | null;
    isDeleting: boolean;
    deleteError: string;
    openDeleteDialog: (book: Book) => void;
    closeDeleteDialog: () => void;
    confirmDelete: () => void;
}

function BooksList({
    booksList,
    page,
    totalPages,
    loading,
    errorMessage,
    handlePageChange,
    bookToDelete,
    isDeleting,
    deleteError,
    openDeleteDialog,
    closeDeleteDialog,
    confirmDelete,
}: BooksListProps) {
    return (
        <Box className={styles.listSection}>
            <Typography variant="h5" className={styles.listTitle}>
                Existing Books
            </Typography>

            {loading && (
                <Typography variant="body2" className={styles.statusText}>
                    Loading books...
                </Typography>
            )}

            {!loading && errorMessage && (
                <Typography variant="body2" color="error">
                    {errorMessage}
                </Typography>
            )}

            {!loading && !errorMessage && booksList.length === 0 && (
                <Typography variant="body2" className={styles.statusText}>
                    No books found.
                </Typography>
            )}

            {!loading && !errorMessage && booksList.length > 0 && (
                <Box className={styles.cardGrid}>
                    {booksList.map((book) => {
                        const coverImageUrl = buildAssetUrl(book.image?.[0]?.name);

                        return (
                            <Card key={book._id ?? book.name} className={styles.bookCard}>
                                <IconButton
                                    aria-label={`Delete ${book.name}`}
                                    size="small"
                                    className={styles.deleteIconButton}
                                    onClick={() => openDeleteDialog(book)}
                                >
                                    <DeleteOutlineOutlined fontSize="small" />
                                </IconButton>
                                <Link to={`/admin/books/${book._id ?? ''}`} className={styles.coverWrapper}>
                                    {coverImageUrl ? (
                                        <img src={coverImageUrl} alt={book.name} className={styles.coverImage} />
                                    ) : (
                                        <MenuBookOutlinedIcon className={styles.coverPlaceholderIcon} />
                                    )}
                                </Link>

                                <CardContent className={styles.cardContent}>
                                    <Link to={`/admin/books/${book._id ?? ''}`} className={styles.bookTitleLink}>
                                        <Typography className={styles.bookTitle}>{book.name}</Typography>
                                    </Link>
                                    <Typography className={styles.bookAuthor}>by {book.authorName}</Typography>

                                    <Typography className={styles.bookAbout}>{book.aboutTheBook}</Typography>

                                    <Box className={styles.ratingsRow}>
                                        {book.categoryRatings.map((categoryRating) => (
                                            <Box key={categoryRating.category} className={styles.ratingItem}>
                                                <Chip
                                                    label={categoryRating.category}
                                                    size="small"
                                                    className={styles.categoryChip}
                                                />
                                                <Rating value={categoryRating.rating} readOnly size="small" />
                                            </Box>
                                        ))}
                                    </Box>

                                    <Box className={styles.readDurationRow}>
                                        <CategoryOutlinedIcon fontSize="small" className={styles.readDurationIcon} />
                                        {/* <Typography className={styles.readDurationText}>{book.category}</Typography> */}
                                        {
                                            book.category.map((cat) => (
                                                <Chip key={cat} label={cat} size="small" className={styles.categoryChip} />
                                            ))
                                        }
                                    </Box>
                                    <Box className={styles.readDurationRow}>
                                        <ScheduleOutlinedIcon fontSize="small" className={styles.readDurationIcon} />
                                        <Typography className={styles.readDurationText}>{book.readDuration}</Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        );
                    })}
                </Box>
            )}

            {!loading && !errorMessage && booksList.length > 0 && (
                <Box className={styles.paginationWrapper}>
                    <Pagination page={page} count={totalPages} onChange={handlePageChange} color="primary" />
                </Box>
            )}

            <Dialog open={Boolean(bookToDelete)} onClose={closeDeleteDialog} aria-labelledby="delete-book-title">
                <DialogTitle id="delete-book-title">Delete book</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        {bookToDelete ? `Do you really want to delete "${bookToDelete.name}"?` : 'Do you really want to delete?'}
                    </DialogContentText>
                    {deleteError && (
                        <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                            {deleteError}
                        </Typography>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={closeDeleteDialog} disabled={isDeleting} color="inherit">
                        Cancel
                    </Button>
                    <Button onClick={confirmDelete} disabled={isDeleting} className={styles.deleteDialogButton}>
                        {isDeleting ? 'Deleting...' : 'Delete'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default BooksList;
