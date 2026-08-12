import "../styles/theme.css";

function Navbar() {
    const currentPath =
        typeof window !== "undefined" ? window.location.pathname : "";

    const isActive = (path) => currentPath.startsWith(path);

    const storedUser =
        typeof window !== "undefined" ? localStorage.getItem("user") : null;

    let userName = "";
    try {
        userName = storedUser ? JSON.parse(storedUser).name : "";
    } catch (e) {
        userName = "";
    }

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/login";
    };

    return (
        <nav className="navbar">
            <div className="navbar__inner">
                <div className="navbar__brand">
                    <span className="navbar__brand-mark">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M5 13l4 4L19 7"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </span>
                    <h2>Todo App</h2>
                </div>

                <div className="navbar__links">
                    <a
                        href="/dashboard"
                        className={
                            "navbar__link" +
                            (isActive("/dashboard") ? " navbar__link--active" : "")
                        }
                    >
                        Dashboard
                    </a>
                    <a
                        href="/history"
                        className={
                            "navbar__link" +
                            (isActive("/history") ? " navbar__link--active" : "")
                        }
                    >
                        History
                    </a>
                </div>

                <div className="navbar__user">
                    {userName && (
                        <span className="navbar__user-name">{userName}</span>
                    )}
                    <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={handleLogout}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
