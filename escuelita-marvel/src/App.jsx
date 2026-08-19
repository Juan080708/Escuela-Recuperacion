import { useEffect, useState } from "react";
import "./App.css";
 
const API = "https://retoolapi.dev/ZZ0YWd/data";
 
function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    lastName: "",
    age: "",
    grade: "",
    status: "Activo"
  });
  const [editingId, setEditingId] = useState(null);
 
  const getStudents = async () => {
    try {
      const response = await fetch(API);
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.log(error);
    }
  };
 
  useEffect(() => {
    getStudents();
  }, []);
 
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
 
    try {
      if (editingId) {
        await fetch(`${API}/${editingId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(form)
        });
      } else {
        await fetch(API, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(form)
        });
      }
 
      setForm({
        name: "",
        lastName: "",
        age: "",
        grade: "",
        status: "Activo"
      });
 
      setEditingId(null);
      getStudents();
    } catch (error) {
      console.log(error);
    }
  };
 
  const editStudent = (student) => {
    setEditingId(student.id);
 
    setForm({
      name: student.name || "",
      lastName: student.lastName || "",
      age: student.age || "",
      grade: student.grade || "",
      status: student.status || "Activo"
    });
  };
 
  const deleteStudent = async (id) => {
    if (!confirm("¿Deseas eliminar este estudiante?")) {
      return;
    }
 
    try {
      await fetch(`${API}/${id}`, {
        method: "DELETE"
      });
 
      getStudents();
    } catch (error) {
      console.log(error);
    }
  };
 
  const total = students.length;
 
  const active = students.filter(
    (student) => student.status === "Activo"
  ).length;
 
  const inactive = students.filter(
    (student) => student.status === "Inactivo"
  ).length;
 
  return (
    <div className="container">
 
      <h1>Escuelita Marvel</h1>
 
      <p className="subtitle">
        Sistema de gestión estudiantil
      </p>
 
      <div className="dashboard">
 
        <div className="card">
          <h2>{total}</h2>
          <p>Total estudiantes</p>
        </div>
 
        <div className="card active-card">
          <h2>{active}</h2>
          <p>Estudiantes activos</p>
        </div>
 
        <div className="card inactive-card">
          <h2>{inactive}</h2>
          <p>Estudiantes inactivos</p>
        </div>
 
      </div>
 
      <div className="box">
 
        <h2>
          {editingId
            ? "Editar estudiante"
            : "Registrar estudiante"}
        </h2>
 
        <form onSubmit={handleSubmit}>
 
          <input
            type="text"
            name="name"
            placeholder="Nombre"
            value={form.name}
            onChange={handleChange}
            required
          />
 
          <input
            type="text"
            name="lastName"
            placeholder="Apellido"
            value={form.lastName}
            onChange={handleChange}
            required
          />
 
          <input
            type="number"
            name="age"
            placeholder="Edad"
            value={form.age}
            onChange={handleChange}
            required
          />
 
          <input
            type="text"
            name="grade"
            placeholder="Grado"
            value={form.grade}
            onChange={handleChange}
            required
          />
 
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="Activo">Activo</option>
            <option value="Inactivo">Inactivo</option>
          </select>
 
          <button type="submit">
            {editingId
              ? "Actualizar estudiante"
              : "Guardar estudiante"}
          </button>
 
        </form>
 
      </div>
 
      <div className="box">
 
        <h2>Estudiantes registrados</h2>
 
        <table>
 
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Edad</th>
              <th>Grado</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
 
          <tbody>
 
            {students.map((student) => (
 
              <tr key={student.id}>
 
                <td>
                  {student.name} {student.lastName}
                </td>
 
                <td>
                  {student.age}
                </td>
 
                <td>
                  {student.grade}
                </td>
 
                <td>
 
                  <span
                    className={
                      student.status === "Activo"
                        ? "active"
                        : "inactive"
                    }
                  >
                    {student.status}
                  </span>
 
                </td>
 
                <td>
 
                  <button
                    className="edit"
                    onClick={() => editStudent(student)}
                  >
                    Editar
                  </button>
 
                  <button
                    className="delete"
                    onClick={() => deleteStudent(student.id)}
                  >
                    Eliminar
                  </button>
 
                </td>
 
              </tr>
 
            ))}
 
          </tbody>
 
        </table>
 
      </div>
 
    </div>
  );
}
 
export default App;