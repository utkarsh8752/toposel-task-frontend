import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../App';

const LoginPage = () => {
  const { login, loading, error, isAuthed } = useAuthContext();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@demo.com');
  const [password, setPassword] = useState('admin123');

  const onSubmit = async (e) => {
    e.preventDefault();
    const ok = await login(email, password);
    if (ok) navigate('/admin');
  };

  if (isAuthed) {
    navigate('/admin');
    return null;
  }

  return (
    <div className="page login-page">
      <div className="login-card">
        <h2>Admin Login</h2>
        <form onSubmit={onSubmit}>
          <label>
            Email
            <input value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          {error ? <div className="error">{error}</div> : null}
          <button className="btn" type="submit" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
