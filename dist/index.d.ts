import { ButtonHTMLAttributes } from 'react';
import { ForwardRefExoticComponent } from 'react';
import { HTMLAttributes } from 'react';
import { InputHTMLAttributes } from 'react';
import { ReactNode } from 'react';
import { RefAttributes } from 'react';

export declare type ButtonVariant = NeonVariant | 'ghost';

export declare const CyberAccordion: ForwardRefExoticComponent<CyberAccordionProps & RefAttributes<HTMLDivElement>>;

export declare const CyberAccordionItem: ForwardRefExoticComponent<CyberAccordionItemProps & RefAttributes<HTMLDivElement>>;

export declare interface CyberAccordionItemProps {
    /** Unique value for this item */
    value: string;
    /** Header text (alternative to headerContent) */
    header?: string;
    /** Custom header content (overrides header text) */
    headerContent?: ReactNode;
    /** Additional class */
    className?: string;
    children?: ReactNode;
}

export declare interface CyberAccordionProps {
    /** Allow multiple items open at once */
    multiple?: boolean;
    /** Default open item(s) */
    defaultValue?: string | string[];
    /** Allow collapsing all items (single mode only) */
    collapsible?: boolean;
    /** Additional class */
    className?: string;
    children?: ReactNode;
}

export declare const CyberButton: ForwardRefExoticComponent<CyberButtonProps & RefAttributes<HTMLButtonElement>>;

export declare interface CyberButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
    /** Button label text */
    text?: string;
    /** Button label as children (alternative to text) */
    children?: ReactNode;
    /** Text shown while loading */
    loadingText?: string;
    /** Show loading spinner */
    loading?: boolean;
    /** Color variant */
    variant?: ButtonVariant;
    /** Button size */
    size?: CyberButtonSize;
    /** Optional icon slot (shown before text when not loading) */
    icon?: ReactNode;
}

declare type CyberButtonSize = 'sm' | 'md';

export declare const CyberCard: ForwardRefExoticComponent<CyberCardProps & RefAttributes<HTMLDivElement>> & {
    Header: ForwardRefExoticComponent<SubComponentProps & RefAttributes<HTMLDivElement>>;
    Content: ForwardRefExoticComponent<SubComponentProps & RefAttributes<HTMLDivElement>>;
    Footer: ForwardRefExoticComponent<SubComponentProps & RefAttributes<HTMLDivElement>>;
};

export declare interface CyberCardProps extends HTMLAttributes<HTMLDivElement> {
    /** Optional title displayed below the header */
    title?: string;
    /** Terminal-style path shown in header bar */
    terminalPath?: string;
    /** Color variant */
    variant?: CyberCardVariant;
    /** Remove content padding */
    noPadding?: boolean;
    /** Card content */
    children?: ReactNode;
}

declare type CyberCardVariant = 'default' | 'cyan' | 'magenta' | 'green' | 'red' | 'amber';

export declare const CyberCheckbox: ForwardRefExoticComponent<CyberCheckboxProps & RefAttributes<HTMLButtonElement>>;

export declare interface CyberCheckboxProps {
    /** Whether the checkbox is checked */
    checked?: boolean;
    /** Called when checked state changes */
    onCheckedChange?: (checked: boolean) => void;
    /** Unique id for the checkbox */
    id?: string;
    /** Label text */
    label?: string;
    /** Label as children (alternative to label prop) */
    children?: ReactNode;
    /** Whether the checkbox is disabled */
    disabled?: boolean;
    /** Additional className for the wrapper */
    className?: string;
}

/**
 * Cyber design tokens as TypeScript constants.
 * Values match the Tailwind @theme in cyber.css.
 * Use these for programmatic access (charts, dynamic styles, etc.)
 */
export declare const cyberColors: {
    readonly cyber: {
        readonly black: "#000000";
        readonly void: "#0a0a0f";
        readonly dark: "#0d0d12";
        readonly panel: "#12121a";
        readonly border: "#1a1a2e";
        readonly muted: "#2a2a3e";
    };
    readonly neon: {
        readonly cyan: "#00ffff";
        readonly magenta: "#ff00ff";
        readonly pink: "#ff1493";
        readonly green: "#00ff00";
        readonly lime: "#39ff14";
        readonly yellow: "#ffd000";
        readonly amber: "#ffbf00";
        readonly orange: "#ff6600";
        readonly red: "#ff0040";
        readonly purple: "#9d00ff";
        readonly blue: "#00a2ff";
    };
    readonly terminal: {
        readonly green: "#00ff00";
        readonly amber: "#ffbf00";
        readonly red: "#ff3333";
        readonly blue: "#00bfff";
    };
};

