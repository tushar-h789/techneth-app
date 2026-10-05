'use client';

import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';

/**
 * Client-side wrapper that provides the Redux store to all children.
 * Needed because the root layout is a Server Component.
 */
export default function StoreProvider({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}
