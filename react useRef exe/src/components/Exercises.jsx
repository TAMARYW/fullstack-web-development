import { useEffect, useRef, useState } from "react";

export function TextBox1() {
    const [value, setValue] = useState('');
    return (
        <div className="main">
            <input 
                type="text" 
                placeholder="Write Something" 
                value={value} 
                onChange={(e) => setValue(e.target.value)} 
            />
            <button onClick={() => setValue('')}>clear input</button>
        </div>
    );
}

export function TextBox2() {
    const input = useRef(null);

    return (
        <div className="main">
            <input type="text" placeholder="Write Something" ref={input} />
            <button onClick={() => { if (input.current) input.current.value = ''; }}>
                clear input
            </button>
        </div>
    );
}

function TextBox(props) {
    return <input type="text" placeholder="הקלד כאן..." ref={props.inputRef} />;
}

export function ParentApp() {
    const inputRef = useRef(null);

    const handleShowValue = () => {
        if (inputRef.current) {
            alert(`הערך שהוקלד בבן הוא: ${inputRef.current.value}`);
        }
    };

    return (
        <div className="main">
            <TextBox inputRef={inputRef} />
            <button onClick={handleShowValue}>הצג ערך</button>
        </div>
    );
}

export function CounterHistory() {
    const [count, setCount] = useState(0);
    const prevCountRef = useRef(-1);

    useEffect(() => {
        prevCountRef.current = count;
    }, [count]);

    return (
        <div className="main">
            <h2>Current: {count} (Previous: {prevCountRef.current})</h2>
            <button onClick={() => setCount((prev) => prev + 1)}>+1</button>
            <button onClick={() => setCount((prev) => prev - 1)}>-1</button>
        </div>
    );
}

export function TimerBoxState() {
    const [seconds, setSeconds] = useState(0);
    const [timerId, setTimerId] = useState(null);

    const handleStartTimer = () => {
        if (timerId !== null) return;

        const id = setInterval(() => {
            setSeconds((prev) => prev + 1);
        }, 1000);
        setTimerId(id);
    };

    const handleStopTimer = () => {
        clearInterval(timerId);
        setTimerId(null);
    };

    return (
        <div className="main">
            <button onClick={handleStartTimer}>Start</button>
            <button onClick={handleStopTimer}>Stop</button>
            <p>{`Seconds: ${seconds}`}</p>
        </div>
    );
}

export function TimerBoxRef() {
    const [seconds, setSeconds] = useState(0);
    const timerRef = useRef(null);

    const handleStartTimer = () => {
        if (timerRef.current !== null) return;

        timerRef.current = setInterval(() => {
            setSeconds((prev) => prev + 1);
        }, 1000);
    };

    const handleStopTimer = () => {
        if (timerRef.current !== null) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
    };

    return (
        <div className="main">
            <h2>Seconds: {seconds}</h2>
            <button onClick={handleStartTimer}>Start</button>
            <button onClick={handleStopTimer}>Stop</button>
        </div>
    );
}

export function ClickMe() {
    const [countView, setCountView] = useState(0);
    const countRef = useRef(0);

    const handleAdd = () => {
        countRef.current++;
    };

    const handleShowView = () => {
        setCountView(countRef.current);
    };

    return (
        <div className="main">
            <p>{`Count View: ${countView}`}</p>
            <button onClick={handleAdd}>Add</button>
            <button onClick={handleShowView}>Show total</button>
        </div>
    );
}