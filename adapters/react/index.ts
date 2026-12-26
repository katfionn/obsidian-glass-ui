/**
 * Obsidian Glass UI — Complete React + TypeScript Adapter Suite
 * Zero third-party dependencies (requires only `react` & `react-dom`).
 * Covers 100% of upstream `obsidian-glass.css` components + all AIbase admin/console delta extensions.
 */

export { OgIcon } from './OgIcon';
export type { OgIconName, OgIconProps, OgIconSize } from './OgIcon';

export { OgCard, OgSubcard, OgPopover } from './OgSurface';
export type { OgSurfaceMotion, OgSurfaceProps, OgPopoverSurfaceProps } from './OgSurface';

export { OgButton, OgVersionBadge } from './OgButton';
export type { OgButtonProps, OgButtonSize, OgButtonVariant, OgVersionBadgeProps } from './OgButton';

export {
  OgBadge,
  OgBillingBadge,
  OgLogStatusPill,
  OgSegmentedControl,
  OgComposerPill,
  OgFilterBar,
} from './OgBadge';
export type {
  OgBadgeProps,
  OgBadgeVariant,
  OgBillingBadgeProps,
  OgBillingMode,
  OgLogStatusPillProps,
  OgSegmentedControlProps,
  OgSegmentedOption,
  OgComposerPillProps,
  OgFilterBarProps,
  OgFilterChipItem,
} from './OgBadge';

export {
  OgInput,
  OgTextarea,
  OgSearchInput,
  OgSecretInput,
  OgCheckbox,
  OgRadio,
  OgSwitch,
  OgRange,
  OgFileDropzone,
  OgTagInput,
  OgMediaSlotChip,
  OgCallout,
  OgSettingsLockNote,
  OgErrorRecoveryBox,
  OgMentionTag,
} from './OgInput';
export type {
  OgInputProps,
  OgTextareaProps,
  OgSearchInputProps,
  OgSecretInputProps,
  OgCheckboxProps,
  OgRadioProps,
  OgSwitchProps,
  OgRangeProps,
  OgFileDropzoneProps,
  OgTagInputProps,
  OgMediaSlotChipProps,
  OgCalloutProps,
  OgCalloutVariant,
  OgMentionTagProps,
} from './OgInput';

export { OgSelect } from './OgSelect';
export type { OgSelectOption, OgSelectProps, OgSelectSize, OgSelectVariant } from './OgSelect';

export {
  OgModal,
  OgConfirmModal,
  OgMenu,
  OgMenuItem,
  OgActionBubble,
  OgTooltip,
  OgToast,
  OgAvatarMenu,
  OgAtSlotPopover,
} from './OgModal';
export type {
  OgModalProps,
  OgModalVariant,
  OgConfirmModalProps,
  OgMenuProps,
  OgMenuItemProps,
  OgActionBubbleItem,
  OgActionBubbleProps,
  OgTooltipPlacement,
  OgTooltipProps,
  OgToastProps,
  OgToastVariant,
  OgAvatarMenuProps,
  OgAtSlotItem,
  OgAtSlotPopoverProps,
} from './OgModal';

export {
  OgSplitOvalPill,
  OgDomainRail,
  OgPagination,
  OgBreadcrumb,
  OgTabs,
  OgStepper,
  OgAccordion,
  OgAdminShell,
} from './OgNavigation';
export type {
  OgSplitOvalItem,
  OgSplitOvalPillProps,
  OgDomainRailItem,
  OgDomainRailProps,
  OgPaginationProps,
  OgBreadcrumbItem,
  OgBreadcrumbProps,
  OgTabItem,
  OgTabsProps,
  OgStepItem,
  OgStepperProps,
  OgAccordionProps,
  OgAdminNavItem,
  OgAdminTabChip,
  OgAdminShellProps,
} from './OgNavigation';

export {
  OgTable,
  OgKvGrid,
  OgCodeBlock,
  OgKpiCard,
  OgKpiGrid,
  OgSettingsHubCard,
  OgSettingsHubGrid,
  OgModelCardGrid,
  OgVariantCardGrid,
  OgMediaCard,
  OgMediaLibraryGrid,
  OgPaletteCardGrid,
  OgTemplateCardGrid,
  OgChatTurn,
  OgEmptyState,
  OgTimeline,
  OgSplitWorkspace,
  OgLoginCard,
} from './OgDataDisplay';
export type {
  OgTableColumn,
  OgTableProps,
  OgKvItem,
  OgKvGridProps,
  OgCodeBlockProps,
  OgKpiCardProps,
  OgHubAccent,
  OgSettingsHubCardProps,
  OgModelCardItem,
  OgModelCardGridProps,
  OgVariantCardItem,
  OgVariantCardGridProps,
  OgMediaCardProps,
  OgMediaLibraryItem,
  OgMediaLibraryGridProps,
  OgPaletteCardItem,
  OgPaletteCardGridProps,
  OgTemplateCardItem,
  OgTemplateCardGridProps,
  OgChatTurnProps,
  OgEmptyStateProps,
  OgTimelineEntry,
  OgTimelineProps,
  OgSplitWorkspaceProps,
  OgLoginCardProps,
} from './OgDataDisplay';

export {
  useOgEcoMode,
  OgAmbientBackdrop,
  OgSpinner,
  OgShimmer,
  OgProgressBar,
} from './OgFeedbackMotion';
export type {
  OgAmbientBackdropProps,
  OgSpinnerProps,
  OgShimmerProps,
  OgProgressBarProps,
  OgProgressTone,
} from './OgFeedbackMotion';
