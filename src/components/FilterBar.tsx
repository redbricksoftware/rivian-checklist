import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import type { ThemeColors } from '../theme';
import type { FilterMode, ProgressStats } from '../types';

interface FilterBarProps {
  colors: ThemeColors;
  filterMode: FilterMode;
  onFilterChange: (mode: FilterMode) => void;
  progress: ProgressStats;
}

export function FilterBar({
  colors,
  filterMode,
  onFilterChange,
  progress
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
    paddingBottom: 8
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
