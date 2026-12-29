import React, { useEffect, useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { ChevronLeft, ChevronRight, X } from 'lucide-react-native';
import {
  MONTH_NAMES_FULL,
  buildCalendarMonthGrid,
  parseIsoDate,
  toIsoDate
} from '../logic/deliveryHelpers';
import type { ThemeColors } from '../theme';

interface DatePickerModalProps {
  visible: boolean;
  colors: ThemeColors;
  value: string;
  onSelectDate: (isoDate: string) => void;
  onClose: () => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function DatePickerModal({
  visible,
  colors,
  value,
  onSelectDate,
  onClose
}: DatePickerModalProps) {
  const today = useMemo(() => {
    const now = new Date();
    return {
      year: now.getFullYear(),
      month: now.getMonth(),
      day: now.getDate()
    };
  }, [visible]);

  const parsedValue = useMemo(() => parseIsoDate(value), [value]);
  const [viewYear, setViewYear] = useState(parsedValue?.year ?? today.year);
  const [viewMonth, setViewMonth] = useState(parsedValue?.month ?? today.month);

  useEffect(() => {
    if (visible) {
      setViewYear(parsedValue?.year ?? today.year);
      setViewMonth(parsedValue?.month ?? today.month);
    }
  }, [visible, parsedValue, today.year, today.month]);

  const grid = useMemo(
    () => buildCalendarMonthGrid(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const rows: Array<Array<number | null>> = [];
  for (let i = 0; i < grid.length; i += 7) {
    rows.push(grid.slice(i, i + 7));
  }

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const todayIso = toIsoDate(today.year, today.month, today.day);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={[styles.backdrop, { backgroundColor: colors.overlay }]}>
        <SafeAreaView style={styles.safeWrap}>
          <View
            style={[
              styles.sheet,
              { backgroundColor: colors.surface, borderColor: colors.border }
            ]}
          >
            <View
              style={[
                styles.header,
                { borderBottomColor: colors.border }
              ]}
            >
              <Text style={[styles.title, { color: colors.text }]}>
                Select Delivery Date
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close date picker"
                onPress={onClose}
                style={[styles.closeBtn, { backgroundColor: colors.surfaceAlt }]}
              >
                <X size={18} color={colors.text} />
              </Pressable>
            </View>

            <View style={styles.monthBar}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Previous month"
                onPress={goPrevMonth}
                style={[
                  styles.monthBtn,
                  { backgroundColor: colors.surfaceAlt }
                ]}
              >
                <ChevronLeft size={18} color={colors.text} />
              </Pressable>

              <Text style={[styles.monthTitle, { color: colors.text }]}>
                {MONTH_NAMES_FULL[viewMonth]} {viewYear}
              </Text>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Next month"
                onPress={goNextMonth}
                style={[
                  styles.monthBtn,
                  { backgroundColor: colors.surfaceAlt }
                ]}
              >
                <ChevronRight size={18} color={colors.text} />
              </Pressable>
            </View>

            <View style={styles.weekdaysRow}>
              {WEEKDAYS.map((day) => (
                <Text
                  key={day}
                  style={[styles.weekdayLabel, { color: colors.textMuted }]}
                >
                  {day}
                </Text>
              ))}
            </View>

            <View style={styles.gridWrap}>
              {rows.map((week, rowIdx) => (
                <View key={rowIdx} style={styles.weekRow}>
                  {week.map((day, colIdx) => {
                    if (day === null) {
                      return <View key={`empty-${colIdx}`} style={styles.daySlot} />;
                    }
                    const iso = toIsoDate(viewYear, viewMonth, day);
                    const isSelected = value.trim() === iso;
                    const isToday = iso === todayIso;

                    return (
                      <View key={iso} style={styles.daySlot}>
                        <Pressable
                          accessibilityRole="button"
                          accessibilityLabel={`Select ${iso}`}
                          accessibilityState={{ selected: isSelected }}
                          onPress={() => {
                            onSelectDate(iso);
                            onClose();
                          }}
                          style={({ pressed }) => [
                            styles.dayBtn,
                            isToday &&
                              !isSelected && {
                                borderWidth: 1.5,
                                borderColor: colors.primary
                              },
                            isSelected && {
                              backgroundColor: colors.primary
                            },
                            { opacity: pressed ? 0.72 : 1 }
                          ]}
                        >
                          <Text
                            style={[
                              styles.dayText,
                              {
                                color: isSelected
                                  ? colors.primaryText
                                  : isToday
                                    ? colors.primary
                                    : colors.text
                              }
                            ]}
                          >
                            {day}
                          </Text>
                        </Pressable>
                      </View>
                    );
                  })}
                </View>
              ))}
            </View>

            <View style={[styles.footer, { borderTopColor: colors.border }]}>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  onSelectDate(todayIso);
                  onClose();
                }}
                style={[styles.footerBtn, { backgroundColor: colors.primarySoft }]}
              >
                <Text style={[styles.footerBtnText, { color: colors.primary }]}>
                  Today
                </Text>
              </Pressable>

              {value.trim().length > 0 ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    onSelectDate('');
                    onClose();
                  }}
                  style={[styles.footerBtn, { backgroundColor: colors.issueSoft }]}
                >
                  <Text style={[styles.footerBtnText, { color: colors.issue }]}>
                    Clear
                  </Text>
                </Pressable>
              ) : null}

              <Pressable
                accessibilityRole="button"
                onPress={onClose}
                style={[styles.footerBtn, { backgroundColor: colors.surfaceAlt }]}
              >
                <Text style={[styles.footerBtnText, { color: colors.text }]}>
                  Done
                </Text>
              </Pressable>
            </View>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16
  },
  safeWrap: {
    width: '100%',
    maxWidth: 380
  },
  sheet: {
    borderRadius: 18,
    borderWidth: 1,
    overflow: 'hidden'
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderBottomWidth: 1
  },
  title: {
    fontSize: 16.5,
    fontWeight: '800'
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center'
  },
  monthBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 8
  },
  monthBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },
  monthTitle: {
    fontSize: 15.5,
    fontWeight: '800'
  },
  weekdaysRow: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingBottom: 4
  },
  weekdayLabel: {
    flex: 1,
    textAlign: 'center',
    fontSize: 11.5,
    fontWeight: '700'
  },
  gridWrap: {
    paddingHorizontal: 10,
    paddingBottom: 12,
    gap: 2
  },
  weekRow: {
    flexDirection: 'row'
  },
  daySlot: {
    flex: 1,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center'
  },
  dayBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center'
  },
  dayText: {
    fontSize: 13.5,
    fontWeight: '700'
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderTopWidth: 1
  },
  footerBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10
  },
  footerBtnText: {
    fontSize: 13,
    fontWeight: '700'
  }
});
