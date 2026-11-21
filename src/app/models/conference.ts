// Modèle d'une conférence
export interface Conference {
  id: number;
  picture: string;
  title: string;
  date: Date;
  address: string;
  available_Places: number;
}