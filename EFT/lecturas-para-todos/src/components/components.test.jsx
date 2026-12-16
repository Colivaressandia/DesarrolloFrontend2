import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../../test/renderWithProviders';
import {
  libroAgotado, libroConPrestamo, libroSinPrestamos, prestamoActivo, prestamoDevuelto,
  usuarioLista, usuarioSinPrestamos, generos,
} from '../../test/fixtures';
import Spinner from './Spinner';
import ErrorMessage from './ErrorMessage';
import StatCard from './StatCard';
import EstadoBadge from './EstadoBadge';
import UsuarioCard from './UsuarioCard';
import PrestamosTable from './PrestamosTable';
import GeneroFilter from './GeneroFilter';
import LibroCard from './LibroCard';
import Navbar from './Navbar';
import Footer from './Footer';
import Logo from './Logo';
import Layout from './Layout';

describe('Spinner', () => {
  it('muestra el texto de carga', () => {
    renderWithProviders(<Spinner texto="Cargando datos…" />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando datos…');
  });
  it('tiene un texto por defecto', () => {
    renderWithProviders(<Spinner />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
  });
});

describe('ErrorMessage', () => {
  it('muestra el mensaje sin botón cuando no hay reintento', () => {
    renderWithProviders(<ErrorMessage mensaje="Se cayó" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Se cayó');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
  it('ejecuta onRetry al presionar Reintentar', async () => {
    const onRetry = jest.fn();
    renderWithProviders(<ErrorMessage mensaje="Se cayó" onRetry={onRetry} />);
    await userEvent.click(screen.getByRole('button', { name: /reintentar/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});

describe('StatCard', () => {
  it('muestra etiqueta y valor', () => {
    renderWithProviders(<StatCard etiqueta="Libros" valor={55} testId="stat-x" />);
    expect(screen.getByTestId('stat-x')).toHaveTextContent('Libros');
    expect(screen.getByTestId('stat-x')).toHaveTextContent('55');
  });
});

describe('EstadoBadge', () => {
  it.each([
    ['prestado', 'Prestado'],
    ['devuelto', 'Devuelto'],
    ['otro', 'otro'],
  ])('estado %s muestra "%s"', (estado, texto) => {
    renderWithProviders(<EstadoBadge estado={estado} />);
    expect(screen.getByText(texto)).toBeInTheDocument();
  });
});

describe('UsuarioCard', () => {
  it('muestra datos del usuario y sus libros prestados con ISBN y fechas', () => {
    renderWithProviders(<UsuarioCard usuario={usuarioLista} />);
    expect(screen.getByRole('heading', { name: 'Camila Rojas' })).toBeInTheDocument();
    expect(screen.getByText('camila.rojas@correo.cl')).toBeInTheDocument();
    const item = screen.getByTestId('prestamo-activo');
    expect(within(item).getByText('La casa de los espíritus')).toBeInTheDocument();
    expect(item).toHaveTextContent('Isabel Allende');
    expect(item).toHaveTextContent('ISBN 978-956-007919-0');
    expect(item).toHaveTextContent('03 dic 2026');
    expect(item).toHaveTextContent('17 dic 2026');
    expect(screen.getByTestId('usuario-resumen')).toHaveTextContent('1 libro prestado actualmente');
    expect(screen.getByTestId('ver-detalle')).toHaveAttribute('href', '/usuarios/U01');
  });

  it('usa plural y muestra mensaje cuando no hay préstamos', () => {
    renderWithProviders(<UsuarioCard usuario={usuarioSinPrestamos} />);
    expect(screen.getByText('Sin préstamos vigentes.')).toBeInTheDocument();
    expect(screen.getByTestId('usuario-resumen')).toHaveTextContent('0 libros prestados actualmente');
  });
});

describe('PrestamosTable', () => {
  it('lista todos los préstamos con su estado', () => {
    renderWithProviders(<PrestamosTable prestamos={[prestamoActivo, prestamoDevuelto]} />);
    const filas = screen.getAllByTestId('fila-prestamo');
    expect(filas).toHaveLength(2);
    expect(filas[0]).toHaveTextContent('(prevista)');
    expect(filas[0]).toHaveTextContent('Prestado');
    expect(filas[1]).not.toHaveTextContent('(prevista)');
    expect(filas[1]).toHaveTextContent('Devuelto');
    expect(screen.getByRole('columnheader', { name: 'ISBN' })).toBeInTheDocument();
  });
});

describe('GeneroFilter', () => {
  it('muestra "Todos" y cada género, marcando el seleccionado', () => {
    renderWithProviders(<GeneroFilter generos={generos} seleccionado="Novela" onSeleccionar={() => {}} />);
    expect(screen.getByTestId('filtro-todos')).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByTestId('filtro-novela')).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByTestId('filtro-ciencia-ficcion')).toBeInTheDocument();
  });
  it('llama a onSeleccionar con el nombre del género', async () => {
    const onSeleccionar = jest.fn();
    renderWithProviders(<GeneroFilter generos={generos} seleccionado="" onSeleccionar={onSeleccionar} />);
    await userEvent.click(screen.getByTestId('filtro-ciencia-ficcion'));
    expect(onSeleccionar).toHaveBeenCalledWith('Ciencia Ficción');
    await userEvent.click(screen.getByTestId('filtro-todos'));
    expect(onSeleccionar).toHaveBeenLastCalledWith('');
  });
});

describe('LibroCard', () => {
  it('muestra detalles, copias y usuarios con copias prestadas', () => {
    renderWithProviders(<LibroCard libro={libroConPrestamo} />);
    expect(screen.getByRole('heading', { name: 'La casa de los espíritus', level: 3 })).toBeInTheDocument();
    expect(screen.getByText('Isabel Allende')).toBeInTheDocument();
    expect(screen.getByTestId('libro-isbn')).toHaveTextContent('978-956-007919-0');
    expect(screen.getByTestId('copias-prestadas')).toHaveTextContent('1');
    expect(screen.getByTestId('copias-disponibles')).toHaveTextContent('3');
    expect(screen.getByTestId('libro-disponibilidad')).toHaveTextContent('Disponible');
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '75');
    expect(screen.getByTestId('libro-usuario')).toHaveTextContent('Camila Rojas');
  });
  it('indica cuando no quedan copias disponibles', () => {
    renderWithProviders(<LibroCard libro={libroAgotado} />);
    expect(screen.getByTestId('libro-disponibilidad')).toHaveTextContent('Sin copias disponibles');
    expect(screen.getAllByTestId('libro-usuario')).toHaveLength(2);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
  });
  it('indica cuando ninguna copia está prestada', () => {
    renderWithProviders(<LibroCard libro={libroSinPrestamos} />);
    expect(screen.getByText('Ninguna copia prestada actualmente.')).toBeInTheDocument();
  });
  it('no falla si el libro no tiene copias totales', () => {
    renderWithProviders(<LibroCard libro={{ ...libroSinPrestamos, copiasTotales: 0, copiasDisponibles: 0 }} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
  });
});

describe('Navbar', () => {
  it('muestra los enlaces principales y marca el activo', () => {
    renderWithProviders(<Navbar />, { route: '/usuarios' });
    expect(screen.getByTestId('nav-inicio')).toHaveAttribute('href', '/');
    expect(screen.getByTestId('nav-usuarios')).toHaveAttribute('aria-current', 'page');
    expect(screen.getByTestId('nav-catalogo')).toHaveAttribute('href', '/catalogo');
  });
  it('abre y cierra el menú móvil', async () => {
    renderWithProviders(<Navbar />);
    const toggle = screen.getByTestId('menu-toggle');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByTestId('nav-movil-usuarios')).not.toBeInTheDocument();
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(toggle).toHaveAccessibleName('Cerrar menú');
    await userEvent.click(screen.getByTestId('nav-movil-catalogo'));
    expect(screen.queryByTestId('nav-movil-catalogo')).not.toBeInTheDocument();
  });
});

describe('Footer, Logo y Layout', () => {
  it('Footer muestra el nombre de la biblioteca', () => {
    renderWithProviders(<Footer />);
    expect(screen.getByText(/Lecturas para Todos/)).toBeInTheDocument();
  });
  it('Logo tiene texto alternativo', () => {
    renderWithProviders(<Logo />);
    expect(screen.getByRole('img', { name: /logo/i })).toBeInTheDocument();
  });
  it('Layout incluye barra de navegación, contenido y pie', () => {
    renderWithProviders(<Layout />);
    expect(screen.getByRole('navigation', { name: 'Navegación principal' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });
});
