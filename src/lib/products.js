// Seed products – Admin can add unlimited more (stored in localStorage)
export const SEED_PRODUCTS = [
  {
    id: 'bedside-2drawer-white',
    name: '2-Drawer Bedside Table',
    nameEs: 'Mesita de Noche 2 Cajones',
    price: 120,
    category: 'furniture',
    colors: ['White', 'Oak'],
    description: 'Elegant 2-drawer bedside table with soft-close drawers and tapered legs. Perfect for any bedroom.',
    descriptionEs: 'Elegante mesita de noche de 2 cajones con cierre suave y patas cónicas. Perfecta para cualquier dormitorio.',
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80',
    ],
    featured: true,
  },
  {
    id: 'bedside-4legs',
    name: '2-Drawer Bedside Table with 4 Legs',
    nameEs: 'Mesita de Noche 2 Cajones con 4 Patas',
    price: 175,
    category: 'furniture',
    colors: ['Cream', 'White'],
    description: 'Modern bedside table with four slender legs and two spacious drawers.',
    descriptionEs: 'Mesita de noche moderna con cuatro patas delgadas y dos cajones espaciosos.',
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80',
    ],
    featured: true,
  },
  {
    id: 'mattress-premium',
    name: 'Premium Memory Foam Mattress',
    nameEs: 'Colchón Premium de Memory Foam',
    price: 449,
    category: 'mattresses',
    colors: ['White'],
    description: 'Luxurious memory foam mattress for deep, restorative sleep. Multiple sizes available.',
    descriptionEs: 'Colchón de memory foam de lujo para un sueño profundo y reparador. Varias medidas disponibles.',
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
      'https://images.unsplash.com/photo-1505692260076-9d04a8a0f0c5?w=800&q=80',
    ],
    featured: true,
  },
  {
    id: 'sofa-3seater',
    name: 'Classic 3-Seater Sofa',
    nameEs: 'Sofá Clásico de 3 Plazas',
    price: 890,
    category: 'sofas',
    colors: ['Grey', 'Beige', 'Navy'],
    description: 'Timeless 3-seater sofa with deep cushions and solid wood frame. Custom fabrics available.',
    descriptionEs: 'Sofá atemporal de 3 plazas con cojines profundos y estructura de madera maciza.',
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80',
    ],
    featured: true,
  },
  {
    id: 'bed-frame-oak',
    name: 'Oak Platform Bed Frame',
    nameEs: 'Estructura de Cama de Roble',
    price: 599,
    category: 'beds',
    colors: ['Natural Oak', 'Walnut'],
    description: 'Solid oak platform bed with clean lines. No box spring needed.',
    descriptionEs: 'Cama de plataforma de roble macizo con líneas limpias. No necesita somier.',
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80',
    ],
    featured: false,
  },
  {
    id: 'headboard-upholstered',
    name: 'Upholstered Headboard',
    nameEs: 'Cabecero Tapizado',
    price: 249,
    category: 'beds',
    colors: ['Grey', 'Cream', 'Pink'],
    description: 'Soft upholstered headboard available in multiple fabrics and sizes.',
    descriptionEs: 'Cabecero tapizado suave disponible en múltiples tejidos y medidas.',
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    ],
    featured: false,
  },
]

export const CATEGORIES = [
  { id: 'all', label: 'All', labelEs: 'Todo' },
  { id: 'beds', label: 'Beds', labelEs: 'Camas' },
  { id: 'mattresses', label: 'Mattresses', labelEs: 'Colchones' },
  { id: 'sofas', label: 'Sofas', labelEs: 'Sofás' },
  { id: 'furniture', label: 'Furniture', labelEs: 'Muebles' },
]

const STORAGE_KEY = 'beds_sofas_products_v1'

export function loadProducts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch (_) {}
  return SEED_PRODUCTS
}

export function saveProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
}

export function formatPrice(amount) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}
