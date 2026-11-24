// Instagram profilinden 24.11.2026 tarihinde çıkarılan bilgiler.
// Kaynak: https://www.instagram.com/tatarogluyapi/

export const instagram = {
  name: 'Tataroğlu Yapı',
  handle: 'tatarogluyapi',
  url: 'https://www.instagram.com/tatarogluyapi/',
  bio: 'Tataroğlu Grup’un İnşaat sektöründeki alt markasıdır.',
  followers: 1201,
  following: 21,
  posts: 59,
  logo: '/assets/logo.jpg',
  highlights: [
    {
      name: 'Kampanyalarımız',
      url: 'https://www.instagram.com/stories/highlights/18041871602091276/',
    },
    {
      name: 'Mustafapaşa 1',
      image: '/assets/mustafapasa-1.jpg',
      url: 'https://www.instagram.com/stories/highlights/17970132665877358/',
    },
    {
      name: 'Çayırova 1',
      image: '/assets/cayirova-1.jpg',
      url: 'https://www.instagram.com/stories/highlights/18045959297129400/',
    },
  ],
  extractedAt: '2026-11-24',
}

export const projectsFromInstagram = instagram.highlights.filter((item) => item.image)
