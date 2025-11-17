export const contactData = {
  whatsapp: {
    number: "5585999281789",
    displayNumber: "(85) 99928-1789",
    link: "https://wa.me/5585999281789",
    buttonText: "Clique aqui e fale comigo",
  },
  phone: "(85) 99928-1798",
  email: "mauriciomazzatattoo@gmail.com",
};

export const siteData = {
  header: {
    subtitle: "Experiência e dedicação",
    tagline: "A dez anos eternizando sonhos na pele",
  },

  hero: {
    title: "MAZZA TATTOO",
    subtitle: "Experiência e dedicação",
    tagline: "A dez anos eternizando sonhos na pele",
    whatsappButton: {
      text: contactData.whatsapp.buttonText,
      link: contactData.whatsapp.link,
    },
    profileImage: "/images/hero/profile.jpg",
    backgroundImage: "/images/hero/background.jpg",
  },

  studio: {
    name: "Tattoo Rock Club",
    address: {
      street: "Rua Artur Temoteo, 231",
      neighborhood: "Fátima",
      city: "Fortaleza",
      state: "CE",
      fullAddress: "Rua Artut Temoteo, 231 - Fátima - Fortaleza - CE",
    },
    note: "Atendendo no estúdio Tattoo Rock Club mediante agendamento prévio.",
    googleMapsLink: "https://maps.app.goo.gl/LzRymJcjHFVz3C2F7?g_st=awb",
  },

  gallery: {
    title: "Deslise para o lado e confira alguns dos meus trabalhos",
    categories: ["Todas", "Feminino", "Masculino", "Autorais"],
  },

  about: {
    title: "Um pouco sobre mim",
    name: "Mauricio Mazza",
    description:
      "Mauricio Mazza, uma vida de dedicação à arte, atuou em diversas agências e editoras como ilustrador, fui professor de arte, e a dez anos me dedico à arte na pele, com formação em escolas do Rio e São Paulo. Para mim, através do vínculo da arte na pele, cada cliente se torna um verdadeiro amigo.",
    photo: "/images/about/foto_02.jpg",
  },

  social: {
    instagram: "https://www.instagram.com/mauriciomazzaink/",
    whatsapp: contactData.whatsapp.link,
  },

  contact: {
    phone: contactData.phone,
    email: contactData.email,
    whatsapp: contactData.whatsapp.link,
  },
};

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
}

export const galleryImages: {
  feminino: GalleryImage[];
  masculino: GalleryImage[];
  autorais: GalleryImage[];
} = {
  feminino: [
    {
      id: 1,
      src: "/images/gallery/tatuagens femininas/fm_01.jpg",
      alt: "Tatuagem feminina 1",
    },
    {
      id: 2,
      src: "/images/gallery/tatuagens femininas/fm_02.jpg",
      alt: "Tatuagem feminina 2",
    },
    {
      id: 3,
      src: "/images/gallery/tatuagens femininas/fm_03.jpg",
      alt: "Tatuagem feminina 3",
    },
    {
      id: 4,
      src: "/images/gallery/tatuagens femininas/fm_04.jpg",
      alt: "Tatuagem feminina 4",
    },
    {
      id: 5,
      src: "/images/gallery/tatuagens femininas/fm_05.jpg",
      alt: "Tatuagem feminina 5",
    },
    {
      id: 6,
      src: "/images/gallery/tatuagens femininas/fm_06.jpg",
      alt: "Tatuagem feminina 6",
    },
  ],
  masculino: [
    {
      id: 10,
      src: "/images/gallery/tatuagens masculinas/ms_01.jpg",
      alt: "Tatuagem masculina 1",
    },
    {
      id: 11,
      src: "/images/gallery/tatuagens masculinas/ms_02.jpg",
      alt: "Tatuagem masculina 2",
    },
    {
      id: 12,
      src: "/images/gallery/tatuagens masculinas/ms_03.jpg",
      alt: "Tatuagem masculina 3",
    },
    {
      id: 13,
      src: "/images/gallery/tatuagens masculinas/ms_04.jpg",
      alt: "Tatuagem masculina 4",
    },
    {
      id: 14,
      src: "/images/gallery/tatuagens masculinas/ms_05.jpg",
      alt: "Tatuagem masculina 5",
    },
    {
      id: 15,
      src: "/images/gallery/tatuagens masculinas/ms_06.png",
      alt: "Tatuagem masculina 6",
    },
  ],
  autorais: [
    {
      id: 20,
      src: "/images/gallery/tatuagens autorais/at_01.jpg",
      alt: "Arte autoral 1",
    },
    {
      id: 21,
      src: "/images/gallery/tatuagens autorais/at_02.jpg",
      alt: "Arte autoral 2",
    },
    {
      id: 22,
      src: "/images/gallery/tatuagens autorais/at_03.jpg",
      alt: "Arte autoral 3",
    },
    {
      id: 23,
      src: "/images/gallery/tatuagens autorais/at_04.jpg",
      alt: "Arte autoral 4",
    },
    {
      id: 24,
      src: "/images/gallery/tatuagens autorais/at_05.jpg",
      alt: "Arte autoral 5",
    },
  ],
}

export const videoTestimonials = [
  {
    id: 1,
    videoUrl: "/videos/videotestimonial1.mp4",
    thumbnail: "/images/about/foto_02.jpg",
    title: "Depoimento real de cliente",
    clientName: "Cliente Real",
    rating: 5,
    comments: [
   
    ]
  }
];


