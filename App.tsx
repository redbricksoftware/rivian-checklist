import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  AppState,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View
} from 'react-native';
import { ExternalLink } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { DeliveryInfoModal } from './src/components/DeliveryInfoModal';
import { DeliverySetupCard } from './src/components/DeliverySetupCard';
import { FilterBar } from './src/components/FilterBar';
import { IssuesSummaryModal } from './src/components/IssuesSummaryModal';
import { ItemDetailModal } from './src/components/ItemDetailModal';
import { ProgressHeader } from './src/components/ProgressHeader';
import { RedBrickLogo } from './src/components/RedBrickLogo';
import { SectionCard } from './src/components/SectionCard';
import { CHECKLIST_SECTIONS } from './src/data/checklistCatalog';
import { CHECKLIST_CREDIT } from './src/data/credits';
import {
  computeProgress,
  filterSections,
  getFlaggedItems,
  matchesDeliverySetupSearch
} from './src/logic/checklistMetrics';
import {
  attachPhotoToItem,
  createEmptyState,
  deletePhotoFromItem,
  loadChecklistState,
  resetChecklistState,
  saveChecklistState,
  setItemNote,
  setItemStatus,
  setThemePreference,
  toggleItemChecked,
  updateDeliveryMeta
} from './src/storage/checklistStore';
import { createNativeFileAdapter } from './src/storage/nativeFileAdapter';
import type { LocalStorageAdapter } from './src/storage/storageAdapter';
import { createWebLocalAdapter } from './src/storage/webLocalAdapter';
import { DARK_THEME, LIGHT_THEME } from './src/theme';
import type {
  DeliveryMeta,
  FilterMode,
  ItemStatus,
  PersistedChecklistState,
  ThemePreference
} from './src/types';

