"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Award, Sparkles, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="mediumLarge"
        background="noise"
        cardStyle="outline"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Products",
          id: "products",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Power Star Fan"
    />
  </div>

  <div id="home" data-section="home">
      <HeroCarouselLogo
      logoText="Power Star Fan"
      description="Experience unparalleled comfort with Power Star Fans – crafted with 99.9% pure copper for superior quality and up to 75% electricity savings. Made in Gujrat, Pakistan, for a cooler, greener home."
      buttons={[
        {
          text: "Explore Our Fans",
          href: "#products",
        },
        {
          text: "Learn About Our Quality",
          href: "#features",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-attractive-woman-casual-outfit-relaxing-home-leisure-time-having-fun-smiling-listening-music-headphones-dancing-sitting-sofa-cheerful-happy-wearing-stockings-sweater_285396-5065.jpg",
          imageAlt: "Modern ceiling fan in a white room",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-home-listening-music_23-2148933618.jpg",
          imageAlt: "Stylish ceiling fan with a minimalist backdrop",
        },
      ]}
      autoplayDelay={4000}
      showDimOverlay={true}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="About Power Star Fan: Quality & Innovation from Gujrat"
      description={[
        "Located in Gujrat, Pakistan, Power Star Fan is dedicated to manufacturing the highest quality ceiling fans. Our commitment to excellence is reflected in every product, engineered for durability, performance, and energy efficiency. We combine traditional craftsmanship with modern technology to deliver exceptional cooling solutions.",
        "We pride ourselves on using 99.9% pure copper in our motors, ensuring maximum conductivity, longevity, and superior performance. This dedication to superior materials, combined with advanced engineering, allows our fans to deliver powerful airflow while drastically reducing electricity consumption, helping you save on bills and contribute to a greener planet.",
      ]}
      buttons={[
        {
          text: "Our Vision",
          href: "#",
        },
        {
          text: "Contact Our Team",
          href: "#contact",
        },
      ]}
      showBorder={false}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "copper-motor",
          title: "99.9% Pure Copper Motor",
          author: "Unmatched Quality",
          description: "Our fan motors are wound with 99.9% pure copper, ensuring exceptional durability, optimal electrical conductivity, and consistent, long-lasting performance. This commitment to superior materials guarantees a fan that stands the test of time.",
          tags: [
            "Quality",
            "Durability",
            "Performance",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/shiny-golden-thread-textured_53876-94693.jpg",
          imageAlt: "Close up of pure copper motor wire",
        },
        {
          id: "energy-saving",
          title: "Up to 75% Electricity Savings",
          author: "Eco-Friendly Efficiency",
          description: "Engineered with energy efficiency in mind, Power Star Fans are designed to consume significantly less electricity, saving you up to 75% on your energy bills. Enjoy powerful cooling without the high operating costs.",
          tags: [
            "Savings",
            "Green",
            "Efficient",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/lightbulb-lighting-equipment-transparent-power-hand_1172-540.jpg",
          imageAlt: "Lightbulb with green leaves representing power saving",
        },
        {
          id: "superior-airflow",
          title: "Superior Airflow & Comfort",
          author: "Ultimate Cooling",
          description: "Experience powerful and consistent airflow that effectively circulates air throughout your room, providing instant relief and ultimate comfort even during the hottest days. Our fans are designed for optimal air delivery.",
          tags: [
            "Comfort",
            "Cooling",
            "Performance",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-woman-lying-bed-using-digital-tablet-bedroom_23-2148161185.jpg",
          imageAlt: "Graphic representing strong airflow",
        },
        {
          id: "silent-operation",
          title: "Whisper-Quiet Operation",
          author: "Peaceful Environment",
          description: "Enjoy a tranquil environment with Power Star Fans. Our advanced motor technology and balanced blades ensure whisper-quiet operation, allowing you to relax, work, or sleep undisturbed.",
          tags: [
            "Quiet",
            "Peaceful",
            "Innovation",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/pleased-elegant-woman-sitting-bed-caucasian-lady-spending-weekend-her-cozy-flat_197531-21029.jpg",
          imageAlt: "Abstract graphic representing silent operation",
        },
      ]}
      title="Innovation & Efficiency: The Power Star Advantage"
      description="Discover what makes Power Star Fans stand out from the competition. Our advanced features are designed to provide maximum comfort, reliability, and cost savings for your home in Pakistan."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      carouselMode="buttons"
      products={[
        {
          id: "gold-edition",
          name: "Luxury Gold Edition",
          price: "PKR 18,500",
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-woman-yellow-summer-dress-with-short-hairstyle-boho-vintage-style-interior-room-posing_285396-10393.jpg",
          imageAlt: "Luxury gold ceiling fan",
        },
        {
          id: "silver-sleek",
          name: "Sleek Silver Modern",
          price: "PKR 15,000",
          imageSrc: "http://img.b2bpic.net/free-vector/modern-veterans-day-medal_23-2147704921.jpg",
          imageAlt: "Sleek silver modern ceiling fan",
        },
        {
          id: "classic-white",
          name: "Classic White Standard",
          price: "PKR 12,000",
          imageSrc: "http://img.b2bpic.net/free-photo/pillow-bed_1203-9520.jpg",
          imageAlt: "Classic white standard ceiling fan",
        },
      ]}
      title="Our Premium Ceiling Fans Collection"
      description="Browse our exquisite range of ceiling fans, each a testament to quality craftsmanship and innovative design. Find the perfect fan to complement your space and enhance your comfort."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Fatima Ahmed",
          role: "Homeowner",
          company: "Lahore",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/ok-sign-showed-by-attractive-woman_329181-13410.jpg",
        },
        {
          id: "2",
          name: "Kamran Khan",
          role: "Business Owner",
          company: "Karachi",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-hispanic-man-standing-with-serious-expression-street_839833-33389.jpg",
        },
        {
          id: "3",
          name: "Aisha Saleem",
          role: "Interior Designer",
          company: "Islamabad",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/dreamy-tanned-female-model-posing-emotionally-wooden-wall-outdoor-portrait-enchanting-girl-wears-glasses_197531-10621.jpg",
        },
        {
          id: "4",
          name: "Usman Tariq",
          role: "Property Manager",
          company: "Rawalpindi",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-cafe_273609-12705.jpg",
        },
      ]}
      kpiItems={[
        {
          id: "kpi-1",
          icon: Star,
          title: "5-Star Ratings",
          value: "98%",
        },
        {
          id: "kpi-2",
          icon: Sparkles,
          title: "Happy Customers",
          value: "100K+",
        },
        {
          id: "kpi-3",
          icon: Award,
          title: "Years in Business",
          value: "15+",
        },
      ]}
      title="What Our Valued Customers Say"
      description="Hear from satisfied homeowners and businesses who have experienced the Power Star Fan difference. Their words reflect our commitment to superior quality, energy efficiency, and outstanding customer satisfaction."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq-1",
          title: "What makes Power Star Fans energy efficient?",
          content: "Our fans are designed with advanced motor technology and 99.9% pure copper windings, which significantly reduce energy consumption. This allows for powerful airflow while using up to 75% less electricity compared to conventional fans.",
        },
        {
          id: "faq-2",
          title: "Where are Power Star Fans manufactured?",
          content: "All Power Star Fans are proudly manufactured in Gujrat, Pakistan, adhering to stringent quality control standards to ensure every product meets our high benchmarks for performance and durability.",
        },
        {
          id: "faq-3",
          title: "What kind of warranty do you offer?",
          content: "We offer a comprehensive warranty on all Power Star Fan products, covering manufacturing defects. Please refer to your product's specific warranty card or contact our customer service for detailed information.",
        },
        {
          id: "faq-4",
          title: "Can I get a custom design for my fan?",
          content: "While we offer a wide range of standard designs, we do not currently provide custom design services. However, our diverse collection ensures you'll find a fan that perfectly complements your interior aesthetics.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to common questions about Power Star Fans, our products, energy savings, and warranty information."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      text="Have questions or need assistance? Our dedicated team is here to help you choose the perfect Power Star Fan for your needs. Reach out to us today!"
      buttons={[
        {
          text: "Call Us: +92 300 1234567",
          href: "tel:+923001234567",
        },
        {
          text: "Email Us: info@powerstarfan.com",
          href: "mailto:info@powerstarfan.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/inspector-mask-scrub-stands-with-foldertablet-his-hands-dairy-plant_645730-751.jpg"
      imageAlt="Power Star Fan factory at night"
      columns={[
        {
          title: "Products",
          items: [
            {
              label: "All Fans",
              href: "#products",
            },
            {
              label: "Gold Edition",
              href: "#products",
            },
            {
              label: "Silver Collection",
              href: "#products",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Quality",
              href: "#features",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "Warranty",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Power Star Fan"
      copyrightText="© 2024 Power Star Fan. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
