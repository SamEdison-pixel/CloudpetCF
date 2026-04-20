import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import {
    ArrowLeft,
    Battery,
    Check,
    ChevronDown,
    CreditCard,
    MapPin,
    Package,
    Shield,
    Truck,
} from "lucide-react";

export const metadata: Metadata = {
    title: "立即购买 - 云宠犬",
    description: "选择您喜欢的云宠犬，开始您的智能伙伴之旅"
};

export default function PurchasePage() {
    return (
        <div
            className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950">
            {}
            <nav
                className="border-b border-blue-200 dark:border-blue-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
                <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                    <Link href="/buyer" className="flex items-center gap-2">
                        <div
                            className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                            <ArrowLeft className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold">返回云宠犬</span>
                    </Link>
                </div>
            </nav>
            <main className="container mx-auto px-6 py-12">
                {}
                <div className="text-center mb-12">
                    <Badge className="mb-4 bg-blue-100 text-blue-700 border border-blue-200">立即购买
                                  </Badge>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">选择您的专属云宠犬
                                  </h1>
                    <p className="text-muted-foreground text-lg max-w-xl mx-auto">定制专属于您的智能伙伴，开始全新的智能生活体验
                                  </p>
                </div>
                {}
                <div className="max-w-2xl mx-auto space-y-6">
                    {}
                    <Card
                        className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                        <CardHeader>
                            <CardTitle>选择颜色</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-6 gap-3">
                                <div className="group cursor-pointer">
                                    <div
                                        className="aspect-square rounded-xl bg-gradient-to-br from-gray-400 to-gray-600 border-2 border-gray-500 group-hover:scale-110 transition-transform flex items-center justify-center">
                                        <Check
                                            className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <p className="text-xs text-center mt-2">经典灰</p>
                                </div>
                                <div className="group cursor-pointer">
                                    <div
                                        className="aspect-square rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 border-2 border-orange-500 group-hover:scale-110 transition-transform flex items-center justify-center">
                                        <Check
                                            className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <p className="text-xs text-center mt-2">活力橙</p>
                                </div>
                                <div className="group cursor-pointer">
                                    <div
                                        className="aspect-square rounded-xl bg-gradient-to-br from-blue-400 to-cyan-500 border-2 border-blue-500 group-hover:scale-110 transition-transform flex items-center justify-center">
                                        <Check
                                            className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <p className="text-xs text-center mt-2">科技蓝</p>
                                </div>
                                <div className="group cursor-pointer">
                                    <div
                                        className="aspect-square rounded-xl bg-gradient-to-br from-gray-100 to-white border-2 border-slate-400 group-hover:scale-110 transition-transform flex items-center justify-center">
                                        <Check
                                            className="w-6 h-6 text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <p className="text-xs text-center mt-2">纯真白</p>
                                </div>
                                <div className="group cursor-pointer">
                                    <div
                                        className="aspect-square rounded-xl bg-gradient-to-br from-gray-700 to-black border-2 border-gray-600 group-hover:scale-110 transition-transform flex items-center justify-center">
                                        <Check
                                            className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <p className="text-xs text-center mt-2">炫酷黑</p>
                                </div>
                                <div className="group cursor-pointer">
                                    <div
                                        className="aspect-square rounded-xl bg-gradient-to-br from-pink-300 to-pink-500 border-2 border-pink-400 group-hover:scale-110 transition-transform flex items-center justify-center">
                                        <Check
                                            className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <p className="text-xs text-center mt-2">樱花粉</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    {}
                    <Card
                        className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                        <CardHeader>
                            <CardTitle>配送方式</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div
                                className="flex items-center gap-4 p-4 border-2 border-blue-500 rounded-xl bg-blue-50 dark:bg-blue-900/20">
                                <Truck className="w-8 h-8 text-blue-500" />
                                <div className="flex-1">
                                    <p className="font-semibold">免费配送</p>
                                    <p className="text-sm text-muted-foreground">预计3-5个工作日送达</p>
                                </div>
                                <Badge className="bg-green-100 text-green-700 border border-green-200">免运费</Badge>
                            </div>
                        </CardContent>
                    </Card>
                    {}
                    <div className="grid grid-cols-2 gap-4">
                        <div
                            className="flex items-center gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                            <div
                                className="w-10 h-10 bg-blue-100 dark:bg-blue-900/50 rounded-lg flex items-center justify-center">
                                <Battery className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium">超长续航</p>
                                <p className="text-xs text-muted-foreground">最长150分钟</p>
                            </div>
                        </div>
                        <div
                            className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                            <div
                                className="w-10 h-10 bg-green-100 dark:bg-green-900/50 rounded-lg flex items-center justify-center">
                                <Shield className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium">一年质保</p>
                                <p className="text-xs text-muted-foreground">官方保障</p>
                            </div>
                        </div>
                        <div
                            className="flex items-center gap-3 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                            <div
                                className="w-10 h-10 bg-purple-100 dark:bg-purple-900/50 rounded-lg flex items-center justify-center">
                                <Truck className="w-5 h-5 text-purple-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium">免费配送</p>
                                <p className="text-xs text-muted-foreground">全国包邮</p>
                            </div>
                        </div>
                        <div
                            className="flex items-center gap-3 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl">
                            <div
                                className="w-10 h-10 bg-orange-100 dark:bg-orange-900/50 rounded-lg flex items-center justify-center">
                                <Package className="w-5 h-5 text-orange-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium">急速发货</p>
                                <p className="text-xs text-muted-foreground">48小时内</p>
                            </div>
                        </div>
                    </div>
                    {}
                    <Card
                        className="bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 dark:from-blue-900/50 dark:via-indigo-900/50 dark:to-purple-900/50 border border-blue-200 dark:border-blue-800">
                        <CardContent className="py-6">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-lg">云宠犬</span>
                                <span className="text-3xl font-bold text-blue-600">¥100</span>
                            </div>
                            <button
                                className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:opacity-90 h-12 text-lg text-white font-medium rounded-md">
                                <CreditCard className="w-5 h-5 inline mr-2" />立即购买
                                              </button>
                            <p className="text-center text-sm text-muted-foreground mt-3">支持支付宝、微信支付、信用卡等多种支付方式
                                              </p>
                        </CardContent>
                    </Card>
                    {}
                    <div
                        className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <Shield className="w-4 h-4" />
                            <span>7天无理由退换</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Package className="w-4 h-4" />
                            <span>一年质保</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span>全国联保</span>
                        </div>
                    </div>
                </div>
                {}
                <section className="mt-16 max-w-2xl mx-auto">
                    <h2 className="text-2xl font-bold text-center mb-8">常见问题</h2>
                    <div className="space-y-4">
                        <details className="group">
                            <summary
                                className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-xl cursor-pointer list-none">
                                <span className="font-medium">产品保修期是多久？</span>
                                <ChevronDown
                                    className="w-5 h-5 text-muted-foreground group-open:rotate-180 transition-transform" />
                            </summary>
                            <div className="px-4 pb-4 text-muted-foreground">所有云宠犬产品均享受一年官方质保服务。质保期内非人为损坏可免费维修或更换。
                                              </div>
                        </details>
                        <details className="group">
                            <summary
                                className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-xl cursor-pointer list-none">
                                <span className="font-medium">支持哪些支付方式？</span>
                                <ChevronDown
                                    className="w-5 h-5 text-muted-foreground group-open:rotate-180 transition-transform" />
                            </summary>
                            <div className="px-4 pb-4 text-muted-foreground">我们支持支付宝、微信支付、信用卡（Visa/MasterCard）、花呗分期等多种支付方式。
                                              </div>
                        </details>
                        <details className="group">
                            <summary
                                className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-xl cursor-pointer list-none">
                                <span className="font-medium">下单后多久可以发货？</span>
                                <ChevronDown
                                    className="w-5 h-5 text-muted-foreground group-open:rotate-180 transition-transform" />
                            </summary>
                            <div className="px-4 pb-4 text-muted-foreground">正常情况下，我们会在您下单后48小时内发货，全国大部分地区3-5个工作日送达。
                                              </div>
                        </details>
                        <details className="group">
                            <summary
                                className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-xl cursor-pointer list-none">
                                <span className="font-medium">支持无理由退货吗？</span>
                                <ChevronDown
                                    className="w-5 h-5 text-muted-foreground group-open:rotate-180 transition-transform" />
                            </summary>
                            <div className="px-4 pb-4 text-muted-foreground">自收到商品之日起7天内，在商品完好、未激活使用的情况下，支持无理由退货。
                                              </div>
                        </details>
                    </div>
                </section>
            </main>
            {}
            <footer className="border-t border-gray-200 dark:border-gray-800 py-8 px-6 mt-16">
                <div className="container mx-auto text-center">
                    <p className="text-muted-foreground text-sm">© 2024 云宠犬. All rights reserved.
                                  </p>
                </div>
            </footer>
        </div>
    );
}