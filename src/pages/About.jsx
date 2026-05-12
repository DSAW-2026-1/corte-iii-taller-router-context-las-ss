import { useAuth } from "../context/AuthContext";

export default function About() {
  const { user } = useAuth();

  return (
    <div className="page">
      <h1>Acerca de</h1>
      <p>Esta app demuestra React Router + Context API.</p>
      <p>Sesión activa como: <strong>{user?.username}</strong></p>
    </div>
  );
}
