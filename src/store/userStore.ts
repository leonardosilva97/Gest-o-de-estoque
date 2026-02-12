// Store: User Management
// Manages user list state

import { create } from 'zustand';
import type { User } from '../domain/entities/User';

interface UserStore {
    users: User[];
    isLoading: boolean;
    error: string | null;

    // Actions
    setUsers: (users: User[]) => void;
    addUser: (user: User) => void;
    updateUser: (user: User) => void;
    removeUser: (userId: string) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
}

export const useUserStore = create<UserStore>((set) => ({
    users: [],
    isLoading: false,
    error: null,

    setUsers: (users) => set({ users }),

    addUser: (user) => set((state) => ({
        users: [...state.users, user]
    })),

    updateUser: (user) => set((state) => ({
        users: state.users.map(u => u.id === user.id ? user : u)
    })),

    removeUser: (userId) => set((state) => ({
        users: state.users.filter(u => u.id !== userId)
    })),

    setLoading: (loading) => set({ isLoading: loading }),

    setError: (error) => set({ error }),
}));
