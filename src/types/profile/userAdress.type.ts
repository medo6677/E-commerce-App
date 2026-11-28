export interface UserAdressI {
  results: number;
  status: string;
  data?: AdressI[];
}

export interface AdressI {
  _id: string;
  name: string;
  details: string;
  phone: string;
  city: string;
}
