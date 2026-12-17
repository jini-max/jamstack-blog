import Link from 'next/link';

export default function Home() {
  return (
    <main>
      <h1>Jamstack 个人博客</h1>
      <p>本次构建生成的随机数：{Math.random()}</p>
      <ul>
        <li><Link href="/posts/first">第一篇博客</Link></li>
        <li><Link href="/posts/second">第二篇博客</Link></li>
        <li><Link href="/posts/third">第三篇博客</Link></li>
        <li><Link href="/posts/forth">第四篇博客</Link></li>
      </ul>
    </main>
  );
}