interface ArrowProps {
    className?: string;
}

function Arrow({ className = '' }: ArrowProps) {
    return (
        <svg
            width="13"
            height="13"
            viewBox="0 0 13 13"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`icon icon-arrow ${className}`.trim()}
        >
            <path
                d="M7.16211 1.03125L2.84961 5.3623H12.2246V6.8623H2.84961L7.16211 11.1748L6.1123 12.2246L0 6.1123L6.1123 0L7.16211 1.03125Z"
                fill="currentColor"
            />
        </svg>
    );
}

export default Arrow;
