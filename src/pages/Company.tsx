import { Building2, Users, Target, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Hero from "@/components/Hero";
import heroImage from "@/assets/hero-office.jpg";

const Company = () => {
  const companyInfo = [
    { label: "会社名", value: "コーポレート株式会社" },
    { label: "設立", value: "2010年4月1日" },
    { label: "資本金", value: "1億円" },
    { label: "代表取締役", value: "山田 太郎" },
    { label: "従業員数", value: "250名" },
    { label: "所在地", value: "〒100-0001 東京都千代田区千代田1-1-1" },
    { label: "事業内容", value: "システム開発、コンサルティング、クラウドサービス" },
  ];

  const history = [
    { year: "2010", event: "コーポレート株式会社設立" },
    { year: "2012", event: "東京本社移転、事業拡大" },
    { year: "2015", event: "ISO9001認証取得" },
    { year: "2018", event: "大阪支社開設" },
    { year: "2020", event: "クラウドサービス事業開始" },
    { year: "2023", event: "従業員数250名突破" },
  ];

  const values = [
    {
      icon: Target,
      title: "イノベーション",
      description: "常に革新的な技術とアイデアで、市場をリードします。",
    },
    {
      icon: Users,
      title: "顧客第一",
      description: "お客様の成功が私たちの成功。常にお客様視点で考えます。",
    },
    {
      icon: Award,
      title: "品質へのこだわり",
      description: "最高品質のサービスを提供することに妥協しません。",
    },
    {
      icon: Building2,
      title: "持続可能な成長",
      description: "社会と共に成長し、持続可能な未来を創造します。",
    },
  ];

  return (
    <div className="min-h-screen">
      <Hero
        title="会社紹介"
        subtitle="私たちの理念と歴史"
        backgroundImage={heroImage}
      />

      {/* Company Overview */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center">
              会社概要
            </h2>
            <p className="text-muted-foreground mb-12 text-center leading-relaxed">
              コーポレート株式会社は、最先端の技術と豊富な経験を活かし、
              お客様のビジネスの成功をサポートしています。
            </p>

            <Card className="shadow-medium">
              <CardContent className="p-8">
                <div className="space-y-6">
                  {companyInfo.map((info, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 pb-6 border-b border-border last:border-0 last:pb-0"
                    >
                      <dt className="font-bold text-foreground">{info.label}</dt>
                      <dd className="sm:col-span-2 text-muted-foreground">{info.value}</dd>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              沿革
            </h2>

            <div className="space-y-8">
              {history.map((item, index) => (
                <div key={index} className="flex gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center shadow-medium">
                      <span className="text-primary-foreground font-bold text-lg">
                        {item.year}
                      </span>
                    </div>
                  </div>
                  <div className="flex-grow pt-4">
                    <Card className="shadow-soft">
                      <CardContent className="p-6">
                        <p className="text-foreground">{item.event}</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Values */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center">
            企業理念
          </h2>
          <p className="text-muted-foreground mb-12 text-center max-w-2xl mx-auto leading-relaxed">
            私たちは、これらの価値観を大切にし、日々の業務に取り組んでいます。
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="shadow-soft hover:shadow-medium transition-base">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                    <value.icon className="text-primary" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Company;
