import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [nombre, setNombre] = useState("");

  const API = "http://localhost:8080/usuarios";

  // Obtener usuarios
  const obtenerUsuarios = () => {
    fetch(API)
      .then(res => res.json())
      .then(data => setUsuarios(data));
  };

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  // Crear usuario
  const crearUsuario = () => {
    fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ nombre })
    })
      .then(res => res.json())
      .then(() => {
        setNombre("");
        obtenerUsuarios();
      });
  };

  // Probar proxy
  const probarProxy = () => {
    fetch(`${API}/proxy`)
      .then(res => res.text())
      .then(data => alert(data));
  };

  return (
    <div className="container">
      <h1>Usuarios 🚀</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <button onClick={crearUsuario}>Agregar</button>
      </div>

      <button className="proxy" onClick={probarProxy}>
        Probar Proxy
      </button>

      <ul>
        {usuarios.map((u) => (
          <li key={u.id}>{u.nombre}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;