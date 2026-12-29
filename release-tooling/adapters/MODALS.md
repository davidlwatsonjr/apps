# Portfolio dialog contract

For dismissible dialogs:

- Provide five paths: intentional backdrop click/tap, a labeled top-right X, a right-aligned contextual primary action (Close, Done, Save or equivalent), Escape, and browser/device Back (same-document history; no URL change to open or dismiss).
- Use the existing app theme; keep a compact header, 44 CSS-pixel X and primary controls, visible keyboard focus, a scrollable content area and reachable actions at short viewport heights. Use a real button with a decorative X icon, not a text glyph as the accessible label.
- Prefer native modal dialog semantics or the app's accessible dialog primitive. Keep underlying controls inert, trap focus, lock background scrolling, and restore focus to the invoking control (or the next logical control if it disappears). Only the topmost dialog handles dismissal. Back uses the same cancellation contract as Escape, never the primary action. When no dialog is open, Back resumes normal navigation.
- Backdrop presses must start and end outside the dialog. Clicking padding, content, a scroll area or dragging off the panel must not dismiss it.
- Close/X/Escape/backdrop/Back are cancellation paths, never implicit Save, Delete, Replace or Confirm. For edited drafts, preserve the draft or explicitly confirm discard. For a required choice or an operation that cannot be interrupted, consistently disable/block cancellation and explain the state; don't present controls that silently do nothing. Confirm destructive actions explicitly; initial focus should favor the safe choice. A cancelled confirmation does not run its action.
- Replace blocking browser prompts, confirmations and alerts with app-styled accessible dialogs or nonmodal status/error feedback when acknowledgement is unnecessary. Preserve platform-controlled permission/authentication prompts and intentional full-screen overlays (such as an idle screensaver) where these rules do not apply.
- Keep each app's validated data, account and offline contracts. Reuse existing primitives; don't introduce a runtime dependency on another site.

Verify each dialog's five paths, inside clicks versus backdrop, dragging across the boundary, focus return, multiple/nested dialogs, keyboard navigation, lock/release of scrolling, short and narrow viewports, light/dark, and touch. In destructive workflows test both cancellation and explicit confirmation, including in-flight and account-change races.

Release history uses the reference Vite and CRA adapters. Keep the independently deployed copies aligned without replacing app-specific accessibility, update safety or theme adaptations.

## Back navigation implementation

- Vendor the versioned `modal-history.js` reference alongside the local implementation; do not depend on another deployed site. Native modals opt in via `showBackDialog`; custom/React and MUI modals register at committed open/close boundaries via `registerModalBack` or `useModalBack`.
- Maintain one temporary, same-URL history guard for the active dialog stack. On Back, dismiss only the topmost dialog; if blocked by a busy operation or confirmation remains necessary, re-arm without committing or traversing the route. Normal close consumes the guard; Forward must not reopen retired dialogs. Never intercept real route traversal.
- Preserve legitimate filter/deep-link replacements while a dialog is visible using `replaceModalRoute`. No modal-specific path, query or fragment. Do not register the idle screensaver, transient menus, browser prompts or permission overlays.
- Browser history is inherently asynchronous and opening a guard branches any forward history, like ordinary pushState. Validate desktop Back/Forward, rapid close/reopen, nested/dirty/busy flows and actual Android browser/installed PWA Back separately before acceptance.
