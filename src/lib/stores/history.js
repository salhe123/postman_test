import { writable } from "svelte/store"

// Mock history data
const initialHistory = [
  {
    id: "1",
    method: "GET",
    url: "https://api.example.com/users",
    status: 200,
    responseTime: 245,
    timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
    headers: [{ key: "Authorization", value: "Bearer token123", enabled: true }],
    params: [],
    body: "",
    bodyType: "none",
  },
  {
    id: "2",
    method: "POST",
    url: "https://api.example.com/users",
    status: 201,
    responseTime: 312,
    timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
    headers: [
      { key: "Content-Type", value: "application/json", enabled: true },
      { key: "Authorization", value: "Bearer token123", enabled: true },
    ],
    params: [],
    body: '{\n  "name": "John Doe",\n  "email": "john@example.com"\n}',
    bodyType: "json",
  },
  {
    id: "3",
    method: "GET",
    url: "https://api.example.com/auth/profile",
    status: 401,
    responseTime: 89,
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    headers: [{ key: "Authorization", value: "Bearer invalid_token", enabled: true }],
    params: [],
    body: "",
    bodyType: "none",
  },
  {
    id: "4",
    method: "PUT",
    url: "https://api.example.com/users/123",
    status: 200,
    responseTime: 156,
    timestamp: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
    headers: [
      { key: "Content-Type", value: "application/json", enabled: true },
      { key: "Authorization", value: "Bearer token123", enabled: true },
    ],
    params: [],
    body: '{\n  "name": "John Smith",\n  "email": "john.smith@example.com"\n}',
    bodyType: "json",
  },
  {
    id: "5",
    method: "DELETE",
    url: "https://api.example.com/users/456",
    status: 404,
    responseTime: 67,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    headers: [{ key: "Authorization", value: "Bearer token123", enabled: true }],
    params: [],
    body: "",
    bodyType: "none",
  },
]

export const history = writable(initialHistory)

export function addToHistory(request, response) {
  const historyItem = {
    id: Date.now().toString(),
    method: request.method,
    url: request.url,
    status: response.status,
    responseTime: response.responseTime,
    timestamp: new Date(),
    headers: request.headers,
    params: request.params || [],
    body: request.body || "",
    bodyType: request.bodyType || "none",
  }

  history.update((items) => [historyItem, ...items])
}

export function clearHistory() {
  history.set([])
}

export function deleteHistoryItem(id) {
  history.update((items) => items.filter((item) => item.id !== id))
}

export function getHistoryItemAsRequest(historyItem) {
  return {
    id: historyItem.id,
    name: `${historyItem.method} ${historyItem.url}`,
    method: historyItem.method,
    url: historyItem.url,
    headers: historyItem.headers,
    params: historyItem.params,
    body: historyItem.body,
    bodyType: historyItem.bodyType,
  }
}
