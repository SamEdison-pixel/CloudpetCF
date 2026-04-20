import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import {
    ChevronDown,
    Zap,
    Battery,
    Shield,
    Star,
    ShoppingCart,
    MapPin,
    CreditCard,
    MessageCircle,
    Sliders,
    Smartphone,
    HardDrive,
    Droplets,
    Bluetooth,
    Camera,
    Eye,
    Home,
    Volume2,
    Touchpad,
    Moon,
    Sun,
    Heart,
    Gamepad2,
    Music,
    BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
    title: "云宠犬 - 您的专属伙伴",
    description: "重新定义智能生活方式，探索未来科技伙伴"
};

export default function BuyerPage() {
    return (
        <div
            className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950">
            <div className="fixed inset-0 -z-10" />
            {}
            <nav
                className="border-b border-blue-200 dark:border-blue-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
                <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="flex items-center gap-2">
                            <div
                                className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                                <Zap className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold">云宠犬</span>
                        </Link>
                        <Link
                            href="/"
                            className="inline-flex items-center justify-center rounded-md font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 h-10 px-4 py-2 text-sm">
                            <Home className="w-4 h-4 mr-2" />返回首页
                                                    </Link>
                    </div>
                    <div className="hidden md:flex items-center gap-8">
                        <a
                            href="#features"
                            className="text-sm text-muted-foreground hover:text-blue-600 transition-colors">功能</a>
                        <a
                            href="#specs"
                            className="text-sm text-muted-foreground hover:text-blue-600 transition-colors">参数</a>
                        <a
                            href="#scenes"
                            className="text-sm text-muted-foreground hover:text-blue-600 transition-colors">场景</a>
                        <a
                            href="#colors"
                            className="text-sm text-muted-foreground hover:text-blue-600 transition-colors">颜色</a>
                    </div>
                    <Link
                        href="/buyer/purchase"
                        className="inline-flex items-center justify-center rounded-md font-medium bg-gradient-to-r from-blue-500 to-indigo-600 hover:opacity-90 text-white h-10 px-4 py-2">立即购买
                                            </Link>
                </div>
            </nav>
            {}
            <section className="relative min-h-[80vh] flex items-center justify-center pt-20">
                <div className="container mx-auto px-6 text-center">
                    <h1
                        className="text-6xl md:text-8xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">云宠犬
                                            </h1>
                    <p
                        className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto">重新定义您的智能生活方式<br />成为您最忠实的科技伙伴
                                            </p>
                    <div className="flex justify-center mb-16">
                        <a
                            href="#features"
                            className="inline-flex items-center justify-center rounded-md font-medium bg-gradient-to-r from-blue-500 to-indigo-600 hover:opacity-90 text-white h-14 px-8 text-lg cursor-pointer">探索产品
                                                    </a>
                    </div>
                </div>
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                    <ChevronDown className="w-8 h-8 text-muted-foreground" />
                </div>
            </section>
            {}
            <section id="features" className="py-24 px-6">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <Badge className="mb-4 bg-purple-100 text-purple-700 border border-purple-200">核心功能</Badge>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">重新定义智能</h2>
                        <p className="text-muted-foreground text-lg max-w-xl mx-auto">融合前沿科技，带来前所未有的体验</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                        <Card
                            className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800 hover:border-orange-300 dark:hover:border-blue-600 transition-all">
                            <CardHeader>
                                <div
                                    className="w-14 h-14 bg-blue-100 dark:bg-blue-900/50 rounded-xl flex items-center justify-center mb-4">
                                    <MessageCircle className="w-7 h-7 text-blue-600" />
                                </div>
                                <CardTitle>智能对话</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-sm leading-relaxed">自然语言对话，深度学习理解您的指令和情绪，像真正的宠物一样交流互动
                                                                    </p>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-800 hover:border-green-400 dark:hover:border-green-600 transition-all">
                            <CardHeader>
                                <div
                                    className="w-14 h-14 bg-green-100 dark:bg-green-900/50 rounded-xl flex items-center justify-center mb-4">
                                    <Battery className="w-7 h-7 text-green-600" />
                                </div>
                                <CardTitle>超长续航</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-sm leading-relaxed">高密度电池，最长150分钟持续运行，满足全天候陪伴需求
                                                                    </p>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border border-purple-200 dark:border-purple-800 hover:border-purple-400 dark:hover:border-purple-600 transition-all">
                            <CardHeader>
                                <div
                                    className="w-14 h-14 bg-purple-100 dark:bg-purple-900/50 rounded-xl flex items-center justify-center mb-4">
                                    <Sliders className="w-7 h-7 text-purple-600" />
                                </div>
                                <CardTitle>自定义控制</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-sm leading-relaxed">通过调节参数来控制云宠犬动作，让你的云宠犬能做出更丰富的动作
                                                                    </p>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 border border-orange-200 dark:border-orange-800 hover:border-orange-300 dark:hover:border-orange-600 transition-all">
                            <CardHeader>
                                <div
                                    className="w-14 h-14 bg-orange-100 dark:bg-orange-900/50 rounded-xl flex items-center justify-center mb-4">
                                    <Smartphone className="w-7 h-7 text-orange-600" />
                                </div>
                                <CardTitle>多元操控</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-sm leading-relaxed">集成蓝牙通信与语音识别功能，可通过手机或语音指令实现操控
                                                                    </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
            {}
            <section
                className="py-24 px-6 bg-gradient-to-br from-blue-50/50 to-indigo-50/50 dark:from-blue-950/30 dark:to-indigo-950/30">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <Badge className="mb-4 bg-blue-100 text-blue-700 border border-blue-200">智能交互</Badge>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">懂你，更贴心</h2>
                        <p className="text-muted-foreground text-lg max-w-xl mx-auto">内置先进AI芯片，支持离线语音识别</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <Card
                            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardHeader>
                                <div
                                    className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-xl flex items-center justify-center mb-3">
                                    <MessageCircle className="w-6 h-6 text-blue-600" />
                                </div>
                                <CardTitle className="text-lg">自然对话</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-sm">无需唤醒词，直接对话交流。支持普通话、方言识别，老人小孩都能轻松使用。
                                                                    </p>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardHeader>
                                <div
                                    className="w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-xl flex items-center justify-center mb-3">
                                    <Volume2 className="w-6 h-6 text-green-600" />
                                </div>
                                <CardTitle className="text-lg">离线语音</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-sm">无需网络也能响应。基础语音指令本地处理，隐私更安全，响应更快速。
                                                                    </p>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardHeader>
                                <div
                                    className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-xl flex items-center justify-center mb-3">
                                    <Heart className="w-6 h-6 text-purple-600" />
                                </div>
                                <CardTitle className="text-lg">情感识别</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-sm">通过声纹和表情识别情绪状态，主动关心问候，像家人一样陪伴。
                                                                    </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
            {}
            <section id="specs" className="py-24 px-6">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <Badge className="mb-4 bg-cyan-100 text-cyan-700 border border-cyan-200">技术参数</Badge>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">硬核配置</h2>
                        <p className="text-muted-foreground text-lg max-w-xl mx-auto">顶尖科技，极致性能</p>
                    </div>
                    <div className="max-w-2xl mx-auto">
                        <Card
                            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardContent className="p-6">
                                <div className="space-y-4">
                                    <div
                                        className="flex items-center justify-between p-4 bg-blue-50/50 dark:bg-blue-900/20 rounded-xl">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="w-10 h-10 bg-blue-100 dark:bg-blue-900/50 rounded-lg flex items-center justify-center">
                                                <Battery className="w-5 h-5 text-blue-600" />
                                            </div>
                                            <div>
                                                <span className="font-medium">待机时间</span>
                                                <p className="text-xs text-muted-foreground">低功耗模式持续</p>
                                            </div>
                                        </div>
                                        <span className="text-2xl font-bold text-blue-600">14天</span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-4 bg-green-50/50 dark:bg-green-900/20 rounded-xl">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="w-10 h-10 bg-green-100 dark:bg-green-900/50 rounded-lg flex items-center justify-center">
                                                <HardDrive className="w-5 h-5 text-green-600" />
                                            </div>
                                            <div>
                                                <span className="font-medium">本地存储</span>
                                                <p className="text-xs text-muted-foreground">音乐、视频、照片</p>
                                            </div>
                                        </div>
                                        <span className="text-2xl font-bold text-green-600">64G</span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-4 bg-cyan-50/50 dark:bg-cyan-900/20 rounded-xl">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="w-10 h-10 bg-cyan-100 dark:bg-cyan-900/50 rounded-lg flex items-center justify-center">
                                                <Droplets className="w-5 h-5 text-cyan-600" />
                                            </div>
                                            <div>
                                                <span className="font-medium">防水等级</span>
                                                <p className="text-xs text-muted-foreground">防溅水，室内外通用</p>
                                            </div>
                                        </div>
                                        <span className="text-2xl font-bold text-cyan-600">IPX4</span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-4 bg-purple-50/50 dark:bg-purple-900/20 rounded-xl">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="w-10 h-10 bg-purple-100 dark:bg-purple-900/50 rounded-lg flex items-center justify-center">
                                                <Bluetooth className="w-5 h-5 text-purple-600" />
                                            </div>
                                            <div>
                                                <span className="font-medium">蓝牙连接</span>
                                                <p className="text-xs text-muted-foreground">稳定连接距离</p>
                                            </div>
                                        </div>
                                        <span className="text-2xl font-bold text-purple-600">15米</span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-4 bg-pink-50/50 dark:bg-pink-900/20 rounded-xl">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="w-10 h-10 bg-pink-100 dark:bg-pink-900/50 rounded-lg flex items-center justify-center">
                                                <Camera className="w-5 h-5 text-pink-600" />
                                            </div>
                                            <div>
                                                <span className="font-medium">摄像头</span>
                                                <p className="text-xs text-muted-foreground">高清录像与拍照</p>
                                            </div>
                                        </div>
                                        <span className="text-2xl font-bold text-pink-600">1080P</span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-4 bg-red-50/50 dark:bg-red-900/20 rounded-xl">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="w-10 h-10 bg-red-100 dark:bg-red-900/50 rounded-lg flex items-center justify-center">
                                                <Eye className="w-5 h-5 text-red-600" />
                                            </div>
                                            <div>
                                                <span className="font-medium">感知系统</span>
                                                <p className="text-xs text-muted-foreground">多维环境感知</p>
                                            </div>
                                        </div>
                                        <span className="text-2xl font-bold text-red-600">多维感知</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
            {}
            <section className="py-24 px-6">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <Badge className="mb-4 bg-orange-100 text-orange-700 border border-orange-200">感知世界</Badge>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">敏锐感知，自在探索</h2>
                        <p className="text-muted-foreground text-lg max-w-xl mx-auto">多重传感器协同工作，感知更全面</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                        <Card
                            className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border border-blue-200 dark:border-blue-800">
                            <CardHeader className="pb-2">
                                <Camera className="w-8 h-8 text-blue-600 mb-2" />
                                <CardTitle className="text-base">高清视觉</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">1080P高清摄像头，120°超广角视野，捕捉生活中的每一个精彩瞬间
                                                                    </p>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 border border-green-200 dark:border-green-800">
                            <CardHeader className="pb-2">
                                <Eye className="w-8 h-8 text-green-600 mb-2" />
                                <CardTitle className="text-base">智能避障</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">多超声波传感器融合，全方位感知障碍物，智能规避，安全行走
                                                                    </p>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border border-purple-200 dark:border-purple-800">
                            <CardHeader className="pb-2">
                                <Touchpad className="w-8 h-8 text-purple-600 mb-2" />
                                <CardTitle className="text-base">触摸感应</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">全身12处触摸感应区域，轻轻抚摸即有回应，享受真实宠物般的互动
                                                                    </p>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 border border-orange-200 dark:border-orange-800">
                            <CardHeader className="pb-2">
                                <Volume2 className="w-8 h-8 text-orange-600 mb-2" />
                                <CardTitle className="text-base">双麦拾音</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">双麦克风阵列配合降噪算法，在嘈杂环境中也能清晰识别语音指令
                                                                    </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
            {}
            <section
                className="py-24 px-6 bg-gradient-to-br from-purple-50/50 to-indigo-50/50 dark:from-purple-950/30 dark:to-indigo-950/30">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <Badge className="mb-4 bg-purple-100 text-purple-700 border border-purple-200">连接控制</Badge>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">多元操控，随心所欲</h2>
                        <p className="text-muted-foreground text-lg max-w-xl mx-auto">支持多种控制方式，老人小孩都能轻松上手</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <Card
                            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 text-center">
                            <CardHeader className="pb-2">
                                <div
                                    className="w-16 h-16 bg-blue-100 dark:bg-blue-900/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    <Smartphone className="w-8 h-8 text-blue-600" />
                                </div>
                                <CardTitle>APP控制</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground mb-4">手机APP远程控制，支持蓝牙5.2连接，15米内稳定操控
                                                                    </p>
                                <div className="flex flex-wrap justify-center gap-2">
                                    <Badge variant="outline" className="text-xs">iOS</Badge>
                                    <Badge variant="outline" className="text-xs">Android</Badge>
                                </div>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 text-center">
                            <CardHeader className="pb-2">
                                <div
                                    className="w-16 h-16 bg-green-100 dark:bg-green-900/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    <Volume2 className="w-8 h-8 text-green-600" />
                                </div>
                                <CardTitle>语音控制</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground mb-4">语音指令控制，无需唤醒词直接对话，说句话就能操控
                                                                    </p>
                                <div className="flex flex-wrap justify-center gap-2">
                                    <Badge variant="outline" className="text-xs">普通话</Badge>
                                    <Badge variant="outline" className="text-xs">方言</Badge>
                                </div>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 text-center">
                            <CardHeader className="pb-2">
                                <div
                                    className="w-16 h-16 bg-purple-100 dark:bg-purple-900/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    <Gamepad2 className="w-8 h-8 text-purple-600" />
                                </div>
                                <CardTitle>遥控器</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground mb-4">蓝牙遥控器操控，适合不想使用手机的场景，简洁直观
                                                                    </p>
                                <div className="flex flex-wrap justify-center gap-2">
                                    <Badge variant="outline" className="text-xs">蓝牙5.2</Badge>
                                    <Badge variant="outline" className="text-xs">15米</Badge>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
            {}
            <section id="scenes" className="py-24 px-6">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <Badge className="mb-4 bg-pink-100 text-pink-700 border border-pink-200">应用场景</Badge>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">无处不在的陪伴</h2>
                        <p className="text-muted-foreground text-lg max-w-xl mx-auto">从家庭到户外，从日常到创意</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        <Card
                            className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 border border-orange-200 dark:border-orange-800 overflow-hidden group">
                            <div
                                className="h-64 bg-gradient-to-br from-orange-200/50 to-red-200/50 dark:from-orange-800/30 dark:to-red-800/30 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                                <Heart className="w-24 h-24 text-orange-400/50 dark:text-orange-400/70" />
                            </div>
                            <CardHeader>
                                <CardTitle>家庭陪伴</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-sm">陪伴孩子玩耍，照料老人起居，成为家庭中不可或缺的一员，带来无尽的欢乐和温暖
                                                                    </p>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 border border-green-200 dark:border-green-800 overflow-hidden group">
                            <div
                                className="h-64 bg-gradient-to-br from-green-200/50 to-teal-200/50 dark:from-green-800/30 dark:to-teal-800/30 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                                <Sun className="w-24 h-24 text-green-400/50 dark:text-green-400/70" />
                            </div>
                            <CardHeader>
                                <CardTitle>户外探险</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-sm">陪您漫步林间小道，追逐海岸线浪花，探索未知的旅程，成为最可靠的户外伙伴
                                                                    </p>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 border border-purple-200 dark:border-purple-800 overflow-hidden group">
                            <div
                                className="h-64 bg-gradient-to-br from-purple-200/50 to-indigo-200/50 dark:from-purple-800/30 dark:to-indigo-800/30 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                                <Camera className="w-24 h-24 text-purple-400/50 dark:text-purple-400/70" />
                            </div>
                            <CardHeader>
                                <CardTitle>创意拍摄</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-sm">第一视角记录精彩瞬间，智能跟随捕捉完美角度，让创作变得更加简单有趣
                                                                    </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
            {}
            <section
                className="py-24 px-6 bg-gradient-to-br from-green-50/50 to-teal-50/50 dark:from-green-950/30 dark:to-teal-950/30">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <Badge className="mb-4 bg-green-100 text-green-700 border border-green-200">贴心设计</Badge>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">更懂你的需求</h2>
                        <p className="text-muted-foreground text-lg max-w-xl mx-auto">每一处细节，都为更好的体验</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                        <Card
                            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardContent className="pt-6 text-center">
                                <Moon className="w-10 h-10 text-blue-500 mx-auto mb-3" />
                                <h3 className="font-medium mb-2">智能休眠</h3>
                                <p className="text-sm text-muted-foreground">长时间无互动自动进入休眠模式，14天超长待机
                                                                    </p>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardContent className="pt-6 text-center">
                                <Music className="w-10 h-10 text-green-500 mx-auto mb-3" />
                                <h3 className="font-medium mb-2">娱乐陪伴</h3>
                                <p className="text-sm text-muted-foreground">内置儿歌、故事、戏曲，64G存储空间，海量内容随时播放
                                                                    </p>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardContent className="pt-6 text-center">
                                <BookOpen className="w-10 h-10 text-purple-500 mx-auto mb-3" />
                                <h3 className="font-medium mb-2">早教启蒙</h3>
                                <p className="text-sm text-muted-foreground">AI互动教学，趣味问答，激发孩子学习兴趣
                                                                    </p>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardContent className="pt-6 text-center">
                                <Shield className="w-10 h-10 text-orange-500 mx-auto mb-3" />
                                <h3 className="font-medium mb-2">安全材质</h3>
                                <p className="text-sm text-muted-foreground">高性能聚合塑料，IPX4防水，婴儿级安全标准
                                                                    </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
            {}
            <section id="colors" className="py-24 px-6">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <Badge className="mb-4 bg-orange-100 text-orange-700 border border-orange-200">颜色选择</Badge>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">多彩个性</h2>
                        <p className="text-muted-foreground text-lg max-w-xl mx-auto">选择您最喜欢的颜色，表达独特的个性风格</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        <Card
                            className="bg-white dark:bg-slate-900 border-2 border-orange-300 overflow-hidden group hover:border-orange-300 hover:shadow-lg transition-all duration-300 cursor-pointer">
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <Image
                                    src="/colors/color-gray.jpg"
                                    alt="经典灰 云宠犬"
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div
                                    className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                <div className="absolute bottom-4 left-0 right-0 text-center">
                                    <CardTitle className="text-white text-xl drop-shadow-lg">炫酷黑</CardTitle>
                                </div>
                            </div>
                        </Card>
                        <Card
                            className="bg-white dark:bg-slate-900 border-2 border-orange-300 overflow-hidden group hover:border-orange-300 hover:shadow-lg hover:shadow-orange-300/20 transition-all duration-300 cursor-pointer">
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <Image
                                    src="/colors/color-orange.jpg"
                                    alt="活力橙 云宠犬"
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div
                                    className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                <div className="absolute bottom-4 left-0 right-0 text-center">
                                    <CardTitle className="text-white text-xl drop-shadow-lg">温柔粉</CardTitle>
                                </div>
                            </div>
                        </Card>
                        <Card
                            className="bg-white dark:bg-slate-900 border-2 border-orange-300 overflow-hidden group hover:border-orange-300 hover:shadow-lg hover:shadow-orange-300/20 transition-all duration-300 cursor-pointer">
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <Image
                                    src="/colors/color-blue.jpg"
                                    alt="科技蓝 云宠犬"
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div
                                    className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                <div className="absolute bottom-4 left-0 right-0 text-center">
                                    <CardTitle className="text-white text-xl drop-shadow-lg">经典灰</CardTitle>
                                </div>
                            </div>
                        </Card>
                        <Card
                            className="bg-white dark:bg-slate-900 border-2 border-orange-300 overflow-hidden group hover:border-orange-300 hover:shadow-lg hover:shadow-orange-300/20 transition-all duration-300 cursor-pointer">
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <Image
                                    src="/colors/color-white.jpg"
                                    alt="纯真白 云宠犬"
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div
                                    className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                <div className="absolute bottom-4 left-0 right-0 text-center">
                                    <CardTitle className="text-white text-xl drop-shadow-lg">大疆黄</CardTitle>
                                </div>
                            </div>
                        </Card>
                        <Card
                            className="bg-white dark:bg-slate-900 border-2 border-orange-300 overflow-hidden group hover:border-orange-300 hover:shadow-lg hover:shadow-orange-300/20 transition-all duration-300 cursor-pointer">
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <Image
                                    src="/colors/color-black.jpg"
                                    alt="炫酷黑 云宠犬"
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div
                                    className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                <div className="absolute bottom-4 left-0 right-0 text-center">
                                    <CardTitle className="text-white text-xl drop-shadow-lg">樱花粉</CardTitle>
                                </div>
                            </div>
                        </Card>
                        <Card
                            className="bg-white dark:bg-slate-900 border-2 border-orange-300 overflow-hidden group hover:border-orange-300 hover:shadow-lg hover:shadow-orange-300/20 transition-all duration-300 cursor-pointer">
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <Image
                                    src="/colors/color-pink.jpg"
                                    alt="樱花粉 云宠犬"
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div
                                    className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                <div className="absolute bottom-4 left-0 right-0 text-center">
                                    <CardTitle className="text-white text-xl drop-shadow-lg">科技蓝</CardTitle>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </section>
            {}
            <section className="py-24 px-6">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <Badge className="mb-4 bg-yellow-100 text-yellow-700 border border-yellow-200">用户心声</Badge>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">他们都在说</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        <Card
                            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardContent className="pt-6">
                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map(
                                        (_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    )}
                                </div>
                                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                                    {"\""}孩子超级喜欢！每天放学回来第一件事就是和云宠犬玩耍。智能对话功能非常棒，能听懂孩子的话。{"\""}
                                </p>
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">张</div>
                                    <div>
                                        <p className="font-medium">张先生</p>
                                        <p className="text-muted-foreground text-sm">北京 · 智能版用户</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardContent className="pt-6">
                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map(
                                        (_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    )}
                                </div>
                                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                                    {"\""}买来送给父母的，他们说比养真狗省心多了！续航能力很强能用一整天，而且不用铲屎不用洗澡。{"\""}
                                </p>
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-10 h-10 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold">李</div>
                                    <div>
                                        <p className="font-medium">李女士</p>
                                        <p className="text-muted-foreground text-sm">上海 · 旗舰版用户</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardContent className="pt-6">
                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map(
                                        (_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    )}
                                </div>
                                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                                    {"\""}作为科技爱好者，这个云宠犬太酷了！编程接口很开放，我已经自己开发了好几个有趣的功能。{"\""}
                                </p>
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold">王</div>
                                    <div>
                                        <p className="font-medium">王先生</p>
                                        <p className="text-muted-foreground text-sm">深圳 · 旗舰版用户</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
            {}
            <section className="py-24 px-6">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <Badge className="mb-4 bg-blue-100 text-blue-700 border border-blue-200">购买方式</Badge>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">轻松拥有</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <Card
                            className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800 text-center hover:border-orange-300 hover:shadow-lg transition-all">
                            <CardHeader>
                                <div
                                    className="w-16 h-16 mx-auto bg-blue-100 dark:bg-blue-900/50 rounded-2xl flex items-center justify-center mb-4">
                                    <ShoppingCart className="w-8 h-8 text-blue-600" />
                                </div>
                                <CardTitle>在线购买</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-sm mb-4">官网直接下单，支持多种支付方式</p>
                                <Button
                                    variant="outline"
                                    className="border-blue-300 text-blue-600 hover:bg-blue-50">立即选购</Button>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 border border-green-200 dark:border-green-800 text-center hover:border-green-400 hover:shadow-lg transition-all">
                            <CardHeader>
                                <div
                                    className="w-16 h-16 mx-auto bg-green-100 dark:bg-green-900/50 rounded-2xl flex items-center justify-center mb-4">
                                    <MapPin className="w-8 h-8 text-green-600" />
                                </div>
                                <CardTitle>线下体验</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-sm mb-4">全国多家体验店，先体验后购买</p>
                                <Button
                                    variant="outline"
                                    className="border-green-300 text-green-600 hover:bg-green-50">查看门店</Button>
                            </CardContent>
                        </Card>
                        <Card
                            className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border border-purple-200 dark:border-purple-800 text-center hover:border-purple-400 hover:shadow-lg transition-all">
                            <CardHeader>
                                <div
                                    className="w-16 h-16 mx-auto bg-purple-100 dark:bg-purple-900/50 rounded-2xl flex items-center justify-center mb-4">
                                    <CreditCard className="w-8 h-8 text-purple-600" />
                                </div>
                                <CardTitle>分期付款</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-sm mb-4">支持免息分期，轻松拥有</p>
                                <Button
                                    variant="outline"
                                    className="border-purple-300 text-purple-600 hover:bg-purple-50">了解详情</Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
            {}
            <section className="py-24 px-6">
                <div className="container mx-auto">
                    <Card
                        className="bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 dark:from-blue-900/50 dark:via-indigo-900/50 dark:to-purple-900/50 border border-blue-200 dark:border-blue-800 max-w-4xl mx-auto text-center">
                        <CardContent className="py-16">
                            <h2 className="text-4xl md:text-5xl font-bold mb-4">准备好迎接您的专属伙伴了吗？</h2>
                            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">立即开始探索，发现云宠犬带来的无限可能</p>
                            <div className="flex justify-center">
                                <Link href="/buyer/purchase">
                                    <Button
                                        size="lg"
                                        className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:opacity-90 text-lg px-8 h-14">
                                        <ShoppingCart className="w-5 h-5 mr-2" />立即购买
                                                                            </Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </section>
            {}
            <footer className="py-8 px-6 border-t border-blue-200 dark:border-blue-800">
                <div className="container mx-auto text-center">
                    <div className="flex justify-center items-center gap-2 mb-4">
                        <div
                            className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                            <Zap className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-lg font-bold">云宠犬</span>
                    </div>
                    <p className="text-muted-foreground text-sm">© 2024 云宠犬. 保留所有权利.
                                            </p>
                </div>
            </footer>
        </div>
    );
}