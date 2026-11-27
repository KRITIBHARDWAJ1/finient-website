/**
 * Launch guard (TD-23). Before launch, pending client values render as
 * visible, identifiable markers on dev and preview builds. At launch
 * (SITE_LAUNCH=true on the production deployment, set in T14), a build that
 * would publish any pending value fails, naming the pending-data.md item, so
 * unfinished placeholders never reach the public site and nothing is invented
 * to fill them.
 */

export function isLaunchBuild(flag: string | undefined = process.env.SITE_LAUNCH): boolean {
  return flag === "true";
}

/** Throws during a launch build if a pending value would be rendered. */
export function assertNotPendingAtLaunch(id: string, launched: boolean = isLaunchBuild()): void {
  if (launched) {
    throw new Error(
      `Pending client value ${id} would appear on the public site. Supply it (docs/pending-data.md ${id}) or remove it before launch.`,
    );
  }
}
