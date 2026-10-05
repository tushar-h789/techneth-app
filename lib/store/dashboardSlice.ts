import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Profile } from '@/types';
import rawData from '@/data/demo-data.json';

// ---------------------------------------------------------------------------
// State Shape
// ---------------------------------------------------------------------------

interface DashboardState {
  selectedId: string;
  activeProfile: Profile;
  isDrawerOpen: boolean;
  isRightDrawerOpen: boolean;
}

const initialState: DashboardState = {
  selectedId: rawData.activeProfile.id,
  activeProfile: rawData.activeProfile as Profile,
  isDrawerOpen: false,
  isRightDrawerOpen: false,
};

// ---------------------------------------------------------------------------
// Slice
// ---------------------------------------------------------------------------

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    /**
     * Sets the selected contact and resolves the full profile from local data.
     * In a real app this would dispatch an async thunk to fetch from an API.
     */
    selectProfile(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.selectedId = id;

      const allContacts = [...rawData.contacts.new, ...rawData.contacts.favorites];
      const found = allContacts.find((c) => c.id === id);
      if (found) {
        state.activeProfile = found as Profile;
      }
    },

    /** Controls the mobile sidebar drawer visibility. */
    setDrawerOpen(state, action: PayloadAction<boolean>) {
      state.isDrawerOpen = action.payload;
    },

    /** Controls the mobile right widgets drawer visibility. */
    setRightDrawerOpen(state, action: PayloadAction<boolean>) {
      state.isRightDrawerOpen = action.payload;
    },
  },
});

export const { selectProfile, setDrawerOpen, setRightDrawerOpen } = dashboardSlice.actions;
export default dashboardSlice.reducer;
