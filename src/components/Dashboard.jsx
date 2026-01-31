import { useState } from 'react';

export default function Dashboard({ auth, onLogout, onFetchRecipes }) {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState("");

    const loadRecipes = async () => {
        setErr("");
        setLoading(true);
        try {
            const data = await onFetchRecipes(auth);
            setRecipes(data);
        } catch (ex) {
            setErr(ex.message || "Failed to load recipes.");
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        await onLogout(auth);
    };

    return (
        <div className="dashboard card">
            <div className="dashboard-header">
                <div>
                    <h1>Recipe Dashboard</h1>
                    <p className="muted">Welcome back, {auth?.userName || 'user'}</p>
                </div>
                <div className="actions">
                    <button className="btn ghost" onClick={handleLogout}>Logout</button>
                </div>
            </div>

            <div style={{marginTop:'.5rem', display:'flex', gap:'.5rem'}}>
                <button className="btn" onClick={loadRecipes} disabled={loading}>
                    {loading ? "Loading..." : "Load Recipes"}
                </button>
                <button className="btn ghost" onClick={() => setRecipes([])}>Clear</button>
            </div>

            {err && <p className="error">{err}</p>}

            {/* The List Illustration: Turning Data into UI */}
            {recipes.length === 0 ? (
                <div className="empty-state" style={{marginTop:'1rem'}}>
                    <div style={{flex:1}}>
                        <strong>No recipes yet</strong>
                        <div className="muted">Click "Load Recipes" to fetch sample data.</div>
                    </div>
                    <div>
                        <button className="btn" onClick={loadRecipes}>Load</button>
                    </div>
                </div>
            ) : (
                <ul className="recipes-list">
                    {recipes.map((r, i) => (
                        <li key={i} className="recipe-item">
                            <strong>{r.title}</strong>
                            {r.ingredients && (
                                <ul style={{marginTop:'.5rem'}}>
                                    {r.ingredients.map((ing, j) => (
                                        <li key={j}>{ing.quantity} {ing.uom} {ing.item}</li>
                                    ))}
                                </ul>
                            )}
                            <p className="meta">Instructions: {r.instructions}</p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
