import { DeliveryHub } from '../types/store';

export const HUBS: DeliveryHub[] = [
  {
    id: 'hub-mumbai',
    name: 'Ceeyem Coastal Hub - Mumbai Central',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincodes: ['400001', '400050', '400053', '400058', '400092', '400076', '400028', '400049'],
    address: 'Warehouse 4B, Maritime Cold Chain Terminal, Cotton Green, Mumbai 400033',
    phone: '+91 22 2849 5500',
    email: 'mumbai@ceeyem.com',
    hours: '6:00 AM – 10:00 PM (Everyday)',
    coldStorageTemp: '-22°C Deep Sub-Zero',
    sameDayCutoff: 'Order before 4:00 PM for same-evening delivery',
    deliverySlots: ['7:00 AM - 10:00 AM', '1:00 PM - 4:00 PM', '6:00 PM - 9:00 PM'],
    expressAvailable: true
  },
  {
    id: 'hub-bangalore',
    name: 'Ceeyem Cold Logistics Hub - Bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincodes: ['560001', '560038', '560034', '560100', '560066', '560078', '560004', '560025'],
    address: 'Plot 18, Phase 2, Electronic City Industrial Logistics Park, Bengaluru 560100',
    phone: '+91 80 4112 8820',
    email: 'bangalore@ceeyem.com',
    hours: '6:30 AM – 9:30 PM (Everyday)',
    coldStorageTemp: '-20°C Monitored Chamber',
    sameDayCutoff: 'Order before 3:30 PM for same-evening delivery',
    deliverySlots: ['8:00 AM - 11:00 AM', '2:00 PM - 5:00 PM', '7:00 PM - 10:00 PM'],
    expressAvailable: true
  },
  {
    id: 'hub-kochi',
    name: 'Ceeyem Marine Flagship & Harbour Hub - Kochi',
    city: 'Kochi',
    state: 'Kerala',
    pincodes: ['682001', '682011', '682024', '682036', '682020', '682005', '682028'],
    address: 'Pier Road Maritime Complex, Wellington Island, Kochi 682003',
    phone: '+91 484 266 9911',
    email: 'kochi@ceeyem.com',
    hours: '5:30 AM – 10:00 PM (Direct Harbour Line)',
    coldStorageTemp: '-24°C Cryo-Preservation Zone',
    sameDayCutoff: 'Order before 5:00 PM for 90-minute coastal express',
    deliverySlots: ['6:30 AM - 9:30 AM', '11:30 AM - 2:30 PM', '5:00 PM - 8:30 PM'],
    expressAvailable: true
  },
  {
    id: 'hub-delhi',
    name: 'Ceeyem Cold Air Freight Hub - Delhi NCR',
    city: 'Delhi NCR',
    state: 'Delhi',
    pincodes: ['110001', '110016', '110024', '110048', '110070', '122002', '201301'],
    address: 'Air Cargo Logistics Sector, IGI Airport Express Belt, New Delhi 110037',
    phone: '+91 11 4982 7700',
    email: 'delhi@ceeyem.com',
    hours: '7:00 AM – 9:00 PM (Daily)',
    coldStorageTemp: '-20°C Certified Cold Room',
    sameDayCutoff: 'Order before 2:00 PM for same-day delivery',
    deliverySlots: ['8:00 AM - 12:00 PM', '4:00 PM - 8:00 PM'],
    expressAvailable: true
  },
  {
    id: 'hub-chennai',
    name: 'Ceeyem Bay Gateway Hub - Chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincodes: ['600001', '600028', '600041', '600018', '600085', '600096'],
    address: 'Coromandel Coastal Park, ECR Logistics Node, Chennai 600041',
    phone: '+91 44 2441 3322',
    email: 'chennai@ceeyem.com',
    hours: '6:00 AM – 9:30 PM (Daily)',
    coldStorageTemp: '-22°C Blast Facility',
    sameDayCutoff: 'Order before 4:00 PM for same-evening delivery',
    deliverySlots: ['7:00 AM - 10:00 AM', '1:00 PM - 4:00 PM', '6:00 PM - 9:00 PM'],
    expressAvailable: true
  }
];
