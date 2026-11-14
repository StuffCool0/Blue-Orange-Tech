export type Enquiry = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  service?: string | null;
  message: string;
  source: "contact";
};

export type Ticket = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  category: string;
  priority: string;
  subject: string;
  description: string;
  status: "open";
};

export type QuoteItem = {
  id: string;
  name: string;
  category: string;
};

export type Quote = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  message?: string | null;
  items: QuoteItem[];
  status: "new";
};
