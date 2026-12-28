import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Estudiantes from './pages/Estudiantes.jsx';
import Cursos from './pages/Cursos.jsx';
import Matriculas from './pages/Matriculas.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<Navigate to="/matriculas" replace />} />
          <Route path="/estudiantes" element={<Estudiantes />} />
          <Route path="/cursos" element={<Cursos />} />
          <Route path="/matriculas" element={<Matriculas />} />
          <Route path="*" element={<Navigate to="/matriculas" replace />} />
        </Routes>
      </main>
      <footer className="border-t border-slate-200 bg-white py-5 text-center text-sm text-slate-500">
        Sistema de Matrículas · Proyecto académico
      </footer>
    </div>
  );
}
