import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import Hero from "@/components/Hero";

const Entry = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    resume: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Form validation
    if (!formData.name || !formData.email || !formData.phone || !formData.position) {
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
      description: "エントリーを受け付けました。ご連絡をお待ちください。",
    });

    // Reset form and redirect
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  return (
    <div className="min-h-screen">
      <Hero
        title="エントリーフォーム"
        subtitle="あなたのご応募をお待ちしています"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle className="text-2xl text-center">
                  採用エントリー
                </CardTitle>
                <p className="text-muted-foreground text-center">
                  以下のフォームに必要事項をご記入ください
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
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
                    <Label htmlFor="phone">
                      電話番号 <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="090-1234-5678"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      required
                    />
                  </div>

                  {/* Position */}
                  <div className="space-y-2">
                    <Label htmlFor="position">
                      希望職種 <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.position}
                      onValueChange={(value) =>
                        setFormData({ ...formData, position: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="職種を選択してください" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover">
                        <SelectItem value="engineer">システムエンジニア</SelectItem>
                        <SelectItem value="pm">プロジェクトマネージャー</SelectItem>
                        <SelectItem value="consultant">ITコンサルタント</SelectItem>
                        <SelectItem value="other">その他</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Resume URL */}
                  <div className="space-y-2">
                    <Label htmlFor="resume">履歴書URL（任意）</Label>
                    <Input
                      id="resume"
                      type="url"
                      placeholder="https://..."
                      value={formData.resume}
                      onChange={(e) =>
                        setFormData({ ...formData, resume: e.target.value })
                      }
                    />
                    <p className="text-sm text-muted-foreground">
                      クラウドストレージなどの共有リンクを入力してください
                    </p>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <Label htmlFor="message">自己PR・志望動機（任意）</Label>
                    <Textarea
                      id="message"
                      rows={6}
                      placeholder="あなたの経験やスキル、志望動機についてお聞かせください"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                    />
                  </div>

                  {/* Privacy Notice */}
                  <div className="p-4 bg-secondary rounded-md">
                    <p className="text-sm text-muted-foreground">
                      ご入力いただいた個人情報は、採用選考の目的にのみ使用し、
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
                    エントリーする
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

export default Entry;
