// Completar con datos verificados del negocio antes de compartir una demo.
const modernBusiness = {
  name: 'Autolavado El Cuco',
  countryCode: '505',
  localPhoneLength: 8,
  address: 'Calle El Calvario, frente a Súper Express, Masaya',
  phone: '',
  whatsapp: '50586862690',
  instagram: '',
  messenger: '',
  email: '',
  facebook: 'https://www.facebook.com/profile.php?id=100094355573132',
  tiktok: '',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=11.976610%2C-86.092308',
  mapEmbed: 'https://maps.google.com/maps?q=11.976610%2C-86.092308&z=17&output=embed',
};

document.querySelectorAll('[data-contact]').forEach(link => {
  const field = link.dataset.contact;
  const value = modernBusiness[field];
  if (!value) return;
  if (field === 'whatsapp') {
    const message = link.dataset.message || 'Hola, quisiera consultar por un lavado y la disponibilidad.';
    link.href = 'https://wa.me/' + value + '?text=' + encodeURIComponent(message);
    link.hidden = false;
    return;
  }
  link.href = field === 'phone' ? 'tel:' + value : value;
  link.hidden = false;
});

const businessAddress = document.getElementById('business-address');
if (businessAddress && modernBusiness.address) {
  businessAddress.textContent = modernBusiness.address;
}

const businessMap = document.getElementById('business-map');
if (businessMap && modernBusiness.mapEmbed) {
  businessMap.src = modernBusiness.mapEmbed;
  businessMap.hidden = false;
}
