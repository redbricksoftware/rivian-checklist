import { Image, StyleSheet, Text, View } from 'react-native';
import type { ThemeColors } from '../theme';

const APP_ICON_LOGO = require('../../assets/icon.png');

interface RedBrickLogoProps {
  colors: ThemeColors;
  compact?: boolean;
}

export function RedBrickLogo({ colors, compact = false }: RedBrickLogoProps) {
  const tileSize = compact ? 32 : 40;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.iconTile,
          {
            width: tileSize,
            height: tileSize,
            borderRadius: compact ? 8 : 10,
            backgroundColor: '#0E1412',
            borderWidth: colors.isDark ? 1 : StyleSheet.hairlineWidth,
            borderColor: colors.isDark ? colors.borderStrong : colors.border
          }
        ]}
      >
        <Image
          source={APP_ICON_LOGO}
          style={{ width: tileSize, height: tileSize }}
          resizeMode="cover"
          accessibilityLabel="Rivian Delivery Checklist by RedBrick Software logo"
        />
      </View>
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
  iconTile: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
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
