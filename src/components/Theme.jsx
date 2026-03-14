import { createContext } from "react";

const ThemeContext = createContext();

function ThemeProvider({ children }) {
    const theme = "dark";

    return (
        <ThemeContext.Provider value={{ theme}}>
            {children}
        </ThemeContext.Provider>
    );
}

export { ThemeContext, ThemeProvider }; // Export both the context and the provider to be used


// useContext This is a react Hook , Which lets use avoid the problem of passing props
// Every time to all components when needed, in scenarios like