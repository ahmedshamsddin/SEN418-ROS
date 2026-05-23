import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || "The app could not load." };
  }

  componentDidCatch(error) {
    console.error("Application render error:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="container py-5 narrow">
          <div className="card shadow-sm">
            <div className="card-body p-4">
            <span className="badge text-bg-danger">Startup error</span>
            <h1>Something blocked the page from loading</h1>
            <p>{this.state.message}</p>
            <button
              className="btn btn-primary"
              type="button"
              onClick={() => {
                localStorage.removeItem("ros_user");
                localStorage.removeItem("ros_cart");
                window.location.reload();
              }}
            >
              Reset Local Data
            </button>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
