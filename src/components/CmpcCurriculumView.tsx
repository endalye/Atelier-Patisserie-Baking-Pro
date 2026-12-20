import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChefHat,
  Circle,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  CMPC_CURRICULUM_DOMAINS,
  CMPC_MASTERY_PILLARS,
  CmpcDomainId,
  pickLoc,
} from '../data/cmpcCurriculum';
import { RecipeCategory, STANDARDIZED_RECIPES } from '../data/recipes';
import { getRecipeTitle, localizeTemp, localizeYield } from '../i18n/recipesAr';
import { useI18n } from '../i18n/I18nContext';
import { useAuth } from './AuthContext';

interface CmpcCurriculumViewProps {
  onOpenRecipe: (category?: RecipeCategory | 'All', recipeId?: string) => void;
  onNavigateManual: () => void;
}

const STORAGE_KEY_PREFIX = 'atelier-cmpc-mastered-v1';

export function CmpcCurriculumView({
  onOpenRecipe,
  onNavigateManual,
}: CmpcCurriculumViewProps) {
  const { lang, isRtl, t } = useI18n();
  const {
    user,
    isDemoMode,
    demoState,
    toggleDemoMastery,
    resetDemoMastery,
    openAuthModal,
  } = useAuth();
  const storageKey = `${STORAGE_KEY_PREFIX}-${user?.uid || 'guest'}`;

  const [selectedDomain, setSelectedDomain] = useState<CmpcDomainId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'remaining' | 'mastered'>('all');
  const [localMasteredMap, setLocalMasteredMap] = useState<Record<string, boolean>>({});

  const useDemoProgress = isDemoMode && !user;
  const masteredMap = useDemoProgress ? demoState.masteredMap : localMasteredMap;

  useEffect(() => {
    if (useDemoProgress) return;
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        setLocalMasteredMap(JSON.parse(raw) as Record<string, boolean>);
      } else {
        setLocalMasteredMap({});
      }
    } catch {
      setLocalMasteredMap({});
    }
  }, [storageKey, useDemoProgress]);

  const toggleMastered = (itemId: string) => {
    if (!user && !isDemoMode) {
      openAuthModal({
        mode: 'signin',
        reason: t('authReasonTrackProgress'),
        redirectTarget: { section: 'cmpc' },
      });
      return;
    }
    if (useDemoProgress) {
      toggleDemoMastery(itemId);
      return;
    }
    setLocalMasteredMap((prev) => {
      const next = { ...prev, [itemId]: !prev[itemId] };
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const resetProgress = () => {
    if (useDemoProgress) {
      resetDemoMastery();
      return;
    }
    setLocalMasteredMap({});
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // Ignore storage errors
    }
  };

  const recipeLookup = useMemo(() => {
    const map = new Map<string, (typeof STANDARDIZED_RECIPES)[number]>();
    for (const r of STANDARDIZED_RECIPES) {
      map.set(r.id, r);
    }
    return map;
  }, []);

  const allItems = useMemo(
    () =>
      CMPC_CURRICULUM_DOMAINS.flatMap((d) => d.subgroups.flatMap((sg) => sg.items)),
    []
  );

  const totalCount = allItems.length;
  const masteredCount = allItems.filter((item) => Boolean(masteredMap[item.id])).length;
  const masteredPct = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;

  const filteredDomains = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CMPC_CURRICULUM_DOMAINS.filter(
      (domain) => selectedDomain === 'all' || domain.id === selectedDomain
    )
      .map((domain) => {
        const subgroups = domain.subgroups
          .map((sg) => {
            const items = sg.items.filter((item) => {
              const isDone = Boolean(masteredMap[item.id]);
              if (statusFilter === 'mastered' && !isDone) return false;
              if (statusFilter === 'remaining' && isDone) return false;
              if (!q) return true;
              const recipe = recipeLookup.get(item.recipeId);
              const blob = [
                item.label.en,
                item.label.ar,
                item.label.am,
                item.label.om,
                item.techniqueFocus.en,
                item.techniqueFocus.ar,
                item.techniqueFocus.am,
                item.techniqueFocus.om,
                recipe ? `#${recipe.number} ${recipe.title} ${getRecipeTitle(recipe, lang)}` : '',
              ]
                .join(' ')
                .toLowerCase();
              return blob.includes(q);
            });
            return { ...sg, items };
          })
          .filter((sg) => sg.items.length > 0);
        return { ...domain, subgroups };
      })
      .filter((d) => d.subgroups.length > 0);
  }, [selectedDomain, query, statusFilter, masteredMap, recipeLookup, lang]);

  const arrowChar = isRtl ? '←' : '→';

  return (
    <div className="space-y-6">
      {/* Header & Overall Mastery Summary */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-medium text-amber-800 dark:text-amber-400">
              {t('cmpcEyebrow')}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 leading-tight [text-wrap:balance]">
              {t('cmpcPageTitle')}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('cmpcPageDesc')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onNavigateManual}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4" />
              {t('cmpcReadManualBtn')}
            </button>
            <button
              type="button"
              onClick={() => onOpenRecipe('All')}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 dark:bg-slate-100 dark:text-slate-900 rounded-md hover:bg-slate-800 dark:hover:bg-white transition-colors whitespace-nowrap"
            >
              <ChefHat className="w-4 h-4" />
              {t('openRecipeBench')}
            </button>
          </div>
        </div>

        {/* Readiness Bar & Domain Overview Stats */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-5 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-800 dark:text-amber-400" />
                {t('cmpcReadinessLabel')}
              </span>
              <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                {masteredCount} / {totalCount} ({masteredPct}%)
              </span>
            </div>
            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-700 dark:bg-amber-500 transition-all"
                style={{ width: `${masteredPct}%` }}
              />
            </div>
          </div>

          <div className="md:col-span-7 flex flex-wrap items-center justify-between md:justify-end gap-4 text-xs text-slate-600 dark:text-slate-400">
            <span className="font-mono tabular-nums">
              {t('cmpcDomainsCountLabel', { count: CMPC_CURRICULUM_DOMAINS.length })}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {t('cmpcCompetenciesCountLabel', { count: totalCount })}
            </span>
            {masteredCount > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={resetProgress}
                  className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {t('cmpcResetTracker')}
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-4 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('cmpcSearchPlaceholder')}
              className="w-full ps-9 pe-9 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute end-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                aria-label={t('clearQuickSearch')}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg self-start md:self-auto shrink-0">
            {(
              [
                { id: 'all', label: t('cmpcFilterAll') },
                { id: 'remaining', label: t('cmpcFilterRemaining') },
                { id: 'mastered', label: t('cmpcFilterMastered') },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatusFilter(opt.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  statusFilter === opt.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Domain Selector Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedDomain('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              selectedDomain === 'all'
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {t('cmpcAllDomains')}
          </button>
          {CMPC_CURRICULUM_DOMAINS.map((domain) => {
            const domainItems = domain.subgroups.flatMap((sg) => sg.items);
            const doneInDomain = domainItems.filter((i) => masteredMap[i.id]).length;
            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => setSelectedDomain(domain.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  selectedDomain === domain.id
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {domain.code}. {pickLoc(domain.title, lang)}{' '}
                <span className="font-mono tabular-nums opacity-75">
                  ({doneInDomain}/{domainItems.length})
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Curriculum Domains List */}
      {filteredDomains.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-10 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t('cmpcEmptyTitle')}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{t('cmpcEmptyDesc')}</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedDomain('all');
              setStatusFilter('all');
            }}
            className="mt-2 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 dark:bg-slate-100 dark:text-slate-900 rounded-md"
          >
            {t('cmpcClearFilters')}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredDomains.map((domain) => {
            const domainTotal = domain.subgroups.reduce((s, sg) => s + sg.items.length, 0);
            const domainDone = domain.subgroups.reduce(
              (s, sg) => s + sg.items.filter((i) => masteredMap[i.id]).length,
              0
            );
            return (
              <section
                key={domain.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden"
              >
                <div className="px-5 py-4 sm:px-6 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">
                      {domain.code}. {pickLoc(domain.title, lang)}
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                      {pickLoc(domain.examStandard, lang)}
                    </p>
                  </div>
                  <div className="text-xs font-mono tabular-nums text-amber-800 dark:text-amber-400 font-semibold whitespace-nowrap shrink-0">
                    {domainDone} / {domainTotal} {t('cmpcMasteredWord')}
                  </div>
                </div>

                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {domain.subgroups.map((sg) => (
                    <div key={sg.id} className="p-5 sm:p-6 space-y-3">
                      <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {pickLoc(sg.title, lang)}
                      </h3>
                      <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-md">
                        {sg.items.map((item) => {
                          const recipe = recipeLookup.get(item.recipeId);
                          const isDone = Boolean(masteredMap[item.id]);
                          return (
                            <div
                              key={item.id}
                              className="px-3.5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                            >
                              <div className="flex items-start gap-3 min-w-0">
                                <button
                                  type="button"
                                  onClick={() => toggleMastered(item.id)}
                                  aria-pressed={isDone}
                                  aria-label={
                                    isDone
                                      ? t('cmpcMarkUnmastered')
                                      : t('cmpcMarkMastered')
                                  }
                                  className="mt-0.5 text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors shrink-0"
                                >
                                  {isDone ? (
                                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                                  ) : (
                                    <Circle className="w-5 h-5" />
                                  )}
                                </button>
                                <div className="min-w-0">
                                  <p
                                    className={`text-sm font-semibold ${
                                      isDone
                                        ? 'text-slate-500 dark:text-slate-400 line-through'
                                        : 'text-slate-900 dark:text-slate-100'
                                    }`}
                                  >
                                    {pickLoc(item.label, lang)}
                                  </p>
                                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                                    {pickLoc(item.techniqueFocus, lang)}
                                  </p>
                                  {recipe && (
                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums mt-1">
                                      #{recipe.number} · {localizeTemp(recipe.ovenTemp, lang)} ·{' '}
                                      {localizeYield(recipe.yieldText, lang)}
                                    </p>
                                  )}
                                </div>
                              </div>

                              {recipe && (
                                <button
                                  type="button"
                                  onClick={() => onOpenRecipe(recipe.category, recipe.id)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-amber-800 dark:text-amber-400 bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-md hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors whitespace-nowrap self-start sm:self-center shrink-0"
                                >
                                  {t('formulaRef', { number: recipe.number })} {arrowChar}
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Master Competency Summary Pillars */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {t('cmpcSummaryHeading')}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              {t('cmpcSummarySubheading')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenRecipe('All')}
            className="inline-flex items-center gap-1 text-xs font-medium text-amber-800 dark:text-amber-400 hover:underline self-start sm:self-auto whitespace-nowrap"
          >
            {t('exploreAll')} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CMPC_MASTERY_PILLARS.map((pillar, idx) => (
            <div
              key={idx}
              className="p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-md space-y-1.5"
            >
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                0{idx + 1}. {pickLoc(pillar.title, lang)}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {pickLoc(pillar.detail, lang)}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
