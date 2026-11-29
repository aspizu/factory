declare let accountIsActive: boolean

export let status = accountIsActive ? "active" : "inactive"
export let message = accountIsActive
  ? "Your account is active and ready to use."
  : "Activate your account to continue using this service."
