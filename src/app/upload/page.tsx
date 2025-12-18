'use client'

import { useMemo, useState } from 'react'
import { getStoredAuth } from '@/lib/authStorage'
import { mainApiUploadOnboardingPhoto } from '@/lib/mainApi'

type PhotoType = 'face' | 'body'

export default function UploadPage() {
  const [photoType, setPhotoType] = useState<PhotoType>('face')
  const [file, setFile] = useState<File | null>(null)
  const [height, setHeight] = useState<number>(165)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<any>(null)

  const previewUrl = useMemo(() => {
    if (!file) return null
    return URL.createObjectURL(file)
  }, [file])

  const tokenPresent = !!getStoredAuth()?.token

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-4">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <h1 className="text-xl font-semibold">上传 & 分析（Onboarding）</h1>
          <p className="mt-1 text-sm text-zinc-600">
            调用主服务 <span className="font-mono">/api/onboarding/photos</span> 上传，并展示
            signedUrl 与 CV 分析结果。
          </p>

          {!tokenPresent ? (
            <div className="mt-4 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
              未检测到 token：请先去「登录」页面获取。
            </div>
          ) : null}

          <div className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-medium">照片类型</label>
              <div className="mt-2 flex gap-2">
                <button
                  className={[
                    'rounded-md px-3 py-2 text-sm',
                    photoType === 'face'
                      ? 'bg-zinc-900 text-white'
                      : 'border border-zinc-200 bg-white hover:bg-zinc-50',
                  ].join(' ')}
                  onClick={() => setPhotoType('face')}
                >
                  人脸照（face）
                </button>
                <button
                  className={[
                    'rounded-md px-3 py-2 text-sm',
                    photoType === 'body'
                      ? 'bg-zinc-900 text-white'
                      : 'border border-zinc-200 bg-white hover:bg-zinc-50',
                  ].join(' ')}
                  onClick={() => setPhotoType('body')}
                >
                  全身照（body）
                </button>
              </div>
            </div>

            {photoType === 'body' ? (
              <div>
                <label className="text-sm font-medium">身高（cm，可选）</label>
                <input
                  className="mt-1 w-full rounded-md border border-zinc-200 px-3 py-2 text-sm"
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(parseFloat(e.target.value))}
                />
              </div>
            ) : null}

            <div>
              <label className="text-sm font-medium">选择图片</label>
              <input
                className="mt-1 block w-full text-sm"
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0] ?? null
                  setFile(f)
                  setResult(null)
                  setError(null)
                }}
              />
              <p className="mt-1 text-xs text-zinc-500">
                第一版仅做基础校验；“是否有人脸/全身”检测面板先占位，后续接 CV validate。
              </p>
            </div>

            {error ? (
              <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {error}
              </div>
            ) : null}

            <button
              className="w-full rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
              disabled={loading || !file}
              onClick={async () => {
                if (!file) return
                setLoading(true)
                setError(null)
                setResult(null)
                try {
                  const res = await mainApiUploadOnboardingPhoto({
                    file,
                    photoType,
                    height: photoType === 'body' ? height : undefined,
                  })
                  setResult(res)
                } catch (e) {
                  setError(e instanceof Error ? e.message : '请求失败')
                } finally {
                  setLoading(false)
                }
              }}
            >
              {loading ? '上传中…' : '上传并分析'}
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="font-medium">验证面板（占位）</h2>
          <p className="mt-1 text-sm text-zinc-600">
            当前策略：仅做前端基础校验（类型/大小等）+ 后端分析结果是否成功。后续会接入
            CV 的 validate 接口做强判定。
          </p>
          <div className="mt-4 grid gap-2 text-sm">
            <div className="flex items-center justify-between rounded-md border border-zinc-200 px-3 py-2">
              <span>文件类型</span>
              <span className="font-mono text-zinc-600">{file?.type ?? '-'}</span>
            </div>
            <div className="flex items-center justify-between rounded-md border border-zinc-200 px-3 py-2">
              <span>文件大小</span>
              <span className="font-mono text-zinc-600">
                {file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : '-'}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-md border border-zinc-200 px-3 py-2">
              <span>分析是否成功</span>
              <span
                className={[
                  'font-medium',
                  result?.success ? 'text-emerald-700' : result ? 'text-red-700' : 'text-zinc-500',
                ].join(' ')}
              >
                {result ? (result.success ? 'OK' : 'FAILED') : '-'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="font-medium">本地预览</h2>
          {previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              alt="preview"
              src={previewUrl}
              className="mt-4 max-h-[420px] w-full rounded-lg border border-zinc-200 object-contain"
            />
          ) : (
            <div className="mt-4 rounded-lg border border-dashed border-zinc-200 p-8 text-center text-sm text-zinc-500">
              请选择图片
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="font-medium">接口返回（Raw JSON）</h2>
          <pre className="mt-4 max-h-[520px] overflow-auto rounded-lg bg-zinc-950 p-4 text-xs text-zinc-100">
            {result ? JSON.stringify(result, null, 2) : '// 这里会显示后端返回'}
          </pre>
        </div>
      </div>
    </div>
  )
}

