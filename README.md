# Mylasana Website

Statische Mehrseiten-Website für GitHub Pages.

## Struktur

- `/` Startseite
- `/fuer-dich/` Coaching für Privatpersonen
- `/fuer-unternehmen/` Angebote für Unternehmen
- `/ueber-mich/` Über Laura und Mylasana
- `/kontakt/` Kontakt und Kennenlerngespräch
- `/myletter/` Newsletter-Anmeldung (Brevo)
- `/impressum/` und `/datenschutz/` rechtliche Seiten

## Bilder ersetzen

Die farbigen Flächen mit Platzhaltertext werden nach dem Fotoshooting durch echte Bilder ersetzt. Bilder am besten als WebP exportieren, sinnvoll benennen und in `assets/images/` ablegen. Anschließend die jeweilige `<div class="image-placeholder">…</div>` durch ein `<img>` ersetzen.

Für Annes Testimonial die `<div class="portrait-placeholder">Bild von Anne</div>`-Elemente entsprechend ersetzen.

## Kontaktformular

Das Formular öffnet das lokale E-Mail-Programm und übermittelt selbst keine Daten. Es benötigt keinen externen Formulardienst. Falls später ein echtes Browserformular gewünscht ist, müssen Versanddienst und Datenschutzerklärung gemeinsam angepasst werden.

## Veröffentlichung

Den Inhalt dieses Ordners in die Veröffentlichungsquelle des bestehenden GitHub-Pages-Repositories übernehmen. Die enthaltene `CNAME`-Datei erhält die Domain `mylasana.de`.

## Newsletter my.letter

Die neue Seite enthält das bereitgestellte Brevo-Formular in einem iFrame. Der Link ist in `myletter/index.html` hinterlegt. Externe Inhalte werden erst nach einem Klick geladen; das Formular kann auch separat geöffnet werden. Vor Veröffentlichung in Brevo bitte CAPTCHA, bestätigte Domain, Double-Opt-in, Abmeldelink und Tracking-Einstellungen überprüfen. Die Datenschutzerklärung ist als Entwurf ergänzt und muss mit den tatsächlichen Einstellungen und Verträgen abgeglichen werden.

### Vor dem Newsletter-Start prüfen

- Der Datenschutzhinweis beschreibt die vorgesehene Konfiguration, nicht automatisch den aktuellen Zustand des Brevo-Kontos.
- In Brevo anonymes E-Mail-Tracking für Kampagnen und Transaktions-E-Mails auf Ja stellen. Das allein schaltet die Erfolgsmessung nicht ab.
- Einstellungen > Kontakte > Zustimmung zum Pixel-Tracking pro Kontakt: Ja für alle genutzten Versandkanäle; Kontakte mit unbekannter Zustimmung tracken: Nein. Keine Tracking-Einwilligung abfragen, wenn keine optionale Erfolgsmessung gewünscht ist. Prüfen, dass dies auch für Bestätigungs-E-Mails und Automatisierungen gilt. Nur notwendige Versand-/Zustelldaten ohne Einwilligung verarbeiten. Bei Nutzung von SMTP/API die jeweiligen zusätzlichen Anforderungen prüfen.
- Vor Versand einen Testkontakt ohne Tracking-Einwilligung und den tatsächlichen Versand einschließlich Double-Opt-in prüfen.
- Den Brevo-AVV aus den Nutzungsbedingungen dokumentieren und gegebenenfalls die Google-Cloud-Vertragsbedingungen (inkl. Data Processing Addendum) für den verwendeten unsichtbaren reCAPTCHA-v2-Schlüssel prüfen. CAPTCHA-Funktion, zugehörige Domain und tatsächliche Datenverarbeitung beim iFrame überprüfen.
- Die Datenschutzerklärung vor Veröffentlichung auf die bestätigten Einstellungen und Vertragsverhältnisse abstimmen.
