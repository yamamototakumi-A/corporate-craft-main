import { Code, Cloud, LineChart, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Hero from "@/components/Hero";
import techImage from "@/assets/technology-bg.jpg";

const Services = () => {
  const services = [
    {
      icon: Code,
      title: "システム開発",
      description: "最新技術を活用したカスタムシステム開発サービスを提供します。",
      features: [
        "Webアプリケーション開発",
        "モバイルアプリケーション開発",
        "業務システム開発",
        "レガシーシステムのモダナイゼーション",
      ],
    },
    {
      icon: Cloud,
      title: "クラウドサービス",
      description: "安全で拡張性の高いクラウドソリューションを提供します。",
      features: [
        "クラウドインフラ構築",
        "クラウドマイグレーション",
        "マネージドサービス",
        "セキュリティ対策",
      ],
    },
    {
      icon: LineChart,
      title: "ITコンサルティング",
      description: "お客様のビジネス課題を解決するための戦略的なアドバイスを提供します。",
      features: [
        "IT戦略立案",
        "デジタルトランスフォーメーション",
        "業務プロセス改善",
        "システム導入支援",
      ],
    },
    {
      icon: Shield,
      title: "セキュリティソリューション",
      description: "企業の大切な情報資産を守るための包括的なセキュリティサービスです。",
      features: [
        "セキュリティ診断",
        "脆弱性対策",
        "インシデント対応",
        "セキュリティ教育",
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      <Hero
        title="事業内容"
        subtitle="最先端の技術で、お客様のビジネスを支援します"
        backgroundImage={techImage}
      />

      {/* Services Overview */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              提供サービス
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              お客様のニーズに合わせた、幅広いITソリューションを提供しています
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="shadow-medium hover:shadow-strong transition-base">
                <CardHeader>
                  <div className="w-16 h-16 rounded-lg gradient-primary flex items-center justify-center mb-4">
                    <service.icon className="text-primary-foreground" size={32} />
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              開発プロセス
            </h2>

            <div className="space-y-6">
              {[
                {
                  step: "1",
                  title: "ヒアリング",
                  description: "お客様の課題やニーズを詳しくお伺いします",
                },
                {
                  step: "2",
                  title: "提案・見積もり",
                  description: "最適なソリューションと詳細なお見積もりをご提示します",
                },
                {
                  step: "3",
                  title: "設計・開発",
                  description: "経験豊富なエンジニアが高品質なシステムを構築します",
                },
                {
                  step: "4",
                  title: "テスト・納品",
                  description: "厳格なテストを実施し、安心してご利用いただけるシステムを納品します",
                },
                {
                  step: "5",
                  title: "運用・保守",
                  description: "納品後も継続的なサポートでお客様のビジネスを支えます",
                },
              ].map((process, index) => (
                <Card key={index} className="shadow-soft">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
                        <span className="text-primary-foreground font-bold text-lg">
                          {process.step}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-foreground mb-2">
                          {process.title}
                        </h3>
                        <p className="text-muted-foreground">{process.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
