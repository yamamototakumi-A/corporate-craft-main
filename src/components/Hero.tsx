import { ReactNode } from "react";

interface HeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  children?: ReactNode;
  height?: "default" | "large";
}

const Hero = ({ title, subtitle, backgroundImage, children, height = "default" }: HeroProps) => {
  const heightClass = height === "large" ? "min-h-[600px] md:min-h-[700px]" : "min-h-[400px] md:min-h-[500px]";

  return (
    <section className={`relative ${heightClass} flex items-center justify-center overflow-hidden`}>
      {/* Background Image with Overlay */}
      {backgroundImage && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
          <div className="absolute inset-0 gradient-hero" />
        </>
      )}
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            {subtitle}
          </p>
        )}
        {children && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            {children}
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
