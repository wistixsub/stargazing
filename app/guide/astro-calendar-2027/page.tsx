import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell, { Section } from "@/components/ArticleShell";

export const metadata: Metadata = {
  title: "天体イベントカレンダー2027｜流星群・惑星・満月の見どころ総まとめ",
  description:
    "2027年に日本から見える天文イベントの年間カレンダー。しぶんぎ座流星群（1月4日・好条件）、火星の衝（2月20日）、ペルセウス座流星群（8月13日・未明勝負）、ふたご座流星群（満月で外れ年）など、流星群の当たり外れと惑星・満月の見頃を日付つきでまとめました。",
  alternates: { canonical: "/guide/astro-calendar-2027" },
};

const tableWrap: React.CSSProperties = {
  background: "var(--surface)",
  border: "1px solid var(--card-border)",
  boxShadow: "0 8px 22px rgba(40,70,120,.06)",
};

type Ev = { date: string; name: string; note: string; stars: string; href?: string };

const EVENTS: Ev[] = [
  { date: "1/4 未明", name: "しぶんぎ座流星群 極大", note: "月明かりなしの好条件。15〜20個/時予想", stars: "★★★", href: "/guide/quadrantids-2027" },
  { date: "1/22", name: "2027年で地球に最も近い満月", note: "いわゆるスーパームーン。満月の出を狙うと大きく見える", stars: "★★" },
  { date: "2/11", name: "木星が衝", note: "一晩中見える。望遠鏡なら縞模様とガリレオ衛星", stars: "★★" },
  { date: "2/20", name: "火星が衝（地球最接近の時期）", note: "約2年2か月ぶりの観望シーズン。肉眼でも赤く明るい", stars: "★★★" },
  { date: "4/23 前後", name: "4月こと座流星群 極大", note: "満月直後の月が一晩中あり条件は悪い", stars: "★" },
  { date: "4〜9月", name: "天の川シーズン", note: "新月期の晩が狙い目。撮影の本番シーズン", stars: "★★★", href: "/guide/milkyway-season" },
  { date: "8/13 前後", name: "ペルセウス座流星群 極大", note: "極大は13日夕方の予想。月齢10前後の月が沈む未明（1時台以降）が勝負", stars: "★★" },
  { date: "10/18", name: "土星が衝", note: "一晩中見える。小さな望遠鏡でも環が分かる", stars: "★★" },
  { date: "12/14 前後", name: "ふたご座流星群 極大", note: "ほぼ満月と重なる外れ年。月を背にして明るい流星だけ狙う", stars: "★" },
];

