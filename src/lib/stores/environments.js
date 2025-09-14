import { writable } from "svelte/store"

// Mock environments data
const initialEnvironments = [
  {
    id: "1",
    name: "Development",
    variables: [
      { key: "baseUrl", value: "https://api-dev.example.com", enabled: true },
      { key: "apiKey", value: "dev_api_key_123", enabled: true },
      { key: "timeout", value: "5000", enabled: true },
    ],
  },
  {
    id: "2",
    name: "Staging",
    variables: [
      { key: "baseUrl", value: "https://api-staging.example.com", enabled: true },
      { key: "apiKey", value: "staging_api_key_456", enabled: true },
      { key: "timeout", value: "3000", enabled: true },
    ],
  },
  {
    id: "3",
    name: "Production",
    variables: [
      { key: "baseUrl", value: "https://api.example.com", enabled: true },
      { key: "apiKey", value: "prod_api_key_789", enabled: true },
      { key: "timeout", value: "10000", enabled: true },
    ],
  },
]

export const environments = writable(initialEnvironments)
export const activeEnvironment = writable("1") // Default to Development

export function addEnvironment(environment) {
  environments.update((envs) => [
    ...envs,
    {
      ...environment,
      id: Date.now().toString(),
      variables: environment.variables || [],
    },
  ])
}

export function updateEnvironment(id, updates) {
  environments.update((envs) => envs.map((env) => (env.id === id ? { ...env, ...updates } : env)))
}

export function deleteEnvironment(id) {
  environments.update((envs) => envs.filter((env) => env.id !== id))
  // If deleted environment was active, switch to first available
  activeEnvironment.update((activeId) => {
    if (activeId === id) {
      const remaining = envs.filter((env) => env.id !== id)
      return remaining.length > 0 ? remaining[0].id : null
    }
    return activeId
  })
}

export function addVariable(environmentId, variable) {
  environments.update((envs) =>
    envs.map((env) => (env.id === environmentId ? { ...env, variables: [...env.variables, variable] } : env)),
  )
}

export function updateVariable(environmentId, variableIndex, updates) {
  environments.update((envs) =>
    envs.map((env) =>
      env.id === environmentId
        ? {
            ...env,
            variables: env.variables.map((variable, index) =>
              index === variableIndex ? { ...variable, ...updates } : variable,
            ),
          }
        : env,
    ),
  )
}

export function deleteVariable(environmentId, variableIndex) {
  environments.update((envs) =>
    envs.map((env) =>
      env.id === environmentId
        ? { ...env, variables: env.variables.filter((_, index) => index !== variableIndex) }
        : env,
    ),
  )
}

// Helper function to resolve variables in text
export function resolveVariables(text, environmentVariables) {
  if (!text || !environmentVariables) return text

  let resolved = text
  environmentVariables.forEach((variable) => {
    if (variable.enabled) {
      const regex = new RegExp(`{{${variable.key}}}`, "g")
      resolved = resolved.replace(regex, variable.value)
    }
  })

  return resolved
}
