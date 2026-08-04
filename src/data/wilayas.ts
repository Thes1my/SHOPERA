export interface Wilaya {
  code: number
  name: string
  homeFee: number // Frais livraison à domicile
  deskFee: number // Frais livraison Stop Desk
}

export const wilayas: Wilaya[] = [
  { code: 1, name: '01 - Adrar', homeFee: 1200, deskFee: 700 },
  { code: 2, name: '02 - Chlef', homeFee: 800, deskFee: 450 },
  { code: 3, name: '03 - Laghouat', homeFee: 1000, deskFee: 600 },
  { code: 4, name: '04 - Oum el Bouaghi', homeFee: 900, deskFee: 500 },
  { code: 5, name: '05 - Batna', homeFee: 900, deskFee: 500 },
  { code: 6, name: '06 - Béjaïa', homeFee: 800, deskFee: 450 },
  { code: 7, name: '07 - Biskra', homeFee: 1000, deskFee: 600 },
  { code: 8, name: '08 - Béchar', homeFee: 1200, deskFee: 700 },
  { code: 9, name: '09 - Blida', homeFee: 600, deskFee: 350 },
  { code: 10, name: '10 - Bouira', homeFee: 700, deskFee: 400 },
  { code: 11, name: '11 - Tamanrasset', homeFee: 1500, deskFee: 900 },
  { code: 12, name: '12 - Tébessa', homeFee: 900, deskFee: 500 },
  { code: 13, name: '13 - Tlemcen', homeFee: 800, deskFee: 450 },
  { code: 14, name: '14 - Tiaret', homeFee: 800, deskFee: 450 },
  { code: 15, name: '15 - Tizi Ouzou', homeFee: 750, deskFee: 400 },
  { code: 16, name: '16 - Alger', homeFee: 500, deskFee: 300 },
  { code: 17, name: '17 - Djelfa', homeFee: 900, deskFee: 500 },
  { code: 18, name: '18 - Jijel', homeFee: 800, deskFee: 450 },
  { code: 19, name: '19 - Sétif', homeFee: 700, deskFee: 400 },
  { code: 20, name: '20 - Saïda', homeFee: 900, deskFee: 500 },
  { code: 21, name: '21 - Skikda', homeFee: 800, deskFee: 450 },
  { code: 22, name: '22 - Sidi Bel Abbès', homeFee: 800, deskFee: 450 },
  { code: 23, name: '23 - Annaba', homeFee: 750, deskFee: 400 },
  { code: 24, name: '24 - Guelma', homeFee: 800, deskFee: 450 },
  { code: 25, name: '25 - Constantine', homeFee: 700, deskFee: 400 },
  { code: 26, name: '26 - Médéa', homeFee: 650, deskFee: 350 },
  { code: 27, name: '27 - Mostaganem', homeFee: 750, deskFee: 400 },
  { code: 28, name: '28 - M\'Sila', homeFee: 800, deskFee: 450 },
  { code: 29, name: '29 - Mascara', homeFee: 750, deskFee: 400 },
  { code: 30, name: '30 - Ouargla', homeFee: 1000, deskFee: 600 },
  { code: 31, name: '31 - Oran', homeFee: 700, deskFee: 400 },
  { code: 32, name: '32 - El Bayadh', homeFee: 1000, deskFee: 600 },
  { code: 33, name: '33 - Illizi', homeFee: 1500, deskFee: 900 },
  { code: 34, name: '34 - Bordj Bou Arréridj', homeFee: 750, deskFee: 400 },
  { code: 35, name: '35 - Boumerdès', homeFee: 600, deskFee: 350 },
  { code: 36, name: '36 - El Tarf', homeFee: 800, deskFee: 450 },
  { code: 37, name: '37 - Tindouf', homeFee: 1300, deskFee: 800 },
  { code: 38, name: '38 - Tissemsilt', homeFee: 700, deskFee: 400 },
  { code: 39, name: '39 - El Oued', homeFee: 1000, deskFee: 600 },
  { code: 40, name: '40 - Khenchela', homeFee: 850, deskFee: 500 },
  { code: 41, name: '41 - Souk Ahras', homeFee: 850, deskFee: 500 },
  { code: 42, name: '42 - Tipaza', homeFee: 600, deskFee: 350 },
  { code: 43, name: '43 - Mila', homeFee: 750, deskFee: 400 },
  { code: 44, name: '44 - Aïn Defla', homeFee: 650, deskFee: 350 },
  { code: 45, name: '45 - Naâma', homeFee: 1000, deskFee: 600 },
  { code: 46, name: '46 - Aïn Témouchent', homeFee: 750, deskFee: 400 },
  { code: 47, name: '47 - Ghardaïa', homeFee: 900, deskFee: 500 },
  { code: 48, name: '48 - Relizane', homeFee: 700, deskFee: 400 },
  { code: 49, name: '49 - Timimoun', homeFee: 1200, deskFee: 700 },
  { code: 50, name: '50 - Bordj Badji Mokhtar', homeFee: 1400, deskFee: 850 },
  { code: 51, name: '51 - Ouled Djellal', homeFee: 900, deskFee: 500 },
  { code: 52, name: '52 - Béni Abbès', homeFee: 1200, deskFee: 700 },
  { code: 53, name: '53 - In Salah', homeFee: 1300, deskFee: 800 },
  { code: 54, name: '54 - In Guezzam', homeFee: 1500, deskFee: 900 },
  { code: 55, name: '55 - Touggourt', homeFee: 1000, deskFee: 600 },
  { code: 56, name: '56 - Djanet', homeFee: 1400, deskFee: 850 },
  { code: 57, name: '57 - El M\'Ghair', homeFee: 950, deskFee: 550 },
  { code: 58, name: '58 - El Meniaa', homeFee: 1100, deskFee: 650 },
]

export const getWilayaByCode = (code: number): Wilaya | undefined => {
  return wilayas.find(w => w.code === code)
}

export const getWilayaByName = (name: string): Wilaya | undefined => {
  return wilayas.find(w => w.name === name)
}