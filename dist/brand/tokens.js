"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ONASIS_BRAND = void 0;
/**
 * Onasis visual contract V2. Platform-neutral values only. Sole editable visual token authority. Yellow is not a brand color; functional status colors are separate.
 * CSS is generated; React Native adapts the same roles to loaded font faces.
 * This module must not import React, React Native or browser APIs.
 */
exports.ONASIS_BRAND = {
    version: 2,
    font: {
        family: "Poppins",
        weights: { regular: "400", medium: "500", semibold: "600" },
        native: { regular: "OnasisPoppins400", medium: "OnasisPoppins500", semibold: "OnasisPoppins600" },
    },
    colors: {
        navy: "#172554",
        blue: "#3b82f6",
        action: "#2563eb",
        actionHover: "#1d4ed8",
        canvas: "#ffffff",
        onDark: "#ffffff",
        onDarkSecondary: "rgba(255, 255, 255, 0.82)",
        onDarkTertiary: "rgba(255, 255, 255, 0.68)",
        darkLine: "rgba(255, 255, 255, 0.12)",
        darkSurface: "rgba(255, 255, 255, 0.05)",
        textSecondary: "rgba(23, 37, 84, 0.78)",
        textTertiary: "rgba(23, 37, 84, 0.72)",
        line: "rgba(23, 37, 84, 0.12)",
        secondaryBorder: "rgba(23, 37, 84, 0.24)",
        pressedSurface: "rgba(23, 37, 84, 0.06)",
    },
    space: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, section: 64 },
    radius: { sm: 8, md: 12, lg: 16, pill: 999 },
    layout: { gutter: 24, gutterWide: 32, pageRem: 72, measureRem: 38, narrowRem: 40, mediaCard: 220 },
    control: { minHeight: 52, paddingX: 24, paddingY: 16, gap: 8, disabledOpacity: 0.5 },
    card: { radius: 16, padding: 24, gap: 24 },
    typography: {
        hero: { size: 44, weight: "600", lineHeight: 1.18, trackingEm: -0.025 },
        title: { size: 28, weight: "600", lineHeight: 1.2, trackingEm: -0.015 },
        heading: { size: 18, weight: "600", lineHeight: 1.35, trackingEm: -0.01 },
        lead: { size: 17, weight: "400", lineHeight: 1.55, trackingEm: 0 },
        body: { size: 16, weight: "400", lineHeight: 1.6, trackingEm: 0 },
        label: { size: 13, weight: "500", lineHeight: 1.35, trackingEm: 0 },
        aux: { size: 14, weight: "400", lineHeight: 1.5, trackingEm: 0.005 },
        button: { size: 16, weight: "500", lineHeight: 1.2, trackingEm: 0.01 },
    },
};
