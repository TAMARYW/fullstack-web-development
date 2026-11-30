import { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext.jsx';
import { getStatus } from '../api/client.js';

export default function StatusCard() {
    const { token } = useAppContext();
    const [status, setStatus] = useState(null);
    const [error, setError] = useState('');

    async function loadStatus() {
        setError('');
        try {
            const data = await getStatus(token);
            setStatus(data);
        } catch (err) {
            setError(err.message);
        }
    }

    useEffect(() => {
        loadStatus();
    }, [token]);

    return (
        <section className="card">
            <h2>Checkpoint status</h2>
            {error && <p className="error">{error}</p>}      {status ? (
                <>
                    <p>Checkpoint: {status.checkpoint}</p>
                    <p>State: {status.isOpen ? 'Open' : 'Closed'}</p>
                    <p>Traffic: {status.trafficLevel}</p>
                    <p>Last updated: {new Date(status.lastUpdated).toLocaleString()}</p>
                </>
            ) : (
                !error && <p>Loading...</p>
            )}
            <button onClick={loadStatus}>Refresh</button>
        </section>
    );
}