import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ImageSourcePropType
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  ImagePlus,
  Trash2,
  X
} from 'lucide-react-native';
import { ALL_CHECKLIST_ITEMS, findChecklistItem } from '../data/checklistCatalog';
import { getReferencePhoto } from '../data/referencePhotos';
import type { ThemeColors } from '../theme';
import type { ItemRecord, ItemStatus } from '../types';
import { PhotoViewerModal } from './PhotoViewerModal';

interface ItemDetailModalProps {
  colors: ThemeColors;
  itemId: string | null;
  record?: ItemRecord;
  onClose: () => void;
  onSelectItem: (itemId: string) => void;
  onSetStatus: (itemId: string, status: ItemStatus) => void;
  onChangeNote: (itemId: string, note: string) => void;
  onAddPhoto: (itemId: string, sourceUri: string) => Promise<void>;
  onDeletePhoto: (itemId: string, photoId: string) => Promise<void>;
}

export function ItemDetailModal({
  colors,
  itemId,
  record,
  onClose,
  onSelectItem,
  onSetStatus,
  onChangeNote,
  onAddPhoto,
  onDeletePhoto
}: ItemDetailModalProps) {
  const [noteDraft, setNoteDraft] = useState('');
  const [busyPhoto, setBusyPhoto] = useState(false);
  const [viewer, setViewer] = useState<{
    source: ImageSourcePropType;
    caption: string;
    photoId?: string;
  } | null>(null);

  const lookup = itemId ? findChecklistItem(itemId) : null;

  useEffect(() => {
    setNoteDraft(record?.note ?? '');
  }, [itemId, record?.note]);

  if (!itemId || !lookup) {
    return null;
  }

  const { section, item, globalIndex } = lookup;
  const status: ItemStatus = record?.status ?? 'unchecked';
  const photos = record?.photos ?? [];
  const referencePhoto = getReferencePhoto(item.id);
  const prevItem = globalIndex > 0 ? ALL_CHECKLIST_ITEMS[globalIndex - 1] : null;
  const nextItem =
    globalIndex < ALL_CHECKLIST_ITEMS.length - 1
      ? ALL_CHECKLIST_ITEMS[globalIndex + 1]
      : null;

  const notifyError = (title: string, message: string) => {
    if (Platform.OS === 'web') {
      window.alert(`${title}: ${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  const handleCapturePhoto = async () => {
    if (busyPhoto) return;
    try {
      setBusyPhoto(true);
      if (Platform.OS !== 'web') {
        const perm = await ImagePicker.requestCameraPermissionsAsync();
        if (!perm.granted) {
          notifyError(
            'Camera Permission Needed',
            'Allow camera access in Settings to take local inspection photos.'
          );
          return;
        }
      }
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        quality: 0.72,
        allowsEditing: false
      });
      if (!result.canceled && result.assets[0]?.uri) {
        await onAddPhoto(item.id, result.assets[0].uri);
      }
    } catch {
      notifyError(
        'Camera Unavailable',
        'Use Choose Photo to attach an image from your device.'
      );
    } finally {
      setBusyPhoto(false);
    }
  };

  const handlePickPhoto = async () => {
    if (busyPhoto) return;
    try {
      setBusyPhoto(true);
      if (Platform.OS !== 'web') {
        const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!perm.granted) {
          notifyError(
            'Photo Library Permission Needed',
            'Allow photo library access in Settings to attach local inspection photos.'
          );
          return;
        }
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.72,
        allowsEditing: false
      });
      if (!result.canceled && result.assets[0]?.uri) {
        await onAddPhoto(item.id, result.assets[0].uri);
      }
    } catch {
      notifyError(
        'Could Not Add Photo',
        'Please try selecting a different image.'
      );
    } finally {
      setBusyPhoto(false);
    }
  };

  const confirmDeletePhoto = (photoId: string) => {
    const runDelete = () => {
      void onDeletePhoto(item.id, photoId);
      setViewer((curr) => (curr?.photoId === photoId ? null : curr));
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Delete this local inspection photo from the device?')) {
        runDelete();
      }
      return;
    }

    Alert.alert(
      'Delete Photo',
      'Remove this inspection photo from local device storage?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: runDelete }
      ]
    );
  };

  const statusOptions: Array<{
    value: ItemStatus;
    label: string;
    activeBg: string;
    activeBorder: string;
    activeText: string;
  }> = [
    {
      value: 'unchecked',
      label: 'Not Checked',
      activeBg: colors.surfaceAlt,
      activeBorder: colors.borderStrong,
      activeText: colors.text
    },
    {
      value: 'passed',
      label: 'Passed',
      activeBg: colors.primary,
      activeBorder: colors.primary,
      activeText: colors.primaryText
    },
    {
      value: 'issue',
      label: 'Issue Found',
      activeBg: colors.issue,
      activeBorder: colors.issue,
      activeText: '#FFFFFF'
    }
  ];

  return (
    <Modal
      visible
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
            <View style={styles.headerTextWrap}>
              <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
                {section.title} • {globalIndex + 1} / {ALL_CHECKLIST_ITEMS.length}
              </Text>
              <Text numberOfLines={2} style={[styles.itemTitle, { color: colors.text }]}>
                {item.title}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close item details"
              onPress={onClose}
              style={[
                styles.closeBtn,
                { backgroundColor: colors.surfaceAlt }
              ]}
            >
              <X size={20} color={colors.text} />
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
          >
            {/* Reference Vehicle Photo Slot */}
            <View
              style={[
                styles.card,
                { backgroundColor: colors.surface, borderColor: colors.border }
              ]}
            >
              <View style={styles.cardHeader}>
                <Text style={[styles.cardTitle, { color: colors.text }]}>
                  R2 Reference Photo
                </Text>
                <View
                  style={[
                    styles.slotBadge,
                    { backgroundColor: colors.surfaceAlt }
                  ]}
                >
                  <Text style={[styles.slotBadgeText, { color: colors.textMuted }]}>
                    {item.id}
                  </Text>
                </View>
              </View>

              {referencePhoto ? (
                <Pressable
                  onPress={() =>
                    setViewer({
                      source: referencePhoto,
                      caption: `Reference: ${item.title}`
                    })
                  }
                >
                  <Image
                    source={referencePhoto}
                    style={styles.referenceImage}
                    resizeMode="cover"
                  />
                </Pressable>
              ) : (
                <View
                  style={[
                    styles.referencePlaceholder,
                    {
                      backgroundColor: colors.surfaceAlt,
                      borderColor: colors.borderStrong
                    }
                  ]}
                >
                  <View
                    style={[
                      styles.placeholderIconWrap,
                      { backgroundColor: colors.primarySoft }
                    ]}
                  >
                    <Camera size={22} color={colors.primary} />
                  </View>
                  <Text style={[styles.placeholderTitle, { color: colors.text }]}>
                    Vehicle Guide Photo Slot
                  </Text>
                  <Text style={[styles.placeholderHint, { color: colors.textSecondary }]}>
                    {item.referenceHint}
                  </Text>
                  <Text style={[styles.placeholderSub, { color: colors.textMuted }]}>
                    Drop-in file: assets/reference-photos/{item.id}.jpg
                  </Text>
                </View>
              )}
            </View>

            {/* Inspection Status Selector */}
            <View
              style={[
                styles.card,
                { backgroundColor: colors.surface, borderColor: colors.border }
              ]}
            >
              <Text style={[styles.cardTitle, { color: colors.text }]}>
                Inspection Status
              </Text>
              <View style={styles.statusRow}>
                {statusOptions.map((opt) => {
                  const active = status === opt.value;
                  const iconColor = active ? opt.activeText : colors.textMuted;
                  return (
                    <Pressable
                      key={opt.value}
                      accessibilityRole="button"
                      accessibilityState={{ selected: active }}
                      onPress={() => onSetStatus(item.id, opt.value)}
                      style={({ pressed }) => [
                        styles.statusBtn,
                        {
                          backgroundColor: active ? opt.activeBg : colors.background,
                          borderColor: active ? opt.activeBorder : colors.border,
                          opacity: pressed ? 0.82 : 1
                        }
                      ]}
                    >
                      {opt.value === 'unchecked' ? (
                        <Circle size={16} color={iconColor} />
                      ) : opt.value === 'passed' ? (
                        <CheckCircle2 size={16} color={iconColor} />
                      ) : (
                        <AlertTriangle size={16} color={iconColor} />
                      )}
                      <Text
                        numberOfLines={1}
                        style={[
                          styles.statusBtnText,
                          { color: active ? opt.activeText : colors.textSecondary }
                        ]}
                      >
                        {opt.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Local Notes */}
            <View
              style={[
                styles.card,
                { backgroundColor: colors.surface, borderColor: colors.border }
              ]}
            >
              <Text style={[styles.cardTitle, { color: colors.text }]}>
                Local Notes
              </Text>
              <TextInput
                value={noteDraft}
                onChangeText={(text) => {
                  setNoteDraft(text);
                  onChangeNote(item.id, text);
                }}
                placeholder="Add observations, panel gap notes, or details for a Rivian service request..."
                placeholderTextColor={colors.textMuted}
                multiline
                textAlignVertical="top"
                style={[
                  styles.noteInput,
                  {
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                    color: colors.text
                  }
                ]}
              />
            </View>

            {/* Optional User Inspection Photos */}
            <View
              style={[
                styles.card,
                { backgroundColor: colors.surface, borderColor: colors.border }
              ]}
            >
              <View style={styles.cardHeader}>
                <Text style={[styles.cardTitle, { color: colors.text }]}>
                  My Inspection Photos (Optional)
                </Text>
                <Text style={[styles.photoCountLabel, { color: colors.textMuted }]}>
                  {photos.length} saved locally
                </Text>
              </View>

              <View style={styles.photoActions}>
                <Pressable
                  accessibilityRole="button"
                  disabled={busyPhoto}
                  onPress={handleCapturePhoto}
                  style={({ pressed }) => [
                    styles.photoBtn,
                    {
                      backgroundColor: colors.primary,
                      opacity: busyPhoto ? 0.6 : pressed ? 0.85 : 1
                    }
                  ]}
                >
                  <Camera size={17} color={colors.primaryText} />
                  <Text style={[styles.photoBtnText, { color: colors.primaryText }]}>
                    Take Photo
                  </Text>
                </Pressable>

                <Pressable
                  accessibilityRole="button"
                  disabled={busyPhoto}
                  onPress={handlePickPhoto}
                  style={({ pressed }) => [
                    styles.photoBtn,
                    {
                      backgroundColor: colors.surfaceAlt,
                      borderColor: colors.borderStrong,
                      borderWidth: 1,
                      opacity: busyPhoto ? 0.6 : pressed ? 0.85 : 1
                    }
                  ]}
                >
                  <ImagePlus size={17} color={colors.text} />
                  <Text style={[styles.photoBtnText, { color: colors.text }]}>
                    Choose Photo
                  </Text>
                </Pressable>
              </View>

              {photos.length > 0 ? (
                <View style={styles.thumbGrid}>
                  {photos.map((photo) => (
                    <View key={photo.id} style={styles.thumbWrap}>
                      <Pressable
                        onPress={() =>
                          setViewer({
                            source: { uri: photo.uri },
                            caption: item.title,
                            photoId: photo.id
                          })
                        }
                      >
                        <Image
                          source={{ uri: photo.uri }}
                          style={styles.thumb}
                          resizeMode="cover"
                        />
                      </Pressable>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel="Delete inspection photo"
                        onPress={() => confirmDeletePhoto(photo.id)}
                        style={styles.thumbDelete}
                      >
                        <Trash2 size={13} color="#FFFFFF" />
                      </Pressable>
                    </View>
                  ))}
                </View>
              ) : (
                <Text style={[styles.emptyPhotosText, { color: colors.textMuted }]}>
                  Photos stay strictly on this phone inside app storage and never sync to the cloud.
                </Text>
              )}
            </View>
          </ScrollView>

          {/* Bottom Previous / Next Navigation */}
          <View
            style={[
              styles.footerNav,
              { backgroundColor: colors.surface, borderTopColor: colors.border }
            ]}
          >
            <Pressable
              accessibilityRole="button"
              disabled={!prevItem}
              onPress={() => prevItem && onSelectItem(prevItem.id)}
              style={({ pressed }) => [
                styles.navBtn,
                {
                  backgroundColor: colors.surfaceAlt,
                  opacity: !prevItem ? 0.38 : pressed ? 0.78 : 1
                }
              ]}
            >
              <ChevronLeft size={18} color={colors.text} />
              <Text style={[styles.navBtnText, { color: colors.text }]}>
                Previous
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              disabled={!nextItem}
              onPress={() => nextItem && onSelectItem(nextItem.id)}
              style={({ pressed }) => [
                styles.navBtn,
                {
                  backgroundColor: colors.primary,
                  opacity: !nextItem ? 0.38 : pressed ? 0.82 : 1
                }
              ]}
            >
              <Text style={[styles.navBtnText, { color: colors.primaryText }]}>
                Next Step
              </Text>
              <ChevronRight size={18} color={colors.primaryText} />
            </Pressable>
          </View>
        </KeyboardAvoidingView>

        <PhotoViewerModal
          visible={viewer !== null}
          source={viewer?.source ?? null}
          caption={viewer?.caption ?? ''}
          canDelete={Boolean(viewer?.photoId)}
          onDelete={() => {
            if (viewer?.photoId) {
              confirmDeletePhoto(viewer.photoId);
            }
          }}
          onClose={() => setViewer(null)}
        />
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
  headerTextWrap: {
    flex: 1,
    gap: 3
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5
  },
  itemTitle: {
    fontSize: 17.5,
    fontWeight: '800',
    lineHeight: 22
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
    paddingBottom: 28
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 12
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '800'
  },
  slotBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6
  },
  slotBadgeText: {
    fontSize: 11,
    fontWeight: '700'
  },
  referenceImage: {
    width: '100%',
    height: 210,
    borderRadius: 12
  },
  referencePlaceholder: {
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    paddingVertical: 22,
    paddingHorizontal: 18,
    alignItems: 'center',
    gap: 6
  },
  placeholderIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2
  },
  placeholderTitle: {
    fontSize: 14,
    fontWeight: '800'
  },
  placeholderHint: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18
  },
  placeholderSub: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 4
  },
  statusRow: {
    flexDirection: 'row',
    gap: 8
  },
  statusBtn: {
    flex: 1,
    minHeight: 58,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 9,
    paddingHorizontal: 6
  },
  statusBtnText: {
    fontSize: 12.5,
    fontWeight: '700'
  },
  noteInput: {
    minHeight: 96,
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    fontSize: 14.5,
    lineHeight: 20
  },
  photoCountLabel: {
    fontSize: 12,
    fontWeight: '600'
  },
  photoActions: {
    flexDirection: 'row',
    gap: 10
  },
  photoBtn: {
    flex: 1,
    minHeight: 44,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8
  },
  photoBtnText: {
    fontSize: 13.5,
    fontWeight: '700'
  },
  thumbGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  thumbWrap: {
    position: 'relative'
  },
  thumb: {
    width: 92,
    height: 92,
    borderRadius: 10
  },
  thumbDelete: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(184, 59, 42, 0.92)',
    alignItems: 'center',
    justifyContent: 'center'
  },
  emptyPhotosText: {
    fontSize: 12.5,
    lineHeight: 17
  },
  footerNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1
  },
  navBtn: {
    flex: 1,
    minHeight: 44,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6
  },
  navBtnText: {
    fontSize: 14,
    fontWeight: '700'
  }
});
