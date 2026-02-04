import { ResponsivePie } from '@nivo/pie';
import { PropsWithChildren } from 'react';

type ScoreChartProps = {
  score: number;
  color: string;
  id: string;
  message?: string;
  height?: number;
  width?: number;
  small?: boolean;
  innerRadius?: number;
};

const CenterTextContainer = ({ children }: PropsWithChildren) => {
  return (
    <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 text-center">
      {children}
    </div>
  );
};

export default function ScoreChart({
  id,
  score,
  color,
  message,
  width,
  height,
  innerRadius,
  small = false,
}: ScoreChartProps) {
  const textClassNames = small
    ? 'text-[16px] font-medium'
    : 'text-[48px] leading-[48px] font-medium';
  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <div style={{ width: width || 300, height: height || 300 }}>
        <ResponsivePie
          data={[
            {
              value: score || 0,
              id,
              color,
            },
            {
              value: 100 - (score || 0),
              id: `${id}-2`,
              color: '#ececec',
            },
          ]}
          colors={{ datum: 'data.color' }}
          innerRadius={innerRadius || 0.84}
          endAngle={360}
          isInteractive={false}
          enableArcLinkLabels={false}
          enableArcLabels={false}
        />
      </div>
      <CenterTextContainer>
        <div className={textClassNames}>{score}</div>
        {message && <div className="text-primary-gray-200 uppercase font-bold">{message}</div>}
      </CenterTextContainer>
    </div>
  );
}