function ChecklistApp() {
  const systemScheme = useColorScheme();
  const adapter = useMemo<LocalStorageAdapter>(
    () =>
      Platform.OS === 'web'
        ? createWebLocalAdapter()
        : createNativeFileAdapter(),
    []
  );

  const [state, setState] = useState<PersistedChecklistState>(() => createEmptyState());
  const stateRef = useRef<PersistedChecklistState>(state);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [loaded, setLoaded] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    setup: true,
    before: true
  });

  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [showDeliveryInfo, setShowDeliveryInfo] = useState(false);
  const [showIssuesSummary, setShowIssuesSummary] = useState(false);

  stateRef.current = state;

  const isDark =
    state.themePreference === 'dark' ||
    (state.themePreference === 'system' && systemScheme === 'dark');
  const colors = isDark ? DARK_THEME : LIGHT_THEME;

  const flushSave = useCallback(async () => {
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    await saveChecklistState(adapter, stateRef.current);
  }, [adapter]);

  const scheduleSave = useCallback(
    (nextState: PersistedChecklistState, immediate = false) => {
      stateRef.current = nextState;
      setState(nextState);

      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }

      if (immediate) {
        void saveChecklistState(adapter, nextState);
      } else {
        saveTimerRef.current = setTimeout(() => {
          saveTimerRef.current = null;
          void saveChecklistState(adapter, stateRef.current);
        }, 220);
      }
    },
    [adapter]
  );

  // Load persisted on-device state on startup
  useEffect(() => {
    let mounted = true;
    void loadChecklistState(adapter).then((loadedState) => {
      if (!mounted) return;
      stateRef.current = loadedState;
      setState(loadedState);
      setLoaded(true);
    });
    return () => {
      mounted = false;
    };
  }, [adapter]);

  // Flush pending writes when app moves to background or tab hides
  useEffect(() => {
    const sub = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState !== 'active' && loaded) {
        void flushSave();
      }
    });
    return () => {
      sub.remove();
    };
  }, [flushSave, loaded]);

  const progress = useMemo(
    () => computeProgress(CHECKLIST_SECTIONS, state.items),
    [state.items]
  );

  const visibleSections = useMemo(
    () => filterSections(CHECKLIST_SECTIONS, state.items, filterMode, searchQuery),
    [state.items, filterMode, searchQuery]
  );

  const flaggedItems = useMemo(
    () => getFlaggedItems(CHECKLIST_SECTIONS, state.items),
    [state.items]
  );

  const showDeliverySetup = useMemo(
    () => filterMode === 'all' && matchesDeliverySetupSearch(state.deliveryMeta, searchQuery),
    [filterMode, state.deliveryMeta, searchQuery]
  );

  const allExpanded = useMemo(() => {
    if (visibleSections.length === 0 && !showDeliverySetup) return false;
    const setupExpanded = !showDeliverySetup || Boolean(expandedSections.setup);
    return (
      setupExpanded &&
      visibleSections.every((section) => Boolean(expandedSections[section.id]))
    );
  }, [visibleSections, expandedSections, showDeliverySetup]);

  const sectionIndexMap = useMemo(() => {
    const map: Record<string, number> = {};
    CHECKLIST_SECTIONS.forEach((section, idx) => {
      map[section.id] = idx + 1;
    });
    return map;
  }, []);

  const handleToggleExpand = useCallback((sectionId: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  }, []);

  const handleToggleExpandAll = useCallback(() => {
    setExpandedSections((prev) => {
      const next: Record<string, boolean> = { ...prev };
      const allSectionsOpen = visibleSections.every((s) => Boolean(prev[s.id]));
      const allOpen = (!showDeliverySetup || Boolean(prev.setup)) && allSectionsOpen;
      const target = !allOpen;
      if (showDeliverySetup) {
        next.setup = target;
      }
      for (const section of visibleSections) {
        next[section.id] = target;
      }
      return next;
    });
  }, [visibleSections, showDeliverySetup]);

  const handleToggleCheck = useCallback(
    (itemId: string) => {
      const next = toggleItemChecked(stateRef.current, itemId);
      scheduleSave(next, true);
    },
    [scheduleSave]
  );

  const handleSetStatus = useCallback(
    (itemId: string, status: ItemStatus) => {
      const next = setItemStatus(stateRef.current, itemId, status);
      scheduleSave(next, true);
    },
    [scheduleSave]
  );

  const handleChangeNote = useCallback(
    (itemId: string, note: string) => {
      const next = setItemNote(stateRef.current, itemId, note);
      scheduleSave(next, false);
    },
    [scheduleSave]
  );

  const handleAddPhoto = useCallback(
    async (itemId: string, sourceUri: string) => {
      const next = await attachPhotoToItem(adapter, stateRef.current, itemId, sourceUri);
      stateRef.current = next;
      setState(next);
    },
    [adapter]
  );

  const handleDeletePhoto = useCallback(
    async (itemId: string, photoId: string) => {
      const next = await deletePhotoFromItem(adapter, stateRef.current, itemId, photoId);
      stateRef.current = next;
      setState(next);
    },
    [adapter]
  );

  const handleUpdateMeta = useCallback(
    (patch: Partial<DeliveryMeta>) => {
      const next = updateDeliveryMeta(stateRef.current, patch);
      scheduleSave(next, false);
    },
    [scheduleSave]
  );

  const handleToggleTheme = useCallback(() => {
    const nextPref: ThemePreference = isDark ? 'light' : 'dark';
    const next = setThemePreference(stateRef.current, nextPref);
    scheduleSave(next, true);
  }, [isDark, scheduleSave]);

  const handleResetAll = useCallback(async () => {
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    const fresh = await resetChecklistState(adapter, stateRef.current.themePreference);
    stateRef.current = fresh;
    setState(fresh);
    setFilterMode('all');
    setSearchQuery('');
    setExpandedSections({ setup: true, before: true });
  }, [adapter]);

  const hasActiveFilter = filterMode !== 'all' || searchQuery.trim().length > 0;

  if (!loaded) {
    return (
      <SafeAreaView style={[styles.loadingRoot, { backgroundColor: colors.background }]}>
        <StatusBar style={colors.statusBarStyle} />
        <RedBrickLogo colors={colors} />
        <ActivityIndicator
          size="small"
          color={colors.primary}
          style={styles.loadingSpinner}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[styles.root, { backgroundColor: colors.background }]}
    >
      <StatusBar style={colors.statusBarStyle} />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.maxWidthContainer}>
          <ProgressHeader
            colors={colors}
            progress={progress}
            deliveryMeta={state.deliveryMeta}
            onOpenIssues={() => setShowIssuesSummary(true)}
            onOpenDeliveryInfo={() => setShowDeliveryInfo(true)}
            onToggleTheme={handleToggleTheme}
          />

          <FilterBar
            colors={colors}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filterMode={filterMode}
            onFilterChange={setFilterMode}
            progress={progress}
            allExpanded={allExpanded}
            onToggleExpandAll={handleToggleExpandAll}
          />

          <View style={styles.sectionsList}>
            {showDeliverySetup ? (
              <DeliverySetupCard
                colors={colors}
                deliveryMeta={state.deliveryMeta}
                expanded={hasActiveFilter || Boolean(expandedSections.setup)}
                onToggleExpand={() => handleToggleExpand('setup')}
                onUpdateMeta={handleUpdateMeta}
                onBlurSave={() => {
                  void flushSave();
                }}
              />
            ) : null}

            {visibleSections.length === 0 && !showDeliverySetup ? (
              <View
                style={[
                  styles.emptyState,
                  { backgroundColor: colors.surface, borderColor: colors.border }
                ]}
              >
                <Text style={[styles.emptyTitle, { color: colors.text }]}>
                  No matching checklist items
                </Text>
                <Text style={[styles.emptyText, { color: colors.textMuted }]}>
                  Try clearing your search or switching back to the All filter.
                </Text>
              </View>
            ) : (
              visibleSections.map((section) => (
                <SectionCard
                  key={section.id}
                  colors={colors}
                  section={section}
                  sectionNumber={sectionIndexMap[section.id] ?? 1}
                  items={state.items}
                  expanded={hasActiveFilter || Boolean(expandedSections[section.id])}
                  onToggleExpand={handleToggleExpand}
                  onToggleCheck={handleToggleCheck}
                  onOpenDetail={(id) => setSelectedItemId(id)}
                />
              ))
            )}
          </View>

          <View style={styles.footer}>
            <RedBrickLogo colors={colors} compact />
            <Text style={[styles.footerText, { color: colors.textMuted }]}>
              Stored locally on this device • No cloud sync
            </Text>
            <Text style={[styles.footerCredit, { color: colors.textSecondary }]}>
              Checklist &amp; content: big thanks to {CHECKLIST_CREDIT.author}
            </Text>
            <Pressable
              accessibilityRole="link"
              accessibilityLabel={`${CHECKLIST_CREDIT.ctaLabel} on YouTube`}
              onPress={() => {
                void Linking.openURL(CHECKLIST_CREDIT.videoUrl);
              }}
              style={({ pressed }) => [
                styles.footerLink,
                { opacity: pressed ? 0.72 : 1 }
              ]}
            >
              <Text style={[styles.footerLinkText, { color: colors.primary }]}>
                Watch Video Guide
              </Text>
              <ExternalLink size={13} color={colors.primary} />
            </Pressable>
          </View>
        </View>
      </ScrollView>

      <ItemDetailModal
        colors={colors}
        itemId={selectedItemId}
        record={selectedItemId ? state.items[selectedItemId] : undefined}
        onClose={() => {
          void flushSave();
          setSelectedItemId(null);
        }}
        onSelectItem={(nextId) => {
          void flushSave();
          setSelectedItemId(nextId);
        }}
        onSetStatus={handleSetStatus}
        onChangeNote={handleChangeNote}
        onAddPhoto={handleAddPhoto}
        onDeletePhoto={handleDeletePhoto}
      />

      <DeliveryInfoModal
        visible={showDeliveryInfo}
        colors={colors}
        deliveryMeta={state.deliveryMeta}
        progress={progress}
        onUpdateMeta={handleUpdateMeta}
        onResetAll={handleResetAll}
        onClose={() => {
          void flushSave();
          setShowDeliveryInfo(false);
        }}
      />

      <IssuesSummaryModal
        visible={showIssuesSummary}
        colors={colors}
        deliveryMeta={state.deliveryMeta}
        flaggedItems={flaggedItems}
        onOpenItem={(id) => setSelectedItemId(id)}
        onClose={() => setShowIssuesSummary(false)}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ChecklistApp />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1
  },
  flex: {
    flex: 1
  },
  loadingRoot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16
  },
  loadingSpinner: {
    marginTop: 8
  },
  scrollContent: {
    paddingBottom: 36,
    alignItems: 'center'
  },
  maxWidthContainer: {
    width: '100%',
    maxWidth: 680
  },
  sectionsList: {
    paddingHorizontal: 16,
    gap: 10,
    paddingTop: 4
  },
  emptyState: {
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    gap: 6
  },
  emptyTitle: {
    fontSize: 15.5,
    fontWeight: '800'
  },
  emptyText: {
    fontSize: 13.5,
    textAlign: 'center'
  },
  footer: {
    marginTop: 22,
    alignItems: 'center',
    gap: 6
  },
  footerText: {
    fontSize: 11.5,
    fontWeight: '500'
  },
  footerCredit: {
    fontSize: 11.5,
    fontWeight: '600',
    marginTop: 4,
    textAlign: 'center'
  },
  footerLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 2
  },
  footerLinkText: {
    fontSize: 12,
    fontWeight: '700'
  }
});
