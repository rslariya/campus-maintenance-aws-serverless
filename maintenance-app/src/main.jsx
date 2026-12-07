import React, { StrictMode, Component } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Built-in ErrorBoundary (no separate file needed)
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <pre style={{ color: "red", padding: "20px", whiteSpace: "pre-wrap", fontFamily: "monospace" }}>
          React Crash: {this.state.error.message}
          {"\n\n"}
          {this.state.error.stack}
        </pre>
      );
    }
    return this.props.children;
  }
}

// Catch any non-React JS errors or failed promises
window.onerror = function (message, source, lineno, colno, error) {
  document.body.innerHTML = `<pre style="color:red;padding:20px;white-space:pre-wrap;font-family:monospace;">Uncaught Error: ${error?.message || message}\nAt: ${source}:${lineno}:${colno}</pre>`;
  return true;
};

window.onunhandledrejection = function (event) {
  document.body.innerHTML = `<pre style="color:red;padding:20px;white-space:pre-wrap;font-family:monospace;">Unhandled Promise Rejection: ${event.reason?.message || event.reason}</pre>`;
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);