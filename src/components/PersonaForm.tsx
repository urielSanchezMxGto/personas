import React, { useState, useEffect, useRef } from "react";
import { Persona, Puesto, Departamento } from "../types";
import {
  buscarPersonas,
  getPuestos,
  getDepartamentos,
  guardarPersona,
} from "../services/api";

const PersonaForm: React.FC = () => {
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [nombreSearch, setNombreSearch] = useState("");
  const [puestos, setPuestos] = useState<Puesto[]>([]);
  const [departamentos, setDepartamentos] = useState<Departamento[]>([]);
  const [form, setForm] = useState<Persona>({
    nombre: "",
    edad: 1,
    correo: "",
    idpuesto: 0,
    iddepartamento: 0,
  });

  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    getPuestos().then(setPuestos);
    getDepartamentos().then(setDepartamentos);
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      buscarPersonas(nombreSearch).then(setPersonas);
    }, 500);
  }, [nombreSearch]);

  const handleChangeForm = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === "nombre"
          ? value.toUpperCase()
          : name === "edad" || name.includes("id")
          ? Number(value)
          : value,
    }));
  };

  const [errors, setErrors] = useState<{
    nombre?: string;
    edad?: string;
    correo?: string;
    idpuesto?: string;
    iddepartamento?: string;
  }>({});

  const validarForm = (): boolean => {
    const newErrors: typeof errors = {};
    if (!form.nombre.trim()) newErrors.nombre = "El nombre es obligatorio";
    else if (form.nombre.length > 50) newErrors.nombre = "Máximo 50 caracteres";
    if (!form.edad && form.edad !== 0)
      newErrors.edad = "La edad es obligatoria";
    else if (form.edad < 1 || form.edad > 100)
      newErrors.edad = "La edad debe estar entre 1 y 100";
    if (!form.correo || !form.correo.trim()) {
      newErrors.correo = "El correo es obligatorio";
    } else if (!/^\S+@\S+\.\S+$/.test(form.correo)) {
      newErrors.correo = "Correo inválido";
    }
    if (!form.idpuesto || form.idpuesto === 0)
      newErrors.idpuesto = "Seleccione un puesto";
    if (!form.iddepartamento || form.iddepartamento === 0)
      newErrors.iddepartamento = "Seleccione un departamento";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleGuardar = async () => {
    if (!validarForm()) return;
    try {
      await guardarPersona(form);
      alert("Persona guardada correctamente");
      setForm({
        nombre: "",
        edad: 1,
        correo: "",
        idpuesto: 0,
        iddepartamento: 0,
      });
      buscarPersonas(nombreSearch).then(setPersonas);
      setErrors({});
    } catch (error: any) {
      if (error.response) {
        alert(
          `Error: ${error.response.status} - ${JSON.stringify(
            error.response.data
          )}`
        );
      } else {
        alert(`Error: ${error.message}`);
      }
      console.error(error);
    }
  };

  const handleCancelar = () => {
    setForm({
      nombre: "",
      edad: 1,
      correo: "",
      idpuesto: 0,
      iddepartamento: 0,
    });
    setErrors({});
  };

  return (
    <div className="container-fluid m-2">
      <h3>Buscar Personas</h3>
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Buscar por nombre o departamento"
        value={nombreSearch}
        onChange={(e) => setNombreSearch(e.target.value)}
      />
      <table className="table table-bordered mb-4">
        <thead>
          <tr>
            <th className="text-center">#</th>
            <th className="text-center">Nombre</th>
            <th className="text-center">Departamento</th>
            <th className="text-center">Puesto</th>
          </tr>
        </thead>
        <tbody>
          {personas.map((p, index) => (
            <tr key={p.idpersona}>
              <td className="text-center">{index + 1}</td>
              <td className="text-center">{p.nombre}</td>
              <td className="text-center">{p.departamento}</td>
              <td className="text-center">{p.puesto}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Registrar Persona</h3>
      <div className="row">
        <div className="col">
          <label>
            Nombre <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className={`form-control ${errors.nombre ? "is-invalid" : ""}`}
            name="nombre"
            maxLength={50}
            value={form.nombre}
            onChange={handleChangeForm}
          />
          {errors.nombre && (
            <div className="invalid-feedback">{errors.nombre}</div>
          )}
        </div>
        <div className="col">
          <label>
            Edad <span className="text-danger">*</span>
          </label>
          <input
            type="number"
            className={`form-control ${errors.edad ? "is-invalid" : ""}`}
            name="edad"
            min={1}
            max={100}
            value={form.edad}
            onChange={handleChangeForm}
          />
          {errors.edad && <div className="invalid-feedback">{errors.edad}</div>}
        </div>
        <div className="col">
          <label>
            Correo <span className="text-danger">*</span>
          </label>
          <input
            type="email"
            className={`form-control ${errors.correo ? "is-invalid" : ""}`}
            name="correo"
            value={form.correo}
            onChange={handleChangeForm}
          />
          {errors.correo && (
            <div className="invalid-feedback">{errors.correo}</div>
          )}
        </div>
      </div>
      <div className="row">
        <div className="col">
          <label>
            Puesto <span className="text-danger">*</span>
          </label>
          <select
            className={`form-select ${errors.idpuesto ? "is-invalid" : ""}`}
            name="idpuesto"
            value={form.idpuesto}
            onChange={handleChangeForm}
          >
            <option value={0}>Seleccione...</option>
            {puestos.map((p) => (
              <option key={p.idpuesto} value={p.idpuesto}>
                {p.descripcion}
              </option>
            ))}
          </select>
          {errors.idpuesto && (
            <div className="invalid-feedback">{errors.idpuesto}</div>
          )}
        </div>
        <div className="col">
          <label>
            Departamento <span className="text-danger">*</span>
          </label>
          <select
            className={`form-select ${
              errors.iddepartamento ? "is-invalid" : ""
            }`}
            name="iddepartamento"
            value={form.iddepartamento}
            onChange={handleChangeForm}
          >
            <option value={0}>Seleccione...</option>
            {departamentos.map((d) => (
              <option key={d.iddepartamento} value={d.iddepartamento}>
                {d.descripcion}
              </option>
            ))}
          </select>
          {errors.iddepartamento && (
            <div className="invalid-feedback">{errors.iddepartamento}</div>
          )}
        </div>
      </div>
      <div className="row mt-2">
        <div className="col text-end">
          <button className="btn btn-primary me-2" onClick={handleGuardar}>
            Guardar
          </button>
          <button className="btn btn-secondary" onClick={handleCancelar}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
};
export default PersonaForm;
