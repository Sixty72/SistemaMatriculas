import { useEffect, useState } from 'react';
import { apiFetch } from '../lib/api.js';

const SEMESTRE_INICIAL = '2026-II';

export default function Matriculas() {
  const [estudiantes, setEstudiantes] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [matriculas, setMatriculas] = useState([]);
  const [formulario, setFormulario] = useState({ estudiante_id: '', curso_id: '', semestre: SEMESTRE_INICIAL });
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');

  async function cargarDatos() {
    setCargando(true);
    try {
      const [listaEstudiantes, listaCursos, listaMatriculas] = await Promise.all([
        apiFetch('/estudiantes'),
        apiFetch('/cursos'),
        apiFetch('/matriculas')
      ]);
      setEstudiantes(listaEstudiantes);
      setCursos(listaCursos);
      setMatriculas(listaMatriculas);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  // useEffect carga la información inicial cuando se abre la página.
  useEffect(() => {
    cargarDatos();
  }, []);

  function actualizarCampo(evento) {
    setFormulario({ ...formulario, [evento.target.name]: evento.target.value });
  }

  async function registrarMatricula(evento) {
    evento.preventDefault();
    setGuardando(true);
    setError('');
    setMensaje('');
    try {
      const respuesta = await apiFetch('/matriculas', {
        method: 'POST',
        body: JSON.stringify({
          estudiante_id: Number(formulario.estudiante_id),
          curso_id: Number(formulario.curso_id),
          semestre: formulario.semestre
        })
      });
      setMensaje(respuesta.mensaje);
      setFormulario({ ...formulario, estudiante_id: '', curso_id: '' });
      const nuevasMatriculas = await apiFetch('/matriculas');
      setMatriculas(nuevasMatriculas);
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  async function eliminarMatricula(id) {
    const confirmar = window.confirm('¿Estás seguro de que deseas eliminar esta matrícula?');
    if (!confirmar) return;
    setError('');
    setMensaje('');
    try {
      const respuesta = await apiFetch(`/matriculas/${id}`, { method: 'DELETE' });
      setMensaje(respuesta.mensaje);
      setMatriculas(await apiFetch('/matriculas'));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Gestión académica</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Matrícula de estudiantes</h1>
        <p className="mt-2 text-slate-500">Registra a un estudiante en un curso durante un semestre académico.</p>
      </section>

      {error && <div className="alert-error" role="alert">{error}</div>}
      {mensaje && <div className="alert-success" role="status">{mensaje}</div>}

      <section className="panel">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="section-title">Registrar matrícula</h2>
          <p className="mt-1 text-sm text-slate-500">Selecciona al estudiante, el curso y el semestre correspondiente.</p>
        </div>
        <form onSubmit={registrarMatricula} className="mt-5 space-y-4">
          <label className="field-label">Estudiante
            <select className="input" name="estudiante_id" value={formulario.estudiante_id} onChange={actualizarCampo} required>
              <option value="">Seleccione un estudiante</option>
              {estudiantes.map((estudiante) => (
                <option key={estudiante.id} value={estudiante.id}>
                  {estudiante.nombres} {estudiante.apellidos} — {estudiante.codigo}
                </option>
              ))}
            </select>
          </label>
          <label className="field-label">Curso
            <select className="input" name="curso_id" value={formulario.curso_id} onChange={actualizarCampo} required>
              <option value="">Seleccione un curso</option>
              {cursos.map((curso) => (
                <option key={curso.id} value={curso.id}>
                  {curso.nombre} — {curso.codigo}
                </option>
              ))}
            </select>
          </label>
          <label className="field-label">Semestre académico
            <input className="input" name="semestre" value={formulario.semestre} onChange={actualizarCampo} placeholder="Ej. 2026-II" required maxLength={20} />
          </label>
          <button className="button-primary w-full" type="submit" disabled={guardando || estudiantes.length === 0 || cursos.length === 0}>
            {guardando ? 'Registrando...' : 'Registrar matrícula'}
          </button>
          {(estudiantes.length === 0 || cursos.length === 0) && !cargando && (
            <p className="text-sm text-amber-700">Para registrar una matrícula debe existir al menos un estudiante y un curso.</p>
          )}
        </form>
      </section>

      <section className="panel">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="section-title">Matrículas registradas</h2>
            <p className="mt-1 text-sm text-slate-500">Listado actualizado desde la base de datos.</p>
          </div>
          <span className="badge">{matriculas.length} matrículas</span>
        </div>
        {cargando ? <p className="mt-5 text-sm text-slate-500">Cargando matrículas...</p> :
          matriculas.length === 0 ? <p className="mt-5 rounded-lg bg-slate-50 p-4 text-sm text-slate-500">Todavía no hay matrículas registradas.</p> : (
            <div className="table-wrap mt-5">
              <table className="data-table">
                <thead><tr><th>Estudiante</th><th>Curso</th><th>Semestre</th><th>Fecha</th><th>Estado</th><th>Acción</th></tr></thead>
                <tbody>{matriculas.map((matricula) => (
                  <tr key={matricula.id}>
                    <td><div className="font-semibold text-slate-800">{matricula.estudiante}</div><div className="text-xs text-slate-500">{matricula.codigo_estudiante || ''}</div></td>
                    <td><div className="font-medium">{matricula.curso}</div><div className="text-xs text-slate-500">{matricula.codigo_curso || ''}</div></td>
                    <td>{matricula.semestre}</td>
                    <td className="whitespace-nowrap">{matricula.fecha}</td>
                    <td><span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">{matricula.estado}</span></td>
                    <td><button type="button" className="button-danger" onClick={() => eliminarMatricula(matricula.id)}>Eliminar</button></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          )}
      </section>
    </div>
  );
}
