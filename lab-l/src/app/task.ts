export interface Task {
  id?: string | number;
  title?: string;
  deadline?: Date;
  completed?: boolean;
  archived?: boolean;
}
