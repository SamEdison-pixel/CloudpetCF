import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Home,
    Factory,
    Cpu,
    Shield,
    Eye,
    Award,
    Users,
    Wrench,
    Package,
    CheckCircle,
    Phone,
    Mail,
    ChevronDown,
    Signal,
    Gauge,
} from "lucide-react";

export const metadata: Metadata = {
    title: "厂家合作 - 云宠犬",
    description: "云宠犬OEM/ODM合作伙伴招募，提供专业的智能机器人定制服务",
};

export default function ManufacturerPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950">
            <div className="fixed inset-0 -z-10" />

            {/* 导航栏 */}
            <nav className="border-b border-gray-200 dark:border-gray-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm sticky top-0 z-50">
                <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                                <Factory className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <span className="text-xl font-bold text-gray-900 dark:text-white">云宠犬</span>
                                <span className="text-xs text-gray-500 dark:text-gray-400 block -mt-1">CloudPet</span>
                            </div>
                        </Link>
                        <Link
                            href="/"
                            className="inline-flex items-center justify-center rounded-md font-medium bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-200 h-10 px-4 py-2 text-sm">
                            <Home className="w-4 h-4 mr-2" />
                            返回首页
                        </Link>
                    </div>
                    <Link
                        href="/buyer"
                        className="inline-flex items-center justify-center rounded-md font-medium bg-blue-600 hover:bg-blue-700 text-white h-10 px-6 py-2">
                        买家入口
                    </Link>
                </div>
            </nav>

            {/* Hero区域 */}
            <section className="relative py-20 px-6 bg-gradient-to-b from-blue-50/50 to-transparent dark:from-blue-950/30 dark:to-transparent">
                <div className="container mx-auto">
                    <div className="max-w-4xl mx-auto text-center">
                        <Badge className="mb-6 bg-blue-600 text-white border-blue-500 px-4 py-1">
                            OEM/ODM 合作伙伴招募
                        </Badge>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900 dark:text-white">
                            共创智能机器人新时代
                        </h1>
                        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
                            云宠犬是面向家庭的智能陪伴机器人品牌，现面向全球招募OEM/ODM合作伙伴，
                            提供从研发设计到生产制造的全链条解决方案。
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <a
                                href="#specs"
                                className="inline-flex items-center justify-center rounded-md font-medium bg-blue-600 hover:bg-blue-700 text-white h-12 px-8">
                                技术规格
                            </a>
                            <a
                                href="#cooperation"
                                className="inline-flex items-center justify-center rounded-md font-medium bg-white hover:bg-gray-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 h-12 px-8">
                                合作模式
                            </a>
                        </div>
                    </div>
                </div>
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                    <ChevronDown className="w-6 h-6 text-gray-400" />
                </div>
            </section>

            {/* 核心优势 */}
            <section className="py-16 px-6">
                <div className="container mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                            为什么选择云宠犬
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                            我们提供从技术研发到规模量产的一站式服务
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                        <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardHeader className="pb-2">
                                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-xl flex items-center justify-center mb-3">
                                    <Cpu className="w-6 h-6 text-blue-600" />
                                </div>
                                <CardTitle className="text-lg">自主研发</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    完整的机器人核心技术自主研发能力，包括运动控制、AI感知、人机交互等
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardHeader className="pb-2">
                                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-xl flex items-center justify-center mb-3">
                                    <Factory className="w-6 h-6 text-green-600" />
                                </div>
                                <CardTitle className="text-lg">规模量产</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    现代化生产线，年产能达50,000台，支持批量订单快速交付
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardHeader className="pb-2">
                                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-xl flex items-center justify-center mb-3">
                                    <Award className="w-6 h-6 text-purple-600" />
                                </div>
                                <CardTitle className="text-lg">品质认证</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    通过ISO9001质量管理体系认证，产品符合CE、FCC、RoHS等国际标准
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardHeader className="pb-2">
                                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/50 rounded-xl flex items-center justify-center mb-3">
                                    <Wrench className="w-6 h-6 text-orange-600" />
                                </div>
                                <CardTitle className="text-lg">定制服务</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    支持外观定制、功能模块增删、APP定制、品牌贴牌等全方位OEM/ODM服务
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* 技术规格 */}
            <section id="specs" className="py-16 px-6 bg-gray-50/50 dark:bg-slate-900/50">
                <div className="container mx-auto">
                    <div className="text-center mb-12">
                        <Badge className="mb-4 bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200">
                            产品规格
                        </Badge>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                            详细技术参数
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                            基于消费者市场验证的成熟技术方案，提供详细的技术规格文档
                        </p>
                    </div>

                    <div className="max-w-5xl mx-auto">
                        {/* 基本信息 */}
                        <Card className="mb-6 bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Package className="w-5 h-5 text-blue-600" />
                                    基本信息
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">产品名称</span>
                                        <span className="font-medium text-gray-900 dark:text-white">云宠犬智能陪伴机器人</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">产品型号</span>
                                        <span className="font-medium text-gray-900 dark:text-white">CP-1000 系列</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">机身尺寸</span>
                                        <span className="font-medium text-gray-900 dark:text-white">420×320×280 mm</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">整机重量</span>
                                        <span className="font-medium text-gray-900 dark:text-white">300 g</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">外壳材质</span>
                                        <span className="font-medium text-gray-900 dark:text-white">高性能聚合塑料</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">外观颜色</span>
                                        <span className="font-medium text-gray-900 dark:text-white">经典灰/活力橙/科技蓝/纯真白/炫酷黑/樱花粉</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* 运动性能 - 与买家端"超长续航"关联 */}
                        <Card className="mb-6 bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Gauge className="w-5 h-5 text-green-600" />
                                    运动性能
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">最大移动速度</span>
                                        <span className="font-medium text-gray-900 dark:text-white">1.5 m/s</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">续航时间</span>
                                        <span className="font-medium text-gray-900 dark:text-white">≤ 150 min（持续运行）</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">待机时间</span>
                                        <span className="font-medium text-gray-900 dark:text-white">≤ 14 天（低功耗模式）</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">充电时间</span>
                                        <span className="font-medium text-gray-900 dark:text-white">约 3 小时</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">电池容量</span>
                                        <span className="font-medium text-gray-900 dark:text-white">5000 mAh / 25.2V</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">爬坡能力</span>
                                        <span className="font-medium text-gray-900 dark:text-white">≤ 15°</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* 智能系统 - 与买家端"智能对话/多元操控"关联 */}
                        <Card className="mb-6 bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Cpu className="w-5 h-5 text-purple-600" />
                                    智能系统
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">处理器</span>
                                        <span className="font-medium text-gray-900 dark:text-white">ARM Cortex-A72 四核 1.8GHz</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">本地存储</span>
                                        <span className="font-medium text-gray-900 dark:text-white">64 GB eMMC</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">运行内存</span>
                                        <span className="font-medium text-gray-900 dark:text-white">4 GB LPDDR4</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">操作系统</span>
                                        <span className="font-medium text-gray-900 dark:text-white">Linux + ROS</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">语音交互</span>
                                        <span className="font-medium text-gray-900 dark:text-white">离线+在线双模式</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">AI模型</span>
                                        <span className="font-medium text-gray-900 dark:text-white">支持本地NLP推理</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* 感知系统 - 与买家端"传感器/摄像头"关联 */}
                        <Card className="mb-6 bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Eye className="w-5 h-5 text-orange-600" />
                                    感知系统
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">主摄像头</span>
                                        <span className="font-medium text-gray-900 dark:text-white">1080P @ 30fps</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">摄像头视角</span>
                                        <span className="font-medium text-gray-900 dark:text-white">水平120° / 垂直90°</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">深度传感器</span>
                                        <span className="font-medium text-gray-900 dark:text-white">RGB-D 多维感知融合</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">超声波传感器</span>
                                        <span className="font-medium text-gray-900 dark:text-white">× 5（全方位避障）</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">触摸传感器</span>
                                        <span className="font-medium text-gray-900 dark:text-white">× 12（全身区域）</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">麦克风阵列</span>
                                        <span className="font-medium text-gray-900 dark:text-white">双麦降噪拾音</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* 通信能力 - 与买家端"5.2蓝牙"关联 */}
                        <Card className="mb-6 bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Signal className="w-5 h-5 text-cyan-600" />
                                    通信能力
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">蓝牙</span>
                                        <span className="font-medium text-gray-900 dark:text-white">Bluetooth 5.2</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">蓝牙距离</span>
                                        <span className="font-medium text-gray-900 dark:text-white">≤ 15 m</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">Wi-Fi</span>
                                        <span className="font-medium text-gray-900 dark:text-white">Wi-Fi 6 (802.11ax)</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">移动网络</span>
                                        <span className="font-medium text-gray-900 dark:text-white">4G LTE (可选模块)</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">红外遥控</span>
                                        <span className="font-medium text-gray-900 dark:text-white">支持</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">控制方式</span>
                                        <span className="font-medium text-gray-900 dark:text-white">APP / 语音 / 蓝牙遥控器</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* 环境适应性 - 与买家端"防水等级"关联 */}
                        <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Shield className="w-5 h-5 text-red-600" />
                                    环境适应性
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">防水等级</span>
                                        <span className="font-medium text-gray-900 dark:text-white">IPX4</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">工作温度</span>
                                        <span className="font-medium text-gray-900 dark:text-white">-10°C ~ 45°C</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">存储温度</span>
                                        <span className="font-medium text-gray-900 dark:text-white">-20°C ~ 55°C</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-gray-600 dark:text-gray-400">工作湿度</span>
                                        <span className="font-medium text-gray-900 dark:text-white">20% ~ 80% RH</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* 认证与合规 */}
            <section className="py-16 px-6">
                <div className="container mx-auto">
                    <div className="text-center mb-12">
                        <Badge className="mb-4 bg-green-100 text-green-700 border border-green-200">
                            品质认证
                        </Badge>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                            认证与合规
                        </h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                        <div className="text-center p-6 bg-gray-50 dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-gray-700">
                            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="w-8 h-8 text-blue-600" />
                            </div>
                            <h3 className="font-bold text-gray-900 dark:text-white mb-2">CE 认证</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">欧盟市场准入认证</p>
                        </div>
                        <div className="text-center p-6 bg-gray-50 dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-gray-700">
                            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="font-bold text-gray-900 dark:text-white mb-2">FCC 认证</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">美国联邦通信认证</p>
                        </div>
                        <div className="text-center p-6 bg-gray-50 dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-gray-700">
                            <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="w-8 h-8 text-purple-600" />
                            </div>
                            <h3 className="font-bold text-gray-900 dark:text-white mb-2">RoHS 认证</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">欧盟环保指令认证</p>
                        </div>
                        <div className="text-center p-6 bg-gray-50 dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-gray-700">
                            <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="w-8 h-8 text-orange-600" />
                            </div>
                            <h3 className="font-bold text-gray-900 dark:text-white mb-2">ISO9001</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">质量管理体系认证</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 合作模式 */}
            <section id="cooperation" className="py-16 px-6 bg-gray-50/50 dark:bg-slate-900/50">
                <div className="container mx-auto">
                    <div className="text-center mb-12">
                        <Badge className="mb-4 bg-orange-100 text-orange-700 border border-orange-200">
                            商务合作
                        </Badge>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                            合作伙伴模式
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                            灵活的合作机制，满足不同规模的商务需求
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {/* 代理合作 */}
                        <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
                            <CardHeader>
                                <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/50 rounded-xl flex items-center justify-center mb-4">
                                    <Users className="w-7 h-7 text-blue-600" />
                                </div>
                                <CardTitle className="text-xl">区域代理</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-gray-600 dark:text-gray-400 text-sm">
                                    成为云宠犬品牌在指定区域的独家代理商，负责区域销售、售后及渠道建设。
                                </p>
                                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">合作要求</h4>
                                    <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>具备相关行业销售经验</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>完善的销售网络和团队</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>认同品牌理念和发展规划</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">我们提供</h4>
                                    <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                            <span>区域独家授权保护</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                            <span>产品知识与技术培训</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                            <span>市场营销物料支持</span>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* OEM定制 */}
                        <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 hover:border-purple-400 dark:hover:border-purple-500 transition-colors">
                            <CardHeader>
                                <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/50 rounded-xl flex items-center justify-center mb-4">
                                    <Wrench className="w-7 h-7 text-purple-600" />
                                </div>
                                <CardTitle className="text-xl">OEM/ODM 定制</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-gray-600 dark:text-gray-400 text-sm">
                                    提供从外观设计到功能定制的全链条OEM/ODM服务，打造您的专属品牌产品。
                                </p>
                                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">可定制内容</h4>
                                    <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>外观结构定制</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>功能模块增删</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>品牌标识贴牌</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>APP/云平台定制</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">最小起订量</h4>
                                    <p className="text-2xl font-bold text-purple-600">500 台</p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* 批量采购 */}
                        <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 hover:border-green-400 dark:hover:border-green-500 transition-colors">
                            <CardHeader>
                                <div className="w-14 h-14 bg-green-100 dark:bg-green-900/50 rounded-xl flex items-center justify-center mb-4">
                                    <Package className="w-7 h-7 text-green-600" />
                                </div>
                                <CardTitle className="text-xl">批量采购</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-gray-600 dark:text-gray-400 text-sm">
                                    针对企业、机构等大客户提供的批量采购方案，享受专属价格与优先交付。
                                </p>
                                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">适用场景</h4>
                                    <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>企业福利采购</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>教育科研机构</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>酒店/地产配套</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>渠道批发商</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">采购优惠</h4>
                                    <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>阶梯价格优惠</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>优先排产交付</span>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* 联系我们 */}
            <section className="py-16 px-6">
                <div className="container mx-auto">
                    <div className="max-w-4xl mx-auto">
                        <Card className="bg-gradient-to-br from-blue-600 to-indigo-600 border-0">
                            <CardContent className="p-8 md:p-12">
                                <div className="text-center text-white mb-8">
                                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                                        开启合作之旅
                                    </h2>
                                    <p className="text-blue-100 max-w-xl mx-auto">
                                        我们的商务团队将根据您的需求，提供专业的合作方案
                                    </p>
                                </div>
                                <div className="grid md:grid-cols-2 gap-6 mb-8">
                                    <div className="flex items-center gap-4 p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                                            <Mail className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-blue-100 text-sm">商务邮箱</p>
                                            <p className="text-white font-medium">business@cloudpet.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                                            <Phone className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-blue-100 text-sm">商务热线</p>
                                            <p className="text-white font-medium">400-888-8888</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <p className="text-blue-100 text-sm mb-4">
                                        工作时间：周一至周五 9:00 - 18:00
                                    </p>
                                    <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 px-8">
                                        <Mail className="w-5 h-5 mr-2" />
                                        提交合作意向
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* 页脚 */}
            <footer className="py-8 px-6 border-t border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-slate-900/50">
                <div className="container mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                                <Factory className="w-4 h-4 text-white" />
                            </div>
                            <div>
                                <span className="font-bold text-gray-900 dark:text-white">云宠犬</span>
                                <span className="text-xs text-gray-500 dark:text-gray-400 block -mt-0.5">CloudPet</span>
                            </div>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            © 2024 云宠犬 CloudPet. 保留所有权利.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
