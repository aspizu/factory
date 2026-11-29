declare let includeDetails: boolean

export let details = includeDetails
  ? {
      title: "Account details",
    }
  : null

export let message = includeDetails
  ? `Account details
are available.`
  : "Summary only"
