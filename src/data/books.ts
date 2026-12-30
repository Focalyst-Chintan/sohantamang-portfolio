export interface BookAction {
  label: string;
  href: string;
  primary?: boolean;
}

export interface FlagshipBook {
  id: string;
  title: string;
  rating: string;
  cover: string;
  description: string;
  links: {
    amazonIndia: string;
    pothiInternational: string;
    polarEbook: string;
    freeChapter1: string;
  };
  actions: BookAction[];
}

export interface ProductivityBook {
  id: string;
  title: string;
  cover: string;
  description: string;
  checkoutUrl: string;
}

export const FLAGSHIP_BOOK: FlagshipBook = {
  id: "i-am-not-done-yet",
  title: "I Am Not Done Yet",
  rating: "4.8 / 5 ON AMAZON",
  cover: "/images/books/i-am-not-done-yet.png",
  description:
    "A memoir about the year things stalled, starting over, and refusing to quit. Rated 4.8 out of 5 by readers on Amazon.",
  links: {
    amazonIndia: "https://www.amazon.in/dp/B0FT8DM8DS",
    pothiInternational:
      "https://store.pothi.com/book/sohan-tamang-i-am-not-done-yet/",
    polarEbook:
      "https://polar.sh/checkout/polar_c_ao7ZdOrzHw8e7Phm1ac2L3DhxAf66zPfTxFjF0nsNGZ",
    freeChapter1:
      "https://drive.google.com/file/d/1u0DfOxeo8zYe6sPC-k-Cnudda4T56rjV/view?usp=sharing",
  },
  actions: [
    {
      label: "Amazon India",
      href: "https://www.amazon.in/dp/B0FT8DM8DS",
      primary: true,
    },
    {
      label: "Paperback International",
      href: "https://store.pothi.com/book/sohan-tamang-i-am-not-done-yet/",
    },
    {
      label: "Chapter One",
      href: "https://drive.google.com/file/d/1u0DfOxeo8zYe6sPC-k-Cnudda4T56rjV/view?usp=sharing",
    },
    {
      label: "eBook Download",
      href: "https://polar.sh/checkout/polar_c_ao7ZdOrzHw8e7Phm1ac2L3DhxAf66zPfTxFjF0nsNGZ",
    },
  ],
};

export const SIX_BOOK_BUNDLE = {
  title: "The 6-Book System Combo Pack",
  description: "Get all six productivity eBooks together in one bundle.",
  checkoutUrl:
    "https://buy.polar.sh/polar_cl_xEFtKYubx9v9JA8gV6FCEqcaoIJkX5LvGLqpd3SP4qV",
} as const;

export const PRODUCTIVITY_BOOKS: ProductivityBook[] = [
  {
    id: "unlooped",
    title: "Unlooped",
    cover: "/images/books/unlooped.png",
    description:
      "Why we keep repeating habits we want to stop, and how to break automatic behavioral loops.",
    checkoutUrl:
      "https://buy.polar.sh/polar_cl_TRYMvux7wJWGy0OJXrf2V6Pxzk6xIGHVoqTsD3OnVss",
  },
  {
    id: "the-attention-reset",
    title: "The Attention Reset",
    cover: "/images/books/the-attention-reset.png",
    description:
      "Practical ways to reclaim focus from apps, feeds, and notifications built to capture it.",
    checkoutUrl:
      "https://buy.polar.sh/polar_cl_UJc0eLtffbBfmdytio3tAKQfqaO5K5cZTlCYy22zOp5",
  },
  {
    id: "what-the-focus",
    title: "What the Focus",
    cover: "/images/books/what-the-focus.png",
    description:
      "A direct guide to cutting distractions, setting real priorities, and finishing work that matters.",
    checkoutUrl:
      "https://buy.polar.sh/polar_cl_66ZVf2rTYaRoTXkcN9HEZEKpbQEGaOxBaTY3u3DCP2C",
  },
  {
    id: "the-study-blueprint",
    title: "The Study Blueprint",
    cover: "/images/books/the-study-blueprint.png",
    description:
      "An evidence-backed system for learning difficult material efficiently and retaining it.",
    checkoutUrl:
      "https://buy.polar.sh/polar_cl_qxsrjpHNlOG8m9keILrDnZodTZafqArJTlqts1JiJBf",
  },
  {
    id: "the-modern-polymath",
    title: "The Modern Polymath",
    cover: "/images/books/the-modern-polymath.png",
    description:
      "A framework for building multiple high-value skills without spreading yourself thin.",
    checkoutUrl:
      "https://buy.polar.sh/polar_cl_yo8j0cBdQ5Kkf02rW9cTXfZBsLXxYRUw4ZWur1e2eTZ",
  },
  {
    id: "dont-be-delusional",
    title: "Don't Be Delusional",
    cover: "/images/books/dont-be-delusional.png",
    description:
      "How big ambition turns into disciplined daily execution instead of empty daydreaming.",
    checkoutUrl:
      "https://buy.polar.sh/polar_cl_msO1FKQIkWf2i6KVFnM2AQj8m2zlLA62F36Uz2FExAU",
  },
];

export const CHINTAN_RESOURCES_URL = "https://www.chintan.store/resources";
