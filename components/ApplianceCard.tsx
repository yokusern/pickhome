"use client";
import { Appliance, CATEGORY_ICON, CATEGORY_LABEL } from "@/lib/types";

interface Props {
  appliance: Appliance;
  rank?: number;
}

function priceLabel(p: number): string {
  return p >= 10000
    ? `${Math.floor(p / 10000)}万円台〜`
    : `${Math.floor(p / 1000)}千円台〜`;
}

export default function ApplianceCard({ appliance: a, rank }: Props) {

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
      {/* カテゴリヘッダー */}
      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border-b border-gray-100 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">{CATEGORY_ICON[a.category]}</span>
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-wide">{CATEGORY_LABEL[a.category]}</span>
        </div>
        <div className="flex gap-1">
          {rank === 1 && <span className="text-[10px] bg-yellow-400 text-gray-900 font-bold px-2 py-0.5 rounded-full">🥇 1位</span>}
          {a.badge && (
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              a.badge === "最安" ? "bg-gray-700 text-white" :
              a.badge === "人気No.1" || a.badge === "定番" ? "bg-blue-500 text-white" :
              "bg-orange-500 text-white"
            }`}>{a.badge}</span>
          )}
        </div>
      </div>

      <div className="p-4">
        <div className="mb-2">
          <p className="font-bold text-gray-900 text-sm leading-snug">{a.name}</p>
          {a.highlight && <p className="text-xs text-emerald-600 mt-0.5">{a.highlight}</p>}
        </div>

        <div className="mb-2">
          <p className="text-xs text-gray-500 font-medium">参考価格</p>
          <p className="text-xl font-bold text-gray-900">
            {priceLabel(a.price)}
          </p>
        </div>

        <p className="text-xs text-gray-500 mb-3 leading-relaxed">{a.spec}</p>

        {/* スコアバー */}
        <div className="space-y-1 mb-3">
          {[
            { label: "コスパ", val: a.score.value },
            { label: "省スペース", val: a.score.compact },
            { label: "時短", val: a.score.timeSave },
          ].map(({ label, val }) => (
            <div key={label} className="flex items-center gap-2 text-[10px]">
              <span className="w-12 text-gray-400 shrink-0">{label}</span>
              <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                <div
                  className="bg-emerald-400 h-1.5 rounded-full"
                  style={{ width: `${val}%` }}
                />
              </div>
              <span className="w-6 text-gray-500 text-right">{val}</span>
            </div>
          ))}
        </div>

        <ul className="space-y-0.5 mb-3">
          {a.pros.slice(0, 2).map((p, i) => (
            <li key={i} className="text-xs text-gray-600 flex gap-1">
              <span className="text-emerald-500 shrink-0">✓</span>{p}
            </li>
          ))}
        </ul>

        <a
          href={a.amazonUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="block w-full text-center text-xs py-2 px-3 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold rounded-lg transition-colors"
        >
          Amazonで探す →
        </a>
      </div>
    </div>
  );
}
