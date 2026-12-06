import { useEffect, useState, type ChangeEvent } from 'react';
import { userRequestService, type UserRequestListItem } from '../../../api';

const PAGE_SIZE = 10;

function useRequests() {
    const [requests, setRequests] = useState<UserRequestListItem[]>([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        let isActive = true;

        const loadRequests = async () => {
            setLoading(true);
            setErrorMessage('');

            try {
                const response = await userRequestService.listUserRequests({ page, limit: PAGE_SIZE });

                if (!isActive) {
                    return;
                }

                if (userRequestService.isUserRequestError(response)) {
                    throw new Error(response.error);
                }

                setRequests(response.requests);
                setTotalPages(Math.max(response.totalPages, 1));
                setTotal(response.total);
            } catch (error: unknown) {
                if (isActive) {
                    setRequests([]);
                    setErrorMessage(error instanceof Error ? error.message : 'Failed to load requests.');
                }
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        };

        void loadRequests();

        return () => {
            isActive = false;
        };
    }, [page]);

    const handlePageChange = (_event: ChangeEvent<unknown>, nextPage: number) => {
        setPage(nextPage);
    };

    return { requests, page, totalPages, total, loading, errorMessage, handlePageChange };
}

export default useRequests;
