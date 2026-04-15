const cats = [
  {
    name: 'Mína',
    age: '2 roky',
    status: 'K adopci',
    story: 'Mazlivá kočička po léčbě, zvyklá na byt a lidskou společnost.',
  },
  {
    name: 'Loki',
    age: '8 měsíců',
    status: 'Hledá domov',
    story: 'Hravý kocourek, který si rychle zvyká a rád objevuje nové věci.',
  },
  {
    name: 'Běla',
    age: '6 let',
    status: 'V dočasné péči',
    story: 'Klidná kočičí dáma vhodná do trpělivého a bezpečného domova.',
  },
];

const waysToHelp = [
  {
    title: 'Adoptujte',
    text: 'Dejte kočce druhou šanci a bezpečný domov, kde bude mít čas si zvyknout.',
  },
  {
    title: 'Dočasná péče',
    text: 'Pomozte jako dočaskář a nabídněte zázemí kočce, která potřebuje klid a péči.',
  },
  {
    title: 'Dobrovolnictví',
    text: 'Pomozte s převozy, péčí, komunikací nebo sdílením příběhů našich koček.',
  },
  {
    title: 'Přispějte',
    text: 'Každý dar pomáhá pokrýt veterinární péči, stelivo, krmení a další potřeby.',
  },
];

