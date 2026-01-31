import { useState } from 'react';
export default function Login({ onLoggedin }) {

    const [userName, setUserName] = useState(import.meta.env.VITE_DEFAULT_EMAIL || "");
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErr("");
        try {
            await onLoggedin({ userName, password });
        } catch (ex) {
            setErr(ex.message || "Login failed. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login card">
            <div className="card-header">
                <h1>Auth Demo</h1>
                <p className="muted">Sign in to continue to the recipe dashboard</p>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="form-field">
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="insert email"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        required
                    />
                </div>

                <div className="form-field">
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <div className="actions">
                    <button className="btn" type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>
                    <button type="button" className="btn ghost" onClick={() => { setUserName(''); setPassword(''); }}>Clear</button>
                </div>

                {err && <p className="error">{err}</p>}
            </form>
        </div>
    );
}