export default function Page() {
  return (
    <ArticleShell
      slug="guide/astro-calendar-2027"
      title="天体イベントカレンダー2027｜1年分の見どころを先に押さえる"
      lead="結論から：2027年の主役は「1月4日のしぶんぎ座流星群」「2月20日の火星の衝」、そして毎年変わらない「新月期の天の川」です。日食・月食は日本から見えない年なので、流星群と惑星にヤマを張るのが正解。月明かりの条件（当たり外れ）まで含めて、1年分を日付つきでまとめました。観察日の最終確認には月齢カレンダーをどうぞ。"
      datePublished="2026-12-20"
      related={[
        { href: "/guide/quadrantids-2027", label: "しぶんぎ座流星群2027（1月4日未明・年明け最初の主役）" },
        { href: "/guide/milkyway-season", label: "天の川が見える時期と方角" },
        { href: "/tools/moon-calendar", label: "月齢カレンダー（観察日選びに）" },
        { href: "/guide/tonight-sky", label: "季節別・見える星座と天体（今夜は何が見える？）" },
        { href: "/guide/beginner", label: "星空撮影の始め方【初心者完全ガイド】" },
        { href: "/guide/telescope-beginner", label: "はじめての天体望遠鏡の選び方" },
      ]}
    >
      <Section heading="2027年・年間早見表">
        <div className="mt-2 overflow-x-auto rounded-[18px] px-4 py-3" style={tableWrap}>
          <table className="w-full text-sm" style={{ borderCollapse: "collapse" }}>
            <thead>
              <tr className="text-left text-xs" style={{ color: "var(--muted2)" }}>
                <th className="py-2 pr-3 whitespace-nowrap">日付</th>
                <th className="py-2 pr-3">イベント</th>
                <th className="py-2 pr-3">条件・メモ</th>
                <th className="py-2">注目度</th>
              </tr>
            </thead>
            <tbody>
              {EVENTS.map((ev) => (
                <tr key={ev.date + ev.name} className="border-t" style={{ borderColor: "var(--border)" }}>
                  <td className="py-2 pr-3 whitespace-nowrap font-bold" style={{ color: "var(--text)" }}>{ev.date}</td>
                  <td className="py-2 pr-3" style={{ color: "var(--text)" }}>
                    {ev.href ? (
                      <Link href={ev.href} className="underline" style={{ color: "var(--accent)" }}>{ev.name}</Link>
                    ) : ev.name}
                  </td>
                  <td className="py-2 pr-3">{ev.note}</td>
                  <td className="py-2 whitespace-nowrap" style={{ color: "var(--accent2)" }}>{ev.stars}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[11px]" style={{ color: "var(--muted2)" }}>
          日付は日本時間。流星群の極大時刻・出現数は国立天文台などの予想に基づく目安です。
        </p>
      </Section>

      <Section heading="三大流星群の「当たり外れ」（2027年版）">
        <p>
          流星群の見え方は、極大の時刻と<strong style={{ color: "var(--text)" }}>月明かりの有無</strong>でほぼ決まります。
          2027年の三大流星群を正直に格付けすると：
        </p>
        <ul className="mt-2 list-disc pl-5 space-y-2">
          <li>
            <strong style={{ color: "var(--text)" }}>しぶんぎ座流星群（1月4日未明）＝◎ 今年の本命。</strong>
            月明かりの影響がほぼなく、空の暗い場所で1時間あたり15〜20個の予想。
            詳しくは<Link href="/guide/quadrantids-2027" className="underline mx-1" style={{ color: "var(--accent)" }}>しぶんぎ座流星群2027の観察・撮影ガイド</Link>へ
          </li>
          <li>
            <strong style={{ color: "var(--text)" }}>ペルセウス座流星群（8月13日前後）＝○ 未明勝負。</strong>
            月齢10前後の月が夜半過ぎまで空に残るため、<strong style={{ color: "var(--text)" }}>月が沈んでから明け方まで</strong>が観察の本番。
            新月と重なった2026年ほどの当たり年ではありませんが、夏の夜更かしの価値は十分あります
          </li>
          <li>
            <strong style={{ color: "var(--text)" }}>ふたご座流星群（12月14日前後）＝△ 外れ年。</strong>
            ほぼ満月と重なり、一晩中月明かりの中での観察になります。明るい流星だけでも見たい人向け
          </li>
        </ul>
        <p className="mt-2">
          つまり、<strong style={{ color: "var(--text)" }}>月明かりなしの好条件で三大流星群を見られるのは、2027年は1月4日だけ</strong>。
          年明け早々が一番のチャンスです。
        </p>
      </Section>

      <Section heading="惑星：火星が2年2か月ぶりの見頃">
        <p>
          2027年の惑星の主役は火星です。
          <strong style={{ color: "var(--text)" }}>2月20日頃に衝（地球を挟んで太陽の反対側）</strong>となり、
          この前後の数週間は一晩中、肉眼でもはっきり分かる赤い輝きになります。
          火星の衝は約2年2か月に一度しか来ないので、望遠鏡を持っているなら逃さない時期です。
        </p>
        <p className="mt-2">
          木星は<strong style={{ color: "var(--text)" }}>2月11日に衝</strong>。火星とほぼ同時期に見頃を迎えるので、
          2月の夜空は惑星が賑やかです。土星は<strong style={{ color: "var(--text)" }}>10月18日に衝</strong>で、秋の主役。
          小さな望遠鏡でも環の存在が分かります。
          望遠鏡選びは<Link href="/guide/telescope-beginner" className="underline mx-1" style={{ color: "var(--accent)" }}>はじめての天体望遠鏡の選び方</Link>と
          <Link href="/guide/telescope-aperture" className="underline mx-1" style={{ color: "var(--accent)" }}>口径別・見える天体の早見</Link>をどうぞ。
        </p>
      </Section>

      <Section heading="満月：1月22日が「2027年で一番近い満月」">
        <p>
          2027年に地球へ最も近づく満月は<strong style={{ color: "var(--text)" }}>1月22日</strong>。
          いわゆるスーパームーンと呼ばれる満月です。
          大きさの違いを体感するのは正直難しいのですが、
          <strong style={{ color: "var(--text)" }}>昇りたての満月を地上の風景と一緒に見る・撮る</strong>と迫力が出ます。
          満月の日はほかの天体観察には不向きなので、「月そのものを楽しむ日」と割り切るのがおすすめ。
          各月の満月・新月の日付は<Link href="/tools/moon-calendar" className="underline mx-1" style={{ color: "var(--accent)" }}>月齢カレンダー</Link>で確認できます。
        </p>
      </Section>

      <Section heading="日食・月食：2027年は「見えない年」">
        <p>
          正直に書きます。2027年は<strong style={{ color: "var(--text)" }}>日本から見える日食・月食がありません</strong>。
          2月6日の金環日食は南米・アフリカ方面、8月2日の皆既日食はスペイン〜北アフリカ〜アラビア半島方面で、
          いずれも日本からは見られません。月食も半影月食（肉眼ではほとんど分からないタイプ）のみです。
          だからこそ2027年は、流星群・惑星・天の川という「毎年の定番」にじっくり向き合う年になります。
        </p>
      </Section>

      <Section heading="撮影派へ：年間計画の立て方">
        <p>
          星空撮影の計画は「<strong style={{ color: "var(--text)" }}>新月期 × 晴れ × 行ける日</strong>」の交点を探す作業です。
          毎月チャンスは新月前後の約1週間。
          4〜9月は<Link href="/guide/milkyway-season" className="underline mx-1" style={{ color: "var(--accent)" }}>天の川</Link>、
          1月はしぶんぎ座流星群、8月はペルセウス座流星群の未明、と被写体を当てはめていくと、
          1年分の撮影計画がほぼ埋まります。
          道具と設定の基本は<Link href="/guide/beginner" className="underline mx-1" style={{ color: "var(--accent)" }}>始め方ガイド</Link>と
          <Link href="/guide/settings" className="underline mx-1" style={{ color: "var(--accent)" }}>設定完全ガイド</Link>にまとめてあります。
        </p>
      </Section>

      <p className="text-xs" style={{ color: "var(--muted)", opacity: 0.7 }}>
        ※ 本ページの日時は日本時間。流星群の極大時刻・出現数は国立天文台「ほしぞら情報」などの予想、惑星・満月の日付は公開されている暦情報に基づく目安で、事前の予想は変わることがあります。各イベントの直前に最新情報をご確認ください。
      </p>
    </ArticleShell>
  );
}
