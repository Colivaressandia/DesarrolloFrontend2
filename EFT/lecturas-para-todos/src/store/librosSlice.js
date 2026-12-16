import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getGeneros, getLibros } from '../services/graphqlApi';

export const fetchGeneros = createAsyncThunk('libros/fetchGeneros', () => getGeneros());
export const fetchLibros = createAsyncThunk('libros/fetchLibros', (genero) => getLibros(genero));

const initialState = {
  generos: [],
  estadoGeneros: 'idle',
  errorGeneros: null,
  generoSeleccionado: '', // '' = todos los géneros
  libros: [],
  estadoLibros: 'idle',
  errorLibros: null,
  solicitudActual: null,
};

const librosSlice = createSlice({
  name: 'libros',
  initialState,
  reducers: {
    seleccionarGenero(state, action) {
      state.generoSeleccionado = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGeneros.pending, (state) => {
        state.estadoGeneros = 'loading';
        state.errorGeneros = null;
      })
      .addCase(fetchGeneros.fulfilled, (state, action) => {
        state.estadoGeneros = 'succeeded';
        state.generos = action.payload;
      })
      .addCase(fetchGeneros.rejected, (state, action) => {
        state.estadoGeneros = 'failed';
        state.errorGeneros = action.error.message;
      })
      .addCase(fetchLibros.pending, (state, action) => {
        state.estadoLibros = 'loading';
        state.errorLibros = null;
        state.solicitudActual = action.meta.requestId;
      })
      .addCase(fetchLibros.fulfilled, (state, action) => {
        // Si el usuario cambió de género mientras cargaba, se ignora la respuesta antigua.
        if (state.solicitudActual !== action.meta.requestId) return;
        state.estadoLibros = 'succeeded';
        state.libros = action.payload;
      })
      .addCase(fetchLibros.rejected, (state, action) => {
        if (state.solicitudActual !== action.meta.requestId) return;
        state.estadoLibros = 'failed';
        state.errorLibros = action.error.message;
      });
  },
});

export const { seleccionarGenero } = librosSlice.actions;
export default librosSlice.reducer;
