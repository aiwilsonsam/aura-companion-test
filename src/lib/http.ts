export type ApiOk<T> = {
  success: true
  data: T
  timestamp: string
}

export type ApiErr = {
  success: false
  error: { code: string; message: string }
  timestamp: string
}

export type ApiResponse<T> = ApiOk<T> | ApiErr

export async function fetchJson<T>(
  input: RequestInfo | URL,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(input, init)
  const text = await res.text()
  let json: any
  try {
    json = text ? JSON.parse(text) : null
  } catch {
    // 非 JSON（例如 Next 404 HTML）
    throw new Error(`Non-JSON response (${res.status}): ${text.slice(0, 200)}`)
  }

  if (!res.ok) {
    const msg =
      json?.error?.message ||
      json?.message ||
      `HTTP ${res.status}`
    throw new Error(msg)
  }

  return json as T
}