export declare const CyberDatePicker: ForwardRefExoticComponent<CyberDatePickerProps & RefAttributes<HTMLDivElement>>;

export declare interface CyberDatePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** Selection mode */
    mode?: 'single' | 'range';
    /** Selected date (single mode) */
    value?: Date | null;
    /** Callback when date changes (single mode) */
    onChange?: (date: Date | null) => void;
    /** Selected date range (range mode) */
    rangeValue?: CyberDateRange | null;
    /** Callback when range changes */
    onRangeChange?: (range: CyberDateRange | null) => void;
    /** Placeholder text */
    placeholder?: string;
    /** Disabled state */
    disabled?: boolean;
    /** Minimum selectable date */
    minDate?: Date;
    /** Maximum selectable date */
    maxDate?: Date;
    /** Number of months to display in range mode */
    numberOfMonths?: 1 | 2;
    /** Show preset buttons in range mode */
    showPresets?: boolean;
    /** Custom presets for range mode */
    presets?: CyberDatePreset[];
}

export declare interface CyberDatePreset {
    label: string;
    getValue: () => CyberDateRange;
}

export declare interface CyberDateRange {
    start: Date | null;
    end: Date | null;
}

export declare const CyberGauge: ForwardRefExoticComponent<CyberGaugeProps & RefAttributes<HTMLDivElement>>;

export declare interface CyberGaugeProps extends HTMLAttributes<HTMLDivElement> {
    /** Current value to display */
    value: number;
    /** Minimum value */
    min?: number;
    /** Maximum value */
    max?: number;
    /** Gauge type: full circle or semi-circle */
    type?: CyberGaugeType;
    /** Color variant. "spectrum" interpolates from red to green based on value */
    variant?: CyberGaugeVariant;
    /** Size of the gauge */
    size?: CyberGaugeSize;
    /** Show the value in center */
    showValue?: boolean;
    /** Suffix to append to value */
    suffix?: string;
    /** Prefix to prepend to value */
    prefix?: string;
    /** Show positive/negative sign */
    showSign?: boolean;
    /** Label text below the value */
    label?: string;
    /** Enable glow effect */
    glow?: boolean;
    /** Show tick marks */
    showTicks?: boolean;
    /** Number of tick divisions */
    tickCount?: number;
    /** Show needle indicator instead of arc fill */
    showNeedle?: boolean;
    /** Color zones for the gauge */
    zones?: Zone[];
    /** Animate value changes */
    animated?: boolean;
}

declare type CyberGaugeSize = 'sm' | 'md' | 'lg' | 'xl';

declare type CyberGaugeType = 'circular' | 'semi';

declare type CyberGaugeVariant = 'cyan' | 'magenta' | 'green' | 'amber' | 'red' | 'gradient' | 'spectrum';

export declare const CyberIcon: ForwardRefExoticComponent<CyberIconProps & RefAttributes<HTMLImageElement>>;

export declare const CyberIconButton: ForwardRefExoticComponent<CyberIconButtonProps & RefAttributes<HTMLButtonElement>>;

export declare interface CyberIconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
    /** Icon element (React node) */
    children: ReactNode;
    /** Whether the button is in active/selected state */
    active?: boolean;
    /** Color variant */
    variant?: IconButtonVariant;
    /** Button size */
    size?: Size;
    /** Show loading spinner */
    loading?: boolean;
    /** Optional text label displayed next to the icon */
    label?: string;
}

export declare interface CyberIconProps {
    src: string;
    size?: CyberIconSize;
    className?: string;
    alt?: string;
}

declare type CyberIconSize = 'sm' | 'md' | 'lg' | 'xl';

export declare const CyberInput: ForwardRefExoticComponent<CyberInputProps & RefAttributes<CyberInputRef>>;

export declare const CyberInputNumber: ForwardRefExoticComponent<CyberInputNumberProps & RefAttributes<CyberInputNumberRef>>;

export declare interface CyberInputNumberProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'onChange' | 'type' | 'min' | 'max' | 'step'> {
    /** Current numeric value */
    value?: number | null;
    /** Minimum allowed value */
    min?: number;
    /** Maximum allowed value */
    max?: number;
    /** Step for increment/decrement */
    step?: number;
    /** Minimum fraction digits for display formatting */
    minFractionDigits?: number;
    /** Maximum fraction digits for display formatting */
    maxFractionDigits?: number;
    /** Formatting mode */
    mode?: 'decimal' | 'currency';
    /** Called when value changes */
    onChange?: (value: number | null) => void;
}

