import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import type { ThemeColors } from '../theme';

interface RedBrickLogoProps {
  colors: ThemeColors;
  compact?: boolean;
}

export function RedBrickLogo({ colors, compact = false }: RedBrickLogoProps) {
  const iconSize = compact ? 22 : 30;
  return (
    <View style={styles.container}>
      <Svg width={iconSize} height={iconSize * 0.78} viewBox="0 0 46 36">
        <Rect x={12} y={2} width={22} height={14} rx={3} fill="#D4503B" />
        <Rect x={0} y={19} width={21} height={14} rx={3} fill="#B83B2A" />
        <Rect x={25} y={19} width={21} height={14} rx={3} fill="#E05A47" />
        <Rect x={12} y={2} width={22} height={3.2} rx={1.6} fill="#F29E90" opacity={0.45} />
        <Rect x={0} y={19} width={21} height={3.2} rx={1.6} fill="#F29E90" opacity={0.35} />
        <Rect x={25} y={19} width={21} height={3.2} rx={1.6} fill="#F6B2A6" opacity={0.35} />
      </Svg>
      <View style={styles.textWrap}>
        <Text
          style={[
            styles.wordmark,
            compact && styles.wordmarkCompact,
            { color: colors.text }
          ]}
        >
          REDBRICK
        </Text>
        <Text
          style={[
            styles.submark,
            compact && styles.submarkCompact,
            { color: colors.brand }
          ]}
        >
          SOFTWARE
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  textWrap: {
    justifyContent: 'center'
  },
  wordmark: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1.1,
    lineHeight: 14
  },
  wordmarkCompact: {
    fontSize: 11,
    lineHeight: 12
  },
  submark: {
    fontSize: 8.5,
    fontWeight: '700',
    letterSpacing: 2.2,
    lineHeight: 10
  },
  submarkCompact: {
    fontSize: 7.5,
    letterSpacing: 1.9,
    lineHeight: 9
  }
});
