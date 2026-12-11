import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'ドーパミンタイマー サポート',
  description: 'ドーパミンタイマーの使い方、購入と復元、よくある質問、お問い合わせ先',
};

const contactEmail = '1tree.add@gmail.com';

const faqs = [
  {
    q: 'テーマパックは買い切りですか？',
    a: 'はい、買い切りです（¥600）。月額・年額の定期購入ではなく、一度購入すれば追加の支払いはありません。',
  },
  {
    q: '機種変更したら、購入したテーマはどうなりますか？',
    a: '新しい iPhone で購入時と同じ Apple ID にサインインし、「購入を復元」を行うと、追加料金なしで全テーマを使えます。タイマーの時間や終了音などの設定は端末内にだけ保存されているため、新しい端末には引き継がれません。',
  },
  {
    q: '購入したのにテーマのロックが外れません',
    a: '購入時と同じ Apple ID でサインインしているか確認のうえ、🔒のテーマをタップして開く画面の「購入済みの方：購入を復元」をお試しください。通信できる状態で行ってください。',
  },
  {
    q: '終了音が鳴りません',
    a: 'アプリ内の「終了音」がオンになっているか確認してください。アプリを開いているときの終了音は、iPhone が消音モード（マナーモード）のときは鳴りません。音量もあわせてご確認ください。',
  },
  {
    q: '画面をロックしているとき、終了に気づけますか？',
    a: '「終了通知を許可」から通知を許可すると、ロック中やほかのアプリを使っているときも終了を通知でお知らせします。通知の音は、iPhone の「設定」>「通知」>「ドーパミンタイマー」で変更できます。通知は端末内で予約されるもので、外部には送信されません。',
  },
  {
    q: '振動について教えてください',
    a: 'タイマーが10%進むごとと終了時に、iPhone が短く振動します。アプリ内に振動をオフにする設定はありません。振動を止めたい場合は、iPhone の「設定」>「サウンドと触覚」>「システムの触覚」をオフにしてください。',
  },
  {
    q: '画面の動きを控えめにできますか？',
    a: 'iPhone の「設定」>「アクセシビリティ」>「動作」>「視差効果を減らす」をオンにすると、アプリ内のアニメーションや演出が控えめになります。',
  },
  {
    q: '返金したい場合は？',
    a: 'App Store での購入の返金は Apple が受け付けています。Apple の「問題を報告する」ページ（reportaproblem.apple.com）からお申し込みください。',
  },
];

export default function SupportDopamineTimer() {
  return (
    <main className="min-h-screen pt-32 pb-16">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-8">ドーパミンタイマー サポート</h1>

          <div className="space-y-12">
            <section>
              <h2 className="text-xl md:text-2xl font-bold mb-4">アプリについて</h2>
              <p className="text-gray-300 leading-relaxed">
                ドーパミンタイマーは、残り時間が目で見て分かる集中タイマーです。時間が減っていく様子をテーマごとの演出で表示し、10%進むごとに小さなごほうび、最後には大きなお祝いが流れます。
              </p>
              <p className="text-gray-300 leading-relaxed mt-4">
                テーマは全8種類。「オーロラ」は無料で、ほかの7テーマ（オーシャン、マグマ、ネオン、サンド、サクラ、エクリプス、ピクセル）はテーマパックの購入で使えるようになります。テーマによって、時間の減り方の見せ方そのものが変わります。
              </p>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-bold mb-4">使い方</h2>
              <ol className="list-decimal list-inside space-y-4 text-gray-300 leading-relaxed">
                <li>
                  <span className="font-bold text-white">時間を選んで開始</span>：5分・15分・25分から選ぶか、1〜60分の好きな時間を入力して「開始」をタップします。
                </li>
                <li>
                  <span className="font-bold text-white">テーマを選ぶ</span>：画面のテーマ一覧から好きなテーマをタップします。一覧は横にスクロールできます。
                </li>
                <li>
                  <span className="font-bold text-white">有料テーマを10秒体験</span>：🔒のついたテーマをタップすると購入画面が開きます。「10秒体験する（無料）」をタップすると、そのテーマのカウントダウンとお祝いを10秒で体験できます。体験しただけで料金がかかることはありません。
                </li>
                <li>
                  <span className="font-bold text-white">全テーマを解放</span>：購入画面の「全7テーマを購入」から、買い切り¥600で7つの有料テーマすべてが使えるようになります。
                </li>
                <li>
                  <span className="font-bold text-white">購入を復元</span>：機種変更やアプリの再インストール後は、購入時と同じ Apple ID でサインインした状態で🔒のテーマをタップし、購入画面の「購入済みの方：購入を復元」をタップしてください。追加料金はかかりません。
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-bold mb-4">よくある質問</h2>
              <div className="space-y-6">
                {faqs.map((faq) => (
                  <div key={faq.q} className="card !p-6">
                    <h3 className="font-bold mb-2">Q. {faq.q}</h3>
                    <p className="text-gray-300 leading-relaxed">A. {faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-bold mb-4">お問い合わせ</h2>
              <p className="text-gray-300 leading-relaxed">
                ご不明な点や不具合のご報告は、以下のメールアドレスまでお送りください。ご利用の iPhone の機種と iOS のバージョンを書き添えていただけると、スムーズにご案内できます。
              </p>
              <p className="mt-4">
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  {contactEmail}
                </a>
              </p>
            </section>

            <div className="text-gray-400 text-sm">
              <Link href="/privacy-dopamine-timer" className="hover:text-gray-200 transition-colors">
                プライバシーポリシー
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
