import { SmartProduct } from '../models/product.model';

export const SMART_PRODUCTS: SmartProduct[] = [
  {
    id: '300219',
    name: 'Chaussettes de sport hautes RS 100',
    brand: 'DECATHLON',
    sport: 'tennis',
    category: 'socks',
    layout: 'everyday',
    price: 3.99,
    shortPitch: {
      beginner: 'Des chaussettes confortables pour débuter le tennis sans ampoules. Vendues par 3.',
      regular: 'Majorité coton, talon et pointe renforcés : elles tiennent les séances régulières.',
      expert: '79 % coton, bouclette sous le pied, renforts talon/pointe. Lot de 3, ~1,27 €/paire.'
    },
    packOptions: [3],
    durabilityNote: 'Talon et pointe renforcés pour résister au frottement.',
    reparabilityIndex: 3,
    audioSummary:
      'Chaussettes de sport hautes RS 100, lot de 3 paires, 3 euros 99. Talon et pointe renforcés.',
    reviews: [
      { author: 'Léa', level: 'beginner', rating: 5, comment: 'Confortables, parfait pour commencer.' },
      { author: 'Karim', level: 'regular', rating: 4, comment: 'Tiennent bien après plusieurs lavages.' },
      { author: 'Paul', level: 'expert', rating: 4, comment: 'Bon rapport qualité/prix, un peu fines.' }
    ]
  },
  {
    id: '342976',
    name: 'Vélo gravel SRAM Apex 1x12v GRVL AF',
    brand: 'VAN RYSEL',
    sport: 'gravel',
    category: 'bike',
    layout: 'technical',
    price: 1149.99,
    shortPitch: {
      beginner: 'Un vélo pour rouler sur route et chemins, léger et sûr grâce à de bons freins.',
      regular: 'Cadre alu, fourche carbone, 12 vitesses et pneus de 45 mm pour sortir des sentiers.',
      expert:
        'Alu 6061 double épaisseur, fourche carbone, SRAM Apex 1x12 (40T, 11-44), freins hydrauliques 160 mm, Touareg 700x45C tubeless ready, 10,88 kg en M.'
    },
    geometry: [
      { label: 'XS', value: '154 - 165', unit: 'cm' },
      { label: 'S', value: '165 - 173', unit: 'cm' },
      { label: 'M', value: '173 - 180', unit: 'cm' },
      { label: 'L', value: '180 - 188', unit: 'cm' },
      { label: 'XL', value: '188 - 200', unit: 'cm' }
    ],
    components: [
      { label: 'Cadre', value: 'Aluminium 6061 double épaisseur' },
      { label: 'Fourche', value: 'Carbone, pivot aluminium' },
      { label: 'Transmission', value: 'SRAM Apex 1x12, plateau 40T, cassette 11-44' },
      { label: 'Freins', value: 'SRAM Apex D1 hydrauliques, disques 160 mm' },
      { label: 'Pneus', value: 'Hutchinson Touareg 700x45C, tubeless ready' },
      { label: 'Poids', value: '10,88', unit: 'kg (taille M)' }
    ],
    workshopAvailable: true,
    reparabilityIndex: 8,
    audioSummary:
      'Vélo gravel Van Rysel GRVL AF, 1149 euros 99. Transmission SRAM Apex 12 vitesses, freins à disque hydrauliques, 10,9 kilos.',
    reviews: [
      { author: 'Julie', level: 'beginner', rating: 5, comment: 'Facile à prendre en main, je me sens en sécurité.' },
      { author: 'Marc', level: 'regular', rating: 4, comment: 'Très polyvalent, parfait pour le bikepacking.' },
      { author: 'Thomas', level: 'expert', rating: 4, comment: 'Apex 1x12 efficace, je passerais en pédales auto.' }
    ]
  }
];