export declare interface CyberInputNumberRef {
    focus: () => void;
    blur: () => void;
    select: () => void;
}

export declare interface CyberInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
    /** Label displayed above the input */
    label?: string;
    /** Color variant */
    variant?: CyberInputVariant;
    /** Show glow cursor effect */
    showGlowCursor?: boolean;
    /** Enable glitch effect on typing */
    glitchOnType?: boolean;
    /** Only show border when focused */
    borderOnFocusOnly?: boolean;
    /** Reserve space for suffix even when empty */
    reserveSuffixSpace?: boolean;
    /** Prefix element */
    prefix?: ReactNode;
    /** Suffix element */
    suffix?: ReactNode;
}

export declare interface CyberInputRef {
    focus: () => void;
    blur: () => void;
    select: () => void;
}

declare type CyberInputVariant = 'cyan' | 'magenta' | 'green' | 'amber';

export declare const CyberLoader: ForwardRefExoticComponent<CyberLoaderProps & RefAttributes<HTMLSpanElement>>;

export declare interface CyberLoaderProps extends HTMLAttributes<HTMLSpanElement> {
}

export declare const CyberMessage: ForwardRefExoticComponent<CyberMessageProps & RefAttributes<HTMLDivElement>>;

export declare interface CyberMessageProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** Severity level */
    severity?: CyberMessageSeverity;
    /** Show close button */
    closable?: boolean;
    /** Show severity icon */
    icon?: boolean;
    /** Message content */
    children?: ReactNode;
    /** Called when the close button is clicked */
    onClose?: () => void;
}

declare type CyberMessageSeverity = 'error' | 'warn' | 'info' | 'success';

export declare const CyberModal: ForwardRefExoticComponent<CyberModalProps & RefAttributes<HTMLDivElement>>;

export declare interface CyberModalProps {
    /** Whether the modal is open (controlled) */
    open?: boolean;
    /** Callback when open state changes */
    onOpenChange?: (open: boolean) => void;
    /** Optional trigger element */
    trigger?: ReactNode;
    /** Modal title */
    title?: string;
    /** Terminal path shown in header bar */
    terminalPath?: string;
    /** Maximum width of the modal */
    maxWidth?: MaxWidth;
    /** Size preset (wide uses larger max-widths) */
    size?: ModalSize;
    /** Color variant */
    variant?: ModalVariant;
    /** Whether clicking backdrop closes the modal */
    dismissable?: boolean;
    /** Whether to show close button */
    showClose?: boolean;
    /** Whether the modal is resizable */
    resizable?: boolean;
    /** Initial width when resizable */
    initialWidth?: number;
    /** Initial height when resizable */
    initialHeight?: number;
    /** Minimum width when resizing */
    minWidth?: number;
    /** Minimum height when resizing */
    minHeight?: number;
    /** Additional class for modal content */
    className?: string;
    /** Main content */
    children?: ReactNode;
    /** Footer content */
    footer?: ReactNode;
}

export declare const CyberMultiSelect: ForwardRefExoticComponent<CyberMultiSelectProps & RefAttributes<HTMLButtonElement>>;

export declare interface CyberMultiSelectProps {
    /** Currently selected values */
    value?: string[];
    /** Callback when selection changes */
    onValueChange?: (value: string[]) => void;
    /** Array of options (strings, numbers, or objects) */
    options: OptionType_2[];
    /** Key to use as the label when options are objects */
    optionLabel?: string;
    /** Key to use as the value when options are objects */
    optionValue?: string;
    /** Placeholder text when nothing selected */
    placeholder?: string;
    /** Max chips to show before summarizing as "N selected" */
    maxSelectedLabels?: number;
    /** Disable the select */
    disabled?: boolean;
    /** Additional class for the root wrapper */
    className?: string;
}

export declare const CyberPaginator: ForwardRefExoticComponent<CyberPaginatorProps & RefAttributes<HTMLDivElement>>;

export declare interface CyberPaginatorPageEvent {
    page: number;
    first: number;
    rows: number;
}

