import { Link } from 'react-router';
import LocalLibraryIcon from '@mui/icons-material/LocalLibrary';
import styles from './library.module.css';
import useLibrary from './use-library';

function Library() {
    const { readRoute } = useLibrary();

    return (
        <div className={styles.page}>
            <section className={styles.card}>
                <div className={styles.iconWrap}>
                    <LocalLibraryIcon sx={{ fontSize: 44 }} />
                </div>
                <span className={styles.badge}>Coming soon</span>
                <h1 className={styles.title}>Library</h1>
                <p className={styles.message}>
                    Library module is under progress, we'll launch it soon.
                </p>
                <p className={styles.message}>
                    Meanwhile, please explore our{' '}
                    <Link to={readRoute} className={styles.link}>
                        reading module →
                    </Link>
                </p>
            </section>
        </div>
    );
}

export default Library;
