import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">コーポレート株式会社</h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              私たちは、最先端の技術と確かな実績で、お客様のビジネスを支援します。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">クイックリンク</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/company" className="text-primary-foreground/80 hover:text-primary-foreground transition-base text-sm">
                  会社紹介
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-primary-foreground/80 hover:text-primary-foreground transition-base text-sm">
                  事業内容
                </Link>
              </li>
              <li>
                <Link to="/recruitment" className="text-primary-foreground/80 hover:text-primary-foreground transition-base text-sm">
                  採用情報
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-primary-foreground/80 hover:text-primary-foreground transition-base text-sm">
                  プライバシーポリシー
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">お問い合わせ</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-primary-foreground/80 text-sm">
                <Phone size={16} />
                <span>03-1234-5678</span>
              </li>
              <li className="flex items-center space-x-2 text-primary-foreground/80 text-sm">
                <Mail size={16} />
                <span>info@corporate.co.jp</span>
              </li>
              <li className="flex items-start space-x-2 text-primary-foreground/80 text-sm">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>〒100-0001<br />東京都千代田区千代田1-1-1</span>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h3 className="text-lg font-bold mb-4">営業時間</h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              平日：9:00 - 18:00<br />
              土日祝：休業
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © 2024 コーポレート株式会社. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
