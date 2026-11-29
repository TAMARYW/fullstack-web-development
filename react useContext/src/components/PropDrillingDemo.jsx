import { useState } from 'react';

function UserName(props) {
    return <h4>[Prop Drilling] My name is: {props.name}</h4>;
}

function UserProfile(props) {
    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
            <p>I'm UserProfile (Prop Drilling) - אני לא משתמשת ב-name, אבל חייבת להעביר אותו!</p>
            <UserName name={props.name} />
        </div>
    );
}

export default function PropDrillingDemo() {
    const [name] = useState('Alice');

    return (
        <div>
            <UserProfile name={name} />
        </div>
    );
}