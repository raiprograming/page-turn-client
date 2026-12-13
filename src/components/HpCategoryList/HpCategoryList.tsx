import type { CSSProperties } from 'react';
import styles from './HpCategoryList.module.css';
import useHpCategoryList from './use-hp-category-list';

interface HpCategoryListProps {
    entity: string;
    type: string;
    itemBackground?: string;
}

function HpCategoryList({ entity, type, itemBackground }: HpCategoryListProps) {
    const {
        options,
        loading,
        selectedValue,
        selectedRef,
        listRef,
        isScrolling,
        canScrollLeft,
        canScrollRight,
        handleScroll,
        handleSelect,
    } = useHpCategoryList(entity, type);

    if (loading) {
        return (
            <div className={styles.list} aria-hidden="true">
                {[72, 96, 64, 88, 80].map((width) => (
                    <span key={width} className={styles.skeleton} style={{ width }} />
                ))}
            </div>
        );
    }

    if (!options.length) {
        return null;
    }

    return (
        <div
            ref={listRef}
            className={`${styles.list} ${styles.scrollable} ${isScrolling ? styles.scrolling : ''}`}
            data-fade-left={canScrollLeft}
            data-fade-right={canScrollRight}
            style={itemBackground ? ({ '--item-bg': itemBackground } as CSSProperties) : undefined}
            onScroll={handleScroll}
            role="group"
            aria-label="Categories"
        >
            {options.map(({ value, name }) => {
                const isSelected = value === selectedValue;

                return (
                    <button
                        key={value}
                        type="button"
                        ref={isSelected ? selectedRef : undefined}
                        aria-pressed={isSelected}
                        className={`${styles.item} ${isSelected ? styles.selected : ''}`}
                        onClick={() => handleSelect(value)}
                    >
                        {name}
                    </button>
                );
            })}
        </div>
    );
}

export default HpCategoryList;
