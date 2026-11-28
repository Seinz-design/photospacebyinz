import { create } from 'zustand'

export const LAYOUT_OPTIONS = [
    {
        id: 'strip',
        title: 'Photo Strip',
        description: '4 foto vertikal',
        photoCount: 4,
    },
    {
        id: 'grid',
        title: 'Grid 2×2',
        description: '4 foto dalam grid',
        photoCount: 4,
    },
]

const usePhotoboothStore = create((set) => ({
    selectedLayout: 'strip',
    setSelectedLayout: (layoutId) => set({ selectedLayout: layoutId }),
}))

export default usePhotoboothStore
