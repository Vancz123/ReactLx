export default function ButtonComponent({ children, functionForClick, isActive }) {
    return (
        <button
            type="button"
            onClick={functionForClick}
            className={`btn btn-primary ${isActive && 'active'}`}
        >
            {children}
        </button>
    );
}