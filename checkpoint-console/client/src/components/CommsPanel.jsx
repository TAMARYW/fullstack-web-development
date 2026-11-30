import { useState, useEffect, useRef } from 'react';
import { useAppContext } from '../context/AppContext.jsx';
import { getMessages, sendMessage } from '../api/client.js';

export default function CommsPanel() {
    const { token } = useAppContext();
    const [messages, setMessages] = useState([]);
    const [error, setError] = useState('');
    const inputRef = useRef(null);

    useEffect(() => {
        async function loadMessages() {
            try {
                const data = await getMessages(token);
                setMessages(data);
            } catch (err) {
                setError(err.message);
            }
        }

        loadMessages();
    }, [token]);

    async function handleSend(e) {
        e.preventDefault();
        const text = inputRef.current.value.trim();
        if (!text) return;

        setError('');
        try {
            const newMessage = await sendMessage(token, text);
            setMessages((prev) => [newMessage, ...prev]);
            inputRef.current.value = '';
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <section className="card">
            <h2>Comms</h2>

            <form onSubmit={handleSend}>
                <input ref={inputRef} placeholder="Message to patrol units" />
                <button type="submit">Send</button>
            </form>

            {error && <p className="error">{error}</p>}
            <ul>
                {messages.map((message) => (
                    <li key={message.id}>
                        <strong>{message.from}</strong>: {message.text}{' '}
                        <small>{new Date(message.createdAt).toLocaleTimeString()}</small>
                    </li>
                ))}
            </ul>
        </section>
    );
}