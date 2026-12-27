// CHANGE PHONE, HOST, IMAGES AND APARTMENTS HERE
const SITE = {
  phone: '918861593301',
  phoneText: '+91 88615 93301',
  host: 'Ponnu Kelapanda',
  images: {
    hero: 'images/hero.jpg',
    night: 'images/night.jpg',
    tea: 'images/tea.jpg',
    living: 'images/living.jpg',
    roof: 'images/roof.jpg',
    ac: 'images/ac.jpg',
    lights: 'images/lights.jpg',
    dawn: 'images/dawn.jpg',
    bed: 'images/bed.jpg',
    film: 'images/film.jpg',
    whatsapp: 'images/whatsapp.png'
  },
  apartments: [
    { name: 'Arabica Suite', note: 'Coffee estate facing', booked: false, image: 'images/a1.jpg' },
    { name: 'Robusta Residence', note: 'Sunrise balcony', booked: true, image: 'images/a2.jpg' },
    { name: 'Cauvery Suite', note: 'Calm & family friendly', booked: false, image: 'images/a3.jpg' },
    { name: 'Brahmagiri Residence', note: 'Hill view lounge', booked: false, image: 'images/a4.jpg' },
    { name: 'Iruppu Suite', note: '', booked: true, image: 'images/a5.jpg' },
    { name: 'Nagarhole Residence', note: 'Closest to the rooftop', booked: false, image: 'images/a6.jpg' },
  ]
};

const mount = html => document.getElementById('app').insertAdjacentHTML('beforeend', html);
