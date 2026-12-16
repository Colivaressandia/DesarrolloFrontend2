import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getUsuario, getUsuarios } from '../services/restApi';

export const fetchUsuarios = createAsyncThunk('usuarios/fetchLista', () => getUsuarios());
export const fetchUsuarioDetalle = createAsyncThunk('usuarios/fetchDetalle', (id) =>
  getUsuario(id),
);

const initialState = {
  lista: [],
  estadoLista: 'idle',
  errorLista: null,
  detalle: null,
  estadoDetalle: 'idle',
  errorDetalle: null,
};

const usuariosSlice = createSlice({
  name: 'usuarios',
  initialState,
  reducers: {
    limpiarDetalle(state) {
      state.detalle = null;
      state.estadoDetalle = 'idle';
      state.errorDetalle = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsuarios.pending, (state) => {
        state.estadoLista = 'loading';
        state.errorLista = null;
      })
      .addCase(fetchUsuarios.fulfilled, (state, action) => {
        state.estadoLista = 'succeeded';
        state.lista = action.payload;
      })
      .addCase(fetchUsuarios.rejected, (state, action) => {
        state.estadoLista = 'failed';
        state.errorLista = action.error.message;
      })
      .addCase(fetchUsuarioDetalle.pending, (state) => {
        state.estadoDetalle = 'loading';
        state.errorDetalle = null;
        state.detalle = null;
      })
      .addCase(fetchUsuarioDetalle.fulfilled, (state, action) => {
        state.estadoDetalle = 'succeeded';
        state.detalle = action.payload;
      })
      .addCase(fetchUsuarioDetalle.rejected, (state, action) => {
        state.estadoDetalle = 'failed';
        state.errorDetalle = action.error.message;
      });
  },
});

export const { limpiarDetalle } = usuariosSlice.actions;
export default usuariosSlice.reducer;
