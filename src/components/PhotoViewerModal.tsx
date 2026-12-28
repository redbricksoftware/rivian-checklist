import React from 'react';
import {
  Image,
  Modal,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType
} from 'react-native';
import { Trash2, X } from 'lucide-react-native';

interface PhotoViewerModalProps {
  visible: boolean;
  source: ImageSourcePropType | null;
  caption: string;
  canDelete?: boolean;
  onDelete?: () => void;
  onClose: () => void;
}

export function PhotoViewerModal({
  visible,
  source,
  caption,
  canDelete = false,
  onDelete,
  onClose
}: PhotoViewerModalProps) {
  if (!source) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.topBar}>
            <Text numberOfLines={2} style={styles.caption}>
              {caption}
            </Text>
            <View style={styles.topActions}>
              {canDelete && onDelete ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Delete photo"
                  onPress={onDelete}
                  style={styles.iconBtn}
                >
                  <Trash2 size={20} color="#F58C7D" />
                </Pressable>
              ) : null}
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close photo viewer"
                onPress={onClose}
                style={styles.iconBtn}
              >
                <X size={22} color="#FFFFFF" />
              </Pressable>
            </View>
          </View>

          <View style={styles.imageWrap}>
            <Image
              source={source}
              style={styles.image}
              resizeMode="contain"
            />
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(6, 10, 8, 0.96)'
  },
  safeArea: {
    flex: 1
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12
  },
  caption: {
    flex: 1,
    color: '#F2F4F2',
    fontSize: 14.5,
    fontWeight: '600'
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center'
  },
  imageWrap: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center'
  },
  image: {
    width: '100%',
    height: '100%'
  }
});
