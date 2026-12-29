// Annonces écrites à la main, le temps de construire le front.
const rows = [
  ['iPhone 13', 'iPhone', '128 Go', 'Comme neuf', 260000, 'Cocody, Abidjan', 60],
  ['Galaxy A54', 'Samsung', '128 Go', 'Neuf', 205000, 'Marcory, Abidjan', 95],
  ['Tecno Spark 10', 'Tecno', '128 Go', 'Neuf', 75000, 'Commerce, Bouaké', 190],
  ['iPhone 11', 'iPhone', '64 Go', 'Occasion', 150000, 'Yopougon, Abidjan', 300],
  ['Infinix Hot 30', 'Infinix', '128 Go', 'Neuf', 85000, 'Koko, Bouaké', 620],
  ['Galaxy A34', 'Samsung', '128 Go', 'Occasion', 120000, 'Plateau, Yamoussoukro', 1100],
  ['Tecno Camon 20', 'Tecno', '256 Go', 'Comme neuf', 130000, 'Centre, Daloa', 1500],
  ['iPhone XR', 'iPhone', '64 Go', 'Occasion', 110000, 'Treichville, Abidjan', 2000],
  ['Redmi Note 12', 'Autre', '128 Go', 'Neuf', 95000, 'Centre, Korhogo', 3000],
  ['Galaxy S21', 'Samsung', '256 Go', 'Occasion', 230000, 'Riviera, Abidjan', 4400],
  ['Infinix Note 30', 'Infinix', '256 Go', 'Comme neuf', 110000, 'Air France, Bouaké', 6000],
  ['iPhone 14 Pro', 'iPhone', '256 Go', 'Comme neuf', 520000, 'Angré, Abidjan', 8000],
  ['Tecno Pop 7', 'Tecno', '64 Go', 'Neuf', 45000, 'Centre, San-Pédro', 12000],
  ['Galaxy A14', 'Samsung', '64 Go', 'Occasion', 65000, 'Gonzagueville, Abidjan', 20000],
]

export const ads = rows
  .map(([title, brand, storage, condition, price, location, minutes], i) => ({
    id: i + 1,
    title, brand, storage, condition, price, location,
    description: 'Téléphone en bon état, débloqué tous réseaux, chargeur inclus. Essai possible sur place avant l’achat.',
    seller: 'Vendeur exemple',
    whatsapp: '07000000' + String(10 + i),
    createdAt: Date.now() - minutes * 60000,
  }))
  .sort((a, b) => b.createdAt - a.createdAt)
