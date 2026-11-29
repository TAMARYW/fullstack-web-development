import { createContext, useContext, useState } from 'react';

const UserContext = createContext();

function UserName() {
    const name = useContext(UserContext);
    return <h4>[Context] My name is: {name}</h4>;
}

function UserGreeting() {
    const name = useContext(UserContext);
    return <h5>[Context] Welcome back, {name}!</h5>;
}

function UserProfile() {
    return (
        <div style={{ border: '1px solid #4CAF50', padding: '10px', margin: '10px 0' }}>
            <p>I'm UserProfile (Context) - אני נקייה מ-props ולא מעבירה כלום!</p>
            <UserName />
            <UserGreeting />
        </div>
    );
}

export default function ContextDemo() {
    const [name] = useState('Alice');

    return (
        <UserContext.Provider value={name}>
            <div>
                <UserProfile />
            </div>
        </UserContext.Provider>
    );
}