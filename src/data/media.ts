export type VideoLink = {
  /** Link do vídeo (YouTube, Instagram, Drive...). Vazio = bloco oculto. */
  href: string;
  /** Vídeo hospedado no próprio site (ex.: /videos/x.mp4). Tem prioridade sobre href. */
  src?: string;
  eyebrow: string;
  title: string;
  text: string;
  /** Imagem de capa em /public. */
  poster: string;
  posterAlt: string;
  posterPosition?: string;
};

export const nossaCasaVideo: VideoLink = {
  href: "",
  eyebrow: "Vídeo · Nossa Casa",
  title: "Conheça a Mãe Divina por dentro.",
  text: "Um passeio pela casa, pelas salas de prática e pelas pessoas que fazem parte desta comunidade.",
  poster: "/images/sala-mural-lotus.jpg",
  posterAlt: "Sala de práticas da Mãe Divina com o mural de lótus",
  posterPosition: "center",
};

export const praticasVideo: VideoLink = {
  href: "",
  eyebrow: "Vídeo · Hatha Yoga",
  title: "Veja como é uma aula de Hatha Yoga.",
  text: "Movimento, respiração e presença: um pouco do que você vive no tapete da Mãe Divina.",
  poster: "/images/aula-hatha.jpg",
  posterAlt: "Alunos durante aula de Hatha Yoga na Mãe Divina",
  posterPosition: "center",
};

export const meditacoesVideo: VideoLink = {
  href: "https://www.youtube.com/watch?v=n8xeOCrf5KE",
  eyebrow: "Vídeo · Meditação",
  title: "Conheça o OM Chanting.",
  text: "Uma meditação em grupo com a vibração do mantra OM, conduzida na nossa casa.",
  poster: "/images/meditacao-grupo.jpg",
  posterAlt: "Grupo meditando na sala de práticas da Mãe Divina",
  posterPosition: "center",
};
