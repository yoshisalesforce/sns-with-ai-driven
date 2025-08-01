# SNS App - X-like Social Media Application

X（旧Twitter）に似たUIのSNSアプリケーションです。Unicodeアイコンを使用して、パッケージなしで美しいデザインを実現しています。

## 🚀 機能

### ✅ 実装済み機能
- **投稿作成**: テキストベースの投稿機能
- **いいね・リツイート**: インタラクティブなエンゲージメント機能
- **タイムライン**: 投稿の一覧表示
- **レスポンシブデザイン**: モバイル、タブレット、デスクトップ対応
- **ダークモード**: システム設定に応じた自動切り替え
- **トレンドサイドバー**: 人気トピックの表示
- **ナビゲーション**: サイドバーによるページ遷移

### 🎨 デザイン特徴
- **Unicodeアイコン**: パッケージなしで美しいアイコン表示
- **モダンUI**: Tailwind CSSによる洗練されたデザイン
- **Xライクなレイアウト**: 3カラムレイアウト（サイドバー + メイン + トレンド）
- **スムーズアニメーション**: ホバーエフェクトとトランジション

## 🛠️ 技術スタック

- **Framework**: Next.js 15.4.5
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Unicode Emoji
- **State Management**: React Hooks (useState)

## 📦 セットアップ

### 前提条件
- Node.js 18.18.0以上
- npm または yarn

### インストール手順

1. **リポジトリのクローン**
```bash
git clone https://github.com/your-username/sns-with-ai-driven.git
cd sns-with-ai-driven
```

2. **依存関係のインストール**
```bash
npm install
```

3. **開発サーバーの起動**
```bash
npm run dev
```

4. **ブラウザでアクセス**
```
http://localhost:3000
```

## 🎯 使用方法

### 投稿の作成
1. 上部のテキストエリアに文章を入力
2. 「投稿する」ボタンをクリック
3. 投稿がタイムラインの最上部に表示されます

### インタラクション
- **いいね**: ハートアイコン（🤍 → ❤️）をクリック
- **リツイート**: リフレッシュアイコン（🔄）をクリック
- **返信**: コメントアイコン（💬）をクリック
- **シェア**: 送信アイコン（📤）をクリック

### ナビゲーション
- **ホーム**: 🏠 メインタイムライン
- **検索**: 🔍 話題を検索
- **通知**: 🔔 通知一覧
- **メッセージ**: ✉️ メッセージ
- **ブックマーク**: 🔖 保存した投稿
- **リスト**: 📋 リスト管理
- **プロフィール**: 👤 ユーザープロフィール

## 📱 レスポンシブ対応

- **モバイル**: サイドバー非表示、メインコンテンツに集中
- **タブレット**: サイドバーとメインコンテンツを表示
- **デスクトップ**: 3カラムレイアウト（サイドバー + メイン + トレンド）

## 🎨 カスタマイズ

### カラーテーマの変更
`src/app/globals.css`でカラーテーマをカスタマイズできます：

```css
:root {
  --background: #ffffff;
  --foreground: #171717;
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}
```

### アイコンの変更
`src/app/page.tsx`でUnicodeアイコンを変更できます：

```typescript
{ icon: '🏠', label: 'ホーム', active: true },
{ icon: '🔍', label: '話題を検索' },
// 他のアイコンも同様に変更可能
```

## 🚀 デプロイ

### Vercel（推奨）
1. [Vercel](https://vercel.com)にアカウント作成
2. GitHubリポジトリを接続
3. 自動デプロイが開始されます

### その他のプラットフォーム
- **Netlify**: `npm run build`でビルド後、デプロイ
- **Railway**: GitHubリポジトリを接続して自動デプロイ
- **Heroku**: 適切な設定ファイルを追加してデプロイ

## 📝 ライセンス

MIT License

## 🤝 コントリビューション

1. このリポジトリをフォーク
2. 機能ブランチを作成 (`git checkout -b feature/amazing-feature`)
3. 変更をコミット (`git commit -m 'Add some amazing feature'`)
4. ブランチにプッシュ (`git push origin feature/amazing-feature`)
5. プルリクエストを作成

## 📞 サポート

問題や質問がある場合は、GitHubのIssuesページでお知らせください。

## 🙏 謝辞

- [Next.js](https://nextjs.org/) - Reactフレームワーク
- [Tailwind CSS](https://tailwindcss.com/) - CSSフレームワーク
- [Unsplash](https://unsplash.com/) - サンプル画像
- [Unicode](https://unicode.org/) - アイコン

---

⭐ このプロジェクトが気に入ったら、スターを付けてください！
