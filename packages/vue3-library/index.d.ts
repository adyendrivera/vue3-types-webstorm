// WebStorm-friendly declaration for the vue3-library bundle. Hand-maintained: keep it in sync with
// src/components/MyCard.vue. `pnpm types:webstorm` copies it over dist/index.d.ts after a build.
// https://youtrack.jetbrains.com/issue/WEB-78133
//
// What differs from the build output (what WebStorm cannot follow):
//  - the component is not `typeof __VLS_export`, its type is written out in the export,
//  - props are runtime prop options (`BooleanConstructor`, `PropType<...>`), not an interface reference,
//  - the DefineComponent generic list stops after the defaults, without PublicProps and the trailing parameters.
import { ComponentOptionsMixin } from 'vue';
import { DefineComponent } from 'vue';
import { ExtractPropTypes } from 'vue';
import { PropType } from 'vue';

declare type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

// export declare const MyCard: typeof __VLS_export;
export declare const MyCard: __VLS_WithSlots<DefineComponent<    {
/**
* Title shown in the card header
*/
title: {
type: StringConstructor;
default: string;
};
/**
* Visual variant of the card
*/
variant: {
type: PropType<'default' | 'outlined' | 'elevated'>;
default: string;
};
/**
* Whether the card is disabled
*/
disabled: {
type: BooleanConstructor;
default: boolean;
};
}, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
click: (event: MouseEvent) => any;
close: () => any;
"update:selected": (value: boolean) => any;
}, string, Readonly<ExtractPropTypes<    {
/**
* Title shown in the card header
*/
title: {
type: StringConstructor;
default: string;
};
/**
* Visual variant of the card
*/
variant: {
type: PropType<'default' | 'outlined' | 'elevated'>;
default: string;
};
/**
* Whether the card is disabled
*/
disabled: {
type: BooleanConstructor;
default: boolean;
};
}>>, {
title: string;
variant: "default" | "outlined" | "elevated";
disabled: boolean;
}>, {
    default?: (props: {}) => any;
} & {
    header?: (props: {
        title: string;
    }) => any;
} & {
    footer?: (props: {
        disabled: boolean;
    }) => any;
}>;

export declare interface MyCardEmits {
    /** Fired when the card is clicked */
    (e: 'click', event: MouseEvent): void;
    /** Fired when the card is closed */
    (e: 'close'): void;
    /** Fired when the selection changes */
    (e: 'update:selected', value: boolean): void;
}

export declare interface MyCardProps {
    /** Title shown in the card header */
    title?: string;
    /** Visual variant of the card */
    variant?: 'default' | 'outlined' | 'elevated';
    /** Whether the card is disabled */
    disabled?: boolean;
}

export declare interface MyCardSlots {
    /** Main card content */
    default(props: {}): any;
    /** Custom header content */
    header(props: { title: string }): any;
    /** Footer content */
    footer(props: { disabled: boolean }): any;
}

export { }
