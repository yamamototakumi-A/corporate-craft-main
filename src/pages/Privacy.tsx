import { Card, CardContent } from "@/components/ui/card";
import Hero from "@/components/Hero";

const Privacy = () => {
  const sections = [
    {
      title: "1. 個人情報の定義",
      content:
        "本プライバシーポリシーにおいて「個人情報」とは、個人情報の保護に関する法律に定める「個人情報」を指し、生存する個人に関する情報であって、当該情報に含まれる氏名、生年月日その他の記述等により特定の個人を識別できるもの、または個人識別符号が含まれるものを指します。",
    },
    {
      title: "2. 個人情報の収集方法",
      content:
        "当社は、お客様が当社サービスをご利用いただく際に、氏名、メールアドレス、電話番号、住所などの個人情報をご提供いただくことがあります。また、お客様と提携先などとの間でなされた取引記録や決済に関する情報を、当社の提携先などから収集することがあります。",
    },
    {
      title: "3. 個人情報の利用目的",
      content:
        "当社は、お客様からお預かりした個人情報を以下の目的で利用いたします：\n• サービスの提供、維持、保護、改善のため\n• お客様へのサービスに関する連絡や情報提供のため\n• お客様からのお問い合わせへの対応のため\n• 当社サービスの企画立案、マーケティング活動のため\n• 利用規約違反の対応のため",
    },
    {
      title: "4. 個人情報の第三者提供",
      content:
        "当社は、以下の場合を除き、お客様の同意なく第三者に個人情報を提供することはありません：\n• 法令に基づく場合\n• 人の生命、身体または財産の保護のために必要な場合\n• 公衆衛生の向上または児童の健全な育成の推進のために特に必要な場合\n• 国の機関もしくは地方公共団体またはその委託を受けた者が法令の定める事務を遂行することに対して協力する必要がある場合",
    },
    {
      title: "5. 個人情報の開示・訂正・削除",
      content:
        "お客様は、当社に対してご自身の個人情報の開示、訂正、削除等を求めることができます。ただし、法令により開示できない場合がございます。ご請求の際は、本人確認のため所定の手続きをお願いいたします。",
    },
    {
      title: "6. 個人情報の安全管理",
      content:
        "当社は、個人情報の漏洩、滅失またはき損の防止その他の個人情報の安全管理のために必要かつ適切な措置を講じます。また、個人情報を取り扱う従業者や委託先（再委託先等を含む）に対して、必要かつ適切な監督を行います。",
    },
    {
      title: "7. Cookie等の利用",
      content:
        "当社のウェブサイトでは、より良いサービスの提供やサイトの利便性向上のため、Cookieを使用しています。Cookieの使用を希望されない場合は、ブラウザの設定でCookieを無効にすることができますが、一部のサービスがご利用いただけなくなる可能性があります。",
    },
    {
      title: "8. お問い合わせ窓口",
      content:
        "個人情報の取り扱いに関するお問い合わせは、以下の窓口までご連絡ください：\n\nコーポレート株式会社\n個人情報保護管理者：総務部長\nメールアドレス：privacy@corporate.co.jp\n電話番号：03-1234-5678",
    },
    {
      title: "9. プライバシーポリシーの変更",
      content:
        "当社は、必要に応じて本プライバシーポリシーの内容を変更することがあります。変更後のプライバシーポリシーは、当社ウェブサイトに掲載した時点より効力を生じるものとします。",
    },
  ];

  return (
    <div className="min-h-screen">
      <Hero title="プライバシーポリシー" subtitle="個人情報保護方針" />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="shadow-medium mb-8">
              <CardContent className="p-8">
                <p className="text-muted-foreground leading-relaxed mb-6">
                  コーポレート株式会社（以下「当社」）は、お客様の個人情報の保護を重要な責務と考え、
                  以下のプライバシーポリシーを定め、適切な取り扱いと保護に努めます。
                </p>
                <p className="text-sm text-muted-foreground">
                  制定日：2024年1月1日
                  <br />
                  最終改定日：2024年1月1日
                </p>
              </CardContent>
            </Card>

            <div className="space-y-6">
              {sections.map((section, index) => (
                <Card key={index} className="shadow-soft">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-bold text-foreground mb-4">
                      {section.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                      {section.content}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-muted-foreground">
                本ポリシーに関するご質問は、
                <a
                  href="/contact"
                  className="text-primary hover:underline ml-1"
                >
                  お問い合わせページ
                </a>
                よりご連絡ください。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;
