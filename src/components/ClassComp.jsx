import { Component } from "react"

class Test extends Component {
    constructor() {
        super();
        this.state = {
            count: 0
        }
    }


    componentDidMount() {
        alert("Component mounted! 🔥🔥🔥🔥🔥");
    }

    componentDidUpdate() {
        alert("Component updated! 🌟🌟🌟🌟🌟");
    }

    componentWillUnmount() {
        alert("Component will unmount! 🚨🚨🚨🚨🚨");
    }

    render() {
        return (
            <>
                <h1>This is the content inside H1 but inside the Class not function</h1>
                <button onClick={() => this.setState({ count: this.state.count + 1 })}>
                    Click me! {this.state.count}
                </button>
            </>
        )
    }
}

export default Test

// before 2025 it used
//1. Class Component everytime
//2. Extending Component class
//3. Render method is mandatory and needs to be overridden
//4. Constructor is needed to work with state and props
//5. This keyword is used to access state, without this keyword we cannot access the props and state