import { useSyncExternalStore } from 'react';

interface UIState {
  isSidebarOpen: boolean;
}

let uiState: UIState = {
  isSidebarOpen: true,
};

const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): UIState {
  return uiState;
}

function setUIState(newState: UIState): void {
  uiState = newState;

  listeners.forEach((listener) => {
    listener();
  });
}

export const uiStore = {
  getState: getSnapshot,

  setSidebarOpen(isSidebarOpen: boolean): void {
    setUIState({ isSidebarOpen });
  },

  toggleSidebar(): void {
    setUIState({
      isSidebarOpen: !uiState.isSidebarOpen,
    });
  },

  reset(): void {
    setUIState({ isSidebarOpen: true });
  },

  subscribe,
};

export function useUIStore(): UIState {
  return useSyncExternalStore(subscribe, getSnapshot);
}
