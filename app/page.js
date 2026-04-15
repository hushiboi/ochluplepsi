export default function AnimalShelterWebsite() {
  const animals = [
    {
      name: "Mína",
      age: "2 roky",
      story: "Mazlivá kočička po léčbě, zvyklá na byt a lidskou společnost.",
      status: "K adopci",
    },
    {
      name: "Loki",
      age: "8 měsíců",
      story: "Hravý kocourek, který si rychle zvyká a rád objevuje nové věci.",
      status: "Hledá domov",
    },
    {
      name: "Běla",
      age: "6 let",
      story: "Klidná kočičí dáma vhodná do trpělivého a bezpečného domova.",
      status: "V dočasné péči",
    },
  ];

  const helpWays = [
    {
      title: "Adoptujte",
      text: "Dejte kočce druhou šanci a bezpečný domov, kde bude mít čas si zvyknout.",
    },
    {
      title: "Dočasná péče",
      text: "Pomozte jako dočaskář a nabídněte zázemí kočce, která potřebuje klid a péči.",
    },
    {
      title: "Dobrovolnictví",
      text: "Pomozte s převozy, péčí, komunikací nebo sdílením příběhů našich koček.",
    },
    {
      title: "Přispějte",
      text: "Každý dar pomáhá pokrýt veterinární péči, stelivo, krmení a další potřeby.",
    },
  ];

  const numbers = [
    { label: "Kočkám jsme pomohli", value: "120+" },
    { label: "Aktuálně v péči", value: "27" },
    { label: "Dočasných péčí", value: "8" },
    { label: "Úspěšných adopcí", value: "90+" },
  ];

  const catchServices = [
    {
      title: "Konzultace",
      text: "Poradíme, jak postupovat při výskytu toulavých koček ve vašem okolí.",
    },
    {
      title: "Odchyt",
      text: "Zajišťujeme bezpečný odchyt pomocí odchytových klecí.",
    },
    {
      title: "Další péče",
      text: "Zajistíme kastraci, léčbu a případně návrat nebo adopci.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-stone-800">
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            {/* větší logo bez pozadí */}
            <img
              src="/logo.png"
              alt="O chlup lepší"
              className="h-14 w-auto object-contain bg-transparent"
            />
            <div>
              <div className="text-2xl font-semibold tracking-tight">O chlup lepší</div>
              <div className="text-sm text-stone-500">
                spolek pro záchranu koček, útulek a dočaskování
              </div>
            </div>
          </div>

          <nav className="hidden gap-6 text-sm md:flex">
            <a href="#onas" className="hover:text-black">O nás</a>
            <a href="#pomahame" className="hover:text-black">Jak pomáháme</a>
            <a href="#odchyty" className="hover:text-black">Odchyty</a>
            <a href="#adopce" className="hover:text-black">Adopce</a>
            <a href="#podpora" className="hover:text-black">Podpořte nás</a>
            <a href="#kontakt" className="hover:text-black">Kontakt</a>
          </nav>

          <a href="#podpora" className="rounded-2xl bg-stone-900 px-4 py-2 text-sm text-white">
            Chci pomoci
          </a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="mx-auto max-w-7xl px-6 py-20 grid md:grid-cols-2 gap-10">
          <div>
            <h1 className="text-5xl font-semibold leading-tight">
              Každá kočka si zaslouží druhou šanci.
            </h1>
            <p className="mt-6 text-lg text-stone-600">
              Zachraňujeme opuštěné, nemocné a nechtěné kočky. Dáváme jim péči, čas a
              bezpečí, dokud nenajdou svůj nový domov.
            </p>
          </div>

          <div className="rounded-2xl h-72 bg-[url('https://images.unsplash.com/photo-1511044568932-338cba0ad803')] bg-cover" />
        </section>

        {/* PŘÍBĚH */}
        <section className="mx-auto max-w-4xl px-6 py-20">
          <h2 className="text-3xl font-semibold">Příběh, který stojí za tím vším</h2>
          <p className="mt-6 text-lg text-stone-600 leading-8">
            Jednoho podzimního večera jsme dostali zprávu o malé zraněné kočce u krajnice.
            Byla vystrašená, hladová a nikdo si jí nevšímal. Trvalo několik hodin, než se
            ji podařilo odchytit. Dnes? Spí na gauči, přede a má jméno.
          </p>
          <p className="mt-4 text-lg text-stone-600 leading-8">
            Takových příběhů jsou desítky. Každá kočka, která projde našima rukama, má svůj
            vlastní boj — a svůj nový začátek.
          </p>
        </section>

        {/* STATY */}
        <section className="mx-auto max-w-7xl px-6 py-10 grid md:grid-cols-4 gap-4">
          {numbers.map((item) => (
            <div key={item.label} className="bg-stone-100 p-6 rounded-xl">
              <div className="text-3xl font-bold">{item.value}</div>
              <div className="text-sm text-stone-600 mt-2">{item.label}</div>
            </div>
          ))}
        </section>

        {/* ADOPCE */}
        <section id="adopce" className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl font-semibold mb-10">Kočky k adopci</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {animals.map((animal) => (
              <div key={animal.name} className="bg-white p-6 rounded-xl shadow">
                <h3 className="text-xl font-semibold">{animal.name}</h3>
                <p className="text-sm text-stone-500">{animal.age}</p>
                <p className="mt-4 text-stone-600">{animal.story}</p>
                <button className="mt-4 underline">Detail</button>
              </div>
            ))}
          </div>
        </section>

        {/* ODCHYTY */}
        <section id="odchyty" className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl font-semibold">Odchyty</h2>
          <p className="mt-4 text-stone-600 max-w-2xl">
            Pomáháme s odchytem toulavých a plachých koček. Spolupracujeme s obcemi i
            jednotlivci.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {catchServices.map((item) => (
              <div key={item.title} className="bg-white p-6 rounded-xl shadow">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-stone-600">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PODPORA */}
        <section id="podpora" className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl font-semibold">Podpořte nás</h2>
          <p className="mt-4 text-stone-600 max-w-2xl">
            Každý příspěvek znamená krmení, léčbu nebo šanci na lepší život.
          </p>
          <div className="mt-6">
            <div className="text-xl font-semibold">123.... / 0100</div>
          </div>
        </section>
      </main>

      <footer id="kontakt" className="border-t border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
          <div>
            <div className="text-xl font-semibold">O chlup lepší</div>
            <p className="mt-4 max-w-sm text-sm leading-7 text-stone-600">
              Spolek pro záchranu koček, kočičí útulek a dočaskování. Zachraňujeme,
              léčíme a hledáme nové domovy.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-stone-500">
              Kontakt
            </h4>
            <div className="mt-4 space-y-3 text-sm text-stone-600">
              <p>E-mail: info@ochluplepsispolek.cz</p>
              <p>Telefon: +420 777 000 000</p>

              <div className="flex items-center gap-4 pt-2">
                <a
                  href="https://www.facebook.com/people/O-chlup-lep%C5%A1%C3%AD-aneb-zv%C3%AD%C5%99%C3%A1tka-z-hoodu/61552626122371/#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:opacity-70"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22 12.07C22 6.48 17.52 2 12 2S2 6.48 2 12.07c0 5.01 3.66 9.17 8.44 9.93v-7.03H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.58v1.9h2.78l-.44 2.9h-2.34V22c4.78-.76 8.44-4.92 8.44-9.93z" />
                  </svg>
                  Facebook
                </a>

                <a
                  href="https://www.instagram.com/o_chlup_lepsi_docaska/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:opacity-70"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7.75 2h8.5C19.99 2 22 4.01 22 7.75v8.5C22 19.99 19.99 22 16.25 22h-8.5C4.01 22 2 19.99 2 16.25v-8.5C2 4.01 4.01 2 7.75 2zm0 2C5.68 4 4 5.68 4 7.75v8.5C4 18.32 5.68 20 7.75 20h8.5c2.07 0 3.75-1.68 3.75-3.75v-8.5C20 5.68 18.32 4 16.25 4h-8.5zm9.25 2a1 1 0 110 2 1 1 0 010-2zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z" />
                  </svg>
                  Instagram
                </a>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-stone-500">
              Rychlé odkazy
            </h4>
            <div className="mt-4 space-y-2 text-sm text-stone-600">
              <p>Adopce</p>
              <p>Dočasná péče</p>
              <p>Dobrovolnictví</p>
              <p>Odchyty</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
