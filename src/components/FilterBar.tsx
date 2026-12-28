import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import { ChevronsDownUp, ChevronsUpDown, Search, X } from 'lucide-react-native';
import type { ThemeColors } from '../theme';
import type { FilterMode, ProgressStats } from '../types';

interface FilterBarProps {
  colors: ThemeColors;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  filterMode: FilterMode;
  onFilterChange: (mode: FilterMode) => void;
  progress: ProgressStats;
  allExpanded: boolean;
  onToggleExpandAll: () => void;
}

export function FilterBar({
  colors,
  searchQuery,
  onSearchChange,
  filterMode,
  onFilterChange,
  progress,
  allExpanded,
  onToggleExpandAll
}: FilterBarProps) {
  const pills: Array<{ mode: FilterMode; label: string; count: number }> = [
    { mode: 'all', label: 'All', count: progress.total },
    { mode: 'remaining', label: 'Remaining', count: progress.remaining },
    { mode: 'passed', label: 'Passed', count: progress.passed },
    { mode: 'issues', label: 'Issues', count: progress.issues },
    { mode: 'photos', label: 'Photos', count: progress.withPhotos }
  ];

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <View
          style={[
            styles.searchBox,
            { backgroundColor: colors.surface, borderColor: colors.border }
          ]}
        >
          <Search size={16} color={colors.textMuted} />
          <TextInput
            value={searchQuery}
            onChangeText={onSearchChange}
            placeholder="Search checklist items or notes..."
            placeholderTextColor={colors.textMuted}
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
            style={[styles.searchInput, { color: colors.text }]}
          />
          {searchQuery.length > 0 ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => onSearchChange('')}
              hitSlop={8}
            >
              <X size={16} color={colors.textMuted} />
            </Pressable>
          ) : null}
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={allExpanded ? 'Collapse all sections' : 'Expand all sections'}
          onPress={onToggleExpandAll}
          style={({ pressed }) => [
            styles.expandBtn,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              opacity: pressed ? 0.78 : 1
            }
          ]}
        >
          {allExpanded ? (
            <ChevronsDownUp size={17} color={colors.textSecondary} />
          ) : (
            <ChevronsUpDown size={17} color={colors.textSecondary} />
          )}
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.pillsRow}
      >
        {pills.map((pill) => {
          const active = filterMode === pill.mode;
          const isIssuePill = pill.mode === 'issues' && pill.count > 0;
          const bg = active
            ? isIssuePill
              ? colors.issue
              : colors.primary
            : colors.surface;
          const border = active
            ? isIssuePill
              ? colors.issue
              : colors.primary
            : colors.border;
          const textColor = active
            ? isIssuePill
              ? '#FFFFFF'
              : colors.primaryText
            : colors.textSecondary;

          return (
            <Pressable
              key={pill.mode}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => onFilterChange(pill.mode)}
              style={({ pressed }) => [
                styles.pill,
                {
                  backgroundColor: bg,
                  borderColor: border,
                  opacity: pressed ? 0.8 : 1
                }
              ]}
            >
              <Text style={[styles.pillText, { color: textColor }]}>
                {pill.label}
              </Text>
              <Text
                style={[
                  styles.pillCount,
                  {
                    color: active ? textColor : colors.textMuted,
                    opacity: active ? 0.9 : 1
                  }
                ]}
              >
                {pill.count}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 6,
    paddingBottom: 8,
    gap: 10
  },
  searchRow: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  searchBox: {
    flex: 1,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  searchInput: {
    flex: 1,
    fontSize: 14.5,
    paddingVertical: 0
  },
  expandBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  pillsRow: {
    paddingHorizontal: 16,
    gap: 6
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1
  },
  pillText: {
    fontSize: 12.5,
    fontWeight: '700'
  },
  pillCount: {
    fontSize: 11.5,
    fontWeight: '700'
  }
});
