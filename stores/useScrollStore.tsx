import { create } from "zustand";

interface ScrollStoreState {
 isHeaderSticky: boolean;
 scrollDirection: "up" | "down";
 isFooterSticky: boolean;
 isPageScrollable: boolean;
}

interface ScrollStoreActions {
 setIsHeaderSticky: (val: boolean) => void;
 setScrollDirection: (val: "up" | "down") => void;
 setIsFooterSticky: (val: boolean) => void;
 setIsPageScrollable: (val: boolean) => void;
}

const useScrollStore = create<ScrollStoreState & ScrollStoreActions>((set) => ({
 isHeaderSticky: false,
 scrollDirection: "up",
 isFooterSticky: true,
 isPageScrollable: true,
 setIsHeaderSticky: (val) => set({ isHeaderSticky: val }),
 setScrollDirection: (val) => set({ scrollDirection: val }),
 setIsFooterSticky: (val) => set({ isFooterSticky: val }),
 setIsPageScrollable: (val) => set({ isPageScrollable: val }),
}));

export default useScrollStore;
