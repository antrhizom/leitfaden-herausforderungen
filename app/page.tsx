export default function Home() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12 font-sans">
      {/* Header */}
      <header className="mb-12">
        <h1 className="text-3xl font-bold mb-2">
          Leitfaden: Herausforderungen gestalten
        </h1>
        <p className="text-lg text-gray-600">
          Am Beispiel <strong>Krankenversicherung</strong> – Die eigene
          Police verstehen und optimieren
        </p>
      </header>

      {/* Constructive Alignment Overview */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Constructive Alignment</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Card
            title="Kompetenzziel"
            color="bg-blue-50 border-blue-200"
            items={[
              "Die Lernenden analysieren ihre eigene Krankenversicherungspolice und leiten konkrete Optimierungsmassnahmen ab (K4 Analyse).",
            ]}
          />
          <Card
            title="Lernaktivität"
            color="bg-green-50 border-green-200"
            items={[
              "Vollständige Handlung: Informieren, Planen, Entscheiden, Ausführen, Kontrollieren, Reflektieren",
            ]}
          />
          <Card
            title="Leistungsüberprüfung"
            color="bg-amber-50 border-amber-200"
            items={[
              "Formativ: Peer-Feedback auf Optimierungsvorschlag",
              "Summativ: Begründeter Massnahmenplan (offenes Produkt)",
            ]}
          />
        </div>
        <p className="mt-4 text-sm text-gray-500 text-center italic">
          In der Mitte steht der Situationsbezug: Die Herausforderung
        </p>
      </section>

      {/* Die Herausforderung */}
      <section className="mb-10 bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-3">Die Herausforderung</h2>
        <blockquote className="border-l-4 border-blue-500 pl-4 italic text-lg">
          Du hast soeben deine erste eigene Krankenversicherungspolice
          erhalten. Die Prämie scheint hoch – aber stimmt dein Modell
          überhaupt? Welche Franchise passt zu deiner Lebenssituation?
          Welche Zusatzversicherungen brauchst du wirklich – und
          welche kosten dich nur Geld?
        </blockquote>
      </section>

      {/* Case */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">
          Case: Lara, 19, KV-Lernende
        </h2>
        <div className="bg-white border rounded-lg p-6 space-y-2">
          <p>
            <strong>Situation:</strong> Lara wird 19 und muss ihre
            Krankenversicherung selbst wählen. Ihre Eltern hatten sie bei
            der CSS mit Franchise 300 und Telemedizin-Modell versichert.
          </p>
          <p>
            <strong>Eckdaten:</strong> Monatsprämie CHF 380.– |
            Franchise CHF 300 | Modell: Telemedizin | Zusatz: Spital
            halbprivat, Zahnversicherung
          </p>
          <p>
            <strong>Frage:</strong> Lara geht selten zum Arzt, verdient als
            Lernende CHF 1{"'"}200/Monat. Wie kann sie ihre Police rechtlich
            korrekt und finanziell sinnvoll optimieren?
          </p>
        </div>
      </section>

      {/* Vollständige Handlung */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">
          Vollständige Handlung – 6 Phasen
        </h2>
        <div className="space-y-4">
          <Phase
            nr={1}
            title="Informieren"
            dauer="20 Min."
            lernende="Eigene Police lesen und Begriffe klären (Franchise, Selbstbehalt, OKP vs. VVG). Digitale Hilfsmittel: Priminfo.admin.ch, KVG-Glossar."
            lehrperson="Stellt Leitfragen bereit. Zeigt Struktur einer Police an einem Beispiel."
          />
          <Phase
            nr={2}
            title="Planen"
            dauer="10 Min."
            lernende="Definieren: Was will ich prüfen? (Franchise? Modell? Zusatzversicherungen?) Erstellen einer kurzen Checkliste."
            lehrperson="Erinnert an Planungsschritt. Stellt Vorlage/Scaffold bereit."
          />
          <Phase
            nr={3}
            title="Entscheiden"
            dauer="5 Min."
            lernende="Wählen den Fokus: z.B. Franchise-Wechsel + Kündigung Zahnversicherung."
            lehrperson="Kurze Rückfrage: Ist die Entscheidung begründet?"
          />
          <Phase
            nr={4}
            title="Ausführen"
            dauer="25 Min."
            lernende="Prämienvergleich durchführen (Priminfo). Kündigungsfristen prüfen (KVG Art. 7). Konkreten Massnahmenplan schreiben."
            lehrperson="Begleitet individuell. Gibt Joker/Scaffolds bei Bedarf."
          />
          <Phase
            nr={5}
            title="Kontrollieren"
            dauer="10 Min."
            lernende="Peer-Review: Tauscht Massnahmenplan mit Partner/in. Prüft auf Vollständigkeit und rechtliche Korrektheit."
            lehrperson="Gibt formatives Feedback. Macht Lernstand sichtbar."
          />
          <Phase
            nr={6}
            title="Reflektieren"
            dauer="10 Min."
            lernende="Was habe ich über meine eigene Versicherung gelernt? Was würde ich im echten Leben tatsächlich ändern?"
            lehrperson="Moderiert kurze Plenumsdiskussion. Sichert Erkenntnisse."
          />
        </div>
      </section>

      {/* Rolle der Lehrperson */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Rolle der Lehrperson</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Gibt Struktur durch die 6 Phasen</li>
          <li>Setzt digitale Hilfsmittel gezielt ein (Priminfo, KI als Erklärhilfe)</li>
          <li>Bietet Scaffolds/Joker für schwächere Lernende</li>
          <li>Begleitet formativ – keine klassische Wissensprüfung</li>
          <li>Sichert am Ende die Erkenntnisse im Plenum</li>
        </ul>
      </section>

      {/* Digitale Hilfsmittel */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Digitale Hilfsmittel</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold">Priminfo.admin.ch</h3>
            <p className="text-sm text-gray-600">
              Offizieller Prämienrechner des BAG zum Vergleichen
            </p>
          </div>
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold">KI-Erklärhilfe</h3>
            <p className="text-sm text-gray-600">
              ChatGPT / Claude zum Klären von Fachbegriffen (KVG, VVG)
            </p>
          </div>
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold">Checklisten-Vorlage</h3>
            <p className="text-sm text-gray-600">
              Digitale Vorlage für den Planungsschritt (z.B. Notion, Word)
            </p>
          </div>
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold">Peer-Feedback-Raster</h3>
            <p className="text-sm text-gray-600">
              Kriterienbasiertes Raster für die Kontrollphase
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-400 border-t pt-6">
        Leitfaden Herausforderungen – bbw – Grundlage zur Weiterarbeit
      </footer>
    </main>
  );
}

function Card({
  title,
  color,
  items,
}: {
  title: string;
  color: string;
  items: string[];
}) {
  return (
    <div className={`border rounded-lg p-4 ${color}`}>
      <h3 className="font-semibold mb-2">{title}</h3>
      <ul className="text-sm space-y-1">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Phase({
  nr,
  title,
  dauer,
  lernende,
  lehrperson,
}: {
  nr: number;
  title: string;
  dauer: string;
  lernende: string;
  lehrperson: string;
}) {
  return (
    <div className="border rounded-lg p-4 flex gap-4">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
        {nr}
      </div>
      <div className="flex-1">
        <div className="flex items-baseline gap-2 mb-1">
          <h3 className="font-semibold text-lg">{title}</h3>
          <span className="text-sm text-gray-500">({dauer})</span>
        </div>
        <div className="grid md:grid-cols-2 gap-3 text-sm">
          <div>
            <span className="font-medium text-green-700">Lernende:</span>{" "}
            {lernende}
          </div>
          <div>
            <span className="font-medium text-blue-700">Lehrperson:</span>{" "}
            {lehrperson}
          </div>
        </div>
      </div>
    </div>
  );
}
