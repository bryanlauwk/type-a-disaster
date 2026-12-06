# Trim the codebase without changing the game

## Honest scope
The app is about 23,000 lines. A scan found that every island, simulation and renderer file is in use — nothing there is dead. The only truly unused code is a stock library of 35 interface building blocks (about 3,800 lines, ~16%) that the game never shows. Removing a literal half would mean deleting live features (animals, eruption, tsunami, settlement, etc.), which would break things — so this plan removes only what is provably unused, plus duplication cleanup.

## Steps
1. Delete the 35 unused interface components: accordion, alert, aspect-ratio, avatar, badge, breadcrumb, calendar, card, carousel, chart, checkbox, collapsible, command, context-menu, drawer, dropdown-menu, form, hover-card, input-otp, menubar, navigation-menu, pagination, popover, progress, radio-group, resizable, scroll-area, select, sidebar, slider, switch, table, tabs, textarea, toggle-group.
2. Re-scan: delete any remaining components that become orphaned (e.g. sheet, skeleton, toggle, tooltip, separator if only the deleted ones used them), and the use-mobile hook if only sidebar used it.
3. Remove the npm packages only those files needed (Radix pieces, embla-carousel, recharts, cmdk, vaul, react-day-picker, input-otp, react-resizable-panels, react-hook-form/zod resolver if unused elsewhere).
4. Light duplication pass on the biggest live files (Dinos, Eruption, Settlement, Waters, Tsunami): fold copy-pasted blocks into shared helpers only where behavior is clearly identical. No gameplay, visuals or saved-data changes.

## Verification
- Typecheck and build stay green.
- All island, challenge and animal-motion tests (28) still pass.
- Load the island and confirm it renders with no console errors.

Expected result: roughly 4,000–5,000 fewer lines and a lighter install, with the game identical.
