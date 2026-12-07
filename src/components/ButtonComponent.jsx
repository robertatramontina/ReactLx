export default function ButtonComponent({children, functionForClick, isActive}) {
    return (
        <button
            type="button"
            onClick={functionForClick}
            className={`btn ${isActive ? 'btn-success' : 'btn-secondary'}`}>
            {children}
        </button>
    );
}