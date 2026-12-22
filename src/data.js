export const WA = '2348092253128';
export const PHONE_DISPLAY = '0809 225 3128';
export const PHONE_TEL = '+2348092253128';
export const A = import.meta.env.BASE_URL + 'assets/';
export const IMG = import.meta.env.BASE_URL + 'img/';

// Sample menu: slots for Rex's real dishes and prices.
const slot = (cat, n, price) => ({ id: `${cat}-${n}`, name: `Your dish ${n}`, note: 'Rex adds the real dish here', price });
export const MENU = [
  { id: 'shawarma', label: 'Shawarma', items: [slot('shawarma', 1, 4500), slot('shawarma', 2, 5000), slot('shawarma', 3, 5500), slot('shawarma', 4, 6000)] },
  { id: 'grills', label: 'Grills', items: [slot('grills', 1, 4000), slot('grills', 2, 6500), slot('grills', 3, 8000)] },
  { id: 'sides', label: 'Sides', items: [slot('sides', 1, 1500), slot('sides', 2, 2000)] },
  { id: 'drinks', label: 'Drinks', items: [slot('drinks', 1, 700), slot('drinks', 2, 1000)] },
];
export const ALL = MENU.flatMap((c) => c.items);

// Real Google reviews of Rex grills and shawarma.
export const REVIEWS = [
  ['Precious Ekwuribe', 'Rex shawarma is the best sharwama I have eaten in Uyo. Like for real, their sharwama is a whole taste of goodness.'],
  ['Jnr Rio', 'Best shawarma in uyo, with an exquisite taste'],
  ['Phavour', 'Each time I crave shawarma, I go here to get the best...'],
  ['Sharon Inyang', 'Great sharwama lives here, bring ur friends'],
  ['Sandra Silamaa', 'Best shawarma spot in Uyo'],
  ['Robert Uyon', 'They are on a league of here own'],
  ['Felicia Udosen', 'Rex Sharwarma is the best in uyo!!!!'],
  ['Ini Inwang', "Very nice! It's my usual plug."],
  ['Emmanuel Okon', 'Good food and good customer service'],
  ['Macaulay Iwuala', 'Very tasty sharwama'],
  ['Anie Ikot', 'Loved the shawarma'],
];
export const naira = (n) => '\u20a6' + n.toLocaleString('en-NG');
