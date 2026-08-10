import Svg, { Path } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';

/** Decorative topographic-map contour lines used behind the Home map view and hero surfaces. */
export function TopoBackground({ opacity = 0.5 }: { opacity?: number }) {
  const theme = useTheme();

  const lines = [
    'M -20 60 C 60 20, 140 100, 220 50 S 380 10, 460 60',
    'M -20 140 C 80 90, 160 190, 240 130 S 380 90, 460 150',
    'M -20 230 C 60 180, 150 280, 230 220 S 390 180, 460 240',
    'M -20 320 C 90 270, 170 360, 250 300 S 400 270, 460 330',
    'M -20 410 C 70 360, 160 450, 240 390 S 390 360, 460 420',
  ];

  return (
    <Svg width="100%" height="100%" viewBox="0 0 400 480" preserveAspectRatio="xMidYMid slice">
      {lines.map((d) => (
        <Path key={d} d={d} stroke={theme.border} strokeWidth={1.5} fill="none" opacity={opacity} />
      ))}
    </Svg>
  );
}
