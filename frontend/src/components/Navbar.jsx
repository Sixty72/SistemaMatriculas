import { NavLink } from 'react-router-dom';

const enlaces = [
  { to: '/estudiantes', texto: 'Estudiantes' },
  { to: '/cursos', texto: 'Cursos' },
  { to: '/matriculas', texto: 'Matrículas' }
];

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="text-lg font-bold tracking-tight text-slate-900">Sistema de Matrículas</p>
          <p className="text-xs text-slate-500">Gestión académica universitaria</p>
        </div>
        <nav className="flex flex-wrap gap-2" aria-label="Navegación principal">
          {enlaces.map((enlace) => (
            <NavLink
              key={enlace.to}
              to={enlace.to}
              className={({ isActive }) =>
                `rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              {enlace.texto}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
