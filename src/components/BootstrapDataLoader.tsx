'use client';

import { useEffect } from 'react';
import { loadBootstrapDataThunk, loadSpeechTodayThunk } from '@/store/thunks';
import { useAppDispatch } from '@/store';

export const BootstrapDataLoader = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    void dispatch(loadBootstrapDataThunk());
    void dispatch(loadSpeechTodayThunk());
  }, [dispatch]);

  return <>{children}</>;
};
