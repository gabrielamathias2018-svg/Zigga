import boneHollandImg from '../assets/images/bone_holland_clean_1795840575039.jpg';
import cintoPretoImg from '../assets/images/cinto_preto_clean_1795841671286.jpg';
import vestidoJeansBrancoImg from '../assets/images/vestido_jeans_branco_verde_1796098003987.jpg';
import vestidoBrancoFrenteImg from '../assets/images/vestido_branco_frente_1796098075454.jpg';
import vestidoBrancoCostasImg from '../assets/images/vestido_branco_costas_1796098075865.jpg';
import vestidoFloralFrenteImg from '../assets/images/vestido_floral_frente_1796163635331.jpg';
import vestidoFloralCostasImg from '../assets/images/vestido_floral_costas_1796163636472.jpg';
import vestidoRendadoFrenteImg from '../assets/images/vestido_rendado_frente_1796171211357.jpg';
import vestidoRendadoCostasImg from '../assets/images/vestido_rendado_costas_1796171210764.jpg';
import vestidoOffwhiteFrenteImg from '../assets/images/vestido_offwhite_frente_1796171427589.jpg';
import vestidoOffwhiteCostasImg from '../assets/images/vestido_offwhite_costas_1796171430379.jpg';

export type ProductCategory =
  | 'Saias e Shorts'
  | 'Croppeds, Blusas e Bodies'
  | 'Camisas e Sobreposições'
  | 'Vestidos'
  | 'Conjuntos'
  | 'Acessórios';

export type AvailabilityStatus =
  | 'nao_definido'
  | 'disponivel'
  | 'reservado'
  | 'esgotado';

export interface Product {
  id: string;
  code: string;
  name: string;
  category: ProductCategory;
  brand?: string;
  size?: string;
  fit?: string;
  color?: string;
  composition?: string;
  pattern?: string;
  fabric?: string;
  pieces?: string;
  style?: string;
  usageSuggestion?: string;
  details?: string;
  image: string | null;
  images?: string[];
  imageLabels?: string[];
  imageRotate?: 90;
  imageFit?: 'contain' | 'cover';
  imageBgClass?: string;
  imageBgClasses?: string[];
  price: number | null;
  stockQuantity: number | null;
  availability: AvailabilityStatus;
  published: boolean;
}

