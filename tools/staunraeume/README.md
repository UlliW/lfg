# Staunräume – Denkimpulse für die großen Fragen des Lebens

## Testen und Einbinden

- Den Ordner `staunraeume` vollständig entpacken und `index.html` im Browser öffnen.
- Für GitHub Pages den gesamten Ordner `staunraeume` ins bestehende LFG-Tools-Repository kopieren.
- Auf der übergeordneten LFG-Tools-Startseite einen Eintrag **Staunräume** mit Link `staunraeume/index.html` ergänzen.
- Beschreibung: Gedankenreisen zu den großen Fragen des Lebens mit audiovisuellen Impulsen und anschließenden Gesprächsfragen.
- Zielgruppe: Klassen 5–Kursstufe; fächerübergreifend.

## Aufbau

```
staunraeume/
  index.html                Übersicht
  catalog.js                Vier Themenbereiche, Titel, Leitfragen, Dauer und Links
  assets/                   Vorschaubilder für die Übersicht
  reisen/
    kleiner-blauer-punkt/
      index.html            Fertiger Prototyp (Version 5)
    lotterie-der-geburt/
      index.html            Zweite Gedankenreise
      frames-a.png          Bildmotive 1, 2 und 4
      frames-b.png          Bildmotive 5–8
      kitchen.png           Überarbeitetes Bildmotiv 3
      klangraum.mp3         Vom Nutzer bereitgestellte Musik (LotterieAudio.mp3, Dauer angepasst)
    die-vielen-leben-in-dir/
      index.html            Dritte Gedankenreise · 2:20 Minuten
      klassenzimmer.png     Fotorealistischer Rahmen für Anfang und Ende
      zukunft-a.png         Vier Aquarellmotive
      zukunft-b.png         Vier weitere Aquarellmotive
      einsatz.png           Motiv: gemeinsames Baumpflanzen
      klangraum.mp3         Vom Nutzer bereitgestellte Musik (VieleLebenAudio.mp3, Dauer angepasst)
    brief-aus-der-zukunft/
      index.html            Vierte Gedankenreise · 2:22 Minuten
      brief-a.png           Brief, Adressatin und Alltag
      brief-b.png           Mögliche Zukunftswelten und Technik
      klangraum.mp3         Vom Nutzer bereitgestellte Musik (ZukunftAudio.mp3)
```

Jede Reise ist eine eigene HTML-Anwendung. Bilder, Klanglandschaft, Texte und Fragen bleiben vollständig in ihrem Reiseordner. Die erste Reise ist die freigegebene Version 5; ihr Kopfzeilenlink führt zur Übersicht zurück. Die zweite Reise, „Die Lotterie der Geburt“, ist im Themenbereich „Zusammenleben“ verfügbar. Sie verwendet lokale Bilddateien und die vom Nutzer bereitgestellte Musik. Die dritte Reise ist im Bereich „Ich & mein Leben“ verfügbar, die vierte im Bereich „Zukunft & Technik“.

## Weitere Gedankenreisen

In `catalog.js` können beliebig viele Einträge ergänzt werden. Ein Eintrag mit `status: "ready"` und einer relativen `href` wird öffentlich angezeigt. Ideen mit `status: "draft"` erscheinen nicht in der Übersicht.

Für eine neue Reise:
1. Einen neuen Ordner unter `reisen/` anlegen und dort deren `index.html` ablegen.
2. Gegebenenfalls ein Vorschaubild in `assets/` ablegen.
3. Metadaten in `catalog.js` ergänzen und den Status auf `"ready"` setzen.

Die vier Themenbereiche sind von Anfang an sichtbar. Bereits fertige Reisen erscheinen jeweils im gewählten Themenbereich; leere Bereiche sind als „In Vorbereitung“ gekennzeichnet. Es sind kein Server, keine Konten, keine Datenbank und keine Internetverbindung für die Gedankenreisen erforderlich. Die Navigation zu den übergeordneten LFG-Tools benötigt Internet.

## Musik

Die zweite, dritte und vierte Gedankenreise enthalten die jeweils
bereitgestellten Audiodateien unter dem lokalen Namen `klangraum.mp3`.
Die zweite und dritte Musikdatei wurden bei unveränderter Tonhöhe auf
2:30 bzw. 2:20 Minuten Spielzeit angepasst. Die vierte Reise folgt mit
2:22 Minuten der Originaldauer ihrer Musik. Die erste Reise wurde nicht
verändert. Die Musikwiedergabe ist mit der Filmposition synchronisiert.

Auf dem Startbildschirm der dritten Reise lässt sich eine eigene MP3
lokal zum Testen auswählen; es erfolgt kein Upload.

Vor einer öffentlichen Veröffentlichung die Nutzungs- und
Weitergaberechte an den drei bereitgestellten MP3s prüfen sowie
gegebenenfalls die erforderlichen Urheber- und Lizenzhinweise ergänzen.
