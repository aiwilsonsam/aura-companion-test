export default function Home() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <h1 className="text-2xl font-semibold tracking-tight">
          Aura Companion Web（内部测试台）
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          用于测试登录/注册、上传人脸/全身照、对接主服务 Onboarding 与 CV 分析链路。
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <a
          href="/login"
          className="rounded-2xl border border-zinc-200 bg-white p-6 hover:bg-zinc-50"
        >
          <div className="text-sm text-zinc-500">Step 1</div>
          <div className="mt-1 font-medium">登录 / 注册（获取 token）</div>
          <div className="mt-2 text-sm text-zinc-600">
            测试人员无需手动复制 token。
          </div>
        </a>
        <a
          href="/upload"
          className="rounded-2xl border border-zinc-200 bg-white p-6 hover:bg-zinc-50"
        >
          <div className="text-sm text-zinc-500">Step 2</div>
          <div className="mt-1 font-medium">上传 & 分析（face/body）</div>
          <div className="mt-2 text-sm text-zinc-600">
            走主服务 /api/onboarding/photos，展示 signedUrl 与分析结果。
          </div>
        </a>
      </div>
    </div>
  )
}
