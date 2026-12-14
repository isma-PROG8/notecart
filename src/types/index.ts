export interface Item {
  id: string;
  name: string;
  section: string;
  important: boolean;
  checked: boolean;
  }

export interface Purchase {
  id: string;
  date: string;
  items: Item[];
}