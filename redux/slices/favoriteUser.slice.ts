import { createSlice } from '@reduxjs/toolkit';

interface User {
  id: number;
  name: string;
  favorite: boolean;
}

interface FavoriteUserState {
  list: User[];
}

const initialState: FavoriteUserState = {
  list: [
    { id: 1, name: 'Nguyễn Văn A', favorite: true },
    { id: 2, name: 'Nguyễn Văn B', favorite: true },
    { id: 3, name: 'Nguyễn Văn C', favorite: false },
    { id: 4, name: 'Nguyễn Văn D', favorite: false },
    { id: 5, name: 'Trần Thị E', favorite: false },
  ],
};

const favoriteUserSlice = createSlice({
  name: 'favoriteUsers',
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const user = state.list.find(u => u.id === action.payload);
      if (user) {
        user.favorite = !user.favorite;
      }
    },
  },
});

export const { toggleFavorite } = favoriteUserSlice.actions;
export default favoriteUserSlice.reducer;
