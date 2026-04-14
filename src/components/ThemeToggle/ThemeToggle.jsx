import './ThemeToggle.css';

const ThemeToggle = ({ theme, toggleTheme }) => {
    return (
        <button
            className={`theme-toggle ${theme}`}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'Studio v2.0' : 'Studio v1.0'}`}
        >
            <div className="toggle-container">
                <span className={`toggle-label ${theme === 'dark' ? 'active' : ''}`}>Studio v1.0</span>
                <div className="toggle-switch">
                    <div className="toggle-thumb"></div>
                </div>
                <span className={`toggle-label ${theme === 'light' ? 'active' : ''}`}>Studio v2.0</span>
            </div>
        </button>
    );
};

export default ThemeToggle;
