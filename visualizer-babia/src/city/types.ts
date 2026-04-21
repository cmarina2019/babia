export type CityItem = {
  id: string;
  name: string;
  height: number;
  color: string;
  time: string; // "step-1"..."step-N"
};

export type CityResponse = {
  meta: { steps: number };
  data: CityItem[];
};