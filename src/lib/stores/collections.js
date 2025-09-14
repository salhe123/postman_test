import { writable } from "svelte/store"

// Mock collections data
const initialCollections = [
  {
    id: "1",
    name: "User API",
    description: "User management endpoints",
    requests: [
      {
        id: "1-1",
        name: "Get Users",
        method: "GET",
        url: "https://api.example.com/users",
        headers: [],
        params: [],
        body: "",
        bodyType: "none",
      },
      {
        id: "1-2",
        name: "Create User",
        method: "POST",
        url: "https://api.example.com/users",
        headers: [{ key: "Content-Type", value: "application/json", enabled: true }],
        params: [],
        body: '{\n  "name": "John Doe",\n  "email": "john@example.com"\n}',
        bodyType: "json",
      },
    ],
  },
  {
    id: "2",
    name: "Auth API",
    description: "Authentication endpoints",
    requests: [
      {
        id: "2-1",
        name: "Login",
        method: "POST",
        url: "https://api.example.com/auth/login",
        headers: [{ key: "Content-Type", value: "application/json", enabled: true }],
        params: [],
        body: '{\n  "email": "user@example.com",\n  "password": "password123"\n}',
        bodyType: "json",
      },
    ],
  },
]

export const collections = writable(initialCollections)

export function addCollection(collection) {
  collections.update((cols) => [...cols, { ...collection, id: Date.now().toString() }])
}

export function updateCollection(id, updates) {
  collections.update((cols) => cols.map((col) => (col.id === id ? { ...col, ...updates } : col)))
}

export function deleteCollection(id) {
  collections.update((cols) => cols.filter((col) => col.id !== id))
}

export function addRequestToCollection(collectionId, request) {
  collections.update((cols) =>
    cols.map((col) =>
      col.id === collectionId
        ? { ...col, requests: [...col.requests, { ...request, id: Date.now().toString() }] }
        : col,
    ),
  )
}

export function updateRequest(collectionId, requestId, updates) {
  collections.update((cols) =>
    cols.map((col) =>
      col.id === collectionId
        ? {
            ...col,
            requests: col.requests.map((req) => (req.id === requestId ? { ...req, ...updates } : req)),
          }
        : col,
    ),
  )
}

export function deleteRequest(collectionId, requestId) {
  collections.update((cols) =>
    cols.map((col) =>
      col.id === collectionId ? { ...col, requests: col.requests.filter((req) => req.id !== requestId) } : col,
    ),
  )
}
