import { describe, it, expect } from 'vitest';
import { reducer } from '@/hooks/use-toast';

describe('toast reducer', () => {
  const initialState = { toasts: [] };

  describe('ADD_TOAST', () => {
    it('adds a toast to empty state', () => {
      const toast = { id: '1', title: 'Hello', open: true };
      const result = reducer(initialState, { type: 'ADD_TOAST', toast });

      expect(result.toasts).toHaveLength(1);
      expect(result.toasts[0]).toEqual(toast);
    });

    it('prepends new toast (most recent first)', () => {
      const state = {
        toasts: [{ id: '1', title: 'First', open: true }],
      };
      const toast = { id: '2', title: 'Second', open: true };
      const result = reducer(state, { type: 'ADD_TOAST', toast });

      expect(result.toasts[0].id).toBe('2');
    });

    it('enforces toast limit of 1', () => {
      const state = {
        toasts: [{ id: '1', title: 'First', open: true }],
      };
      const toast = { id: '2', title: 'Second', open: true };
      const result = reducer(state, { type: 'ADD_TOAST', toast });

      expect(result.toasts).toHaveLength(1);
      expect(result.toasts[0].id).toBe('2');
    });
  });

  describe('UPDATE_TOAST', () => {
    it('updates an existing toast by id', () => {
      const state = {
        toasts: [{ id: '1', title: 'Original', open: true }],
      };
      const result = reducer(state, {
        type: 'UPDATE_TOAST',
        toast: { id: '1', title: 'Updated' },
      });

      expect(result.toasts[0].title).toBe('Updated');
      expect(result.toasts[0].open).toBe(true);
    });

    it('does not update non-matching toasts', () => {
      const state = {
        toasts: [{ id: '1', title: 'Original', open: true }],
      };
      const result = reducer(state, {
        type: 'UPDATE_TOAST',
        toast: { id: '999', title: 'Updated' },
      });

      expect(result.toasts[0].title).toBe('Original');
    });
  });

  describe('DISMISS_TOAST', () => {
    it('sets open to false for specific toast', () => {
      const state = {
        toasts: [
          { id: '1', title: 'Toast 1', open: true },
          { id: '2', title: 'Toast 2', open: true },
        ],
      };
      const result = reducer(state, { type: 'DISMISS_TOAST', toastId: '1' });

      expect(result.toasts[0].open).toBe(false);
      expect(result.toasts[1].open).toBe(true);
    });

    it('dismisses all toasts when no toastId', () => {
      const state = {
        toasts: [
          { id: '1', title: 'Toast 1', open: true },
          { id: '2', title: 'Toast 2', open: true },
        ],
      };
      const result = reducer(state, { type: 'DISMISS_TOAST' });

      expect(result.toasts.every((t) => t.open === false)).toBe(true);
    });
  });

  describe('REMOVE_TOAST', () => {
    it('removes a specific toast by id', () => {
      const state = {
        toasts: [
          { id: '1', title: 'Toast 1' },
          { id: '2', title: 'Toast 2' },
        ],
      };
      const result = reducer(state, { type: 'REMOVE_TOAST', toastId: '1' });

      expect(result.toasts).toHaveLength(1);
      expect(result.toasts[0].id).toBe('2');
    });

    it('removes all toasts when toastId is undefined', () => {
      const state = {
        toasts: [
          { id: '1', title: 'Toast 1' },
          { id: '2', title: 'Toast 2' },
        ],
      };
      const result = reducer(state, { type: 'REMOVE_TOAST' });

      expect(result.toasts).toEqual([]);
    });

    it('handles removing from empty state', () => {
      const result = reducer(initialState, { type: 'REMOVE_TOAST', toastId: '1' });
      expect(result.toasts).toEqual([]);
    });
  });
});
