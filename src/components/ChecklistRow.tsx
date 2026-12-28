import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  AlertCircle,
  Camera,
  Check,
  ChevronRight,
  Image as ImageIcon,
  StickyNote
} from 'lucide-react-native';
import { getReferencePhoto } from '../data/referencePhotos';
import type { ThemeColors } from '../theme';
import type { ChecklistItem, ItemRecord } from '../types';

interface ChecklistRowProps {
  colors: ThemeColors;
  item: ChecklistItem;
  record?: ItemRecord;
  isLast: boolean;
  onToggleCheck: (itemId: string) => void;
  onOpenDetail: (itemId: string) => void;
}

export function ChecklistRow({
  colors,
  item,
  record,
  isLast,
  onToggleCheck,
  onOpenDetail
}: ChecklistRowProps) {
  const status = record?.status ?? 'unchecked';
  const hasNote = (record?.note.trim().length ?? 0) > 0;
  const photoCount = record?.photos.length ?? 0;
  const hasRefPhoto = getReferencePhoto(item.id) !== null;

  return (
    <View
      style={[
        styles.row,
        !isLast && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
        status === 'issue' && { backgroundColor: colors.issueSoft }
      ]}
    >
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: status === 'passed' }}
        accessibilityLabel={`Mark "${item.title}" as ${status === 'passed' ? 'unchecked' : 'passed'}`}
        onPress={() => onToggleCheck(item.id)}
        style={styles.checkTouchTarget}
      >
        <View
          style={[
            styles.checkbox,
            status === 'unchecked' && {
              borderColor: colors.borderStrong,
              backgroundColor: 'transparent'
            },
            status === 'passed' && {
              borderColor: colors.primary,
              backgroundColor: colors.primary
            },
            status === 'issue' && {
              borderColor: colors.issue,
              backgroundColor: colors.issue
            }
          ]}
        >
          {status === 'passed' ? (
            <Check size={14} strokeWidth={3} color={colors.primaryText} />
          ) : null}
          {status === 'issue' ? (
            <AlertCircle size={14} strokeWidth={2.5} color="#FFFFFF" />
          ) : null}
        </View>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Open details for "${item.title}"`}
        onPress={() => onOpenDetail(item.id)}
        style={({ pressed }) => [
          styles.bodyTouch,
          { opacity: pressed ? 0.65 : 1 }
        ]}
      >
        <View style={styles.textWrap}>
          <Text
            style={[
              styles.title,
              {
                color: status === 'passed' ? colors.textMuted : colors.text,
                textDecorationLine: status === 'passed' ? 'line-through' : 'none'
              }
            ]}
          >
            {item.title}
          </Text>

          {(hasNote || photoCount > 0 || status === 'issue' || hasRefPhoto) ? (
            <View style={styles.metaRow}>
              {status === 'issue' ? (
                <View style={[styles.tag, { backgroundColor: colors.surface }]}>
                  <Text style={[styles.tagText, { color: colors.issue }]}>
                    Issue
                  </Text>
                </View>
              ) : null}
              {hasNote ? (
                <View style={styles.metaChip}>
                  <StickyNote size={12} color={colors.textMuted} />
                  <Text numberOfLines={1} style={[styles.metaText, { color: colors.textMuted }]}>
                    Note
                  </Text>
                </View>
              ) : null}
              {photoCount > 0 ? (
                <View style={styles.metaChip}>
                  <Camera size={12} color={colors.primary} />
                  <Text style={[styles.metaText, { color: colors.primary }]}>
                    {photoCount}
                  </Text>
                </View>
              ) : null}
              {hasRefPhoto ? (
                <View style={styles.metaChip}>
                  <ImageIcon size={12} color={colors.accent} />
                  <Text style={[styles.metaText, { color: colors.accent }]}>
                    Guide
                  </Text>
                </View>
              ) : null}
            </View>
          ) : null}
        </View>

        <ChevronRight size={17} color={colors.textMuted} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 54
  },
  checkTouchTarget: {
    width: 50,
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center'
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center'
  },
  bodyTouch: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    paddingRight: 14,
    gap: 10
  },
  textWrap: {
    flex: 1,
    gap: 4
  },
  title: {
    fontSize: 14.5,
    fontWeight: '500',
    lineHeight: 20
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8
  },
  tag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6
  },
  tagText: {
    fontSize: 10.5,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.4
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3
  },
  metaText: {
    fontSize: 11.5,
    fontWeight: '600'
  }
});
