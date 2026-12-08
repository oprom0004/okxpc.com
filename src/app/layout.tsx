import { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Providers } from './providers';
import BackToTop from '@/components/BackToTop';
import MobileStickyFooter from '@/components/MobileStickyFooter';
import { GatewayTrigger } from '@/features/DownloadGateway/GatewayContext';



export const metadata: Metadata = {
  metadataBase: new URL('https://okxpc.com'),
  alternates: {
    canonical: '/',
  },
  title: {
    template: '%s - OKX 电脑版与客户端下载',
    default: 'OKX 电脑版下载 - Windows / Mac 客户端与网页版入口',
  },
  description: '提供 OKX 欧易 Windows / macOS 电脑客户端下载、手机安卓 APK、苹果 iOS 安装步骤及网页版直接登录入口。',
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://okxpc.com',
    siteName: 'OKX 电脑版下载',
    title: 'OKX 电脑版下载 - Windows / Mac 客户端与网页版入口',
    description: '提供 OKX 欧易 Windows / macOS 电脑客户端下载、手机端安装步骤与网页版入口。',
  },
  icons: {
    icon: '/favicon.ico?v=5',
    apple: '/apple-touch-icon.png?v=5',
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <script defer src="https://umamimy.vercel.app/script.js" data-website-id="320879fa-8ecb-40e4-9f28-c69bdf186626" />
      </head>
      <body className="antialiased font-sans" suppressHydrationWarning>
        <Providers>
          <Header />
          <main className="min-h-screen bg-[#0f172a]">
            {children}
          </main>
          <Footer />
          <BackToTop />
          <MobileStickyFooter>
            <GatewayTrigger className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg flex items-center justify-center transition-colors shadow-lg">
              访问 OKX 网站
            </GatewayTrigger>
          </MobileStickyFooter>
        </Providers>
      </body>
    </html>
  );
}
