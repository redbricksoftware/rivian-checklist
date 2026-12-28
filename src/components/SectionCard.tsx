import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  AlertTriangle,
  Armchair,
  Camera,
  Car,
  ChevronDown,
  ChevronRight,
  CircleDot,
  ClipboardCheck,
  Compass,
  DoorOpen,
  Flashlight,
  KeyRound,
  Luggage,
  MapPin,
  Monitor,
  Music,
  PackageOpen,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Wrench
} from 'lucide-react-native';
import { computeSectionProgress } from '../logic/checklistMetrics';
import type { ThemeColors } from '../theme';
import type { ChecklistSection, ItemRecord } from '../types';
import { ChecklistRow } from './ChecklistRow';

interface SectionCardProps {
  colors: ThemeColors;
  section: ChecklistSection;
  sectionNumber: number;
  items: Record<string, ItemRecord>;
  expanded: boolean;
  onToggleExpand: (sectionId: string) => void;
  onToggleCheck: (itemId: string) => void;
  onOpenDetail: (itemId: string) => void;
}

function renderSectionIcon(icon: string, color: string) {
  const size = 18;
  switch (icon) {
    case 'clipboard-check':
      return <ClipboardCheck size={size} color={color} />;
    case 'car':
      return <Car size={size} color={color} />;
    case 'circle-dot':
      return <CircleDot size={size} color={color} />;
    case 'door-open':
      return <DoorOpen size={size} color={color} />;
    case 'package-open':
      return <PackageOpen size={size} color={color} />;
    case 'camera':
      return <Camera size={size} color={color} />;
    case 'armchair':
      return <Armchair size={size} color={color} />;
    case 'shield-check':
      return <ShieldCheck size={size} color={color} />;
    case 'luggage':
      return <Luggage size={size} color={color} />;
    case 'flashlight':
      return <Flashlight size={size} color={color} />;
    case 'monitor':
      return <Monitor size={size} color={color} />;
    case 'compass':
      return <Compass size={size} color={color} />;
    case 'map-pin':
      return <MapPin size={size} color={color} />;
    case 'music':
      return <Music size={size} color={color} />;
    case 'key-round':
      return <KeyRound size={size} color={color} />;
    case 'shield-alert':
      return <ShieldAlert size={size} color={color} />;
    case 'rotate-ccw':
      return <RotateCcw size={size} color={color} />;
    case 'smartphone':
      return <Smartphone size={size} color={color} />;
    case 'wrench':
      return <Wrench size={size} color={color} />;
    default:
      return <ClipboardCheck size={size} color={color} />;
  }
}

export function SectionCard({
  colors,
  section,
  sectionNumber,
  items,
  expanded,
  onToggleExpand,
  onToggleCheck,
  onOpenDetail
}: SectionCardProps) {
  const stats = computeSectionProgress(section, items);
  const allDone = stats.total > 0 && stats.checked === stats.total && stats.issues === 0;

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
        onPress={() => onToggleExpand(section.id)}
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
              backgroundColor: allDone ? colors.primarySoft : colors.surfaceAlt
            }
          ]}
        >
          {renderSectionIcon(
            section.icon,
            allDone ? colors.primary : colors.textSecondary
          )}
        </View>

        <View style={styles.titleWrap}>
          <Text style={[styles.eyebrow, { color: colors.textMuted }]}>
            SECTION {sectionNumber}
          </Text>
          <Text numberOfLines={2} style={[styles.title, { color: colors.text }]}>
            {section.title}
          </Text>
        </View>

        <View style={styles.rightBadges}>
          {stats.issues > 0 ? (
            <View
              style={[
                styles.issueBadge,
                { backgroundColor: colors.issueSoft, borderColor: colors.issueBorder }
              ]}
            >
              <AlertTriangle size={12} color={colors.issue} />
              <Text style={[styles.issueBadgeText, { color: colors.issue }]}>
                {stats.issues}
              </Text>
            </View>
          ) : null}

          <View
            style={[
              styles.countBadge,
              {
                backgroundColor: allDone ? colors.primary : colors.surfaceAlt
              }
            ]}
          >
            <Text
              style={[
                styles.countText,
                { color: allDone ? colors.primaryText : colors.textSecondary }
              ]}
            >
              {stats.checked}/{stats.total}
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
        <View style={styles.itemsWrap}>
          {section.items.map((item, idx) => (
            <ChecklistRow
              key={item.id}
              colors={colors}
              item={item}
              record={items[item.id]}
              isLast={idx === section.items.length - 1}
              onToggleCheck={onToggleCheck}
              onOpenDetail={onOpenDetail}
            />
          ))}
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
  issueBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 999,
    borderWidth: 1
  },
  issueBadgeText: {
    fontSize: 11.5,
    fontWeight: '800'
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
  itemsWrap: {
    paddingVertical: 2
  }
});
