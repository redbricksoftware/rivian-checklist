import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View
} from 'react-native';
import {
  ChevronDown,
  ChevronRight,
  HardDrive,
  SlidersHorizontal
} from 'lucide-react-native';
import { computeDeliverySetupProgress } from '../logic/checklistMetrics';
import type { ThemeColors } from '../theme';
import type { DeliveryMeta } from '../types';
import { DeliveryMetaFields } from './DeliveryMetaFields';

interface DeliverySetupCardProps {
  colors: ThemeColors;
  deliveryMeta: DeliveryMeta;
  expanded: boolean;
  onToggleExpand: () => void;
  onUpdateMeta: (patch: Partial<DeliveryMeta>) => void;
  onBlurSave: () => void;
}

export function DeliverySetupCard({
  colors,
  deliveryMeta,
  expanded,
  onToggleExpand,
  onUpdateMeta,
  onBlurSave
}: DeliverySetupCardProps) {
  const stats = computeDeliverySetupProgress(deliveryMeta);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border }
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        onPress={onToggleExpand}
        style={({ pressed }) => [
          styles.header,
          expanded && {
            borderBottomWidth: StyleSheet.hairlineWidth,
            borderBottomColor: colors.border
          },
          { opacity: pressed ? 0.8 : 1 }
        ]}
      >
        <View
          style={[
            styles.iconWrap,
            {
              backgroundColor: stats.complete ? colors.primarySoft : colors.surfaceAlt
            }
          ]}
        >
          <SlidersHorizontal
            size={18}
            color={stats.complete ? colors.primary : colors.textSecondary}
          />
        </View>

        <View style={styles.titleWrap}>
          <Text style={[styles.eyebrow, { color: colors.textMuted }]}>
            SECTION 0
          </Text>
          <Text numberOfLines={2} style={[styles.title, { color: colors.text }]}>
            DELIVERY SETUP
          </Text>
        </View>

        <View style={styles.rightBadges}>
          <View
            style={[
              styles.countBadge,
              {
                backgroundColor: stats.complete ? colors.primary : colors.surfaceAlt
              }
            ]}
          >
            <Text
              style={[
                styles.countText,
                { color: stats.complete ? colors.primaryText : colors.textSecondary }
              ]}
            >
              {stats.filled}/{stats.total}
            </Text>
          </View>

          {expanded ? (
            <ChevronDown size={18} color={colors.textMuted} />
          ) : (
            <ChevronRight size={18} color={colors.textMuted} />
          )}
        </View>
      </Pressable>

      {expanded ? (
        <View style={styles.body}>
          <Text style={[styles.helper, { color: colors.textSecondary }]}>
            Enter your details before delivery day so they are ready for verification, navigation, and service tickets.
          </Text>

          <DeliveryMetaFields
            colors={colors}
            deliveryMeta={deliveryMeta}
            onUpdateMeta={onUpdateMeta}
            onBlurSave={onBlurSave}
          />

          <View style={styles.localNote}>
            <HardDrive size={12} color={colors.textMuted} />
            <Text style={[styles.localNoteText, { color: colors.textMuted }]}>
              Saved locally on this device
            </Text>
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden'
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    paddingVertical: 13,
    gap: 11
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },
  titleWrap: {
    flex: 1,
    gap: 1
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.7
  },
  title: {
    fontSize: 13.5,
    fontWeight: '800',
    letterSpacing: 0.25
  },
  rightBadges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  },
  countBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    minWidth: 42,
    alignItems: 'center'
  },
  countText: {
    fontSize: 12,
    fontWeight: '800'
  },
  body: {
    padding: 14,
    gap: 11
  },
  helper: {
    fontSize: 12.5,
    lineHeight: 18
  },
  localNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingTop: 2
  },
  localNoteText: {
    fontSize: 11.5,
    fontWeight: '500'
  }
});
