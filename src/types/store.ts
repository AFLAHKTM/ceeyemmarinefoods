export interface DeliveryHub {
  id: string;
  name: string;
  city: string;
  state: string;
  pincodes: string[];
  address: string;
  phone: string;
  email: string;
  hours: string;
  coldStorageTemp: string;
  sameDayCutoff: string;
  deliverySlots: string[];
  expressAvailable: boolean;
}
