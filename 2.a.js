
import React from "react";
import ReactDOM from "react-dom/client";

class Counter extends React.Component {
    constructor(props) {
        super(props);
        this.state = { count: 0 };
    }

    increment = () => this.setState(prev => ({ count: prev.count + 1 }));
    decrement = () => this.setState(prev => ({ count: prev.count - 1 }));
    reset = () => this.setState({ count: 0 });

    render() {
        return (
            <div style={{ fontFamily: "Arial, sans-serif", textAlign: "center", marginTop: 40 }}>
                <h2>Counter: {this.state.count}</h2>
                <div>
                    <button onClick={this.increment} style={{ margin: 5 }}>+</button>
                    <button onClick={this.decrement} style={{ margin: 5 }}>-</button>
                    <button onClick={this.reset} style={{ margin: 5 }}>Reset</button>
                </div>
            </div>
        );
    }
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Counter />);
