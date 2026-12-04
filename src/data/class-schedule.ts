export type ClassScheduleSlot = {
  id: string;
  day: string;
  time: string;
  activity: string;
  teacher: string;
  note: string;
};

export type ClassSchedule = {
  title: string;
  introduction: string;
  updatedAt?: string;
  slots: ClassScheduleSlot[];
};

export const defaultClassSchedule: ClassSchedule = {
  title: "Horários de Yoga 2027",
  introduction:
    "Escolha o horário que mais combina com a sua rotina. As turmas iniciantes acolhem quem está começando; as intermediárias aprofundam a prática. Fale com a equipe para confirmar a vaga antes da primeira aula.",
  slots: [
    { id: "segunda-noite", day: "Segunda-feira", time: "18h30 e 19h40", activity: "Hatha Yoga · Turma Iniciante", teacher: "Prof. Carol", note: "" },
    { id: "terca-manha", day: "Terça-feira", time: "8h", activity: "Hatha Yoga · Turma Iniciante", teacher: "Prof. Carol", note: "" },
    { id: "terca-1830", day: "Terça-feira", time: "18h30", activity: "Hatha Yoga · Turma Intermediária", teacher: "Prof. Carol", note: "" },
    { id: "terca-1940", day: "Terça-feira", time: "19h40", activity: "Hatha Yoga", teacher: "Prof. Reinor", note: "" },
    { id: "quarta-noite", day: "Quarta-feira", time: "18h30 e 19h40", activity: "Hatha Yoga · Turma Iniciante", teacher: "Prof. Carol", note: "" },
    { id: "quinta-17", day: "Quinta-feira", time: "17h", activity: "Hatha Yoga · Turma Iniciante", teacher: "Prof. Carol", note: "" },
    { id: "quinta-1830", day: "Quinta-feira", time: "18h30", activity: "Hatha Yoga · Turma Intermediária", teacher: "Prof. Carol", note: "" },
    { id: "sabado-9", day: "Sábado", time: "9h", activity: "Hatha Yoga · Turma Iniciante II", teacher: "Prof. Carol", note: "" },
    { id: "sabado-1030", day: "Sábado", time: "10h30", activity: "Hatha Yoga", teacher: "Prof. Reinor", note: "" },
  ],
};
