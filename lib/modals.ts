export interface ModalContent {
  id: string;
  title: string;
  emoji: string;
  paragraphs: string[];
}

export const modalContents: Record<string, ModalContent> = {
  gift: {
    id: "gift",
    title: "Our Wedding Gift",
    emoji: "🎁",
    paragraphs: [
      "Instead of traditional gifts, we'd love your help making our honeymoon dreams come true!",
      "We've chosen three incredible destinations — Japan, Indonesia, and Australia — and each one holds a special place in our hearts.",
      "Click on a country on the map to learn more about why we want to visit, and if you'd like, you can contribute to that part of our journey.",
      "Every contribution, big or small, means the world to us. Thank you for being part of our adventure! 💕",
    ],
  },
  howItWorks: {
    id: "howItWorks",
    title: "How It Works",
    emoji: "✨",
    paragraphs: [
      "1️⃣ Browse the map and click on a country that inspires you.",
      "2️⃣ Read about our travel dreams for that destination.",
      "3️⃣ Scan the QR code or click the link to contribute via PayPal or iDEAL.",
      "4️⃣ That's it! We'll think of you when we're there. 🥂",
    ],
  },
  contact: {
    id: "contact",
    title: "Contact Us",
    emoji: "💌",
    paragraphs: [
      "Have questions or want to reach out? We'd love to hear from you!",
      "📧 Email: thijs.sieta@example.com",
      "📱 Phone: +31 6 12345678",
      "We're so grateful to have you in our lives. See you at the wedding! 🥰",
    ],
  },
};
