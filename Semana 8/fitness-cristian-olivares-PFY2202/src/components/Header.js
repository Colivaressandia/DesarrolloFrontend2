import { NavLink } from 'react-router-dom';
import { usePlan } from '../context/PlanContext';

export default function Header() {
  const { items } = usePlan();

  return (
    <header className="header">
      <span className="brand">FitTrack</span>
      <nav aria-label="Navegación principal">
        <NavLink to="/" end>
          Entrenamientos
        </NavLink>
        <NavLink to="/plan">
          Mi plan <span className="count" data-testid="plan-count">{items.length}</span>
        </NavLink>
      </nav>
    </header>
  );
}
