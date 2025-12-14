import React from 'react';
import useCounter from '../hooks/UseCounter';

function CounterDemo() {
    const { count, increment, decrement, reset, setValue } = useCounter(10);
    const { count: secondCount, increment: inc2, reset: reset2 } = useCounter(50);

    return (
        <div className="counter-demo">
            <h3>Counter 1 (Initial 10)</h3>
            <div className="counter-display">
                <span className="count-value">{count}</span>
            </div>
            <div className="actions">
                <button className="btn btn-primary" onClick={increment}>Increment</button>
                <button className="btn btn-secondary" onClick={decrement}>Decrement</button>
                <button className="btn btn-danger" onClick={reset}>Reset</button>
                <button className="btn btn-info" onClick={() => setValue(100)}>Set to 100</button>
            </div>

            <h3>Counter 2 (Initial 50)</h3>
            <div className="counter-display">
                <span className="count-value">{secondCount}</span>
            </div>
            <div className="actions">
                <button className="btn btn-primary" onClick={inc2}>Increment</button>
                <button className="btn btn-danger" onClick={reset2}>Reset</button>
            </div>
        </div>
    );
}

export default CounterDemo;