import React, { useState } from 'react';
import {
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import {
  Calendar,
  Car,
  ChevronDown,
  ExternalLink,
  MapPin
} from 'lucide-react-native';
import { buildMapsUrl, formatDisplayDate } from '../logic/deliveryHelpers';
import type { ThemeColors } from '../theme';
import type { DeliveryMeta } from '../types';
import { DatePickerModal } from './DatePickerModal';
import { VehicleTrimModal } from './VehicleTrimModal';

interface DeliveryMetaFieldsProps {
  colors: ThemeColors;
  deliveryMeta: DeliveryMeta;
  onUpdateMeta: (patch: Partial<DeliveryMeta>) => void;
  onBlurSave?: () => void;
}

export function DeliveryMetaFields({
  colors,
  deliveryMeta,
  onUpdateMeta,
  onBlurSave
}: DeliveryMetaFieldsProps) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTrimPicker, setShowTrimPicker] = useState(false);

  const mapsUrl = buildMapsUrl(deliveryMeta.deliveryAddress, Platform.OS);
  const dateDisplay = formatDisplayDate(deliveryMeta.deliveryDate);

  const handleOpenMaps = () => {
    if (!mapsUrl) return;
    void Linking.openURL(mapsUrl);
  };

  return (
    <View style={styles.container}>
      <View style={styles.field}>
        <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
          VIN
        </Text>
        <TextInput
          value={deliveryMeta.vin}
          onChangeText={(vin) => onUpdateMeta({ vin })}
          onBlur={onBlurSave}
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
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Select delivery date"
          onPress={() => setShowDatePicker(true)}
          style={({ pressed }) => [
            styles.pickerBtn,
            {
              backgroundColor: colors.background,
              borderColor: colors.border,
              opacity: pressed ? 0.8 : 1
            }
          ]}
        >
          <Calendar
            size={17}
            color={dateDisplay ? colors.primary : colors.textMuted}
          />
          <Text
            numberOfLines={1}
            style={[
              styles.pickerText,
              { color: dateDisplay ? colors.text : colors.textMuted }
            ]}
          >
            {dateDisplay || 'Select delivery date...'}
          </Text>
          <ChevronDown size={17} color={colors.textMuted} />
        </Pressable>
      </View>

      <View style={styles.field}>
        <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
          Delivery Location / Address
        </Text>
        <TextInput
          value={deliveryMeta.deliveryAddress}
          onChangeText={(deliveryAddress) => onUpdateMeta({ deliveryAddress })}
          onBlur={onBlurSave}
          placeholder="e.g. 100 N Rivian Motorway, Normal, IL"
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
        {mapsUrl ? (
          <Pressable
            accessibilityRole="link"
            accessibilityLabel="Open delivery address in Maps"
            onPress={handleOpenMaps}
            style={({ pressed }) => [
              styles.mapsBtn,
              {
                backgroundColor: colors.primarySoft,
                borderColor: colors.border,
                opacity: pressed ? 0.8 : 1
              }
            ]}
          >
            <MapPin size={14} color={colors.primary} />
            <Text style={[styles.mapsBtnText, { color: colors.primary }]}>
              Open in Maps
            </Text>
            <ExternalLink size={13} color={colors.primary} />
          </Pressable>
        ) : null}
      </View>

      <View style={styles.field}>
        <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
          Configuration / Trim
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Select Rivian model and trim"
          onPress={() => setShowTrimPicker(true)}
          style={({ pressed }) => [
            styles.pickerBtn,
            {
              backgroundColor: colors.background,
              borderColor: colors.border,
              opacity: pressed ? 0.8 : 1
            }
          ]}
        >
          <Car
            size={17}
            color={
              deliveryMeta.vehicleConfig.trim()
                ? colors.primary
                : colors.textMuted
            }
          />
          <Text
            numberOfLines={1}
            style={[
              styles.pickerText,
              {
                color: deliveryMeta.vehicleConfig.trim()
                  ? colors.text
                  : colors.textMuted
              }
            ]}
          >
            {deliveryMeta.vehicleConfig.trim() || 'Select Rivian model & trim...'}
          </Text>
          <ChevronDown size={17} color={colors.textMuted} />
        </Pressable>
      </View>

      <DatePickerModal
        visible={showDatePicker}
        colors={colors}
        value={deliveryMeta.deliveryDate}
        onSelectDate={(deliveryDate) => {
          onUpdateMeta({ deliveryDate });
          onBlurSave?.();
        }}
        onClose={() => setShowDatePicker(false)}
      />

      <VehicleTrimModal
        visible={showTrimPicker}
        colors={colors}
        value={deliveryMeta.vehicleConfig}
        onSelectTrim={(vehicleConfig) => {
          onUpdateMeta({ vehicleConfig });
          onBlurSave?.();
        }}
        onClose={() => setShowTrimPicker(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 11
  },
  field: {
    gap: 5
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700'
  },
  input: {
    minHeight: 42,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 11,
    fontSize: 14
  },
  pickerBtn: {
    minHeight: 42,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9
  },
  pickerText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500'
  },
  mapsBtn: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 2
  },
  mapsBtnText: {
    fontSize: 12.5,
    fontWeight: '700'
  }
});
