declare let account: {hasCompletedIdentityVerification: boolean; isActive: boolean}
declare let user: {canAccessRestrictedContentWithElevatedPermissions: boolean}
declare let workspace: {isEnabled: boolean; isPublic: boolean}
declare let document: {isPublished: boolean; isShared: boolean}

export let canRead =
  account.isActive &&
  account.hasCompletedIdentityVerification &&
  user.canAccessRestrictedContentWithElevatedPermissions
export let isVisible =
  workspace.isPublic ||
  document.isPublished ||
  document.isShared ||
  user.canAccessRestrictedContentWithElevatedPermissions

export function canEdit() {
  return (
    account.isActive &&
    account.hasCompletedIdentityVerification &&
    user.canAccessRestrictedContentWithElevatedPermissions &&
    workspace.isEnabled &&
    (document.isPublished || document.isShared)
  )
}

export let canShare =
  account.isActive &&
  account.hasCompletedIdentityVerification &&
  user.canAccessRestrictedContentWithElevatedPermissions &&
  workspace.isEnabled &&
  !workspace.isPublic &&
  document.isShared
