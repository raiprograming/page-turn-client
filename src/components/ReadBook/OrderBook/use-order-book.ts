import { useState } from 'react';
import { userRequestService } from '../../../api';
import { useAppSelector } from '../../../store/hooks';
import useToast from '../../Toast/use-toast';

interface OrderBookDetails {
    title: string;
    author: string;
}

function useOrderBook({ title, author }: OrderBookDetails, onClose: () => void) {
    const userEmail = useAppSelector((state) => state.user.userInfo?.email);
    const { showToast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handlePlaceOrder = async () => {
        if (!userEmail) {
            showToast('Please sign in to place an order.', 'error');
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await userRequestService.addUserRequest({
                user_email: userEmail,
                req_meta: title,
                req_type: 'order',
                extras: { author, purpose: 'Order Request' },
            });

            if (userRequestService.isUserRequestError(response)) {
                throw new Error(response.error);
            }

            showToast("Order request placed. We'll reach out to you with more details.", 'success');
            onClose();
        } catch (error: unknown) {
            showToast(error instanceof Error ? error.message : 'Unable to place your order. Please try again.', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return { isSubmitting, handlePlaceOrder };
}

export default useOrderBook;
