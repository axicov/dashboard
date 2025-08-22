export interface DialogData {
  title: string;
  description: string;
  loading: boolean;
  onClick: () => void | Promise<void>;
}
