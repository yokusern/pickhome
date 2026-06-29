import DiagnosisWizard from "@/components/DiagnosisWizard";
import appliancesData from "@/data/appliances.json";
import { Appliance } from "@/lib/types";

const appliances = appliancesData as Appliance[];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">🏠</span>
            <span className="font-bold text-gray-900 text-lg">PickHome</span>
            <span className="text-xs text-gray-400 ml-1 hidden sm:inline">家電セット診断</span>
          </div>
          <a href="#shindan" className="ph-header-btn">
            診断スタート →
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="ph-hero">
        <div className="ph-hero-inner">
          <p className="ph-eyebrow">一人暮らし · 家電セット診断</p>
          <h1 className="ph-h1">
            5問に答えるだけで<br />
            <span className="ph-accent">最適な家電セット</span>が決まる
          </h1>
          <p className="ph-sub">
            間取り・自炊頻度・予算から、冷蔵庫・洗濯機・電子レンジなど
            8カテゴリの最適品を自動提案。合計金額もその場でわかる。
          </p>
          <div className="ph-pills">
            <span className="ph-pill">✅ 無料・登録不要</span>
            <span className="ph-pill">🛒 Amazon直リンク</span>
            <span className="ph-pill">📦 24製品から厳選</span>
          </div>
        </div>
      </section>

      {/* Diagnosis Section */}
      <section id="shindan" className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
          🏠 家電セット診断
        </h2>
        <DiagnosisWizard appliances={appliances} />
      </section>

      {/* Features */}
      <section className="ph-section-tint py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl font-bold text-center text-gray-800 mb-8">PickHome の特徴</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: "⚡", title: "5問60秒", desc: "間取り・自炊・予算・優先度・洗濯頻度を聞くだけ" },
              { icon: "📊", title: "8カテゴリ同時提案", desc: "冷蔵庫からシーリングライトまで一括で比較" },
              { icon: "💴", title: "合計金額わかる", desc: "セット全体でいくらかかるか即算出" },
            ].map(f => (
              <div key={f.title} className="bg-white rounded-xl p-5 shadow-sm">
                <p className="text-2xl mb-2">{f.icon}</p>
                <p className="font-bold text-gray-800 mb-1">{f.title}</p>
                <p className="text-sm text-gray-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 px-4 max-w-3xl mx-auto">
        <h2 className="text-xl font-bold text-center text-gray-800 mb-6">対象カテゴリ（8種）</h2>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
          {[
            { icon: "🧊", label: "冷蔵庫" },
            { icon: "🫧", label: "洗濯機" },
            { icon: "📡", label: "電子レンジ" },
            { icon: "🍚", label: "炊飯器" },
            { icon: "🌀", label: "掃除機" },
            { icon: "💨", label: "ドライヤー" },
            { icon: "☕", label: "電気ケトル" },
            { icon: "💡", label: "照明" },
          ].map(c => (
            <div key={c.label} className="text-center">
              <div className="text-2xl mb-1">{c.icon}</div>
              <p className="text-xs text-gray-600">{c.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-6 px-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-sm text-gray-400">© 2026 PickHome</p>
          <p className="text-xs text-gray-400 text-center">
            Amazonのアソシエイトとして、PickHomeは適格販売により収入を得ています。掲載価格は参考価格です。
          </p>
          <a href="https://pickpc.vercel.app" className="ph-footer-link">
            PC版：PickPC →
          </a>
        </div>
      </footer>
    </div>
  );
}
