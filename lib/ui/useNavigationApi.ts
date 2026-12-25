import { useCallback, useState } from "react";

export const useNavigationApi = () => {
    const [open, setOpen] = useState<boolean>(false);
    const [bottomNavOpen, setBottomNavOpen] = useState<boolean>(false);
    const toggleNav = useCallback(
        () => setOpen(o => !o),
        []
    );
    const toggleBottomNav = useCallback(
        () => setBottomNavOpen(o => !o),
        []
    );
    const closeNav = useCallback(() => {
        setOpen(false);
        setBottomNavOpen(false);
    }, []);
    const closeBottomNav = useCallback(() => setBottomNavOpen(o => !o), []);

    return {
        open,
        bottomNavOpen,
        toggleNav,
        toggleBottomNav,
        closeNav,
        closeBottomNav,
    };
};

export type NavigationApi = ReturnType<typeof useNavigationApi>;
