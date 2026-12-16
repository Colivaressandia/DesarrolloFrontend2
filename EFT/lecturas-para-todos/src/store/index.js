import { configureStore } from '@reduxjs/toolkit';
import resumenReducer from './resumenSlice';
import usuariosReducer from './usuariosSlice';
import librosReducer from './librosSlice';

/** Fábrica de stores (permite crear stores aislados en las pruebas). */
export function crearStore(preloadedState) {
  return configureStore({
    reducer: {
      resumen: resumenReducer,
      usuarios: usuariosReducer,
      libros: librosReducer,
    },
    preloadedState,
  });
}

export const store = crearStore();
