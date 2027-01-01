
function Button({ name, color,
    backgroundColor, border,
    onClick, transition,
    hover, width,
    height, borderRadius,
    padding, onClose }) {
    return (
        <button className="btn-primary"
            style={{
                color, backgroundColor,
                border, transition,
                hover, width,
                height, borderRadius,
                padding
            }}
            onClick={onClick}
            onClose={onClose}
        >
            {name}
        </button>


    )
};

export default Button;