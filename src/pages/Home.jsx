import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="page">
      <h1>Inicio</h1>
      <p>Bienvenido, <strong>{user?.username}</strong>.</p>
      <p>Tu rol es: <strong>{user?.role}</strong></p>
    </div>
  );
}
