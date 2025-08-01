'use client';

import { useState } from 'react';

interface Post {
  id: string;
  author: {
    name: string;
    username: string;
    avatar: string;
    verified: boolean;
  };
  content: string;
  timestamp: string;
  likes: number;
  retweets: number;
  replies: number;
  isLiked: boolean;
  isRetweeted: boolean;
  media?: string;
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      author: {
        name: '田中 太郎',
        username: 'tanaka_taro',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        verified: true
      },
      content: 'Next.js 15の新機能が本当に素晴らしいですね！App Routerの改善とServer Actionsの強化により、開発体験が大幅に向上しました。',
      timestamp: '2時間前',
      likes: 245,
      retweets: 89,
      replies: 23,
      isLiked: false,
      isRetweeted: false,
      media: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop'
    },
    {
      id: '2',
      author: {
        name: '佐藤 花子',
        username: 'sato_hanako',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        verified: false
      },
      content: '今日は新しいプロジェクトを始めました！AIとSNSを組み合わせた革新的なアプリケーションの開発です。',
      timestamp: '4時間前',
      likes: 156,
      retweets: 34,
      replies: 12,
      isLiked: true,
      isRetweeted: false
    },
    {
      id: '3',
      author: {
        name: '山田 次郎',
        username: 'yamada_jiro',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        verified: true
      },
      content: 'TypeScriptとTailwind CSSの組み合わせは最高です！型安全性とデザインシステムの両方を効率的に管理できます。',
      timestamp: '6時間前',
      likes: 89,
      retweets: 23,
      replies: 7,
      isLiked: false,
      isRetweeted: true
    }
  ]);

  const [newPost, setNewPost] = useState('');

  const handleLike = (postId: string) => {
    setPosts(posts.map(post =>
      post.id === postId
        ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
        : post
    ));
  };

  const handleRetweet = (postId: string) => {
    setPosts(posts.map(post =>
      post.id === postId
        ? { ...post, isRetweeted: !post.isRetweeted, retweets: post.isRetweeted ? post.retweets - 1 : post.retweets + 1 }
        : post
    ));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPost.trim()) {
      const post: Post = {
        id: Date.now().toString(),
        author: {
          name: 'あなたの名前',
          username: 'your_username',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
          verified: false
        },
        content: newPost,
        timestamp: '今',
        likes: 0,
        retweets: 0,
        replies: 0,
        isLiked: false,
        isRetweeted: false
      };
      setPosts([post, ...posts]);
      setNewPost('');
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-white">
      <div className="flex">
        {/* サイドバー */}
        <aside className="hidden lg:block w-64 min-h-screen border-r border-gray-200 dark:border-gray-800">
          <div className="sticky top-0 h-screen overflow-y-auto p-4">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-blue-500">SNS App</h1>
            </div>

            <nav className="space-y-2">
              {[
                { icon: '🏠', label: 'ホーム', active: true },
                { icon: '🔍', label: '話題を検索' },
                { icon: '🔔', label: '通知' },
                { icon: '✉️', label: 'メッセージ' },
                { icon: '🔖', label: 'ブックマーク' },
                { icon: '📋', label: 'リスト' },
                { icon: '👤', label: 'プロフィール' }
              ].map((item) => (
                <a
                  key={item.label}
                  href="#"
                  className={`flex items-center space-x-4 px-4 py-3 rounded-full transition-colors ${
                    item.active
                      ? 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-lg">{item.label}</span>
                </a>
              ))}
            </nav>

            <button className="w-full mt-6 px-6 py-3 bg-blue-500 text-white font-semibold rounded-full hover:bg-blue-600 transition-colors">
              投稿する
            </button>
          </div>
        </aside>

        {/* メインコンテンツ */}
        <main className="flex-1 max-w-2xl border-r border-gray-200 dark:border-gray-800">
          {/* ヘッダー */}
          <header className="sticky top-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
            <div className="px-4 py-4">
              <h1 className="text-xl font-bold">ホーム</h1>
            </div>
          </header>

          {/* 投稿作成 */}
          <div className="border-b border-gray-200 dark:border-gray-800 p-4">
            <form onSubmit={handleSubmit}>
              <div className="flex space-x-3">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
                  alt="Your avatar"
                  className="w-12 h-12 rounded-full"
                />
                <div className="flex-1">
                  <textarea
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    placeholder="いまどうしてる？"
                    className="w-full min-h-[120px] p-3 text-lg text-gray-900 dark:text-white bg-transparent border-none outline-none resize-none placeholder-gray-500 dark:placeholder-gray-400"
                    maxLength={280}
                  />
                  <div className="flex justify-end pt-3">
                    <button
                      type="submit"
                      disabled={!newPost.trim()}
                      className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-full hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      投稿する
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* タイムライン */}
          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            {posts.map((post) => (
              <article key={post.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors">
                <div className="flex space-x-3">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {post.author.name}
                      </span>
                      {post.author.verified && (
                        <span className="text-blue-500">✓</span>
                      )}
                      <span className="text-gray-500 dark:text-gray-400">
                        @{post.author.username}
                      </span>
                      <span className="text-gray-500 dark:text-gray-400">·</span>
                      <span className="text-gray-500 dark:text-gray-400">
                        {post.timestamp}
                      </span>
                    </div>

                    <p className="text-gray-900 dark:text-white mb-3 leading-relaxed">
                      {post.content}
                    </p>

                    {post.media && (
                      <div className="mb-3 rounded-2xl overflow-hidden">
                        <img
                          src={post.media}
                          alt="Post media"
                          className="w-full h-auto max-h-96 object-cover"
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between max-w-md">
                      <button className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors group">
                        <div className="p-2 rounded-full group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20">
                          <span className="text-lg">💬</span>
                        </div>
                        <span className="text-sm">{post.replies}</span>
                      </button>

                      <button
                        onClick={() => handleRetweet(post.id)}
                        className={`flex items-center space-x-2 transition-colors group ${
                          post.isRetweeted
                            ? 'text-green-500 dark:text-green-400'
                            : 'text-gray-500 dark:text-gray-400 hover:text-green-500 dark:hover:text-green-400'
                        }`}
                      >
                        <div className={`p-2 rounded-full ${
                          post.isRetweeted
                            ? 'bg-green-50 dark:bg-green-900/20'
                            : 'group-hover:bg-green-50 dark:group-hover:bg-green-900/20'
                        }`}>
                          <span className="text-lg">🔄</span>
                        </div>
                        <span className="text-sm">{post.retweets}</span>
                      </button>

                      <button
                        onClick={() => handleLike(post.id)}
                        className={`flex items-center space-x-2 transition-colors group ${
                          post.isLiked
                            ? 'text-red-500 dark:text-red-400'
                            : 'text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400'
                        }`}
                      >
                        <div className={`p-2 rounded-full ${
                          post.isLiked
                            ? 'bg-red-50 dark:bg-red-900/20'
                            : 'group-hover:bg-red-50 dark:group-hover:bg-red-900/20'
                        }`}>
                          <span className="text-lg">{post.isLiked ? '❤️' : '🤍'}</span>
                        </div>
                        <span className="text-sm">{post.likes}</span>
                      </button>

                      <button className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors group">
                        <div className="p-2 rounded-full group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20">
                          <span className="text-lg">📤</span>
                        </div>
                      </button>
                    </div>
                  </div>

                  <button className="text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 p-1 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
                    <span className="text-lg">⋯</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </main>

        {/* トレンドサイドバー */}
        <aside className="hidden xl:block w-80 min-h-screen border-l border-gray-200 dark:border-gray-800">
          <div className="sticky top-0 h-screen overflow-y-auto p-4">
            <div className="mb-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="検索"
                  className="w-full px-4 py-3 pl-12 bg-gray-100 dark:bg-gray-800 border-none rounded-full text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400">🔍</span>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                いまどうしてる？
              </h2>

              <div className="space-y-4">
                {[
                  { category: 'テクノロジー', topic: '#NextJS15', posts: '12.5K' },
                  { category: 'プログラミング', topic: '#TypeScript', posts: '8.2K' },
                  { category: '開発', topic: '#React', posts: '15.7K' },
                  { category: 'AI', topic: '#AI開発', posts: '23.1K' },
                  { category: 'Web開発', topic: '#TailwindCSS', posts: '6.8K' }
                ].map((trend, index) => (
                  <div key={index} className="group cursor-pointer">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {trend.category}
                        </p>
                        <p className="font-semibold text-gray-900 dark:text-white group-hover:underline">
                          {trend.topic}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {trend.posts}件の投稿
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
