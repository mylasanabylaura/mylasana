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

## Newsletter MY.letter

Die neue Seite enthält das bereitgestellte Brevo-Formular in einem iFrame. Der Link ist in `myletter/index.html` hinterlegt. Externe Inhalte werden erst nach einem Klick geladen; das Formular kann auch separat geöffnet werden. Vor Veröffentlichung in Brevo bitte CAPTCHA, bestätigte Domain, Double-Opt-in, Abmeldelink und Tracking-Einstellungen überprüfen. Die Datenschutzerklärung ist als Entwurf ergänzt und muss mit den tatsächlichen Einstellungen und Verträgen abgeglichen werden.
