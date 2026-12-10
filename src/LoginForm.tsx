import { useState } from "react";
import { loginWithEmail, registerWithEmail } from "./authService";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await loginWithEmail(email, password);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Tuntematon virhe");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    setError("");
    setLoading(true);

    try {
      await registerWithEmail(email, password);
    } catch {
      setError("Rekisteröityminen epäonnistui. Tarkista tiedot.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <h1>Elokuvasivusto</h1>
      <h2>Kirjaudu sisään</h2>

      <form onSubmit={handleLogin}>
        <div>
          <label htmlFor="email">Sähköposti</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="password">Salasana</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Kirjaudutaan..." : "Kirjaudu"}
        </button>

        <button type="button" onClick={handleRegister} disabled={loading}>
          {loading ? "Odota..." : "Luo käyttäjätili"}
        </button>
      </form>
    </main>
  );
}

export default LoginForm;