declare let account: {hasCompletedIdentityVerification: boolean}
declare let user: {canAccessRestrictedContentWithElevatedPermissions: boolean}
declare let workspace: {isEnabled: boolean; isPublic: boolean}
declare let config: {
  highAvailability: {replicationSettings: {maximumWriteBatchSize: number}}
}
declare let userPublicationPolicy: string | undefined
declare let workspacePublicationPolicy: string | undefined
declare let documentPublicationPolicy: string | undefined
declare let defaultPublicationPolicy: string

if (
  Number.isFinite(config.highAvailability.replicationSettings.maximumWriteBatchSize)
) {
  console.log("Batch size is configured")
}

export let canPublish =
  account.hasCompletedIdentityVerification &&
  user.canAccessRestrictedContentWithElevatedPermissions
export let isPublic = workspace.isEnabled && workspace.isPublic
export let policy =
  userPublicationPolicy ??
  workspacePublicationPolicy ??
  documentPublicationPolicy ??
  defaultPublicationPolicy