const stats = [
  { value: '120+', label: 'Kočkám jsme pomohli' },
  { value: '27', label: 'Aktuálně v péči' },
  { value: '8', label: 'Dočasných péčí' },
  { value: '90+', label: 'Úspěšných adopcí' },
];

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <div className="container nav-row">
          <a href="#top" className="brand" aria-label="O chlup lepší domů">
            <img src="/logo.png" alt="O chlup lepší" className="brand-logo" />
            <div>
              <div className="brand-title">O chlup lepší</div>
              <div className="brand-subtitle">spolek pro záchranu koček, útulek a dočaskování</div>
            </div>
          </a>

          <nav className="nav-links">
            <a href="#onas">O nás</a>
            <a href="#pomahame">Jak pomáháme</a>
            <a href="#adopce">Adopce</a>
            <a href="#podpora">Podpora</a>
            <a href="#kontakt">Kontakt</a>
          </nav>

          <a href="#podpora" className="button button-primary header-cta">
            Chci pomoci
          </a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">Kočky v bezpečí, péče a nový začátek</div>
            <h1>Zachraňujeme kočky a hledáme jim bezpečí, péči a nový domov.</h1>
            <p className="lead">
              Jsme spolek O chlup lepší. Zaměřujeme se na záchranu koček, kočičí útulek a
              dočaskování. Pomáháme opuštěným, nemocným i nechtěným kočkám dostat se do bezpečí a
              najít lepší budoucnost.
            </p>
            <div className="button-row">
              <a href="#adopce" className="button button-primary">
                Zobrazit kočky k adopci
              </a>
              <a href="#onas" className="button button-secondary">
                Zjistit, jak pomáháme
              </a>
            </div>
          </div>

          <div className="hero-cards">
            <article className="photo-card">
              <img
                src="https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=1200&q=80"
                alt="Kočka v bezpečném prostředí"
              />
              <h3>Každá kočka má dostat šanci</h3>
              <p>Přijímáme kočky, které potřebují akutní pomoc, léčbu, dočasnou péči nebo bezpečné zázemí.</p>
            </article>

            <article className="photo-card dark-card offset-card">
              <img
                src="https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=1200&q=80"
                alt="Kočka v dočasné péči"
              />
              <h3>Transparentní pomoc</h3>
              <p>Sdílíme příběhy koček, průběh péče i konkrétní způsoby, jak nás můžete podpořit.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          {stats.map((item) => (
            <div className="stat-card" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="onas">
        <div className="container two-col">
          <div>
            <div className="section-label">O nás</div>
            <h2>Děláme pro kočky to, co si samy zařídit nedokážou.</h2>
            <p>
              Pomáháme tam, kde je potřeba rychlá reakce, bezpečný prostor a dlouhodobá péče.
              Přijímáme kočky z ulice, z nevyhovujících podmínek i od lidí, kteří se o ně už nemohou
              starat.
            </p>
            <p>
              Spolupracujeme s dobrovolníky, dočaskáři i veterináři, protože víme, že každá kočka si
              zaslouží druhou šanci.
            </p>
          </div>

          <div className="cards-grid">
            {waysToHelp.map((item) => (
              <article className="info-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark-section" id="pomahame">
        <div className="container">
          <div className="section-label light">Jak pomáháme</div>
          <div className="three-col">
            <article className="dark-info-card">
              <h3>Záchrana a příjem</h3>
              <p>Přijímáme kočky z ulice, z nevhodných podmínek i z krizových situací.</p>
            </article>
            <article className="dark-info-card">
              <h3>Veterinární péče</h3>
              <p>Zajišťujeme vyšetření, léčbu, kastrace i rekonvalescenci podle potřeby.</p>
            </article>
            <article className="dark-info-card">
              <h3>Adopce a dočasky</h3>
              <p>Hledáme vhodné domovy i laskavé dočasné péče, kde kočky získají klid a jistotu.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="adopce">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-label">Adopce</div>
              <h2>Kočky, které právě čekají na svůj domov</h2>
            </div>
            <a href="#kontakt" className="inline-link">
              Mám zájem o adopci →
            </a>
          </div>

          <div className="three-col adoption-grid">
            {cats.map((cat) => (
              <article className="cat-card" key={cat.name}>
                <div className="cat-placeholder" />
                <div className="cat-head">
                  <h3>{cat.name}</h3>
                  <span className="tag">{cat.status}</span>
                </div>
                <div className="cat-age">{cat.age}</div>
                <p>{cat.story}</p>
                <a href="#kontakt" className="button button-secondary button-small">
                  Chci vědět víc o kočce
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section support-section" id="podpora">
        <div className="container support-grid">
          <div>
            <div className="section-label">Podpora</div>
            <h2>Pomozte nám dělat kočkám život o chlup lepší.</h2>
            <p>
              Finanční dary, materiální pomoc i sdílení mají přímý dopad. Díky nim můžeme hradit
              veterinární péči, krmení, stelivo i provoz dočasných péčí pro kočky, které nás potřebují.
            </p>
            <div className="button-row">
              <a href="#kontakt" className="button button-primary">
                Přispět online
              </a>
              <a href="#kontakt" className="button button-secondary">
                Chci pomoci jako dobrovolník
              </a>
            </div>
          </div>

          <aside className="bank-card">
            <h3>Transparentní účet</h3>
            <div className="bank-box">
              <span>Číslo účtu</span>
              <strong>123.... / 0100</strong>
            </div>
            <div className="bank-box">
              <span>QR platba / Darovací brána</span>
              <p>Sem lze doplnit odkaz na Darujme, transparentní účet nebo jednoduché darovací tlačítko.</p>
            </div>
          </aside>
        </div>
      </section>

      <footer className="site-footer" id="kontakt">
        <div className="container footer-grid">
          <div>
            <div className="footer-brand">O chlup lepší</div>
            <p>
              Spolek pro záchranu koček, kočičí útulek a dočaskování. Zachraňujeme, léčíme a hledáme nové domovy.
            </p>
          </div>
          <div>
            <h4>Kontakt</h4>
            <p>E-mail: info@ochluplepsispolek.cz</p>
            <p>Telefon: +420 777 000 000</p>
            <p>Facebook: ochluplepsi</p>
            <p>Instagram: ochluplepsi</p>
          </div>
          <div>
            <h4>Rychlé odkazy</h4>
            <p>Podmínky adopce</p>
            <p>Dočasná péče</p>
            <p>Dobrovolnictví</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
