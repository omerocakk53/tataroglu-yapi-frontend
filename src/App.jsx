import { instagram, projectsFromInstagram } from './data/instagram.js'

export default function App() {
  return (
    <div className="app">
      <header className="site-header">
        <img className="site-logo" src={instagram.logo} alt="Tataroğlu Yapı logosu" />
        <div>
          <strong>{instagram.name}</strong>
          <p>{instagram.bio}</p>
        </div>
        <a className="button" href={instagram.url} target="_blank" rel="noreferrer">
          Instagram
        </a>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">@{instagram.handle}</p>
          <h1>Güçlü temeller, kalıcı değer.</h1>
          <p>
            {instagram.followers.toLocaleString('tr-TR')} takipçi · {instagram.posts} gönderi ·{' '}
            {instagram.following} takip
          </p>
        </section>

        <section className="projects">
          <h2>Projelerimiz</h2>
          <div className="project-grid">
            {projectsFromInstagram.map((project) => (
              <a className="project-card" href={project.url} key={project.name} target="_blank" rel="noreferrer">
                <img src={project.image} alt={`${project.name} görseli`} />
                <span>{project.name}</span>
              </a>
            ))}
          </div>
          <p className="note">
            Logo 683×683 px orijinal dosyayla güncellendi. Proje kapakları Instagram öne
            çıkanlarından alınmıştır (150×150 px); yüksek çözünürlüklü proje fotoğrafları
            müşteriden istenecektir.
          </p>
        </section>
      </main>
    </div>
  )
}
