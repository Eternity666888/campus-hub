export default function Home() {
  const categories = [
    ["📦", "二手交易", "闲置转让 / 数码 / 生活用品"],
    ["📚", "教材资料", "课本 / 考研 / 四六级"],
    ["🏠", "租房转租", "房源 / 室友 / 短租"],
    ["👥", "找搭子", "学习 / 健身 / 拼车 / 饭搭子"],
  ];

  const posts = [
    ["二手交易", "iPad、教材、自行车等闲置信息投稿"],
    ["资料共享", "课程资料、考试资料、考研资料分享"],
    ["租房转租", "校区周边租房、转租、找室友信息"],
  ];

  return (
    <main className="min-h-screen bg-[#f4f7f3] text-gray-900">
      <div className="mx-auto min-h-screen max-w-md bg-white shadow-xl">
        <header className="sticky top-0 z-10 border-b bg-white/90 px-5 py-4 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-black text-green-800">SYSU Hub</h1>
              <p className="text-xs text-gray-500">中山大学校园信息交流平台</p>
            </div>
            <a
              href="#wechat"
              className="rounded-full bg-green-800 px-4 py-2 text-sm font-bold text-white"
            >
              加微信
            </a>
          </div>
        </header>

        <section className="px-5 py-8">
          <div className="rounded-3xl bg-gradient-to-br from-green-800 to-green-600 p-6 text-white">
            <p className="text-sm opacity-90">二手｜教材｜租房｜搭子｜活动</p>
            <h2 className="mt-3 text-3xl font-black leading-tight">
              连接中大校园，
              <br />
              分享校园生活。
            </h2>
            <p className="mt-4 text-sm opacity-90">
              想投稿、出物、找人、发活动，先添加万能墙微信。
            </p>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-3 px-5">
          {categories.map(([icon, title, desc]) => (
            <div key={title} className="rounded-2xl bg-[#f7faf6] p-4">
              <div className="text-3xl">{icon}</div>
              <h3 className="mt-3 font-bold">{title}</h3>
              <p className="mt-1 text-xs text-gray-500">{desc}</p>
            </div>
          ))}
        </section>

        <section id="wechat" className="px-5 py-8">
          <div className="rounded-3xl border bg-white p-5 text-center shadow-sm">
            <h2 className="text-xl font-black">添加 SYSU 万能墙</h2>
            <p className="mt-2 text-sm text-gray-500">
              投稿、合作、反馈请扫码添加
            </p>

            <img
              src="/wechat-qr.png"
              alt="SYSU万能墙微信二维码"
              className="mx-auto mt-5 w-64 rounded-2xl border"
            />

            <p className="mt-4 text-lg font-black text-green-800">
              微信：zzl____789
            </p>
            <p className="mt-2 text-xs text-gray-500">
              目前仅接受中山大学相关校园信息
            </p>
          </div>
        </section>

        <section className="px-5 pb-24">
          <h2 className="mb-4 text-xl font-black">最新投稿入口</h2>

          <div className="space-y-3">
            {posts.map(([tag, title]) => (
              <div key={title} className="rounded-2xl border bg-white p-4">
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                  {tag}
                </span>
                <h3 className="mt-3 font-bold">{title}</h3>
                <a
                  href="#wechat"
                  className="mt-3 inline-block text-sm font-bold text-green-800"
                >
                  我要投稿 →
                </a>
              </div>
            ))}
          </div>
        </section>

        <nav className="fixed bottom-0 left-1/2 z-20 grid w-full max-w-md -translate-x-1/2 grid-cols-4 border-t bg-white py-2 text-center text-xs">
          <a className="text-green-800">🏠<br />首页</a>
          <a href="#wechat">➕<br />投稿</a>
          <a href="#wechat">💬<br />万能墙</a>
          <a href="#wechat">👤<br />联系</a>
        </nav>
      </div>
    </main>
  );
}