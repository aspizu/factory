declare let tasks: {
  hasCompletedEveryRequiredQualityCheck: boolean
  hasBeenApprovedForAutomaticPublication: boolean
  isArchived: boolean
}[]
declare let account: {hasCompletedIdentityVerification: boolean; isActive: boolean}
declare let user: {canAccessRestrictedContentWithElevatedPermissions: boolean}

export function run() {
  if (
    !account.isActive ||
    !account.hasCompletedIdentityVerification ||
    !user.canAccessRestrictedContentWithElevatedPermissions
  ) {
    return
  }

  for (let task of tasks) {
    if (
      task.hasCompletedEveryRequiredQualityCheck &&
      task.hasBeenApprovedForAutomaticPublication &&
      !task.isArchived
    )
      continue

    if (
      !task.hasCompletedEveryRequiredQualityCheck &&
      !task.hasBeenApprovedForAutomaticPublication &&
      task.isArchived
    ) {
      console.log(task)
      continue
    }
  }
}
