/**
 * StarRating — displays a row of filled/half/empty stars.
 *
 * Props:
 *   rating     — number 0–5 (supports decimals)
 *   total      — total review count (optional)
 *   size       — 'sm' | 'md' | 'lg' (default 'md')
 *   showCount  — whether to show the numeric count (default true)
 *   className  — extra classes
 */
const StarRating = ({ rating = 0, total, size = 'md', showCount = true, className = '' }) => {
  const sizeMap = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };
  const textMap = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  const stars = Array.from({ length: 5 }, (_, i) => {
    const filled = rating >= i + 1;
    const half = !filled && rating > i && rating < i + 1;
    return { filled, half };
  });

  return (
    <div className={`inline-flex items-center gap-1 ${className}`}>
      <div className="flex items-center gap-0.5">
        {stars.map((star, i) => (
          <svg
            key={i}
            className={`${sizeMap[size]} flex-shrink-0`}
            viewBox="0 0 24 24"
            fill={star.filled ? '#f59e0b' : 'none'}
            stroke={star.filled || star.half ? '#f59e0b' : '#d1d5db'}
            strokeWidth="1.5"
            xmlns="http://www.w3.org/2000/svg"
          >
            {star.half ? (
              <>
                <defs>
                  <linearGradient id={`half-${i}`} x1="0" x2="1" y1="0" y2="0">
                    <stop offset="50%" stopColor="#f59e0b" />
                    <stop offset="50%" stopColor="transparent" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  fill={`url(#half-${i})`}
                  stroke="#f59e0b"
                />
              </>
            ) : (
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </svg>
        ))}
      </div>
      {showCount && (
        <span className={`${textMap[size]} text-gray-500 dark:text-gray-400 font-medium`}>
          {Number(rating).toFixed(1)}
          {total !== undefined && (
            <span className="font-normal ml-0.5">({total})</span>
          )}
        </span>
      )}
    </div>
  );
};

export default StarRating;
