
export interface Wish {
  id: string;
  name: string;
  message: string;
  timestamp: number;
}

export interface RSVP {
  name: string;
  attending: boolean;
  message?: string;
}

export interface WeddingEvent {
  title: string;
  time: string;
  day: string;
  date: string;
  lunarDate: string;
  location: string;
  address: string;
  mapLink: string;
}
