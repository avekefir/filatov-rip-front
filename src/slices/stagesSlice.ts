import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../api'; 
import type { DevelopmentStage } from '../modules/mock';
import { MOCK_STAGES } from '../modules/mock';
import { logoutUserAsync } from './userSlice'; 

interface StagesState {
  searchValue: string;
  stages: DevelopmentStage[]; 
  loading: boolean;
}

const initialState: StagesState = {
  searchValue: '',
  stages: [],
  loading: false,
};

// Используем сгенерированное API
export const getStagesList = createAsyncThunk(
  'stages/getStagesList',
  async (_, { getState, rejectWithValue }) => {
    const { stages }: any = getState();
    try {
      const response = await api.api.developmentStagesApiControllerGetAll({
          search: stages.searchValue 
      });
      return response.data;
    } catch (error) {
      return rejectWithValue('Ошибка при загрузке данных');
    }
  }
);

const stagesSlice = createSlice({
  name: 'stages',
  initialState,
  reducers: {
    // Сохраняем значение поиска, чтобы оно не пропадало при переходе между страницами
    setSearchValue(state, action) {
      state.searchValue = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getStagesList.pending, (state) => {
        state.loading = true;
      })
      .addCase(getStagesList.fulfilled, (state, action) => {
        state.loading = false;
        state.stages = action.payload as unknown as any[];
      })
      .addCase(logoutUserAsync.fulfilled, (state) => {
        state.searchValue = ''; // Сбрасываем поиск при выходе
        state.stages = []; // Очищаем список (опционально)
      })
      .addCase(getStagesList.rejected, (state) => {
        state.loading = false;
          state.stages = MOCK_STAGES.filter(item => 
            item.stageName.toLowerCase().includes(state.searchValue.toLowerCase())
          );
      });
  },
});

export const { setSearchValue } = stagesSlice.actions;
export default stagesSlice.reducer;