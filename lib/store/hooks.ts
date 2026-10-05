import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

/**
 * Typed wrappers around useDispatch / useSelector.
 * Use these throughout the app instead of the plain react-redux hooks
 * so TypeScript can fully infer action types and state shape.
 */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
