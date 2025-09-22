"use client";
import { create } from "zustand";

type NewsItem = {
  id: string; // เปลี่ยนเป็น string
  title: string;
  body: string;
};

type NewsState = {
  items: NewsItem[];
  add: (title: string, body: string) => void;
};

export const useNews = create<NewsState>((set) => ({
  items: [],
  add: (title, body) =>
    set((state) => ({
      items: [
        { id: crypto.randomUUID(), title, body },
        ...state.items,
      ],
    })),
}));