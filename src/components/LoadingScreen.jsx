export function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="loading-mark">
        <img src="/assets/logo.jpg" alt="" />
        <span>TATAROĞLU YAPI</span>
      </div>
      <div className="loading-bar">
        <span />
      </div>
      <p className="loading-text">İçerikler yükleniyor…</p>
    </div>
  )
}

export function PageLoading() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-24 lg:px-10" aria-busy="true">
      <div className="skeleton h-3 w-40" />
      <div className="skeleton mt-8 h-16 w-full max-w-3xl" />
      <div className="skeleton mt-3 h-16 w-2/3" />
      <div className="skeleton mt-10 h-4 w-full max-w-xl" />
      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="skeleton h-64" />
        ))}
      </div>
    </div>
  )
}
