export const assets = {
  logo: "/assets/iptsu-logo.svg",
  dropdown: "/assets/arrow_drop_down.svg",
  hero: {
    background: "/assets/hero-illustration-background.svg",
    cloudLeft: "/assets/hero-illustration-background-cloud-left.svg",
    cloudRight: "/assets/hero-illustration-background-cloud-right.svg",
    overlay: "/assets/hero-illustration-background-overlay.svg",
    main: "/assets/illustration/hero-illustration-main.svg",
    flare: "/assets/hero-illustration-effect-flare.svg",
    star: "/assets/hero-assets-Star.svg",
  },
  social: {
    email: "/assets/EMAIL-logo.svg",
    instagram: "/assets/IG-logo.svg",
    x: "/assets/X-logo.svg",
  },
  about: {
    avatar: "/assets/aboutme-profile.svg",
    tree: "/assets/aboutme-tree-right.svg",
  },
  contact: {
    illustration: "/assets/illustration/contact-illustration-main.svg",
    tree: "/assets/bg-tree.svg",
  },
  commission: {
    ellipse: "/assets/cms-ellipse.svg",
    rate: "/assets/cms-rate.svg",
    tree: "/assets/cms-tree.svg",
  },
} as const;

export const galleryImages = Array.from({ length: 9 }, (_, index) =>
  `/assets/gallery/imggallery${index + 1}.jpg`,
);

export const sampleImages = Array.from({ length: 6 }, (_, index) =>
  `/assets/sample/sample${index + 1}.jpg`,
);
