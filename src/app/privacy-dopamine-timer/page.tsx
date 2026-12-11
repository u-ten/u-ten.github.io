import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ドーパミンタイマー プライバシーポリシー',
  description: 'ドーパミンタイマーのプライバシーポリシー',
};

const contactEmail = '1tree.add@gmail.com';

export default function PrivacyDopamineTimer() {
  return (
    <main className="min-h-screen pt-32 pb-16">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-8">ドーパミンタイマー プライバシーポリシー</h1>

          <div className="space-y-8">
            <section>
              <p className="text-gray-300 leading-relaxed">
                ウテンゴ（以下「当事業者」）は、iOSアプリケーション「ドーパミンタイマー」（以下「本アプリ」）における利用者の情報の取り扱いについて、以下のとおり定めます。
              </p>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-bold mb-4">1. 個人情報の収集</h2>
              <p className="text-gray-300 leading-relaxed">
                本アプリは、氏名、メールアドレス、位置情報、端末の識別子などの個人情報を収集しません。
              </p>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-bold mb-4">2. アカウント登録・広告・解析ツール</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>本アプリにアカウント登録はありません。</li>
                <li>本アプリに広告は表示されません。</li>
                <li>本アプリは、利用状況を分析する解析ツールやトラッキングを使用しません。</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-bold mb-4">3. 端末内に保存されるデータ</h2>
              <p className="text-gray-300 leading-relaxed">
                本アプリは、動作に必要な次のデータを、お使いの端末内にのみ保存します。これらのデータが当事業者や第三者のサーバーに送信されることはありません。アプリを削除すると、これらのデータも削除されます。
              </p>
              <ul className="list-disc list-inside mt-4 space-y-2 text-gray-300">
                <li>タイマーの時間、終了音のオン／オフ、進行中のタイマーの状態</li>
                <li>選択しているテーマ、テーマパックの購入状態</li>
                <li>初回ガイドを表示したかどうか</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-bold mb-4">4. 通知</h2>
              <p className="text-gray-300 leading-relaxed">
                利用者が許可した場合に限り、本アプリはタイマーの終了をお知らせするローカル通知を使用します。通知は端末内で予約・表示されるもので、通知のために情報が外部へ送信されることはありません。通知の許可は、iPhone の「設定」からいつでも変更できます。
              </p>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-bold mb-4">5. アプリ内課金</h2>
              <p className="text-gray-300 leading-relaxed">
                テーマパックの購入および購入の復元は、Apple の App Store を通じて処理されます。当事業者は、クレジットカード情報などの決済情報や Apple ID の情報にアクセスすることはありません。決済に関する情報の取り扱いについては、Apple のプライバシーポリシーをご確認ください。
              </p>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-bold mb-4">6. 第三者への情報提供</h2>
              <p className="text-gray-300 leading-relaxed">
                本アプリは個人情報を収集しないため、利用者の個人情報を第三者に提供することはありません。
              </p>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-bold mb-4">7. プライバシーポリシーの変更</h2>
              <p className="text-gray-300 leading-relaxed">
                当事業者は、必要に応じて本ポリシーを変更することがあります。変更後のポリシーは、本ページに掲載した時点から効力を生じます。
              </p>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-bold mb-4">8. お問い合わせ</h2>
              <p className="text-gray-300 leading-relaxed">
                本ポリシーに関するお問い合わせは、以下までご連絡ください。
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

            <div className="mt-12 text-gray-400 text-sm space-y-1">
              <p>制定日: 2026年12月12日</p>
              <p>事業者名: ウテンゴ</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
