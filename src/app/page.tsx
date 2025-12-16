"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import ProductCardSeven from '@/components/sections/product/ProductCardSeven';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="small"
      sizing="largeSizeExtraLargeSpacing"
      background="noiseDiagonalGradient"
      cardStyle="solid-accent"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Menu", id: "menu" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "reviews" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="La Bella Italia"
          bottomLeftText="Italian Cuisine"
          bottomRightText="info@labellaiatalia.com"
        />
      </div>
      
      <div id="hero" data-section="hero">
        <HeroSplit
          title="Authentic Italian Cuisine Since 1995"
          description="Experience the true flavors of Italy in our elegant restaurant. From handmade pasta to wood-fired pizzas, every dish tells a story of tradition and passion."
          tag="Welcome to La Bella Italia"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765915791908-l723chse.jpg"
          imageAlt="Elegant Italian restaurant interior with candlelit tables"
          imagePosition="right"
          buttons={[
            { text: "Reserve a Table", href: "contact" },
            { text: "View Menu", href: "menu" }
          ]}
        />
      </div>
      
      <div id="menu" data-section="menu">
        <ProductCardSeven
          title="Our Menu"
          description="Discover our selection of authentic Italian dishes crafted with the finest ingredients imported directly from Italy."
          products={[
            {
              id: "1",
              name: "Pasta Carbonara",
              price: "$16",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765915792768-zakdinbs.jpg",
              imageAlt: "Traditional carbonara with fresh pasta"
            },
            {
              id: "2",
              name: "Wood-Fired Pizza",
              price: "$18",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765915793662-rlrw3705.jpg",
              imageAlt: "Authentic Italian pizza from wood-fired oven"
            },
            {
              id: "3",
              name: "Risotto ai Funghi",
              price: "$17",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765915794556-hc2hmw6t.jpg",
              imageAlt: "Creamy mushroom risotto"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          textboxLayout="default"
          animationType="slide-up"
          containerStyle="default"
          useInvertedBackground="noInvert"
        />
      </div>
      
      <div id="about" data-section="about">
        <TextSplitAbout
          title="Our Story"
          description={[
            "Founded in 1995 by the Rossi family, La Bella Italia has been serving authentic Italian cuisine to our community for nearly three decades. Our commitment to quality and tradition remains unwavering.",
            "Every dish is prepared with love using recipes passed down through generations. We source the finest ingredients from Italy to ensure every bite transports you to the heart of Italian culture.",
            "Our warm atmosphere and exceptional service make every visit special. We're not just a restaurant; we're a family that welcomes you to our table."
          ]}
          useInvertedBackground="noInvert"
          buttons={[
            { text: "Learn More", href: "#" }
          ]}
        />
      </div>
      
      <div id="features" data-section="features">
        <FeatureCardTwentyOne
          title="Why Choose La Bella Italia"
          description="Experience the difference that passion and tradition make."
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765915795693-t7jmxp19.jpg"
          imageAlt="Italian chef preparing traditional dishes"
          mediaPosition="left"
          accordionItems={[
            {
              id: "1",
              title: "Authentic Italian Recipes",
              content: "All our recipes are traditional and passed down through generations of the Rossi family. We prepare each dish exactly as it would be in Italy."
            },
            {
              id: "2",
              title: "Fresh Imported Ingredients",
              content: "We import authentic Italian ingredients directly from Italy including pasta, olive oil, mozzarella, and special seasonings for an authentic taste."
            },
            {
              id: "3",
              title: "Warm Family Atmosphere",
              content: "Our restaurant is designed to feel like an Italian family home. Candlelit tables, Italian music, and warm service create the perfect dining experience."
            }
          ]}
          useInvertedBackground="noInvert"
        />
      </div>
      
      <div id="reviews" data-section="reviews">
        <TestimonialCardFifteen
          testimonial="La Bella Italia is absolutely fantastic! The pasta was perfectly al dente, the service was attentive, and we felt like we were dining in Rome. We'll definitely be coming back."
          rating={5}
          author="Maria Santoro"
          avatars={[
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765915796458-er5kjc5q.jpg",
              alt: "Maria Santoro"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765915797314-ois7echq.jpg",
              alt: "Customer review"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765915798101-5g2obrn7.jpg",
              alt: "Happy customer"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765915798946-fx90dp7j.jpg",
              alt: "Satisfied diner"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765915799550-hhqlnmm0.jpg",
              alt: "Customer testimonial"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765915800336-ytkg7x9n.jpg",
              alt: "Restaurant guest"
            }
          ]}
          useInvertedBackground="noInvert"
        />
      </div>
      
      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Reservations"
          title="Ready for an Italian Experience?"
          description="Join us for an unforgettable dining experience. Reserve your table today and let us treat you to authentic Italian cuisine."
          inputPlaceholder="Your email address"
          buttonText="Reserve Now"
          termsText="We'll contact you shortly to confirm your reservation."
          useInvertedBackground="noInvert"
        />
      </div>
      
      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Restaurant",
              items: [
                { label: "Menu", href: "menu" },
                { label: "About Us", href: "about" },
                { label: "Reviews", href: "reviews" }
              ]
            },
            {
              title: "Hours",
              items: [
                { label: "Monday - Thursday: 5PM - 10PM" },
                { label: "Friday - Saturday: 5PM - 11PM" },
                { label: "Sunday: 4PM - 9PM" }
              ]
            },
            {
              title: "Contact",
              items: [
                { label: "info@labellaiatalia.com" },
                { label: "(555) 123-4567" },
                { label: "123 Italy Street, Downtown" }
              ]
            }
          ]}
          copyrightText="© 2025 La Bella Italia. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}