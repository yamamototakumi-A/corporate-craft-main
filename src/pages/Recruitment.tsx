import { Link } from "react-router-dom";
import { Heart, Zap, Users, TrendingUp, MapPin, Briefcase, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Hero from "@/components/Hero";
import teamImage from "@/assets/team-collaboration.jpg";

const Recruitment = () => {
  const benefits = [
    {
      icon: Heart,
      title: "充実した福利厚生",
      description: "健康保険、厚生年金、各種手当など、働きやすい環境を整えています。",
    },
    {
      icon: Zap,
      title: "成長できる環境",
      description: "最新技術に触れながら、スキルアップできる機会が豊富にあります。",
    },
    {
      icon: Users,
      title: "チームワーク重視",
      description: "協力し合い、お互いを尊重する職場文化を大切にしています。",
    },
    {
      icon: TrendingUp,
      title: "キャリアパス",
      description: "明確なキャリアパスと評価制度で、成長をサポートします。",
    },
  ];

  const positions = [
    {
      title: "システムエンジニア",
      department: "開発部",
      location: "東京本社",
      type: "正社員",
      salary: "年収500万円〜800万円",
      description:
        "最新技術を活用したシステム開発に携わっていただきます。経験者優遇。",
    },
    {
      title: "プロジェクトマネージャー",
      department: "プロジェクト管理部",
      location: "東京本社",
      type: "正社員",
      salary: "年収700万円〜1000万円",
      description:
        "大規模プロジェクトの管理・運営をお任せします。PM経験必須。",
    },
    {
      title: "ITコンサルタント",
      department: "コンサルティング部",
      location: "東京本社 / 大阪支社",
      type: "正社員",
      salary: "年収600万円〜900万円",
      description:
        "お客様のIT戦略立案から実行支援まで幅広く担当していただきます。",
    },
  ];

  return (
    <div className="min-h-screen">
      <Hero
        title="採用情報"
        subtitle="一緒に未来を創る仲間を募集しています"
        backgroundImage={teamImage}
      />

      {/* Message */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              代表メッセージ
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              コーポレート株式会社では、挑戦を楽しみ、成長を続けられる仲間を求めています。
              私たちと一緒に、革新的なソリューションを創り出し、社会に貢献しませんか。
            </p>
            <p className="text-muted-foreground leading-relaxed">
              あなたの能力と情熱を、存分に発揮できる環境がここにあります。
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            働く環境
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="shadow-soft hover:shadow-medium transition-base">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="text-primary" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            募集職種
          </h2>

          <div className="max-w-4xl mx-auto space-y-6">
            {positions.map((position, index) => (
              <Card key={index} className="shadow-medium hover:shadow-strong transition-base">
                <CardHeader>
                  <CardTitle className="text-2xl">{position.title}</CardTitle>
                  <div className="flex flex-wrap gap-4 mt-4">
                    <div className="flex items-center text-muted-foreground text-sm">
                      <Briefcase size={16} className="mr-2" />
                      {position.department}
                    </div>
                    <div className="flex items-center text-muted-foreground text-sm">
                      <MapPin size={16} className="mr-2" />
                      {position.location}
                    </div>
                    <div className="flex items-center text-muted-foreground text-sm">
                      <DollarSign size={16} className="mr-2" />
                      {position.salary}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground mb-4">{position.description}</p>
                  <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    {position.type}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="text-lg px-8">
              <Link to="/entry">エントリーする</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Recruitment;
