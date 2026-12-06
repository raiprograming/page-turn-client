import { useState, type ChangeEvent, type FormEvent } from 'react';
import { userRequestService } from '../../../api';
import { useAppSelector } from '../../../store/hooks';

type RequestStatus = 'idle' | 'submitting' | 'success';

function useRequestBook(initialTitle: string) {
    const userEmail = useAppSelector((state) => state.user.userInfo?.email);
    const [title, setTitle] = useState(initialTitle);
    const [author, setAuthor] = useState('');
    const [status, setStatus] = useState<RequestStatus>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const handleTitleChange = (event: ChangeEvent<HTMLInputElement>) => setTitle(event.target.value);
    const handleAuthorChange = (event: ChangeEvent<HTMLInputElement>) => setAuthor(event.target.value);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const trimmedTitle = title.trim();
        const trimmedAuthor = author.trim();

        if (!trimmedTitle) {
            setErrorMessage('Please enter the book title.');
            return;
        }

        if (!userEmail) {
            setErrorMessage('Please sign in to request a book.');
            return;
        }

        setStatus('submitting');
        setErrorMessage('');

        try {
            const response = await userRequestService.addUserRequest({
                user_email: userEmail,
                req_meta: trimmedTitle,
                req_type: 'summary_requested',
                extras: { author: trimmedAuthor },
            });

            if (userRequestService.isUserRequestError(response)) {
                throw new Error(response.error);
            }

            setStatus('success');
        } catch (error: unknown) {
            setStatus('idle');
            setErrorMessage(error instanceof Error ? error.message : 'Unable to submit your request. Please try again.');
        }
    };

    return {
        title,
        author,
        status,
        errorMessage,
        isSubmitting: status === 'submitting',
        isSuccess: status === 'success',
        handleTitleChange,
        handleAuthorChange,
        handleSubmit,
    };
}

export default useRequestBook;
