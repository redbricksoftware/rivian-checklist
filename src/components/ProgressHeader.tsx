import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import {
  Car,
  ExternalLink,
  Moon,
  Play,
  Settings2,
  Share,
  Sun
} from 'lucide-react-native';
import { CHECKLIST_CREDIT } from '../data/credits';
import type { ThemeColors } from '../theme';
import type { DeliveryMeta, ProgressStats } from '../types';
import { RedBrickLogo } from './RedBrickLogo';

interface ProgressHeaderProps {
  colors: ThemeColors;
  progress: ProgressStats;
  deliveryMeta: DeliveryMeta;
  onOpenIssues: () => void;
  onOpenDeliveryInfo: () => void;
  onToggleTheme: () => void;
}

export function ProgressHeader({
  colors,
  progress,
  deliveryMeta,
  onOpenIssues,
  onOpenDeliveryInfo,
  onToggleTheme
}: ProgressHeaderProps) {
  const passedWidth =
    progress.total > 0 ? (progress.passed / progress.total) * 100 : 0;
  const issueWidth =
    progress.total > 0 ? (progress.issues / progress.total) * 100 : 0;
  const vehicleConfig = deliveryMeta.vehicleConfig.trim();

  const openVideoGuide = () => {
    void Linking.openURL(CHECKLIST_CREDIT.videoUrl);
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.topRow}>
        <RedBrickLogo colors={colors} compact />
        <View style={styles.actions}>
          <Pressable
            accessibilityRole="link"
            accessibilityLabel={`Watch ${CHECKLIST_CREDIT.author}'s R2 Delivery Checklist video on YouTube`}
            onPress={openVideoGuide}
            style={({ pressed }) => [
              styles.iconBtn,
              {
                backgroundColor: colors.brandSoft,
                borderColor: colors.issueBorder,
                opacity: pressed ? 0.78 : 1
              }
            ]}
          >
            <Play size={16} color={colors.brand} fill={colors.brand} />
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Export and share flagged issues"
            onPress={onOpenIssues}
            style={({ pressed }) => [
              styles.iconPill,
              {
                backgroundColor:
                  progress.issues > 0 ? colors.issueSoft : colors.surface,
                borderColor:
                  progress.issues > 0 ? colors.issueBorder : colors.border,
                opacity: pressed ? 0.78 : 1
              }
            ]}
          >
            <Share
              size={15}
              color={progress.issues > 0 ? colors.issue : colors.textSecondary}
            />
            <Text
              style={[
                styles.iconPillText,
                {
                  color: progress.issues > 0 ? colors.issue : colors.textSecondary
                }
              ]}
            >
              {progress.issues}
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open delivery info and settings"
            onPress={onOpenDeliveryInfo}
            style={({ pressed }) => [
              styles.iconBtn,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: pressed ? 0.78 : 1
              }
            ]}
          >
            <Settings2 size={17} color={colors.textSecondary} />
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Toggle light or dark theme"
            onPress={onToggleTheme}
            style={({ pressed }) => [
              styles.iconBtn,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: pressed ? 0.78 : 1
              }
            ]}
          >
            {colors.isDark ? (
              <Sun size={17} color={colors.accent} />
            ) : (
              <Moon size={17} color={colors.textSecondary} />
            )}
          </Pressable>
        </View>
      </View>

      <View style={styles.titleBlock}>
        <Text style={[styles.title, { color: colors.text }]}>
          Rivian Delivery Checklist
        </Text>
        <View style={styles.badgeRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              vehicleConfig
                ? `Vehicle configuration: ${vehicleConfig}. Tap to edit`
                : 'Select vehicle model and configuration'
            }
            onPress={onOpenDeliveryInfo}
            style={({ pressed }) => [
              styles.vehicleBadge,
              {
                backgroundColor: vehicleConfig ? colors.primarySoft : colors.surface,
                borderColor: colors.border,
                opacity: pressed ? 0.78 : 1
              }
            ]}
          >
            <Car
              size={12}
              color={vehicleConfig ? colors.primary : colors.textMuted}
            />
            <Text
              numberOfLines={1}
              style={[
                styles.vehicleBadgeText,
                { color: vehicleConfig ? colors.primary : colors.textSecondary }
              ]}
            >
              {vehicleConfig || 'Select Model & Config'}
            </Text>
          </Pressable>
          {deliveryMeta.vin.trim().length > 0 ? (
            <Pressable
              onPress={onOpenDeliveryInfo}
              style={[
                styles.vinChip,
                { backgroundColor: colors.surface, borderColor: colors.border }
              ]}
            >
              <Text
                numberOfLines={1}
                style={[styles.vinText, { color: colors.textSecondary }]}
              >
                VIN: {deliveryMeta.vin.trim().slice(-8)}
              </Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      <View
        style={[
          styles.progressCard,
          { backgroundColor: colors.surface, borderColor: colors.border }
        ]}
      >
        <View style={styles.progressTop}>
          <View>
            <Text style={[styles.percentText, { color: colors.text }]}>
              {progress.percent}%
            </Text>
            <Text style={[styles.progressLabel, { color: colors.textMuted }]}>
              {progress.checked} of {progress.total} inspected
            </Text>
          </View>

          <View style={styles.statGroup}>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.primary }]}>
                {progress.passed}
              </Text>
              <Text style={[styles.statCaption, { color: colors.textMuted }]}>
                Passed
              </Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
            <View style={styles.statItem}>
              <Text
                style={[
                  styles.statValue,
                  { color: progress.issues > 0 ? colors.issue : colors.textMuted }
                ]}
              >
                {progress.issues}
              </Text>
              <Text style={[styles.statCaption, { color: colors.textMuted }]}>
                Issues
              </Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.textSecondary }]}>
                {progress.remaining}
              </Text>
              <Text style={[styles.statCaption, { color: colors.textMuted }]}>
                Left
              </Text>
            </View>
          </View>
        </View>

        <View
          style={[styles.barTrack, { backgroundColor: colors.surfaceAlt }]}
        >
          {passedWidth > 0 ? (
            <View
              style={[
                styles.barSegment,
                { width: `${passedWidth}%`, backgroundColor: colors.primary }
              ]}
            />
          ) : null}
          {issueWidth > 0 ? (
            <View
              style={[
                styles.barSegment,
                { width: `${issueWidth}%`, backgroundColor: colors.issue }
              ]}
            />
          ) : null}
        </View>
      </View>

      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`${CHECKLIST_CREDIT.ctaLabel} on YouTube`}
        onPress={openVideoGuide}
        style={({ pressed }) => [
          styles.videoBar,
          {
            backgroundColor: colors.surface,
            borderColor: colors.issueBorder,
            opacity: pressed ? 0.8 : 1
          }
        ]}
      >
        <View style={[styles.videoBadge, { backgroundColor: colors.brand }]}>
          <Play size={14} color="#FFFFFF" fill="#FFFFFF" />
        </View>
        <View style={styles.videoTextWrap}>
          <Text numberOfLines={1} style={[styles.videoTitle, { color: colors.text }]}>
            Watch R2 Video Guide on YouTube
          </Text>
          <Text
            numberOfLines={1}
            style={[styles.videoSubtitle, { color: colors.textSecondary }]}
          >
            Big thanks to {CHECKLIST_CREDIT.author}
          </Text>
        </View>
        <ExternalLink size={15} color={colors.brand} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 6,
    gap: 11
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  iconPill: {
    height: 36,
    paddingHorizontal: 10,
    borderRadius: 11,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  },
  iconPillText: {
    fontSize: 12.5,
    fontWeight: '700'
  },
  titleBlock: {
    gap: 6
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8
  },
  vehicleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    maxWidth: '100%'
  },
  vehicleBadgeText: {
    fontSize: 11.5,
    fontWeight: '700',
    flexShrink: 1
  },
  vinChip: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    maxWidth: 160
  },
  vinText: {
    fontSize: 11.5,
    fontWeight: '600'
  },
  progressCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 12
  },
  progressTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  percentText: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.6,
    lineHeight: 31
  },
  progressLabel: {
    fontSize: 12.5,
    fontWeight: '500',
    marginTop: 2
  },
  statGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  statItem: {
    alignItems: 'center',
    minWidth: 38
  },
  statValue: {
    fontSize: 17,
    fontWeight: '800',
    lineHeight: 20
  },
  statCaption: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 1
  },
  statDivider: {
    width: 1,
    height: 26
  },
  barTrack: {
    height: 9,
    borderRadius: 999,
    overflow: 'hidden',
    flexDirection: 'row'
  },
  barSegment: {
    height: '100%'
  },
  videoBar: {
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 11,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  videoBadge: {
    width: 30,
    height: 24,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center'
  },
  videoTextWrap: {
    flex: 1,
    gap: 1
  },
  videoTitle: {
    fontSize: 13,
    fontWeight: '800'
  },
  videoSubtitle: {
    fontSize: 11.5,
    fontWeight: '500'
  }
});
