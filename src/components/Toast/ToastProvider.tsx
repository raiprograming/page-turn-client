import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { Alert, Snackbar } from '@mui/material';
import { ToastContext, type ToastSeverity } from './toast-context';

interface ToastState {
    open: boolean;
    message: string;
    severity: ToastSeverity;
}

function ToastProvider({ children }: { children: ReactNode }) {
    const [toast, setToast] = useState<ToastState>({ open: false, message: '', severity: 'success' });

    const showToast = useCallback((message: string, severity: ToastSeverity = 'success') => {
        setToast({ open: true, message, severity });
    }, []);

    const closeToast = () => setToast((current) => ({ ...current, open: false }));

    const value = useMemo(() => ({ showToast }), [showToast]);

    return (
        <ToastContext.Provider value={value}>
            {children}
            {/* Rendered outside the page layout so it is never covered by the navbar or bottom nav */}
            <Snackbar
                open={toast.open}
                autoHideDuration={4000}
                onClose={closeToast}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                sx={{ bottom: { xs: 'calc(clamp(52px, 9dvh, 72px) + 16px) !important', md: '24px !important' }, zIndex: 1500 }}
            >
                <Alert onClose={closeToast} severity={toast.severity} variant="filled" sx={{ width: '100%' }}>
                    {toast.message}
                </Alert>
            </Snackbar>
        </ToastContext.Provider>
    );
}

export default ToastProvider;
