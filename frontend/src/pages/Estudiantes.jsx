import { useEffect, useState } from 'react';
import { apiFetch } from '../lib/api.js';

const formularioInicial = { nombres: '', apellidos: '', codigo: '', correo: '' };

export default function Estudiantes() {
  const [estudiantes, setEstudiantes] = useState([]);
  const [formulario, setFormulario] = useState(formularioInicial);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');

  async function cargarEstudiantes() {
    setCargando(true);
    try {
      setEstudiantes(await apiFetch('/estudiantes'));
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarEstudiantes();
  }, []);

  function actualizarCampo(evento) {
    setFormulario({ ...formulario, [evento.target.name]: evento.target.value });
  }

  async function registrarEstudiante(evento) {
    evento.preventDefault();
    setGuardando(true);
    setError('');
    setMensaje('');
    try {
      const respuesta = await apiFetch('/estudiantes', {
        method: 'POST',
        body: JSON.stringify(formulario)
      });
      setMensaje(respuesta.mensaje);
      setFormulario(formularioInicial);
      await cargarEstudiantes();
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Administración</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Estudiantes</h1>
        <p className="mt-2 text-slate-500">Registra estudiantes y consulta los que están disponibles para matricularse.</p>
      </section>

      {error && <div className="alert-error" role="alert">{error}</div>}
      {mensaje && <div className="alert-success" role="status">{mensaje}</div>}

      <section className="panel">
        <h2 className="section-title">Registrar estudiante</h2>
        <form onSubmit={registrarEstudiante} className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="field-label">Nombres
            <input className="input" name="nombres" value={formulario.nombres} onChange={actualizarCampo} required />
          </label>
          <label className="field-label">Apellidos
            <input className="input" name="apellidos" value={formulario.apellidos} onChange={actualizarCampo} required />
          </label>
          <label className="field-label">Código
            <input className="input" name="codigo" value={formulario.codigo} onChange={actualizarCampo} required />
          </label>
          <label className="field-label">Correo
            <input className="input" type="email" name="correo" value={formulario.correo} onChange={actualizarCampo} required />
          </label>
          <div className="sm:col-span-2">
            <button className="button-primary" type="submit" disabled={guardando}>
              {guardando ? 'Guardando...' : 'Registrar estudiante'}
            </button>
          </div>
        </form>
      </section>

      <section className="panel">
        <div className="flex items-center justify-between gap-3">
          <h2 className="section-title">Estudiantes registrados</h2>
          <span className="badge">{estudiantes.length} registros</span>
        </div>
        {cargando ? <p className="mt-5 text-sm text-slate-500">Cargando estudiantes...</p> :
          estudiantes.length === 0 ? <p className="mt-5 text-sm text-slate-500">Todavía no hay estudiantes registrados.</p> : (
            <div className="table-wrap mt-5">
              <table className="data-table">
                <thead><tr><th>Código</th><th>Estudiante</th><th>Correo</th></tr></thead>
                <tbody>{estudiantes.map((estudiante) => (
                  <tr key={estudiante.id}>
                    <td className="font-semibold">{estudiante.codigo}</td>
                    <td>{estudiante.nombres} {estudiante.apellidos}</td>
                    <td>{estudiante.correo}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          )}
      </section>
    </div>
  );
}