export const STORE_WHATSAPP_NUMBER =
  (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(/\D/g, '') ||
  '5542999452635';

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const CATEGORIES: ProductCategory[] = [
  'Saias e Shorts',
  'Croppeds, Blusas e Bodies',
  'Camisas e Sobreposições',
  'Vestidos',
  'Conjuntos',
  'Acessórios',
];

export const AVAILABILITY_LABELS: Record<AvailabilityStatus, string> = {
  nao_definido: 'Não definido',
  disponivel: 'Disponível',
  reservado: 'Reservado',
  esgotado: 'Esgotado',
};

export const INITIAL_PRODUCTS: Product[] = [
  // SAIAS E SHORTS
  {
    id: 'zg-01',
    code: '01',
    name: 'Mini saia preta Zara',
    category: 'Saias e Shorts',
    brand: 'Zara',
    size: 'M',
    color: 'Preto',
    image: '/assets/aistudio/Photoroom_20261128_010433_17b1eff0.jpeg',
    images: [
      '/assets/aistudio/Photoroom_20261128_010433_17b1eff0.jpeg',
      '/assets/aistudio/Photoroom_20261128_010535_48268c15.jpeg',
    ],
    imageRotate: 90,
    price: 35,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-02',
    code: '02',
    name: 'Saia jeans Herybella',
    category: 'Saias e Shorts',
    size: '40 (M)',
    image: '/assets/aistudio/Photoroom_20261128_011320_2b95937b.jpeg',
    images: [
      '/assets/aistudio/Photoroom_20261128_011320_2b95937b.jpeg',
      '/assets/aistudio/Photoroom_20261128_011357_42e22ad5.jpeg',
    ],
    imageRotate: 90,
    price: 35,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-03',
    code: '03',
    name: 'Saia longa com fenda',
    category: 'Saias e Shorts',
    brand: 'SHEIN',
    size: 'M',
    fit: 'Veste M e G',
    image: null,
    price: 35,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-04',
    code: '04',
    name: 'Shorts de couro sintético',
    category: 'Saias e Shorts',
    size: 'M (40)',
    composition: '94% poliéster e 6% elastano',
    image: null,
    price: 25,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-05',
    code: '05',
    name: 'Shorts preto',
    category: 'Saias e Shorts',
    brand: 'Pool',
    size: '42',
    composition: '100% algodão',
    image: null,
    price: 35,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-06',
    code: '06',
    name: 'Saia jeans',
    category: 'Saias e Shorts',
    brand: 'Contatho',
    size: '44',
    composition: '100% algodão',
    image: '/assets/aistudio/Photoroom_20261128_011007_dc5082f5.jpeg',
    images: [
      '/assets/aistudio/Photoroom_20261128_011007_dc5082f5.jpeg',
      '/assets/aistudio/Photoroom_20261128_011047_a5a1733a.jpeg',
    ],
    imageRotate: 90,
    price: 35,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-07',
    code: '07',
    name: 'Shorts de alfaiataria',
    category: 'Saias e Shorts',
    color: 'Branco',
    size: 'M',
    image: null,
    price: null,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },

  // CROPPEDS, BLUSAS E BODIES
  {
    id: 'zg-08',
    code: '08',
    name: 'Cropped preto',
    category: 'Croppeds, Blusas e Bodies',
    brand: 'SHEIN',
    size: 'M',
    image: '/assets/aistudio/Photoroom_20261201_232100_727c91fa.jpeg',
    price: 20,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-09',
    code: '09',
    name: 'Cropped preto de manga longa com costas abertas',
    category: 'Croppeds, Blusas e Bodies',
    size: 'M',
    image: null,
    price: 20,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-10',
    code: '10',
    name: 'Cropped branco de manga longa',
    category: 'Croppeds, Blusas e Bodies',
    size: 'G',
    image: '/assets/aistudio/Photoroom_20261128_011703_01cda7cf.jpeg',
    price: 30,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-11',
    code: '11',
    name: 'Blusa de manga longa em crochê',
    category: 'Croppeds, Blusas e Bodies',
    color: 'Off-white',
    image: null,
    price: null,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-12',
    code: '12',
    name: 'Cropped Collection',
    category: 'Croppeds, Blusas e Bodies',
    size: 'PP',
    fit: 'Veste até M',
    image: null,
    price: null,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-13',
    code: '13',
    name: 'Body preto decotado',
    category: 'Croppeds, Blusas e Bodies',
    size: 'M',
    image: null,
    price: null,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-14',
    code: '14',
    name: 'Body azul',
    category: 'Croppeds, Blusas e Bodies',
    size: 'M',
    image: null,
    price: null,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-15',
    code: '15',
    name: 'Regata com strass',
    category: 'Croppeds, Blusas e Bodies',
    size: 'P',
    image: null,
    price: null,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-16',
    code: '16',
    name: 'Blusa estampada',
    category: 'Croppeds, Blusas e Bodies',
    brand: 'Jubura',
    size: 'M',
    composition: '100% poliéster',
    image: null,
    price: null,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-17',
    code: '17',
    name: 'Blusa preta',
    category: 'Croppeds, Blusas e Bodies',
    brand: 'Patrícia',
    size: 'P',
    image: null,
    price: null,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },

  // CAMISAS E SOBREPOSIÇÕES
  {
    id: 'zg-18',
    code: '18',
    name: 'Camisa Lua Zen Curvy',
    category: 'Camisas e Sobreposições',
    size: '44',
    composition: '100% poliéster',
    image: null,
    price: null,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-19',
    code: '19',
    name: 'Camisa Shanes',
    category: 'Camisas e Sobreposições',
    size: 'G',
    composition: '100% poliéster',
    usageSuggestion: 'Também pode ser utilizada como saída de praia.',
    image: null,
    price: null,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-20',
    code: '20',
    name: 'Casaquinho de malha estampada',
    category: 'Camisas e Sobreposições',
    brand: 'George',
    size: 'M',
    pattern: 'Oncinha em tons de verde-escuro',
    composition: '96% poliéster e 4% elastano',
    image: null,
    price: null,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-21',
    code: '21',
    name: 'Camisa floral Hering',
    category: 'Camisas e Sobreposições',
    size: 'P',
    color: 'Verde-água claro',
    pattern: 'Floral em tons claros',
    fabric: 'Leve',
    image: null,
    price: null,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },

  // VESTIDOS
  {
    id: 'zg-22',
    code: '22',
    name: 'Vestido Gutiban',
    category: 'Vestidos',
    size: 'P',
    color: 'Verde-esmeralda',
    composition: '100% poliéster',
    details: 'Acompanha tecido para colocar no ombro.',
    image: null,
    price: 65,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-23',
    code: '23',
    name: 'Vestido vermelho com detalhes em lantejoulas',
    category: 'Vestidos',
    size: 'M',
    composition: '100% poliéster',
    details: 'Aplicações de lantejoulas.',
    image: '/assets/aistudio/Photoroom_20261201_192836_977e429e.jpeg',
    images: [
      '/assets/aistudio/Photoroom_20261201_192836_977e429e.jpeg',
      '/assets/aistudio/Photoroom_20261201_192907_44229739.jpeg',
      '/assets/aistudio/Photoroom_20261201_011225_a3cee0a0.jpeg',
    ],
    imageLabels: ['Frente', 'Costas', 'Detalhes'],
    price: 65,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-24',
    code: '24',
    name: 'Vestido preto Marisa',
    category: 'Vestidos',
    size: '42',
    fit: 'Veste P e M',
    composition: '100% poliéster',
    image: null,
    price: 65,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-25',
    code: '25',
    name: 'Vestido vermelho com correntes douradas',
    category: 'Vestidos',
    fit: 'Veste M e G',
    composition: '100% viscose',
    details: 'Correntes decorativas de plástico dourado.',
    image: null,
    price: 65,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-26',
    code: '26',
    name: 'Vestido amarelo-claro floral',
    category: 'Vestidos',
    fit: 'Veste M e G',
    color: 'Amarelo-claro/creme',
    pattern: 'Floral delicada',
    details: 'Babado franzido e tiras nas bordas.',
    image: vestidoFloralFrenteImg,
    images: [vestidoFloralFrenteImg, vestidoFloralCostasImg],
    price: 45,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-27',
    code: '27',
    name: 'Vestido rosa',
    category: 'Vestidos',
    brand: 'Extin',
    size: 'P',
    image: null,
    price: 65,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-28',
    code: '28',
    name: 'Vestido rendado vermelho',
    category: 'Vestidos',
    size: 'G',
    image: vestidoRendadoFrenteImg,
    images: [vestidoRendadoFrenteImg, vestidoRendadoCostasImg],
    price: 65,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-29',
    code: '29',
    name: 'Vestido jeans branco',
    category: 'Vestidos',
    size: 'P',
    fit: 'Veste M',
    image: vestidoJeansBrancoImg,
    imageFit: 'cover',
    price: 45,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-34',
    code: '34',
    name: 'Vestido branco',
    category: 'Vestidos',
    color: 'Branco',
    image: vestidoBrancoFrenteImg,
    images: [vestidoBrancoFrenteImg, vestidoBrancoCostasImg],
    imageFit: 'cover',
    price: 65,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-35',
    code: '35',
    name: 'Vestido rendado off-white',
    category: 'Vestidos',
    size: 'M',
    image: vestidoOffwhiteFrenteImg,
    images: [vestidoOffwhiteFrenteImg, vestidoOffwhiteCostasImg],
    price: 65,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },

  // CONJUNTOS
  {
    id: 'zg-30',
    code: '30',
    name: 'Conjunto de alfaiataria azul',
    category: 'Conjuntos',
    size: 'G',
    pieces: 'Saia e camisa',
    color: 'Azul',
    image: '/assets/aistudio/Photoroom_20261128_011748_0250ab23.jpeg',
    images: [
      '/assets/aistudio/Photoroom_20261128_011748_0250ab23.jpeg',
      '/assets/aistudio/Photoroom_20261128_014520_e51f5217.jpeg',
      '/assets/aistudio/Photoroom_20261128_014547_f42cdace.jpeg',
    ],
    imageLabels: ['Conjunto', 'Camisa', 'Saia'],
    price: 45,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-31',
    code: '31',
    name: 'Conjunto verde-esmeralda para dormir',
    category: 'Conjuntos',
    size: 'M',
    fit: 'Veste G',
    color: 'Verde-esmeralda',
    image: null,
    price: null,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },

  // ACESSÓRIOS
  {
    id: 'zg-32',
    code: '32',
    name: 'Cinto preto com ilhoses e corrente',
    category: 'Acessórios',
    color: 'Preto',
    style: 'Punk/Gótico',
    details: 'Fileira dupla de ilhoses metálicos prateados e corrente decorativa.',
    image: cintoPretoImg,
    price: 25,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
  {
    id: 'zg-33',
    code: '33',
    name: 'Boné Holland',
    category: 'Acessórios',
    image: boneHollandImg,
    price: 25,
    stockQuantity: null,
    availability: 'nao_definido',
    published: false,
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Falha ao ler arquivo de imagem.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Imagem inválida.'));
      img.onload = () => {
        const maxWidth = 900;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}
