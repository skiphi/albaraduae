import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/data/products';

export type QuoteItem = {
  id: string;
  slug: string;
  name: string;
  sku: string;
  price: number;
  image: string;
  quantity: number;
};

type QuoteState = {
  items: QuoteItem[];
  isOpen: boolean;
  add: (p: Product, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
};

export const useQuote = create<QuoteState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      add: (p, qty = 1) =>
        set((s) => {
          const existing = s.items.find((i) => i.id === p.id);
          if (existing) {
            return {
              items: s.items.map((i) =>
                i.id === p.id ? { ...i, quantity: i.quantity + qty } : i
              ),
              isOpen: true,
            };
          }
          return {
            items: [
              ...s.items,
              {
                id: p.id,
                slug: p.slug,
                name: p.name,
                sku: p.sku,
                price: p.price,
                image: p.image,
                quantity: qty,
              },
            ],
            isOpen: true,
          };
        }),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      setQty: (id, qty) =>
        set((s) => ({
          items: s.items.map((i) => (i.id === id ? { ...i, quantity: Math.max(1, qty) } : i)),
        })),
      clear: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
    }),
    { name: 'barad-quote' }
  )
);
