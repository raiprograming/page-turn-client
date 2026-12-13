import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import { hyperParameterService, type HyperParameterOption } from '../../api';

export const CATEGORY_PARAM = 'category';

function useHpCategoryList(entity: string, type: string) {
    const [searchParams, setSearchParams] = useSearchParams();
    const [loaded, setLoaded] = useState<{ key: string; options: HyperParameterOption[] }>({ key: '', options: [] });
    const selectedRef = useRef<HTMLButtonElement | null>(null);
    const listRef = useRef<HTMLDivElement | null>(null);
    const scrollTimeoutRef = useRef<number | undefined>(undefined);
    const [isScrolling, setIsScrolling] = useState(false);
    const [scrollState, setScrollState] = useState({ canScrollLeft: false, canScrollRight: false });
    const selectedValue = searchParams.get(CATEGORY_PARAM) ?? '';
    const key = `${entity}:${type}`;

    useEffect(() => {
        let isActive = true;

        const load = async () => {
            try {
                const response = await hyperParameterService.getHyperParameters(entity, type);

                if (isActive) {
                    setLoaded({ key, options: Array.isArray(response) ? (response as HyperParameterOption[]) : [] });
                }
            } catch {
                if (isActive) {
                    setLoaded({ key, options: [] });
                }
            }
        };

        void load();

        return () => {
            isActive = false;
        };
    }, [entity, type, key]);

    useEffect(() => {
        selectedRef.current?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }, [selectedValue, loaded]);

    const updateScrollState = useCallback(() => {
        const list = listRef.current;

        if (!list) {
            return;
        }

        const canScrollLeft = list.scrollLeft > 4;
        const canScrollRight = list.scrollLeft + list.clientWidth < list.scrollWidth - 4;

        setScrollState((previous) =>
            previous.canScrollLeft === canScrollLeft && previous.canScrollRight === canScrollRight
                ? previous
                : { canScrollLeft, canScrollRight },
        );
    }, []);

    useEffect(() => {
        updateScrollState();
        window.addEventListener('resize', updateScrollState);

        return () => window.removeEventListener('resize', updateScrollState);
    }, [updateScrollState, loaded]);

    useEffect(() => () => window.clearTimeout(scrollTimeoutRef.current), []);

    const handleScroll = () => {
        updateScrollState();
        setIsScrolling(true);
        window.clearTimeout(scrollTimeoutRef.current);
        scrollTimeoutRef.current = window.setTimeout(() => setIsScrolling(false), 700);
    };

    const handleSelect = (value: string) => {
        setSearchParams((previous) => {
            const next = new URLSearchParams(previous);

            if (previous.get(CATEGORY_PARAM) === value) {
                next.delete(CATEGORY_PARAM);
            } else {
                next.set(CATEGORY_PARAM, value);
            }

            return next;
        });
    };

    return {
        options: loaded.key === key ? loaded.options : [],
        loading: loaded.key !== key,
        selectedValue,
        selectedRef,
        listRef,
        isScrolling,
        canScrollLeft: scrollState.canScrollLeft,
        canScrollRight: scrollState.canScrollRight,
        handleScroll,
        handleSelect,
    };
}

export default useHpCategoryList;
