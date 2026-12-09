/**
 * Onasis visual contract V2. Platform-neutral values only. Sole editable visual token authority. Yellow is not a brand color; functional status colors are separate.
 * CSS is generated; React Native adapts the same roles to loaded font faces.
 * This module must not import React, React Native or browser APIs.
 */
export declare const ONASIS_BRAND: {
    readonly version: 2;
    readonly font: {
        readonly family: "Poppins";
        readonly weights: {
            readonly regular: "400";
            readonly medium: "500";
            readonly semibold: "600";
        };
        readonly native: {
            readonly regular: "OnasisPoppins400";
            readonly medium: "OnasisPoppins500";
            readonly semibold: "OnasisPoppins600";
        };
    };
    readonly colors: {
        readonly navy: "#172554";
        readonly blue: "#3b82f6";
        readonly action: "#2563eb";
        readonly actionHover: "#1d4ed8";
        readonly canvas: "#ffffff";
        readonly onDark: "#ffffff";
        readonly onDarkSecondary: "rgba(255, 255, 255, 0.82)";
        readonly onDarkTertiary: "rgba(255, 255, 255, 0.68)";
        readonly darkLine: "rgba(255, 255, 255, 0.12)";
        readonly darkSurface: "rgba(255, 255, 255, 0.05)";
        readonly textSecondary: "rgba(23, 37, 84, 0.78)";
        readonly textTertiary: "rgba(23, 37, 84, 0.72)";
        readonly line: "rgba(23, 37, 84, 0.12)";
        readonly secondaryBorder: "rgba(23, 37, 84, 0.24)";
        readonly pressedSurface: "rgba(23, 37, 84, 0.06)";
    };
    readonly space: {
        readonly xs: 4;
        readonly sm: 8;
        readonly md: 12;
        readonly lg: 16;
        readonly xl: 24;
        readonly xxl: 32;
        readonly section: 64;
    };
    readonly radius: {
        readonly sm: 8;
        readonly md: 12;
        readonly lg: 16;
        readonly pill: 999;
    };
    readonly layout: {
        readonly gutter: 24;
        readonly gutterWide: 32;
        readonly pageRem: 72;
        readonly measureRem: 38;
        readonly narrowRem: 40;
        readonly mediaCard: 220;
    };
    readonly control: {
        readonly minHeight: 52;
        readonly paddingX: 24;
        readonly paddingY: 16;
        readonly gap: 8;
        readonly disabledOpacity: 0.5;
    };
    readonly card: {
        readonly radius: 16;
        readonly padding: 24;
        readonly gap: 24;
    };
    readonly typography: {
        readonly hero: {
            readonly size: 44;
            readonly weight: "600";
            readonly lineHeight: 1.18;
            readonly trackingEm: -0.025;
        };
        readonly title: {
            readonly size: 28;
            readonly weight: "600";
            readonly lineHeight: 1.2;
            readonly trackingEm: -0.015;
        };
        readonly heading: {
            readonly size: 18;
            readonly weight: "600";
            readonly lineHeight: 1.35;
            readonly trackingEm: -0.01;
        };
        readonly lead: {
            readonly size: 17;
            readonly weight: "400";
            readonly lineHeight: 1.55;
            readonly trackingEm: 0;
        };
        readonly body: {
            readonly size: 16;
            readonly weight: "400";
            readonly lineHeight: 1.6;
            readonly trackingEm: 0;
        };
        readonly label: {
            readonly size: 13;
            readonly weight: "500";
            readonly lineHeight: 1.35;
            readonly trackingEm: 0;
        };
        readonly aux: {
            readonly size: 14;
            readonly weight: "400";
            readonly lineHeight: 1.5;
            readonly trackingEm: 0.005;
        };
        readonly button: {
            readonly size: 16;
            readonly weight: "500";
            readonly lineHeight: 1.2;
            readonly trackingEm: 0.01;
        };
    };
};
export type OnasisTypographyRole = keyof typeof ONASIS_BRAND.typography;
