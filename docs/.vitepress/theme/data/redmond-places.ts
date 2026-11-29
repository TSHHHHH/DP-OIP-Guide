// Places on the Redmond map.
// Coordinates come from OpenStreetMap (nominatim.openstreetmap.org) for each address.
// To add a place: copy one entry, change the values, and check the position on the map.

export type Category = 'campus' | 'regular' | 'asian' | 'home'

export interface Place {
  name: string
  category: Category
  lat: number
  lng: number
  address: string
  /** Short note, for example the distance from The Knoll. */
  note?: string
  /** True if the place is hard to reach without a car. */
  car?: boolean
}

export const categories: Record<Category, { label: string; color: string }> = {
  campus: { label: 'Campus', color: '#c8102e' },
  home: { label: 'Apartments', color: '#7c3aed' },
  regular: { label: 'Groceries', color: '#2563eb' },
  asian: { label: 'Asian groceries', color: '#ea580c' },
}

export const places: Place[] = [
  {
    name: 'DigiPen Institute of Technology',
    category: 'campus',
    lat: 47.6888944,
    lng: -122.1506732,
    address: '9931 Willows Rd NE, Redmond, WA 98052',
    note: 'Campus and library: 6am to midnight, 7 days a week.',
  },

  // TODO: add the 4 apartment complexes (for example The Knoll) with category: 'home'.

  {
    name: 'QFC ("Small" QFC)',
    category: 'regular',
    lat: 47.6756325,
    lng: -122.128488,
    address: '15800 Redmond Way, Redmond, WA 98052',
    note: '~1 km, 15 min walk',
  },
  {
    name: "Trader Joe's",
    category: 'regular',
    lat: 47.6756999,
    lng: -122.1279042,
    address: '15932 Redmond Way, Redmond, WA 98052',
    note: 'Next to QFC. Best place for regular-priced eggs.',
  },
  {
    name: 'QFC ("Big" QFC)',
    category: 'regular',
    lat: 47.6810007,
    lng: -122.1271572,
    address: '8867 161st Avenue Northeast, Redmond, WA 98052',
    note: '~1.7 km, 25 min walk. The movie theater is in this area.',
  },
  {
    name: 'Safeway',
    category: 'regular',
    lat: 47.6708874,
    lng: -122.1109347,
    address: '17246 Redmond Way, Redmond, WA 98052',
    note: '~2.4 km, 35 min walk, recommend bus',
  },
  {
    name: 'Fred Meyer',
    category: 'regular',
    lat: 47.670516,
    lng: -122.1046115,
    address: '17667 NE 76th St, Redmond, WA 98052',
    note: '~2.9 km, 40 min walk, recommend bus',
  },
  {
    name: 'Target',
    category: 'regular',
    lat: 47.6725645,
    lng: -122.1034403,
    address: '17700 NE 76th St, Redmond, WA 98052',
    note: '~3 km, 40 min walk, recommend bus',
  },
  {
    name: 'Costco',
    category: 'regular',
    lat: 47.6742424,
    lng: -122.091565,
    address: '7725 188th Ave NE, Redmond, WA 98052',
    note: '~4 km. Membership required ($65).',
    car: true,
  },
  {
    name: 'H-Mart',
    category: 'asian',
    lat: 47.6703291,
    lng: -122.1158026,
    address: '7589 170th Ave NE, Redmond, WA 98052',
    note: '~2.1 km, 30 min walk',
  },
  {
    name: 'Asian Family Mart',
    category: 'asian',
    lat: 47.6274742,
    lng: -122.1466098,
    address: '14515 NE 20th St, Bellevue, WA 98007',
    note: '~6.1 km, recommend bus/car',
    car: true,
  },
  {
    name: 'T&T Supermarket',
    category: 'asian',
    lat: 47.5728719,
    lng: -122.1725322,
    address: '12620 SE 41st Pl, Bellevue, WA 98006',
    note: '~18.4 km, take car',
    car: true,
  },
]
