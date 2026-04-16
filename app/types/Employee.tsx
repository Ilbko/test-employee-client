export interface Employee {
  Id: number;
  Name: string;
  ManagerId: number | null;
  Enabled: boolean;
  Subordinates?: Employee[];
}
