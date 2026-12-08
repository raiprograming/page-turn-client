import { useNavigate } from 'react-router';

const READ_ROUTE = '/read';

function useLibrary() {
    const navigate = useNavigate();

    const handleExploreReading = () => navigate(READ_ROUTE);

    return { readRoute: READ_ROUTE, handleExploreReading };
}

export default useLibrary;
