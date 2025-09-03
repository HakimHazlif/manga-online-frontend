'use client';

import { AppStore, makeStore } from '@/lib/store/store';
import { ReactNode, useRef } from 'react';
import { Provider } from 'react-redux';
import { UiProvider } from '@/components/ui/provider';

// redux
let store: AppStore;

// provider component for query client and redux store
function Providers({ children }: { children: ReactNode }) {
  // redux
  const storeRef = useRef<AppStore>(undefined);
  if (!storeRef.current) {
    if (!store) {
      store = makeStore();
    }
    storeRef.current = store;
  }

  return (
    <Provider store={storeRef.current}>
      <UiProvider>{children}</UiProvider>
    </Provider>
  );
}

export default Providers;
