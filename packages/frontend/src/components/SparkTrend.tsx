export function SparkTrend({data, color = 'green'}: {data: number[], color?: string}) {
  if (!data || data.length === 0) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min;
  const width = 80;
  const height = 30;
  const padding = 2;

  const svgPoints = data.map((value, index) => {
    const x = (index / (data.length - 1)) * width;
    const y = height - padding - ((value - min) / (range || 1)) * (height - padding * 2);
    return `${x},${y}`;
  }).join(' ');

  const svgStrokeColor = color === 'green' ? '#40C057' : '#FA5252';

  return (
    <svg width={width} height={height} style={{overflow: 'visible'}}>
      <polyline
        fill="none"
        stroke={svgStrokeColor}
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={svgPoints}
      />
    </svg>
  )

}
