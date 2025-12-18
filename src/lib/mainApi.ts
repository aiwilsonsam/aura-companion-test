import { getStoredAuth } from '@/lib/authStorage'
import { getSettings } from '@/lib/settingsStorage'
import { ApiResponse, fetchJson } from '@/lib/http'

export type AuthUser = {
  id: string
  email?: string
  phone?: string
  name: string
  avatar?: string
}

export type AuthResponseData = {
  user: AuthUser
  token: string
  refreshToken: string
}

export async function mainApiRegister(input: {
  name: string
  email?: string
  phone?: string
  password: string
}) {
  const { mainApiBaseUrl } = getSettings()
  const url = `${mainApiBaseUrl}/api/auth/register`
  return await fetchJson<ApiResponse<AuthResponseData>>(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(input),
  })
}

export async function mainApiLogin(input: {
  email?: string
  phone?: string
  password: string
}) {
  const { mainApiBaseUrl } = getSettings()
  const url = `${mainApiBaseUrl}/api/auth/login`
  return await fetchJson<ApiResponse<AuthResponseData>>(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(input),
  })
}

export async function mainApiUploadOnboardingPhoto(input: {
  file: File
  photoType: 'face' | 'body'
  height?: number
}) {
  const { mainApiBaseUrl } = getSettings()
  const auth = getStoredAuth()
  if (!auth?.token) throw new Error('未登录：请先获取 token')

  const form = new FormData()
  form.append('file', input.file)
  form.append('photoType', input.photoType)
  if (typeof input.height === 'number') form.append('height', String(input.height))

  const url = `${mainApiBaseUrl}/api/onboarding/photos`
  return await fetchJson<any>(url, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${auth.token}`,
    },
    body: form,
  })
}

