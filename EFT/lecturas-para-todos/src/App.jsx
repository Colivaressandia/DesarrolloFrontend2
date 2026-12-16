import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import InicioPage from './pages/InicioPage';
import UsuariosPage from './pages/UsuariosPage';
import UsuarioDetallePage from './pages/UsuarioDetallePage';
import CatalogoPage from './pages/CatalogoPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<InicioPage />} />
        <Route path="usuarios" element={<UsuariosPage />} />
        <Route path="usuarios/:id" element={<UsuarioDetallePage />} />
        <Route path="catalogo" element={<CatalogoPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
