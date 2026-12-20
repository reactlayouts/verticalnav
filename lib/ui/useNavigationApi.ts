import { useCallback, useState } from "react";

export const useNavigationApi = () => {
    const [open, setOpen] = useState<boolean>(false);
    const [bottomMenuOpen, setBottomMenuOpen] = useState<boolean>(false);
    const toggleMenu = useCallback(
        () => setOpen(o => !o),
        []
    );
    const toggleBottomMenu = useCallback(
        () => setBottomMenuOpen(o => !o),
        []
    );
    const closeMenu = useCallback(() => {
        setOpen(false);
        setBottomMenuOpen(false);
    }, []);
    const closeBottomMenu = useCallback(() => setBottomMenuOpen(o => !o), []);

    return {
        open,
        bottomMenuOpen,
        toggleMenu,
        toggleBottomMenu,
        closeMenu,
        closeBottomMenu,
    };
};

export type NavigationApi = ReturnType<typeof useNavigationApi>;
