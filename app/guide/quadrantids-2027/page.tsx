import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell, { Section } from "@/components/ArticleShell";
import Calc500Mini from "@/components/Calc500Mini";

export const metadata: Metadata = {
  title: "しぶんぎ座流星群2027｜見頃は1月4日未明・月明かりなしの好条件",
  description:
    "2027年のしぶんぎ座流星群は1月4日12時頃に極大。見頃は1月4日の未明（深夜1時〜明け方）で、月明かりの影響がほぼない好条件です。空の暗い場所で1時間あたり15〜20個の予想。見る方角・時間帯・真冬の防寒・カメラ設定まで解説します。",
  alternates: { canonical: "/guide/quadrantids-2027" },
};

const toolBox: React.CSSProperties = {
  background: "var(--surface)",
  border: "1px solid var(--card-border)",
  boxShadow: "0 8px 22px rgba(40,70,120,.06)",
};

export default function Page() {
  return (
    <ArticleShell
      slug="guide/quadrantids-2027"
      title="しぶんぎ座流星群2027｜月明かりなしで迎える新年最初の流星群"
      lead="結論から：見るなら2027年1月4日の未明（深夜1時〜明け方）です。極大は1月4日12時頃（昼）ですが、その直前の未明が日本での本命。月明かりの影響がほぼない好条件で、空の暗い場所なら1時間あたり15〜20個が予想されています（国立天文台）。お正月休みの最終盤、いちばん寒い季節の流星群なので、防寒の作り方まで含めてまとめました。"
      datePublished="2026-12-20"
      related={[
        { href: "/guide/astro-calendar-2027", label: "天体イベントカレンダー2027（年間の見どころ総まとめ）" },
        { href: "/guide/beginner", label: "星空撮影の始め方【初心者完全ガイド】" },
        { href: "/guide/settings", label: "星空撮影の設定 完全ガイド（ISO・絞り・SS）" },
        { href: "/tools/moon-calendar", label: "月齢カレンダー（観察日選びに）" },
        { href: "/tools/500-rule", label: "500ルール計算機（点像で写す露光時間）" },
        { href: "/gear/red-lights", label: "赤色ライト（暗順応を守る手元灯）" },
      ]}
    >
      <Section heading="2027年の条件まとめ（30秒版）">
        <ul className="mt-1 list-disc pl-5 space-y-1">
          <li><strong style={{ color: "var(--text)" }}>極大：2027年1月4日 12時頃</strong>（日本は昼のため極大そのものは見えない）</li>
          <li><strong style={{ color: "var(--text)" }}>本命の観察時間：1月4日 深夜1時頃〜明け方</strong>（放射点が昇ってくるのが夜半過ぎ）</li>
          <li><strong style={{ color: "var(--text)" }}>月明かり：ほぼ影響なし</strong>。未明に昇るのは月齢25前後の細い月だけ</li>
          <li><strong style={{ color: "var(--text)" }}>予想出現数：空の暗い場所で1時間あたり15〜20個</strong>（国立天文台の予想）</li>
          <li>年によって当たり外れ（ムラ）が大きい流星群。この点はあとで正直に書きます</li>
        </ul>
      </Section>

      <Section heading="しぶんぎ座流星群とは（三大流星群のひとつ）">
        <p>
          しぶんぎ座流星群は、8月のペルセウス座流星群・12月のふたご座流星群と並ぶ
          <strong style={{ color: "var(--text)" }}>三大流星群</strong>のひとつで、毎年お正月すぎに活動します。
          名前の由来の「しぶんぎ座（壁面四分儀座）」は今は存在しない星座で、
          放射点はうしかい座とりゅう座の境界あたり、<strong style={{ color: "var(--text)" }}>北東の空</strong>にあります。
        </p>
        <p className="mt-2">
          特徴は<strong style={{ color: "var(--text)" }}>ピークが鋭い</strong>こと。
          活動が活発な時間は数時間しかなく、極大の時刻が昼か夜かでその年の見え方が大きく変わります。
          2027年の極大は1月4日の昼なので、<strong style={{ color: "var(--text)" }}>直前の未明（4日の夜明け前）が日本でのチャンス</strong>です。
        </p>
      </Section>

      <Section heading="いつ・どこを見る？">
        <p>
          放射点が地平線から十分な高さに昇るのは<strong style={{ color: "var(--text)" }}>夜半過ぎ</strong>。
          そこから空が白み始めるまでの
          <strong style={{ color: "var(--text)" }}>1月4日 深夜1時頃〜明け方（6時前後）</strong>が観察の本番で、
          遅い時間ほど放射点が高くなり条件が良くなります。
          1月3日の夜〜4日未明にかけて夜更かしするか、4日の早朝に起き出すか、どちらかの作戦になります。
        </p>
        <p className="mt-2">
          見る方角は放射点（北東）にこだわる必要はありません。
          <strong style={{ color: "var(--text)" }}>流星は空全体に現れる</strong>ので、
          街明かりの少ない、空が広く開けた方角をぼんやり眺めるのがコツ。
          双眼鏡や望遠鏡は視野が狭くなるため逆効果で、<strong style={{ color: "var(--text)" }}>肉眼が一番の機材</strong>です。
          目が暗闇に慣れるまで15分以上かかるので、スマホはなるべく見ない・手元灯は
          <Link href="/gear/red-lights" className="underline mx-1" style={{ color: "var(--accent)" }}>赤色ライト</Link>
          にしましょう。
        </p>
      </Section>

      <Section heading="月はどうなっている？">
        <p>
          流星観察の最大の敵は月明かりですが、2027年のしぶんぎ座流星群は
          <strong style={{ color: "var(--text)" }}>月齢25前後の細い月が未明に昇ってくるだけ</strong>で、
          空を明るくするほどの力はありません。国立天文台も「月明かりの影響のない良い条件」としています。
          月の細り具合は
          <Link href="/tools/moon-calendar" className="underline mx-1" style={{ color: "var(--accent)" }}>月齢カレンダー</Link>
          で確認できます。
        </p>
      </Section>

      <Section heading="何個くらい見える？（正直な話）">
        <p>
          国立天文台の予想は、空の暗い場所で<strong style={{ color: "var(--text)" }}>1時間あたり15〜20個</strong>。
          街なかではここからぐっと減ります。
          そしてもうひとつ正直に書くと、しぶんぎ座流星群は
          <strong style={{ color: "var(--text)" }}>年によって出現数のムラが大きく、予想が難しい流星群</strong>です。
          当たれば三大流星群の名に恥じない夜になりますが、静かな年もある——
          「月明かりがない年に、ダメ元で夜空を見上げる口実」くらいの気持ちで出かけるのがちょうどいいと思います。
        </p>
      </Section>

      <Section heading="真冬の流星群は「防寒が本体」">
        <p>
          8月のペルセウス座流星群との最大の違いはここです。1月4日の未明は
          <strong style={{ color: "var(--text)" }}>一年でもっとも冷え込む時間帯</strong>で、
          晴れた郊外なら氷点下が前提。しかも流星観察は「動かずに空を見続ける」ので、体感はさらに下がります。
        </p>
        <ul className="mt-2 list-disc pl-5 space-y-1">
          <li><strong style={{ color: "var(--text)" }}>ダウン＋風を通さない上着</strong>を重ねる（インナーダウンが効く）</li>
          <li><strong style={{ color: "var(--text)" }}>下半身と足元</strong>：タイツ＋厚手の靴下＋できれば防寒ブーツ。地面からの冷えが一番効くので<strong style={{ color: "var(--text)" }}>銀マットやチェアで地面から離れる</strong></li>
          <li><strong style={{ color: "var(--text)" }}>首・頭・手</strong>：ニット帽・ネックウォーマー・手袋（スマホ対応だと便利）</li>
          <li><strong style={{ color: "var(--text)" }}>カイロと温かい飲み物</strong>：貼るカイロは腰・足先に。魔法瓶の熱い飲み物は体感がまるで違います</li>
          <li>30分〜1時間ごとに車や室内で暖を取る前提で計画する（無理は禁物です）</li>
        </ul>
      </Section>

      <Section heading="カメラで撮る：冬の空は一年で一番澄んでいる">
        <p>
          冬は大気の透明度が高く、星がよく締まって写る季節です。
          基本は<strong style={{ color: "var(--text)" }}>広角レンズ＋三脚＋インターバル撮影</strong>。
          流星はいつ流れるか分からないので、「撮り続けて当てる」のが基本です。
        </p>
        <ul className="mt-2 list-disc pl-5 space-y-1">
          <li><strong style={{ color: "var(--text)" }}>レンズ</strong>：広角で明るいもの（<Link href="/gear/lenses" className="underline" style={{ color: "var(--accent)" }}>レンズの選び方</Link>）</li>
          <li><strong style={{ color: "var(--text)" }}>絞り</strong>：開放〜1段絞り</li>
          <li><strong style={{ color: "var(--text)" }}>ISO</strong>：1600〜6400を目安に空の暗さで調整</li>
          <li><strong style={{ color: "var(--text)" }}>シャッター速度</strong>：星が点に写る上限まで（下の計算機で確認）</li>
          <li><strong style={{ color: "var(--text)" }}>ピント</strong>：明るい星でマニュアル無限遠</li>
          <li><strong style={{ color: "var(--text)" }}>冬ならではの注意</strong>：低温でバッテリーの減りが早いので<strong style={{ color: "var(--text)" }}>予備を体温で温めながら持つ</strong>。レンズの結露・霜対策にレンズヒーターがあると安心です</li>
        </ul>
        <div className="mt-3 rounded-[18px] px-5 py-4" style={toolBox}>
          <Calc500Mini />
          <p className="mt-2 text-center text-[11px]" style={{ color: "var(--muted2)" }}>
            焦点距離から、星が点に写る露光時間の目安が出ます。詳しい考え方は
            <Link href="/tools/500-rule" className="underline" style={{ color: "var(--accent)" }}>500ルール計算機</Link>
            と<Link href="/guide/settings" className="underline" style={{ color: "var(--accent)" }}>設定ガイド</Link>へ
          </p>
        </div>
        <p className="mt-3">
          構図は、放射点（北東）を画面の隅に置くと流星が放射状に流れる様子を狙えます。
          冬の天の川は夏ほど濃くありませんが、オリオン座や冬の大三角と組み合わせると季節感のある1枚になります。
        </p>
      </Section>

      {/* TODO（藤野さん）：2027年1月4日未明に実際に観察・撮影したら、写真と「肉眼で見えた本数／
          インターバルで写った本数」をここに追記する。気温と防寒装備の実録を一言添えると
          上の防寒セクションがそのまま一次情報になる。note実測記事（レバーD)との連動元にもなる。 */}

      <Section heading="2027年の他の流星群・天文イベントは？">
        <p>
          2027年の年間の見どころ（流星群の当たり外れ・惑星・満月）は
          <Link href="/guide/astro-calendar-2027" className="underline mx-1" style={{ color: "var(--accent)" }}>天体イベントカレンダー2027</Link>
          にまとめています。先に結論だけ言うと、夏のペルセウス座流星群は未明勝負、
          12月のふたご座流星群は満月と重なる外れ年なので、
          <strong style={{ color: "var(--text)" }}>月明かりなしで見られる三大流星群は、2027年はこの1月4日が最良</strong>です。
        </p>
      </Section>

      <p className="text-xs" style={{ color: "var(--muted)", opacity: 0.7 }}>
        ※ 極大時刻・出現数は国立天文台「ほしぞら情報」（2027年1月）などの予想に基づく目安です。実際の見え方は当日の天候・観察地の暗さによって大きく変わります。観察は安全な場所で、私有地・施設のルールを守って行ってください。
      </p>
    </ArticleShell>
  );
}