export declare interface CyberPaginatorProps {
    /** Number of rows per page */
    rows: number;
    /** Total number of records */
    totalRecords: number;
    /** Index of the first record on current page (0-indexed) */
    first?: number;
    /** Maximum number of page buttons to show */
    pageLinkSize?: number;
    /** Callback when page changes */
    onPage?: (event: CyberPaginatorPageEvent) => void;
    /** Additional class */
    className?: string;
}

export declare const CyberPopover: ForwardRefExoticComponent<CyberPopoverProps & RefAttributes<HTMLDivElement>>;

export declare interface CyberPopoverProps {
    /** The element that triggers the popover */
    children: ReactNode;
    /** Popover content */
    content: ReactNode;
    /** Color variant */
    variant?: 'cyan' | 'magenta';
    /** Side to display popover */
    side?: 'top' | 'right' | 'bottom' | 'left';
    /** Alignment relative to trigger */
    align?: 'start' | 'center' | 'end';
    /** Offset from trigger in pixels */
    sideOffset?: number;
    /** Minimum width of popover in pixels */
    minWidth?: number;
    /** Maximum height of the scrollable content area */
    maxHeight?: string;
    /** Additional class for content */
    className?: string;
    /** Whether the popover is open (controlled) */
    open?: boolean;
    /** Callback when open state changes */
    onOpenChange?: (open: boolean) => void;
    /** Whether to render as modal (traps focus, closes on outside click) */
    modal?: boolean;
}

export declare const CyberProgressBar: ForwardRefExoticComponent<CyberProgressBarProps & RefAttributes<HTMLDivElement>>;

export declare interface CyberProgressBarProps extends HTMLAttributes<HTMLDivElement> {
    /** Current progress value (required for determinate mode) */
    value?: number;
    /** Maximum value */
    max?: number;
    /** Number of segments to display */
    segments?: number;
    /** Color variant */
    variant?: CyberProgressVariant;
    /** Size variant */
    size?: CyberProgressSize;
    /** Show progress label */
    showLabel?: boolean;
    /** Label text */
    label?: string;
    /** Enable glow effect on filled segments */
    glow?: boolean;
    /** Format for displaying value */
    format?: CyberProgressFormat;
    /** Use vertical tics instead of horizontal rounded segments */
    vertical?: boolean;
    /** Mode: determinate shows progress, indeterminate shows loading animation */
    mode?: CyberProgressMode;
}

declare type CyberProgressFormat = 'percent' | 'value' | 'fraction';

declare type CyberProgressMode = 'determinate' | 'indeterminate';

declare type CyberProgressSize = 'xs' | 'sm' | 'md' | 'lg';

declare type CyberProgressVariant = 'cyan' | 'magenta' | 'green' | 'amber' | 'red' | 'gradient';

export declare const CyberSelect: ForwardRefExoticComponent<CyberSelectProps & RefAttributes<HTMLButtonElement>>;

export declare interface CyberSelectProps {
    /** Current selected value */
    value?: string;
    /** Callback when value changes */
    onValueChange?: (value: string) => void;
    /** Array of options (strings, numbers, or objects) */
    options: OptionType[];
    /** Key to use as the label when options are objects */
    optionLabel?: string;
    /** Key to use as the value when options are objects */
    optionValue?: string;
    /** Placeholder text */
    placeholder?: string;
    /** Disable the select */
    disabled?: boolean;
    /** Additional class for the trigger */
    triggerClass?: string;
    /** Additional class for the root wrapper */
    className?: string;
}

export declare const CyberSparkline: ForwardRefExoticComponent<CyberSparklineProps & RefAttributes<HTMLDivElement>>;

export declare interface CyberSparklineProps extends HTMLAttributes<HTMLDivElement> {
    /** Array of numeric values to plot */
    data: number[];
    /** Width in pixels, or "auto" to fill container */
    width?: number | 'auto';
    /** Height in pixels */
    height?: number;
    /** Stroke width of the line */
    strokeWidth?: number;
    /** Start color for line gradient (left) */
    lineColorStart?: string;
    /** End color for line gradient (right) */
    lineColorEnd?: string;
    /** Show gradient fill under the line */
    showAreaFill?: boolean;
    /** Show scanline overlay */
    showScanlines?: boolean;
    /** Show animated spark traveling along the line */
    showSpark?: boolean;
    /** Show pulsing dot at end of line */
    showEndPulse?: boolean;
    /** Show data point dots */
    showDataPoints?: boolean;
    /** Show dots at start and end of line */
    showEndpointDots?: boolean;
    /** Seconds between spark animations */
    sparkInterval?: number;
    /** Seconds for spark to travel the line */
    sparkDuration?: number;
}

