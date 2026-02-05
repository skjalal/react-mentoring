type Session = {
  id: string;
  title: string;
  summary: string;
  description: string;
  duration: number;
  date: string;
  image: string;
};

type RouteParam = { id: string };

export type { Session, RouteParam };
