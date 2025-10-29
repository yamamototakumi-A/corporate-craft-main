import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import Hero from "@/components/Hero";

const Contact = () => {
  const [formData, setFormData] = useState({
    company: "",
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Form validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast({
        title: "エラー",
        description: "必須項目をすべて入力してください。",
        variant: "destructive",
      });
      return;
    }

    // Simulate form submission
    toast({
      title: "送信完了",
      description: "お問い合わせを受け付けました。担当者より折り返しご連絡いたします。",
    });

    // Reset form
    setFormData({
      company: "",
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "電話番号",
      content: "03-1234-5678",
      subContent: "受付時間：平日 9:00-18:00",
    },
    {
      icon: Mail,
      title: "メールアドレス",
      content: "info@corporate.co.jp",
      subContent: "24時間受付",
    },
    {
      icon: MapPin,
      title: "所在地",
      content: "〒100-0001",
      subContent: "東京都千代田区千代田1-1-1",
    },
  ];

  return (
    <div className="min-h-screen">
      <Hero
        title="お問い合わせ"
        subtitle="お気軽にご連絡ください"
      />

      {/* Contact Info */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactInfo.map((info, index) => (
              <Card key={index} className="shadow-soft text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4">
                    <info.icon className="text-primary-foreground" size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {info.title}
                  </h3>
                  <p className="text-foreground font-medium mb-1">{info.content}</p>
                  <p className="text-sm text-muted-foreground">{info.subContent}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle className="text-2xl text-center">
                  お問い合わせフォーム
                </CardTitle>
                <p className="text-muted-foreground text-center">
                  以下のフォームに必要事項をご記入ください
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Company Name */}
                  <div className="space-y-2">
                    <Label htmlFor="company">会社名（任意）</Label>
                    <Input
                      id="company"
                      type="text"
                      placeholder="株式会社〇〇"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                    />
                  </div>

                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      お名前 <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="山田 太郎"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email">
                      メールアドレス <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="example@email.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <Label htmlFor="phone">電話番号（任意）</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="03-1234-5678"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <Label htmlFor="subject">
                      お問い合わせ種別 <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.subject}
                      onValueChange={(value) =>
                        setFormData({ ...formData, subject: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="種別を選択してください" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover">
                        <SelectItem value="service">サービスについて</SelectItem>
                        <SelectItem value="quote">お見積もり依頼</SelectItem>
                        <SelectItem value="support">サポート</SelectItem>
                        <SelectItem value="other">その他</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <Label htmlFor="message">
                      お問い合わせ内容 <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      rows={6}
                      placeholder="お問い合わせ内容をご記入ください"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      required
                    />
                  </div>

                  {/* Privacy Notice */}
                  <div className="p-4 bg-secondary rounded-md">
                    <p className="text-sm text-muted-foreground">
                      ご入力いただいた個人情報は、お問い合わせ対応の目的にのみ使用し、
                      適切に管理いたします。詳しくは
                      <a
                        href="/privacy"
                        className="text-primary hover:underline ml-1"
                      >
                        プライバシーポリシー
                      </a>
                      をご確認ください。
                    </p>
                  </div>

                  {/* Submit Button */}
                  <Button type="submit" className="w-full" size="lg">
                    送信する
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