/** Individual tab content panel — use inside CyberTabs children */
export declare const CyberTabPanel: ForwardRefExoticComponent<    {
index: number;
children?: ReactNode;
className?: string;
} & RefAttributes<HTMLDivElement>>;

export declare const CyberTabs: ForwardRefExoticComponent<CyberTabsProps & RefAttributes<HTMLDivElement>>;

export declare interface CyberTabsProps {
    /** Currently active tab index (0-based) */
    value?: number;
    /** Default active tab index */
    defaultValue?: number;
    /** Callback when tab changes */
    onValueChange?: (index: number) => void;
    /** Tab definitions */
    tabs: TabItem[];
    /** Content for each tab, keyed by index */
    children?: ReactNode;
    /** Additional class for root element */
    className?: string;
}

export declare const CyberTag: ForwardRefExoticComponent<CyberTagProps & RefAttributes<HTMLSpanElement>>;

export declare interface CyberTagProps extends HTMLAttributes<HTMLSpanElement> {
    /** Color severity */
    severity?: TagSeverity;
    /** Icon element rendered before children */
    icon?: ReactNode;
    /** Fully rounded corners */
    rounded?: boolean;
}

export declare const CyberToggle: ForwardRefExoticComponent<CyberToggleProps & RefAttributes<HTMLButtonElement>>;

export declare interface CyberToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
    /** Button label text */
    text: string;
    /** Whether the toggle is active */
    active: boolean;
}

export declare const CyberTooltip: ForwardRefExoticComponent<CyberTooltipProps & RefAttributes<HTMLDivElement>>;

export declare interface CyberTooltipProps {
    /** The element that triggers the tooltip on hover */
    children: ReactNode;
    /** Tooltip content */
    content: ReactNode;
    /** Color variant */
    variant?: 'cyan' | 'magenta';
    /** Side to display tooltip */
    side?: 'top' | 'right' | 'bottom' | 'left';
    /** Alignment relative to trigger */
    align?: 'start' | 'center' | 'end';
    /** Offset from trigger in pixels */
    sideOffset?: number;
    /** Delay before showing in ms */
    delayDuration?: number;
    /** Additional class for content */
    className?: string;
    /** Whether the tooltip is open (controlled) */
    open?: boolean;
    /** Callback when open state changes */
    onOpenChange?: (open: boolean) => void;
}

export declare const GlitchPrice: ForwardRefExoticComponent<GlitchPriceProps & RefAttributes<HTMLSpanElement>>;

export declare interface GlitchPriceProps {
    price: number | string | null | undefined;
    size?: GlitchPriceSize;
    /** When true, applies green color for positive prices and red for negative */
    colorBySign?: boolean;
    className?: string;
}

declare type GlitchPriceSize = 'sm' | 'md' | 'lg';

export declare const GlitchText: ForwardRefExoticComponent<GlitchTextProps & RefAttributes<HTMLSpanElement>>;

declare type GlitchTextColor = 'cyan' | 'magenta' | 'green' | 'amber' | 'red' | 'inherit';

export declare interface GlitchTextProps {
    value: number | string | null | undefined;
    size?: GlitchTextSize;
    color?: GlitchTextColor;
    className?: string;
}

declare type GlitchTextSize = 'sm' | 'md' | 'lg' | 'xl';

/** CyberIconButton does not support 'red' variant */
declare type IconButtonVariant = Exclude<ButtonVariant, 'red'>;

declare type MaxWidth = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';

declare type ModalSize = 'normal' | 'wide';

declare type ModalVariant = 'cyan' | 'magenta' | 'red' | 'green' | 'amber';

export declare type NeonVariant = 'cyan' | 'magenta' | 'green' | 'amber' | 'red';

declare type OptionType = Record<string, unknown> | string | number;

declare type OptionType_2 = Record<string, unknown> | string | number;

export declare type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

declare interface SubComponentProps extends HTMLAttributes<HTMLDivElement> {
    children?: ReactNode;
}

export declare type TabItem = {
    header: string;
    value?: string | number;
};

export declare type TagSeverity = 'success' | 'info' | 'warn' | 'danger' | 'secondary';

/** Returns true if the user prefers reduced motion */
export declare function useReducedMotion(): boolean;

/** Map variant name to its neon hex color */
export declare const variantColorMap: Record<NeonVariant, string>;

declare interface Zone {
    start: number;
    end: number;
    variant: string;
}

export { }
