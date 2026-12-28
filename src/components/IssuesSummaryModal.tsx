import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View
} from 'react-native';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Copy,
  FileText,
  Share2,
  X
} from 'lucide-react-native';
import { buildIssuesSummaryText } from '../logic/checklistMetrics';
import { exportIssuesPdfAndShare } from '../storage/issuesPdfExport';
import type { ThemeColors } from '../theme';
import type { DeliveryMeta, FlaggedItemEntry } from '../types';

interface IssuesSummaryModalProps {
  visible: boolean;
  colors: ThemeColors;
  deliveryMeta: DeliveryMeta;
  flaggedItems: FlaggedItemEntry[];
  onOpenItem: (itemId: string) => void;
  onClose: () => void;
}

export function IssuesSummaryModal({
  visible,
  colors,
  deliveryMeta,
  flaggedItems,
  onOpenItem,
  onClose
}: IssuesSummaryModalProps) {
  const [copied, setCopied] = useState(false);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'error' | 'info'; text: string } | null>(
    null
  );
  const summaryText = buildIssuesSummaryText(deliveryMeta, flaggedItems);

  const handleExportPdf = async () => {
    if (exportingPdf) return;
    setFeedback(null);
    setExportingPdf(true);
    try {
      const result = await exportIssuesPdfAndShare(deliveryMeta, flaggedItems);
      if (!result.ok && result.message) {
        setFeedback({ kind: 'error', text: result.message });
      }
    } finally {
      setExportingPdf(false);
    }
  };

  const handleCopyOrShareText = async () => {
    setFeedback(null);
    try {
      if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(summaryText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        return;
      }
      await Share.share({
        title: 'Rivian R2 Delivery Issues Summary',
        message: summaryText
      });
    } catch {
      // User dismissed share sheet or clipboard blocked
    }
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
          <View style={styles.headerText}>
            <Text style={[styles.title, { color: colors.text }]}>
              Flagged Issues ({flaggedItems.length})
            </Text>
            <Text style={[styles.subtitle, { color: colors.textMuted }]}>
              Ready for your Rivian service appointment
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close issues summary"
            onPress={onClose}
            style={[styles.closeBtn, { backgroundColor: colors.surfaceAlt }]}
          >
            <X size={20} color={colors.text} />
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          {flaggedItems.length === 0 ? (
            <View
              style={[
                styles.emptyCard,
                { backgroundColor: colors.surface, borderColor: colors.border }
              ]}
            >
              <View
                style={[
                  styles.emptyIcon,
                  { backgroundColor: colors.primarySoft }
                ]}
              >
                <CheckCircle2 size={28} color={colors.primary} />
              </View>
              <Text style={[styles.emptyTitle, { color: colors.text }]}>
                No Issues Flagged Yet
              </Text>
              <Text style={[styles.emptyHint, { color: colors.textSecondary }]}>
                Open any checklist item and choose &ldquo;Issue Found&rdquo; to collect notes and photos here for your Rivian service request.
              </Text>
            </View>
          ) : (
            <>
              <View style={styles.exportActions}>
                <Pressable
                  accessibilityRole="button"
                  disabled={exportingPdf}
                  onPress={handleExportPdf}
                  style={({ pressed }) => [
                    styles.shareBtn,
                    {
                      backgroundColor: colors.primary,
                      opacity: exportingPdf ? 0.72 : pressed ? 0.85 : 1
                    }
                  ]}
                >
                  {exportingPdf ? (
                    <ActivityIndicator size="small" color={colors.primaryText} />
                  ) : (
                    <FileText size={17} color={colors.primaryText} />
                  )}
                  <Text style={[styles.shareBtnText, { color: colors.primaryText }]}>
                    {exportingPdf
                      ? 'Preparing Issues PDF...'
                      : 'Export Issues PDF & Share'}
                  </Text>
                </Pressable>

                <Pressable
                  accessibilityRole="button"
                  onPress={handleCopyOrShareText}
                  style={({ pressed }) => [
                    styles.secondaryBtn,
                    {
                      backgroundColor: colors.surface,
                      borderColor: colors.borderStrong,
                      opacity: pressed ? 0.8 : 1
                    }
                  ]}
                >
                  {Platform.OS === 'web' ? (
                    <Copy size={16} color={colors.text} />
                  ) : (
                    <Share2 size={16} color={colors.text} />
                  )}
                  <Text style={[styles.secondaryBtnText, { color: colors.text }]}>
                    {copied
                      ? 'Summary Text Copied!'
                      : Platform.OS === 'web'
                        ? 'Copy Summary Text'
                        : 'Share Text Summary'}
                  </Text>
                </Pressable>

                {feedback ? (
                  <Text
                    style={[
                      styles.feedbackText,
                      {
                        color:
                          feedback.kind === 'error'
                            ? colors.issue
                            : colors.textSecondary
                      }
                    ]}
                  >
                    {feedback.text}
                  </Text>
                ) : null}
              </View>

              {flaggedItems.map((entry) => (
                <Pressable
                  key={entry.item.id}
                  onPress={() => {
                    onClose();
                    onOpenItem(entry.item.id);
                  }}
                  style={({ pressed }) => [
                    styles.issueCard,
                    {
                      backgroundColor: colors.surface,
                      borderColor: colors.issueBorder,
                      opacity: pressed ? 0.82 : 1
                    }
                  ]}
                >
                  <View style={styles.issueTop}>
                    <AlertTriangle size={16} color={colors.issue} />
                    <Text style={[styles.issueSection, { color: colors.issue }]}>
                      {entry.sectionTitle}
                    </Text>
                  </View>
                  <Text style={[styles.issueTitle, { color: colors.text }]}>
                    {entry.item.title}
                  </Text>
                  {entry.record.note.trim().length > 0 ? (
                    <Text
                      style={[styles.issueNote, { color: colors.textSecondary }]}
                    >
                      {entry.record.note.trim()}
                    </Text>
                  ) : (
                    <Text style={[styles.issueNoNote, { color: colors.textMuted }]}>
                      Tap to add notes for service technician
                    </Text>
                  )}

                  {entry.record.photos.length > 0 ? (
                    <View style={styles.photoRow}>
                      {entry.record.photos.slice(0, 4).map((photo) => (
                        <Image
                          key={photo.id}
                          source={{ uri: photo.uri }}
                          style={styles.thumb}
                          resizeMode="cover"
                        />
                      ))}
                      {entry.record.photos.length > 4 ? (
                        <View
                          style={[
                            styles.morePhotos,
                            { backgroundColor: colors.surfaceAlt }
                          ]}
                        >
                          <Camera size={14} color={colors.textSecondary} />
                          <Text
                            style={[
                              styles.morePhotosText,
                              { color: colors.textSecondary }
                            ]}
                          >
                            +{entry.record.photos.length - 4}
                          </Text>
                        </View>
                      ) : null}
                    </View>
                  ) : null}
                </Pressable>
              ))}
            </>
          )}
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
    gap: 12,
    paddingBottom: 32
  },
  exportActions: {
    gap: 8
  },
  shareBtn: {
    minHeight: 46,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8
  },
  shareBtnText: {
    fontSize: 14,
    fontWeight: '800'
  },
  secondaryBtn: {
    minHeight: 42,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7
  },
  secondaryBtnText: {
    fontSize: 13.5,
    fontWeight: '700'
  },
  feedbackText: {
    fontSize: 12.5,
    fontWeight: '600',
    textAlign: 'center'
  },
  emptyCard: {
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 34,
    paddingHorizontal: 22,
    alignItems: 'center',
    gap: 10
  },
  emptyIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center'
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '800'
  },
  emptyHint: {
    fontSize: 13.5,
    textAlign: 'center',
    lineHeight: 20
  },
  issueCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    gap: 6
  },
  issueTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  },
  issueSection: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.4
  },
  issueTitle: {
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20
  },
  issueNote: {
    fontSize: 13.5,
    lineHeight: 19
  },
  issueNoNote: {
    fontSize: 12.5,
    fontStyle: 'italic'
  },
  photoRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 6
  },
  thumb: {
    width: 58,
    height: 58,
    borderRadius: 8
  },
  morePhotos: {
    width: 58,
    height: 58,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2
  },
  morePhotosText: {
    fontSize: 11.5,
    fontWeight: '700'
  }
});
