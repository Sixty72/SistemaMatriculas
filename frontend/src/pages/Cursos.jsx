import { useEffect, useState } from 'react';
import { apiFetch } from '../lib/api.js';

export default function Cursos() {
  const [cursos, setCursos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch('/cursos')
      .then(setCursos)
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, []);

  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Administración</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Cursos</h1>
        <p className="mt-2 text-slate-500">Consulta los cursos disponibles para las matrículas académicas.</p>
      </section>
      {error && <div className="alert-error" role="alert">{error}</div>}
      <section className="panel">
        <div className="flex items-center justify-between gap-3">
          <h2 className="section-title">Cursos registrados</h2>
          <span className="badge">{cursos.length} cursos</span>
        </div>
        <p className="mt-2 text-sm text-slate-500">Según el enunciado, los cursos se consultan desde la API. Para agregar cursos de prueba, utiliza el archivo SQL incluido en el proyecto.</p>
        {cargando ? <p className="mt-5 text-sm text-slate-500">Cargando cursos...</p> :
          cursos.length === 0 ? <p className="mt-5 text-sm text-slate-500">No hay cursos registrados. Importa los datos de prueba de la base de datos.</p> : (
            <div className="table-wrap mt-5">
              <table className="data-table">
                <thead><tr><th>Código</th><th>Nombre del curso</th><th>Créditos</th></tr></thead>
                <tbody>{cursos.map((curso) => (
                  <tr key={curso.id}>
                    <td className="font-semibold">{curso.codigo}</td>
                    <td>{curso.nombre}</td>
                    <td>{curso.creditos}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          )}
      </section>
    </div>
  );
}
