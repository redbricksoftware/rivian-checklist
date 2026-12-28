import React from 'react';
import {
  Alert,
  Linking,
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
import {
  ExternalLink,
  HardDrive,
  RotateCcw,
  ShieldCheck,
  X
} from 'lucide-react-native';
import { CHECKLIST_CREDIT } from '../data/credits';
import type { ThemeColors } from '../theme';
import type { DeliveryMeta, ProgressStats } from '../types';
import { RedBrickLogo } from './RedBrickLogo';

interface DeliveryInfoModalProps {
  visible: boolean;
  colors: ThemeColors;
  deliveryMeta: DeliveryMeta;
  progress: ProgressStats;
  onUpdateMeta: (patch: Partial<DeliveryMeta>) => void;
  onResetAll: () => Promise<void>;
  onClose: () => void;
}

export function DeliveryInfoModal({
  visible,
  colors,
  deliveryMeta,
  progress,
  onUpdateMeta,
  onResetAll,
  onClose
}: DeliveryInfoModalProps) {
  const handleResetPress = () => {
    const runReset = () => {
      void onResetAll();
      onClose();
    };

    if (Platform.OS === 'web') {
      if (
        window.confirm(
          'Reset the entire checklist? This clears all checkmarks, notes, vehicle info, and deletes every local inspection photo.'
        )
      ) {
        runReset();
      }
      return;
    }

    Alert.alert(
      'Reset Checklist',
      'This will permanently clear all checkmarks, notes, vehicle info, and delete all locally saved inspection photos on this phone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset Everything', style: 'destructive', onPress: runReset }
      ]
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={[styles.root, { backgroundColor: colors.background }]}>
        <View
          style={[
            styles.header,
            { backgroundColor: colors.surface, borderBottomColor: colors.border }
          ]}
        >
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Delivery Info & Storage
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close delivery info"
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
          <View
            style={[
              styles.card,
              { backgroundColor: colors.surface, borderColor: colors.border }
            ]}
          >
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              Vehicle Details (Optional)
            </Text>

            <View style={styles.field}>
              <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                VIN
              </Text>
              <TextInput
                value={deliveryMeta.vin}
                onChangeText={(vin) => onUpdateMeta({ vin })}
                placeholder="e.g. 7PDSGABL1RN000123"
                placeholderTextColor={colors.textMuted}
                autoCapitalize="characters"
                autoCorrect={false}
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                    color: colors.text
                  }
                ]}
              />
            </View>

            <View style={styles.field}>
              <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                Delivery Date
              </Text>
              <TextInput
                value={deliveryMeta.deliveryDate}
                onChangeText={(deliveryDate) => onUpdateMeta({ deliveryDate })}
                placeholder="e.g. 2026-12-28"
                placeholderTextColor={colors.textMuted}
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                    color: colors.text
                  }
                ]}
              />
            </View>

            <View style={styles.field}>
              <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                Configuration / Trim
              </Text>
              <TextInput
                value={deliveryMeta.vehicleConfig}
                onChangeText={(vehicleConfig) => onUpdateMeta({ vehicleConfig })}
                placeholder="e.g. R2 Dual Motor • Forest Green • 20-in Wheels"
                placeholderTextColor={colors.textMuted}
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                    color: colors.text
                  }
                ]}
              />
            </View>
          </View>

          <View
            style={[
              styles.card,
              { backgroundColor: colors.primarySoft, borderColor: colors.border }
            ]}
          >
            <View style={styles.privacyHeader}>
              <ShieldCheck size={20} color={colors.primary} />
              <Text style={[styles.cardTitle, { color: colors.primary }]}>
                100% Local On-Device Storage
              </Text>
            </View>
            <Text style={[styles.privacyText, { color: colors.textSecondary }]}>
              Your checkmarks, notes, vehicle details, and inspection photos are stored only in this device&apos;s private app storage. They survive closing the app and restarting your phone, and are never uploaded or synced to any cloud service.
            </Text>
            <View style={styles.storageStats}>
              <HardDrive size={15} color={colors.primary} />
              <Text style={[styles.storageStatsText, { color: colors.text }]}>
                {progress.checked}/{progress.total} inspected • {progress.withPhotos} items with local photos
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.card,
              { backgroundColor: colors.surface, borderColor: colors.issueBorder }
            ]}
          >
            <Text style={[styles.cardTitle, { color: colors.issue }]}>
              Reset Checklist
            </Text>
            <Text style={[styles.resetHint, { color: colors.textSecondary }]}>
              Clears every checkmark, note, vehicle field, and deletes all local inspection photos stored by this app.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={handleResetPress}
              style={({ pressed }) => [
                styles.resetBtn,
                {
                  backgroundColor: colors.issueSoft,
                  borderColor: colors.issueBorder,
                  opacity: pressed ? 0.8 : 1
                }
              ]}
            >
              <RotateCcw size={16} color={colors.issue} />
              <Text style={[styles.resetBtnText, { color: colors.issue }]}>
                Reset Checklist & Delete Local Photos
              </Text>
            </Pressable>
          </View>

          <View
            style={[
              styles.card,
              { backgroundColor: colors.surface, borderColor: colors.border }
            ]}
          >
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              Credits &amp; Video Guide
            </Text>
            <Text style={[styles.resetHint, { color: colors.textSecondary }]}>
              {CHECKLIST_CREDIT.thanksCopy}
            </Text>
            <Pressable
              accessibilityRole="link"
              accessibilityLabel={`${CHECKLIST_CREDIT.ctaLabel} on YouTube`}
              onPress={() => {
                void Linking.openURL(CHECKLIST_CREDIT.videoUrl);
              }}
              style={({ pressed }) => [
                styles.creditBtn,
                {
                  backgroundColor: colors.primarySoft,
                  borderColor: colors.border,
                  opacity: pressed ? 0.8 : 1
                }
              ]}
            >
              <View style={styles.creditBtnTextWrap}>
                <Text style={[styles.creditBtnTitle, { color: colors.primary }]}>
                  {CHECKLIST_CREDIT.ctaLabel}
                </Text>
                <Text
                  numberOfLines={1}
                  style={[styles.creditBtnSub, { color: colors.textMuted }]}
                >
                  {CHECKLIST_CREDIT.videoUrl}
                </Text>
              </View>
              <ExternalLink size={17} color={colors.primary} />
            </Pressable>
          </View>

          <View style={styles.aboutBlock}>
            <RedBrickLogo colors={colors} />
            <Text style={[styles.aboutText, { color: colors.textMuted }]}>
              Rivian Delivery Checklist • v1.0.0
            </Text>
            <Text style={[styles.aboutText, { color: colors.textMuted }]}>
              com.redbricksoftware.riviandelivery
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800'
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
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 15,
    gap: 12
  },
  cardTitle: {
    fontSize: 14.5,
    fontWeight: '800'
  },
  field: {
    gap: 5
  },
  fieldLabel: {
    fontSize: 12.5,
    fontWeight: '700'
  },
  input: {
    minHeight: 44,
    borderRadius: 11,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontSize: 14.5
  },
  privacyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  privacyText: {
    fontSize: 13.5,
    lineHeight: 19
  },
  storageStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingTop: 4
  },
  storageStatsText: {
    fontSize: 12.5,
    fontWeight: '700'
  },
  resetHint: {
    fontSize: 13,
    lineHeight: 18
  },
  resetBtn: {
    minHeight: 44,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8
  },
  resetBtnText: {
    fontSize: 13.5,
    fontWeight: '700'
  },
  creditBtn: {
    minHeight: 50,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 13,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10
  },
  creditBtnTextWrap: {
    flex: 1,
    gap: 2
  },
  creditBtnTitle: {
    fontSize: 13.5,
    fontWeight: '700'
  },
  creditBtnSub: {
    fontSize: 11.5,
    fontWeight: '500'
  },
  aboutBlock: {
    alignItems: 'center',
    paddingVertical: 14,
    gap: 5
  },
  aboutText: {
    fontSize: 12,
    fontWeight: '500'
  }
});
