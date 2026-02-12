import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { MOCK_RESOURCES } from "./data";
import { useState, useEffect } from "react";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

const Dashboard = () => {
  const { user, logout, ROLES } = useAuth();
  const [data, setData] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => setData(MOCK_RESOURCES), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>System Manager</h1>
      <p>Logged in: <strong>{user?.username}</strong> ({user?.role})</p>
      <button onClick={logout} style={{background: 'red', color: 'white'}}>Logout</button>
      <hr />
      {data.map(item => {
        const hasAccess = ROLES[user?.role] >= ROLES[item.minRole];
        return (
          <div key={item.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
            <h3>{item.name} {!hasAccess && "🔒"}</h3>
            <p>Role Required: {item.minRole}</p>
          </div>
        );
      })}
    </div>
  );
};

const Login = () => {
  const { login, user } = useAuth();
  const [name, setName] = useState("");
  const [role, setRole] = useState("Viewer");

  if (user) return <Navigate to="/" />;

  return (
    <div style={{ padding: "50px", textAlign: 'center' }}>
      <h2>Security Login</h2>
      <form onSubmit={(e) => { e.preventDefault(); login({ username: name, role }); }}>
        <input placeholder="Enter Name" onChange={e => setName(e.target.value)} required style={{padding: '10px'}} /><br /><br />
        <select onChange={e => setRole(e.target.value)} style={{padding: '10px'}}>
          <option value="Viewer">Viewer</option>
          <option value="Editor">Editor</option>
          <option value="Admin">Admin</option>
        </select><br /><br />
        <button type="submit" style={{padding: '10px 20px', cursor: 'pointer'}}>Login</button>
      </form>
    </div>
  );
};

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}