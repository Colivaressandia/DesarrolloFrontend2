import { describe, expect, it, jest } from '@jest/globals';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import AvisoObsoleto from '../src/components/AvisoObsoleto';
import BookCard from '../src/components/BookCard';
import Cargando from '../src/components/Cargando';
import CategoryCard from '../src/components/CategoryCard';
import DestinationCard from '../src/components/DestinationCard';
import MensajeError from '../src/components/MensajeError';
import PageHeader from '../src/components/PageHeader';
import TopMenu from '../src/components/TopMenu';

function renderConRouter(ui, ruta = '/') {
  return render(<MemoryRouter initialEntries={[ruta]}>{ui}</MemoryRouter>);
}

describe('componentes de presentación', () => {
  it('muestra la información y el precio de un libro', () => {
    render(<BookCard libro={{ id: 2, titulo: 'La ruta', autor: 'A. Autora', anio: 2024, precio: 12000 }} />);

    expect(screen.getByRole('heading', { name: 'La ruta' })).toBeInTheDocument();
    expect(screen.getByText('A. Autora')).toBeInTheDocument();
    expect(screen.getByText('Publicado en 2024')).toBeInTheDocument();
    expect(screen.getByText(/12\.000/)).toBeInTheDocument();
  });

  it('enlaza una categoría y muestra singular, plural o estado vacío', () => {
    const { rerender } = renderConRouter(
      <CategoryCard categoria={{ slug: 'novela', nombre: 'Novela', descripcion: 'Ficción', cantidad: 1 }} />,
    );
    expect(screen.getByRole('link', { name: /Novela Ficción 1 libro/ })).toHaveAttribute('href', '/categorias/novela');

    rerender(
      <MemoryRouter>
        <CategoryCard categoria={{ slug: 'poesia', nombre: 'Poesía', descripcion: 'Versos', cantidad: 3 }} />
      </MemoryRouter>,
    );
    expect(screen.getByText('3 libros')).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <CategoryCard categoria={{ slug: 'ensayo', nombre: 'Ensayo', descripcion: 'Ideas', cantidad: 0 }} />
      </MemoryRouter>,
    );
    expect(screen.getByText('Sin libros por ahora')).toBeInTheDocument();
  });

  it('muestra la bandera disponible y omite la desconocida', () => {
    const destino = { slug: 'cusco', nombre: 'Cusco', pais: 'Perú', descripcion: 'Andes', imagen: '/cusco.jpg' };
    const { rerender } = renderConRouter(<DestinationCard destino={destino} />);
    expect(screen.getByRole('img', { name: 'Paisaje de Cusco' })).toHaveAttribute('src', '/cusco.jpg');
    expect(screen.getByLabelText('Bandera de Perú')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Cusco/ })).toHaveAttribute('href', '/destinos/cusco');

    rerender(
      <MemoryRouter>
        <DestinationCard destino={{ ...destino, pais: 'País inventado' }} />
      </MemoryRouter>,
    );
    expect(screen.queryByLabelText(/Bandera/)).not.toBeInTheDocument();
  });

  it('renderiza encabezado con subtítulo y contenido opcionales', () => {
    const { rerender } = render(<PageHeader titulo="Destinos" subtitulo="Elige tu viaje"><button>Crear</button></PageHeader>);
    expect(screen.getByRole('heading', { name: 'Destinos' })).toBeInTheDocument();
    expect(screen.getByText('Elige tu viaje')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Crear' })).toBeInTheDocument();

    rerender(<PageHeader titulo="Sin detalles" />);
    expect(screen.queryByText('Elige tu viaje')).not.toBeInTheDocument();
  });

  it('muestra el estado de carga y el número solicitado de tarjetas', () => {
    const { container, rerender } = render(<Cargando mensaje="Buscando…" tarjetas={2} />);
    expect(screen.getByRole('status')).toHaveTextContent('Buscando…');
    expect(container.querySelectorAll('[aria-hidden="true"] .card')).toHaveLength(2);

    rerender(<Cargando />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
    expect(container.querySelectorAll('[aria-hidden="true"] .card')).toHaveLength(0);
  });

  it('muestra errores, conserva enlaces y habilita reintento solo cuando corresponde', async () => {
    const user = userEvent.setup();
    const onReintentar = jest.fn();
    const { rerender } = renderConRouter(
      <MensajeError
        error={{ tipo: 'http', status: 500 }}
        que="los destinos"
        onReintentar={onReintentar}
      >
        <a href="/">Volver</a>
      </MensajeError>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('El servidor tuvo un problema');
    await user.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(onReintentar).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('link', { name: 'Volver' })).toHaveAttribute('href', '/');

    rerender(
      <MemoryRouter>
        <MensajeError error={{ tipo: 'http', status: 404 }} onReintentar={onReintentar} />
      </MemoryRouter>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('No encontramos lo que buscabas');
    expect(screen.queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument();
  });

  it('permite reintentar desde el aviso de datos obsoletos', async () => {
    const user = userEvent.setup();
    const onReintentar = jest.fn();
    render(<AvisoObsoleto onReintentar={onReintentar} />);

    expect(screen.getByRole('status')).toHaveTextContent('últimos datos guardados');
    await user.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(onReintentar).toHaveBeenCalledTimes(1);
  });

  it('indica la ruta activa en el menú principal', () => {
    renderConRouter(<TopMenu />, '/simulador');
    const nav = screen.getByRole('navigation', { name: 'Menú principal' });

    expect(within(nav).getByRole('link', { name: 'Planear viaje' })).toHaveAttribute('aria-current', 'page');
    expect(within(nav).getByRole('link', { name: 'Destinos' })).toHaveAttribute('href', '/');
  });
});
