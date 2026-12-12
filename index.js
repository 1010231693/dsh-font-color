/**
 * Host half of the font-color bundle.
 *
 * The bundle is intentionally Host-light: the browser half owns the settings
 * panel, applies the colors through the theme service, and persists them in
 * browser-local storage. Keeping the Host free of `@deepseek-ai/*` imports
 * avoids module-resolution problems for locally installed bundles (their real
 * path sits outside the dsh installation's node_modules chain).
 */

/** No-op host activation; the client module does all the work. */
export function apply() {}