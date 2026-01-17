export interface Employee {
  id?: number;
  name: string;
  role: string;
  availability?: string;
}

export interface CreateEmployee {
  name: string;
  role: string;
  availability?: string;
}
