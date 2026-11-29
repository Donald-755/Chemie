# Periodenlabor

Eine Lern-App für die Chemie mit zwei Programmen:

- **Periodenlabor**: das Periodensystem mit Datenblättern, Schalenmodellen, Karteikarten, Quiz, Eingabetraining, Lage-Übung und einer Abruf-Challenge für alle 118 Elemente.
- **Valenzbörse**: Ionen und Bindungen mit Erklärungen, ΔEN-Rechner, Ladungswaage, Steckbriefen zu 39 Ionen, 54 Salzen und 192 Molekülen (jeweils mit Strukturformel und drehbarem 3D-Modell), Karteikarten, Quiz und Formeltraining.

Die App ist eine einzige statische Webseite. Sie braucht keinen Server, keine Datenbank und kein Konto. Nach dem ersten Aufruf funktioniert sie auch offline und lässt sich auf Handy, Tablet und Computer wie eine normale App installieren.

## Online stellen mit GitHub Pages

1. Auf GitHub ein neues Repository anlegen, zum Beispiel `periodenlabor`. Für GitHub Pages mit einem kostenlosen Konto muss es **öffentlich** sein.
2. Alle Dateien und Ordner aus diesem Verzeichnis hochladen.
   - Im Browser: im Repository **Add file → Upload files**, alle Dateien aus der ZIP markieren und hineinziehen, dann **Commit changes**. Es gibt keine Unterordner, alle Dateien liegen auf einer Ebene.
   - Oder per Kommandozeile im Ordner mit den entpackten Dateien:
     ```bash
     git init
     git add .
     git commit -m "Periodenlabor"
     git remote add origin https://github.com/DEIN-NAME/periodenlabor.git
     git branch -M main
     git push -u origin main
     ```
3. Im Repository **Settings → Pages** öffnen. Unter **Build and deployment** bei **Source** „Deploy from a branch“ wählen, dann Branch **main** und Ordner **/ (root)** einstellen und speichern.
4. Nach ein bis zwei Minuten ist die App erreichbar unter
   `https://DEIN-NAME.github.io/periodenlabor/`

## Als App installieren

- **Chrome oder Edge am Computer:** In der Adresszeile auf das Installieren-Symbol klicken (Bildschirm mit Pfeil) oder im Menü „App installieren“ wählen.
- **Android:** Im Chrome-Menü „App installieren“ bzw. „Zum Startbildschirm hinzufügen“ antippen.
- **iPhone und iPad:** In Safari auf **Teilen** tippen, dann „Zum Home-Bildschirm“.

Ein langer Druck auf das App-Symbol (Android, Desktop) bietet Abkürzungen direkt zum Periodensystem, zur Valenzbörse und zu den Verbindungen.

## Lokal ausprobieren

Die `index.html` lässt sich direkt im Browser öffnen. Offline-Modus und Installation funktionieren aber nur über einen Webserver. Am einfachsten im Projektordner:

```bash
python3 -m http.server 8000
```

Danach `http://localhost:8000` öffnen.

## Aktualisieren

Geänderte Dateien hochladen bzw. committen und pushen. GitHub Pages veröffentlicht die neue Version automatisch. Bereits installierte Apps laden sie beim nächsten Start im Hintergrund und zeigen sie ab dem darauffolgenden Start an.

Soll die neue Version sofort und vollständig neu geladen werden, in `sw.js` den Wert `VERSION` erhöhen (zum Beispiel von `'v1'` auf `'v2'`). Kommen neue Dateien hinzu, müssen sie in die Liste `ASSETS` in `sw.js`, damit sie auch offline verfügbar sind.

## Lernstand und Datenschutz

Der Lernstand (Lernboxen, Einstellungen) wird nur im Browser des jeweiligen Geräts gespeichert (`localStorage`). Es werden keine Daten an einen Server übertragen, und die App lädt keine Inhalte von fremden Servern; auch die Schrift liegt im Repository. Wer den Browserspeicher löscht oder das Gerät wechselt, beginnt mit einem leeren Lernstand.

## Aufbau

Alle Dateien liegen auf einer Ebene, ohne Unterordner:

```
index.html                  die komplette App (HTML, CSS, JavaScript, Daten)
manifest.webmanifest        App-Name, Icons, Farben, Abkürzungen
sw.js                       Service Worker für den Offline-Betrieb
fonts.css                   bindet die Schrift JetBrains Mono ein
jetbrains-mono-*.woff2      Schriftdateien (15 Stück)
OFL-JetBrainsMono.txt       Lizenz der Schrift
icon-*.png, favicon-32.png, apple-touch-icon.png, vb-192.png   App-Icons
```

## Hinweise zu den Inhalten

- Die Sachangaben (Infotexte, Schmelz- und Siedetemperaturen, Atommassen, Elektronegativitäten) wurden mit Quellen wie Wikipedia, chemie.de und PubChem abgeglichen. Sie sind für den Schulunterricht gedacht und ersetzen kein Lehrbuch.
- Strukturformeln und 3D-Geometrien der Moleküle wurden mit der freien Chemie-Bibliothek [RDKit](https://www.rdkit.org/) berechnet. Die 3D-Modelle zeigen jeweils eine typische Form; bewegliche Moleküle können auch andere Formen annehmen.
- Die Gitterbilder der Salze sind aus Ionenradien konstruiert und geben Anordnung und Größenverhältnisse ungefähr wieder.

## Lizenzen

- Schrift: [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) unter der SIL Open Font License 1.1, siehe `OFL-JetBrainsMono.txt`.
- Für den App-Code selbst ist noch keine Lizenz festgelegt. Soll das Projekt von anderen weiterverwendet werden dürfen, eine Lizenzdatei ergänzen (GitHub bietet dafür beim Anlegen einer Datei namens `LICENSE` eine Vorlagenauswahl an).
