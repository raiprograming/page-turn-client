import { Box, Chip, Pagination, Typography } from '@mui/material';
import styles from './requests.module.css';
import useRequests from './use-requests';

const formatRequestType = (type: string) =>
    type
        .split('_')
        .filter(Boolean)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

function Requests() {
    const { requests, page, totalPages, total, loading, errorMessage, handlePageChange } = useRequests();

    return (
        <Box className={styles.page}>
            <Box className={styles.header}>
                <Typography variant="h5" className={styles.title}>
                    User Requests
                </Typography>
                {total > 0 && <Chip label={`${total} total`} size="small" className={styles.countChip} />}
            </Box>

            {loading && (
                <Typography variant="body2" className={styles.statusText}>
                    Loading requests...
                </Typography>
            )}

            {!loading && errorMessage && (
                <Typography variant="body2" color="error">
                    {errorMessage}
                </Typography>
            )}

            {!loading && !errorMessage && requests.length === 0 && (
                <Typography variant="body2" className={styles.statusText}>
                    No requests found.
                </Typography>
            )}

            {!loading && !errorMessage && requests.length > 0 && (
                <Box className={styles.list}>
                    {requests.map((request) => (
                        <article key={request.req_id} className={styles.card}>
                            <div className={styles.cardHeader}>
                                <Chip label={formatRequestType(request.req_type)} size="small" className={styles.typeChip} />
                                <span className={styles.date}>{request.requested_at}</span>
                            </div>

                            <dl className={styles.fields}>
                                <div className={`${styles.field} ${styles.fieldWide}`}>
                                    <dt className={styles.label}>Request Title</dt>
                                    <dd className={styles.titleValue}>{request.req_meta}</dd>
                                </div>
                                <div className={styles.field}>
                                    <dt className={styles.label}>Request Type</dt>
                                    <dd className={styles.value}>{request.req_type}</dd>
                                </div>
                                <div className={styles.field}>
                                    <dt className={styles.label}>Requested By</dt>
                                    <dd className={styles.value}>{request.user_email}</dd>
                                </div>
                                <div className={styles.field}>
                                    <dt className={styles.label}>Requested At</dt>
                                    <dd className={styles.value}>{request.requested_at}</dd>
                                </div>
                                <div className={styles.field}>
                                    <dt className={styles.label}>Request ID</dt>
                                    <dd className={styles.value}>{request.req_id}</dd>
                                </div>
                                <div className={styles.field}>
                                    <dt className={styles.label}>Record ID</dt>
                                    <dd className={styles.value}>{request._id}</dd>
                                </div>
                                <div className={`${styles.field} ${styles.fieldWide}`}>
                                    <dt className={styles.label}>Extras</dt>
                                    <dd className={styles.value}>
                                        <pre className={styles.json}>{JSON.stringify(request.extras ?? {}, null, 2)}</pre>
                                    </dd>
                                </div>
                            </dl>
                        </article>
                    ))}
                </Box>
            )}

            {!loading && !errorMessage && requests.length > 0 && (
                <Box className={styles.paginationWrapper}>
                    <Pagination page={page} count={totalPages} onChange={handlePageChange} color="primary" />
                </Box>
            )}
        </Box>
    );
}

export default Requests;
