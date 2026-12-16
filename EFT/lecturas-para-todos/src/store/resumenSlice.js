import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getResumen } from '../services/restApi';

export const fetchResumen = createAsyncThunk('resumen/fetch', () => getResumen());

const initialState = { datos: null, estado: 'idle', error: null };

const resumenSlice = createSlice({
  name: 'resumen',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchResumen.pending, (state) => {
        state.estado = 'loading';
        state.error = null;
      })
      .addCase(fetchResumen.fulfilled, (state, action) => {
        state.estado = 'succeeded';
        state.datos = action.payload;
      })
      .addCase(fetchResumen.rejected, (state, action) => {
        state.estado = 'failed';
        state.error = action.error.message;
      });
  },
});

export default resumenSlice.reducer;
