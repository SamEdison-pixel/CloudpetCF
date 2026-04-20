import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Bot, Factory, ShoppingBag } from 'lucide-react';

export const metadata: Metadata = {
  title: '云宠犬 - 未来的移动伙伴',
  description: '高性能云宠犬，为不同需求提供专业解决方案',
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950 flex items-center justify-center p-4">
      <main className="w-full max-w-6xl mx-auto">
        <div className="flex flex-col items-center gap-12 text-center">
          {/* Logo 和标题 */}
          <div className="flex flex-col items-center gap-4">
            <div className="p-6 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl shadow-2xl shadow-blue-500/30">
              <Bot className="w-24 h-24 text-white" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
              云宠犬
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
              重新定义移动智能，为您的业务和生活注入全新动力
            </p>
          </div>

          {/* 分流按钮区域 */}
          <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl mt-8">
            {/* 厂家入口 */}
            <Link href="/manufacturer" className="group">
              <Button
                size="lg"
                className="w-full h-64 flex-col gap-6 bg-white dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 border-2 border-blue-200 dark:border-blue-800 hover:border-blue-400 dark:hover:border-blue-600 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-blue-500/20"
              >
                <div className="p-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <Factory className="w-12 h-12 text-white" />
                </div>
                <div className="flex flex-col gap-2">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    厂家入口
                  </h2>
                  <p className="text-sm text-muted-foreground text-left leading-relaxed">
                    寻求合作机会？<br />
                    探索代理、OEM合作、批量采购等商务合作方案
                  </p>
                </div>
              </Button>
            </Link>

            {/* 买家入口 */}
            <Link href="/buyer" className="group">
              <Button
                size="lg"
                className="w-full h-64 flex-col gap-6 bg-white dark:bg-slate-800 hover:bg-green-50 dark:hover:bg-slate-700 border-2 border-green-200 dark:border-green-800 hover:border-green-400 dark:hover:border-green-600 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-green-500/20"
              >
                <div className="p-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <ShoppingBag className="w-12 h-12 text-white" />
                </div>
                <div className="flex flex-col gap-2">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    买家入口
                  </h2>
                  <p className="text-sm text-muted-foreground text-left leading-relaxed">
                    想拥有云宠犬？<br />
                    了解产品特点、购买方式和使用场景
                  </p>
                </div>
              </Button>
            </Link>
          </div>

          {/* 底部提示 */}
          <p className="text-sm text-muted-foreground mt-8">
            请根据您的身份选择对应的入口
          </p>
        </div>
      </main>
    </div>
  );
}
