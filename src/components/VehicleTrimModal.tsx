import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import { Check, X } from 'lucide-react-native';
import { VEHICLE_TRIM_GROUPS } from '../data/vehicleTrims';
import type { ThemeColors } from '../theme';

interface VehicleTrimModalProps {
  visible: boolean;
  colors: ThemeColors;
  value: string;
  onSelectTrim: (trimLabel: string) => void;
  onClose: () => void;
}

export function VehicleTrimModal({
  visible,
  colors,
  value,
  onSelectTrim,
  onClose
}: VehicleTrimModalProps) {
  const [customDraft, setCustomDraft] = useState('');

  useEffect(() => {
    if (visible) {
      const isPreset = VEHICLE_TRIM_GROUPS.some((g) =>
        g.options.some((opt) => opt.label === value)
      );
      setCustomDraft(isPreset ? '' : value);
    }
  }, [visible, value]);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={[styles.root, { backgroundColor: colors.background }]}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View
            style={[
              styles.header,
              { backgroundColor: colors.surface, borderBottomColor: colors.border }
            ]}
          >
            <View style={styles.headerText}>
              <Text style={[styles.title, { color: colors.text }]}>
                Configuration / Trim
              </Text>
              <Text style={[styles.subtitle, { color: colors.textMuted }]}>
                Choose your Rivian model and trim
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close trim picker"
              onPress={onClose}
              style={[styles.closeBtn, { backgroundColor: colors.surfaceAlt }]}
            >
              <X size={20} color={colors.text} />
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
          >
            {VEHICLE_TRIM_GROUPS.map((group) => (
              <View
                key={group.id}
                style={[
                  styles.groupCard,
                  { backgroundColor: colors.surface, borderColor: colors.border }
                ]}
              >
                <View
                  style={[
                    styles.groupHeader,
                    { borderBottomColor: colors.border }
                  ]}
                >
                  <Text style={[styles.groupTitle, { color: colors.primary }]}>
                    {group.title}
                  </Text>
                  <Text style={[styles.groupSubtitle, { color: colors.textMuted }]}>
                    {group.subtitle}
                  </Text>
                </View>

                {group.options.map((opt, idx) => {
                  const selected = value === opt.label;
                  const isLast = idx === group.options.length - 1;
                  return (
                    <Pressable
                      key={opt.id}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                      onPress={() => {
                        onSelectTrim(opt.label);
                        onClose();
                      }}
                      style={({ pressed }) => [
                        styles.optionRow,
                        !isLast && {
                          borderBottomWidth: StyleSheet.hairlineWidth,
                          borderBottomColor: colors.border
                        },
                        selected && { backgroundColor: colors.primarySoft },
                        { opacity: pressed ? 0.78 : 1 }
                      ]}
                    >
                      <View style={styles.optionText}>
                        <Text style={[styles.optionLabel, { color: colors.text }]}>
                          {opt.label}
                        </Text>
                        <Text
                          style={[
                            styles.optionDetails,
                            { color: colors.textSecondary }
                          ]}
                        >
                          {opt.details}
                        </Text>
                      </View>
                      {selected ? (
                        <View
                          style={[
                            styles.checkCircle,
                            { backgroundColor: colors.primary }
                          ]}
                        >
                          <Check size={14} strokeWidth={3} color={colors.primaryText} />
                        </View>
                      ) : null}
                    </Pressable>
                  );
                })}
              </View>
            ))}

            <View
              style={[
                styles.groupCard,
                { backgroundColor: colors.surface, borderColor: colors.border }
              ]}
            >
              <View style={styles.customBody}>
                <Text style={[styles.groupTitle, { color: colors.text }]}>
                  Custom / Other
                </Text>
                <TextInput
                  value={customDraft}
                  onChangeText={setCustomDraft}
                  placeholder="e.g. R2 Dual Motor • Forest Green • 20-in Wheels"
                  placeholderTextColor={colors.textMuted}
                  style={[
                    styles.customInput,
                    {
                      backgroundColor: colors.background,
                      borderColor: colors.border,
                      color: colors.text
                    }
                  ]}
                />
                <View style={styles.customActions}>
                  {value.trim().length > 0 ? (
                    <Pressable
                      accessibilityRole="button"
                      onPress={() => {
                        onSelectTrim('');
                        onClose();
                      }}
                      style={[
                        styles.customBtn,
                        { backgroundColor: colors.issueSoft }
                      ]}
                    >
                      <Text style={[styles.customBtnText, { color: colors.issue }]}>
                        Clear
                      </Text>
                    </Pressable>
                  ) : null}
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => {
                      const trimmed = customDraft.trim();
                      if (trimmed.length > 0) {
                        onSelectTrim(trimmed);
                      }
                      onClose();
                    }}
                    style={[
                      styles.customBtn,
                      styles.saveBtn,
                      {
                        backgroundColor: colors.primary,
                        opacity: customDraft.trim().length > 0 ? 1 : 0.45
                      }
                    ]}
                    disabled={customDraft.trim().length === 0}
                  >
                    <Text
                      style={[
                        styles.customBtnText,
                        { color: colors.primaryText }
                      ]}
                    >
                      Use Custom
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1
  },
  flex: {
    flex: 1
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    gap: 12
  },
  headerText: {
    flex: 1
  },
  title: {
    fontSize: 18,
    fontWeight: '800'
  },
  subtitle: {
    fontSize: 12.5,
    marginTop: 2
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center'
  },
  content: {
    padding: 16,
    gap: 14,
    paddingBottom: 32
  },
  groupCard: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden'
  },
  groupHeader: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 8
  },
  groupTitle: {
    fontSize: 13.5,
    fontWeight: '800'
  },
  groupSubtitle: {
    fontSize: 11.5,
    fontWeight: '600'
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10
  },
  optionText: {
    flex: 1,
    gap: 2
  },
  optionLabel: {
    fontSize: 15,
    fontWeight: '700'
  },
  optionDetails: {
    fontSize: 12.5,
    lineHeight: 17
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center'
  },
  customBody: {
    padding: 14,
    gap: 10
  },
  customInput: {
    minHeight: 42,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontSize: 14
  },
  customActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8
  },
  customBtn: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10
  },
  saveBtn: {
    minWidth: 110,
    alignItems: 'center'
  },
  customBtnText: {
    fontSize: 13,
    fontWeight: '700'
  }
});
