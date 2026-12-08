import { useEffect } from 'react';
import { useLocation } from 'react-router';
import IsUserLoggedIn from '../helpers/IsUserLoggedIn';
import useToast from '../components/Toast/use-toast';

function useProtectedUserRoute() {
    const location = useLocation();
    const { showToast } = useToast();
    const isLoggedIn = IsUserLoggedIn();

    useEffect(() => {
        if (!isLoggedIn) {
            showToast('Please login to continue', 'warning');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isLoggedIn]);

    // Remembered so use-login can send the user back after login (survives the Google redirect)
    const rememberRedirect = () => sessionStorage.setItem('postLoginRedirect', location.pathname + location.search);

    return { isLoggedIn, rememberRedirect };
}

export default useProtectedUserRoute;
