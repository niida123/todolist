import Navbar from "../components/Navbar";
import "../styles/theme.css";

function History() {
    return (
        <>
            <Navbar />

            <main className="page-container">
                <div className="page-header">
                    <span className="page-header__eyebrow">History</span>
                    <h1>Task history</h1>
                    <p>A record of completed and past tasks.</p>
                </div>

                <div className="card empty-state">
                    <div className="empty-state__icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
                            <path
                                d="M12 7v5l3 3"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                    <h3>Nothing to show yet</h3>
                    <p>Task history will be displayed here.</p>
                </div>
            </main>
        </>
    );
}

export default History;
