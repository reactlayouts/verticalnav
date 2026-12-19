import { useCallback, useState } from "react";

export const useNavigationApi = () => {
    const [open, setOpen] = useState<boolean>(false);
    const [userMenuOpen, setUserMenuOpen] = useState<boolean>(false);
    const toggleMenu = useCallback(
        () => setOpen(o => !o),
        []
    );
    const toggleUserMenu = useCallback(
        () => setUserMenuOpen(o => !o),
        []
    );
    const closeMenu = useCallback(() => {
        setOpen(false);
        setUserMenuOpen(false);
    }, []);
    const closeUserMenu = useCallback(() => setUserMenuOpen(o => !o), []);

    return {
        open,
        userMenuOpen,
        toggleMenu,
        toggleUserMenu,
        closeMenu,
        closeUserMenu,
    };
};

export type NavigationApi = ReturnType<typeof useNavigationApi>;
