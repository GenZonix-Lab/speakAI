const BAR_HEIGHTS = [38, 65, 52, 85, 95, 70, 48, 90, 60, 78, 45, 82, 55, 72, 40, 62];

export function Waveform({ state = 'idle', bars = 16, height = 48 }) {
  const isAnimated = state === 'listening' || state === 'speaking' || state === 'processing';
  const isDisconnected = state === 'disconnected';

  const barColor =
    state === 'listening'
      ? '#38bdf8'
      : state === 'speaking'
        ? '#8b5cf6'
        : state === 'processing'
          ? '#f59e0b'
          : isDisconnected
            ? 'rgba(239, 68, 68, 0.45)'
            : 'rgba(148, 163, 184, 0.35)';

  return (
    <div
      className="d-flex align-items-center justify-content-center gap-1"
      style={{ height }}
      aria-label={`Audio waveform state: ${state}`}
      role="img"
    >
      {Array.from({ length: bars }).map((_, idx) => {
        const pct = BAR_HEIGHTS[idx % BAR_HEIGHTS.length];
        const delay = `${(idx % 6) * 0.11}s`;
        const duration = state === 'processing' ? '1.1s' : '0.75s';

        return (
          <span
            key={idx}
            style={{
              width: 4,
              height: isAnimated ? `${pct}%` : isDisconnected ? '16%' : '26%',
              borderRadius: '999px',
              backgroundColor: barColor,
              transformOrigin: 'center',
              animation: isAnimated
                ? `gs-wave-bar ${duration} ease-in-out ${delay} infinite`
                : 'none',
              transition: 'height 0.25s ease, background-color 0.25s ease',
            }}
          />
        );
      })}
    </div>
  );
}
