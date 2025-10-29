import { Link } from "react-router-dom";
import { ArrowRight, Building2, Users, TrendingUp, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Hero from "@/components/Hero";
import heroImage from "@/assets/hero-office.jpg";
import teamImage from "@/assets/team-collaboration.jpg";

const Index = () => {
  const features = [
    {
      icon: Building2,
      title: "確かな実績",
      description: "創業以来、多くの企業様との取引実績があり、高い信頼を得ています。",
    },
    {
      icon: Users,
      title: "優秀な人材",
      description: "経験豊富な専門家チームが、お客様のニーズに合わせたソリューションを提供します。",
    },
    {
      icon: TrendingUp,
      title: "成長志向",
      description: "常に最新技術を追求し、市場の変化に対応したサービスを展開しています。",
    },
    {
      icon: Award,
      title: "品質保証",
      description: "ISO認証取得済み。厳格な品質管理体制で最高のサービスを提供します。",
    },
  ];

  const news = [
    { date: "2024.03.15", title: "新事業部門の設立についてのお知らせ" },
    { date: "2024.03.01", title: "2024年度新卒採用情報を更新しました" },
    { date: "2024.02.20", title: "春季休業のお知らせ" },
    { date: "2024.02.10", title: "新製品リリースのお知らせ" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        title="信頼と革新のパートナー"
        subtitle="私たちは、最先端の技術と確かな実績で、お客様のビジネスを支援します"
        backgroundImage={heroImage}
        height="large"
      >
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="text-lg px-8">
            <Link to="/services">
              事業内容を見る <ArrowRight className="ml-2" size={20} />
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg" className="text-lg px-8">
            <Link to="/contact">お問い合わせ</Link>
          </Button>
        </div>
      </Hero>

      {/* Features Section */}
      <section className="py-16 md:py-24 gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              私たちの強み
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              長年の実績と先進的な技術力で、お客様のビジネスを成功に導きます
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-soft hover:shadow-medium transition-base border-border">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="text-primary-foreground" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                会社紹介
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                コーポレート株式会社は、革新的なソリューションを提供し続けることで、
                お客様のビジネスの成長をサポートしています。
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                私たちは、技術力と創造性を融合させ、常に最高品質のサービスを提供することを使命としています。
              </p>
              <Button asChild>
                <Link to="/company">
                  詳しく見る <ArrowRight className="ml-2" size={18} />
                </Link>
              </Button>
            </div>
            <div className="order-1 lg:order-2">
              <img
                src={teamImage}
                alt="チームコラボレーション"
                className="rounded-lg shadow-medium w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              お知らせ
            </h2>
            <p className="text-muted-foreground">最新のニュースと更新情報</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="shadow-soft">
              <CardContent className="p-6">
                {news.map((item, index) => (
                  <div
                    key={index}
                    className={`py-4 ${
                      index !== news.length - 1 ? "border-b border-border" : ""
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                      <span className="text-sm text-muted-foreground font-medium">
                        {item.date}
                      </span>
                      <span className="text-foreground hover:text-primary transition-base cursor-pointer">
                        {item.title}
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 gradient-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            お気軽にお問い合わせください
          </h2>
          <p className="text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            私たちのサービスについて、ご質問やご相談がございましたら、お気軽にお問い合わせください。
          </p>
          <Button asChild variant="secondary" size="lg" className="text-lg px-8">
            <Link to="/contact">お問い合わせはこちら</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
