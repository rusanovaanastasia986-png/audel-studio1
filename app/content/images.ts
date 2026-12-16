export type StudioImage = {
  src: string;
  alt: string;
};

export const images = {
  silentHouse: {
    src: "/0.webp",
    alt: "Бетонная консоль над стеклянной гостиной и бассейном на закате",
  },
  monolithResidence: {
    src: "/1.webp",
    alt: "Оливковое дерево во внутреннем дворе между стенами из светлого травертина",
  },
  villaNoire: {
    src: "/2.webp",
    alt: "Тёмный деревянный дом с панорамными окнами в лесу после дождя",
  },
  casaTerra: {
    src: "/3.webp",
    alt: "Изогнутая терракотовая лестница и деревянная дверь в арочном проёме",
  },
  horizon: {
    src: "/4.webp",
    alt: "Светлая вилла с террасой и бассейном над морем",
  },
  maisonLumiere: {
    src: "/5.webp",
    alt: "Двусветная гостиная со льняными шторами и низкими диванами вокруг каменного стола",
  },
  materials: {
    src: "/6.webp",
    alt: "Образцы травертина, тёмного дерева и шлифованной бронзы",
  },
} satisfies Record<string, StudioImage>;
