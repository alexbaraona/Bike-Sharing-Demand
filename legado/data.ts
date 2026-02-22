export interface Card {
  id: string;
  title: string;
  text: string;
  imageUri: string;
}

export interface Chapter {
  id: string;
  order: number;
  title: string;
  cards: Card[];
}

export interface Hero {
  id: string;
  name: string;
  tagline: string;
  avatarUri: string;
  chapters: Chapter[];
}

export const heroes: Hero[] = [
  {
    id: "tiradentes",
    name: "Tiradentes",
    tagline: "The Martyr of Liberty",
    avatarUri: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Tiradentes_-_Joaquim_Jos%C3%A9_da_Silva_Xavier.jpg/800px-Tiradentes_-_Joaquim_Jos%C3%A9_da_Silva_Xavier.jpg",
    chapters: [
      {
        id: "tira-ch1",
        order: 1,
        title: "Chapter 1: The Awakening",
        cards: [
          {
            id: "tira-c1-1",
            title: "Born in the Mountains",
            text: "In 1746, Joaquim José da Silva Xavier was born in the rural hills of Minas Gerais. Orphaned young, he grew up resourceful and restless — a boy shaped by hardship who would one day shake an empire.",
            imageUri: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
          },
          {
            id: "tira-c1-2",
            title: "The Tooth-Puller",
            text: "He tried many trades: mining, commerce, even dentistry — earning the nickname 'Tiradentes' (Tooth-Puller). But none satisfied his burning desire for something greater. He was searching for a purpose.",
            imageUri: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600",
          },
          {
            id: "tira-c1-3",
            title: "The Weight of Taxes",
            text: "Portugal's colonial taxes crushed Minas Gerais. The 'derrama' threatened to seize everything the people owned. Tiradentes saw the injustice firsthand and felt the fire of rebellion ignite within him.",
            imageUri: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=600",
          },
          {
            id: "tira-c1-4",
            title: "A Spark of Revolution",
            text: "Inspired by the American Revolution, Tiradentes began to dream of a free Brazil. He read Enlightenment texts and whispered of independence in the streets of Vila Rica. The conspiracy was born.",
            imageUri: "https://images.unsplash.com/photo-1461360228754-6e81c478b882?w=600",
          },
        ],
      },
      {
        id: "tira-ch2",
        order: 2,
        title: "Chapter 2: The Conspiracy",
        cards: [
          {
            id: "tira-c2-1",
            title: "The Inconfidência Mineira",
            text: "In 1789, a group of intellectuals, military officers, and clergy formed a secret movement. Tiradentes was its most passionate voice, traveling town to town recruiting supporters for the cause.",
            imageUri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
          },
          {
            id: "tira-c2-2",
            title: "Betrayal in the Shadows",
            text: "But every revolution has its Judas. Joaquim Silvério dos Reis, drowning in debt, betrayed the conspirators to the Portuguese crown in exchange for forgiveness of his taxes. The trap was set.",
            imageUri: "https://images.unsplash.com/photo-1509909756405-be0199881695?w=600",
          },
          {
            id: "tira-c2-3",
            title: "The Arrest",
            text: "One by one, the conspirators were captured. Tiradentes was arrested in Rio de Janeiro. While others denied involvement, he stood tall and took full responsibility. His courage never wavered.",
            imageUri: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600",
          },
          {
            id: "tira-c2-4",
            title: "The Ultimate Sacrifice",
            text: "On April 21, 1792, Tiradentes was executed. He became a martyr — a symbol that the dream of freedom could never be killed. Today, April 21 is a national holiday in Brazil.",
            imageUri: "https://images.unsplash.com/photo-1546587348-d12660c30c50?w=600",
          },
        ],
      },
    ],
  },
  {
    id: "machado-de-assis",
    name: "Machado de Assis",
    tagline: "The Wizard of Words",
    avatarUri: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Machado_de_Assis_aos_57_anos.jpg/800px-Machado_de_Assis_aos_57_anos.jpg",
    chapters: [
      {
        id: "mach-ch1",
        order: 1,
        title: "Chapter 1: From Nothing to Everything",
        cards: [
          {
            id: "mach-c1-1",
            title: "A Boy from the Hill",
            text: "Born in 1839 on a hill overlooking Rio de Janeiro, Joaquim Maria Machado de Assis was the grandson of freed slaves. Poor, mixed-race, and epileptic — the world expected nothing from him.",
            imageUri: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=600",
          },
          {
            id: "mach-c1-2",
            title: "The Self-Made Genius",
            text: "With almost no formal education, Machado taught himself French, English, and German. He devoured books in print shops where he worked as a typesetter. Knowledge was his weapon against poverty.",
            imageUri: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600",
          },
          {
            id: "mach-c1-3",
            title: "The Pen Takes Flight",
            text: "By his twenties, Machado was publishing poems, plays, and stories in Rio's newspapers. His sharp wit and psychological depth caught the attention of the literary elite. A new voice had arrived.",
            imageUri: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600",
          },
          {
            id: "mach-c1-4",
            title: "Love and Partnership",
            text: "In 1869, he married Carolina Augusta, a Portuguese woman. Their love was deep and intellectual. Carolina became his first reader and fiercest supporter. Together, they were unstoppable.",
            imageUri: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=600",
          },
        ],
      },
      {
        id: "mach-ch2",
        order: 2,
        title: "Chapter 2: The Master's Legacy",
        cards: [
          {
            id: "mach-c2-1",
            title: "The Posthumous Memoirs",
            text: "In 1881, Machado published 'The Posthumous Memoirs of Brás Cubas' — a novel narrated by a dead man. It shattered literary conventions and put Brazilian literature on the world map forever.",
            imageUri: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600",
          },
          {
            id: "mach-c2-2",
            title: "Dom Casmurro's Mystery",
            text: "His masterpiece 'Dom Casmurro' explored jealousy and unreliable narration a century before it became trendy. Did Capitu betray Bentinho? Readers still debate this today. Pure literary genius.",
            imageUri: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=600",
          },
          {
            id: "mach-c2-3",
            title: "Father of the Academy",
            text: "In 1897, Machado became the founding president of the Brazilian Academy of Letters. A self-taught grandson of slaves now led the nation's highest literary institution. Representation before the word existed.",
            imageUri: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600",
          },
          {
            id: "mach-c2-4",
            title: "An Immortal Legacy",
            text: "Machado de Assis died in 1908 but his work only grew in stature. Critics worldwide now rank him alongside Dostoevsky and Flaubert. He proved that genius has no color, class, or border.",
            imageUri: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600",
          },
        ],
      },
    ],
  },
];
