import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.6.0:0',
  releaseNotes: {
    en_US: `Updated Stirling PDF to 3.6.0.

- New: Accessibility tool that checks PDFs against PDF/UA and fixes their tags in the viewer
- New: redesigned certificate signing, with automatic placement into existing signature boxes and a visible signature stamp
- New: common redaction presets (emails, phone numbers, card numbers, IBANs) in Auto Redact, and Bates numbering in Add Page Numbers
- Changed: PDF/A conversion moved out of Convert into its own Prepare for Archive (PDF/A) tool
- Changed: certificate signing with a certificate alias that does not exist now fails instead of signing with the first key
- Fixes for Grayscale, Booklet, Overlay, Split and PDF/X conversion, plus security and stability improvements

[Full release notes](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.0)`,
    es_ES: `Stirling PDF actualizado a 3.6.0.

- Nuevo: herramienta de Accesibilidad que comprueba los PDF frente a PDF/UA y corrige sus etiquetas en el visor
- Nuevo: firma con certificado rediseñada, con colocación automática en los campos de firma existentes y un sello de firma visible
- Nuevo: ajustes predefinidos de redacción comunes (correos, teléfonos, números de tarjeta, IBAN) en Redacción automática, y numeración Bates en Añadir números de página
- Cambio: la conversión a PDF/A sale de Convertir y pasa a su propia herramienta, Preparar para archivo (PDF/A)
- Cambio: firmar con un alias de certificado que no existe ahora falla en lugar de firmar con la primera clave
- Correcciones en Escala de grises, Folleto, Superposición, Dividir y la conversión a PDF/X, además de mejoras de seguridad y estabilidad

[Notas de la versión completas](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.0)`,
    de_DE: `Stirling PDF auf 3.6.0 aktualisiert.

- Neu: Barrierefreiheits-Werkzeug, das PDFs gegen PDF/UA prüft und ihre Tags im Viewer korrigiert
- Neu: überarbeitete Zertifikatssignatur mit automatischer Platzierung in vorhandene Signaturfelder und sichtbarem Signaturstempel
- Neu: gängige Schwärzungsvorlagen (E-Mails, Telefonnummern, Kartennummern, IBANs) in Automatisch schwärzen sowie Bates-Nummerierung in Seitenzahlen hinzufügen
- Geändert: Die PDF/A-Konvertierung ist aus Konvertieren in ein eigenes Werkzeug, Für Archivierung vorbereiten (PDF/A), umgezogen
- Geändert: Signieren mit einem nicht vorhandenen Zertifikatsalias schlägt jetzt fehl, statt mit dem ersten Schlüssel zu signieren
- Fehlerbehebungen für Graustufen, Broschüre, Überlagern, Teilen und PDF/X-Konvertierung sowie Sicherheits- und Stabilitätsverbesserungen

[Vollständige Versionshinweise](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.0)`,
    pl_PL: `Zaktualizowano Stirling PDF do wersji 3.6.0.

- Nowość: narzędzie Dostępność, które sprawdza pliki PDF pod kątem PDF/UA i poprawia ich tagi w przeglądarce
- Nowość: przeprojektowane podpisywanie certyfikatem z automatycznym umieszczaniem w istniejących polach podpisu i widoczną pieczęcią podpisu
- Nowość: popularne szablony redakcji (e-maile, numery telefonów, numery kart, IBAN) w Automatycznej redakcji oraz numeracja Batesa w Dodaj numery stron
- Zmiana: konwersja do PDF/A przeniesiona z Konwertuj do osobnego narzędzia Przygotuj do archiwizacji (PDF/A)
- Zmiana: podpisywanie z nieistniejącym aliasem certyfikatu kończy się teraz błędem zamiast podpisu pierwszym kluczem
- Poprawki w Skali szarości, Broszurze, Nakładce, Podziale i konwersji do PDF/X oraz ulepszenia bezpieczeństwa i stabilności

[Pełne informacje o wydaniu](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.0)`,
    fr_FR: `Mise à jour de Stirling PDF vers la version 3.6.0.

- Nouveau : outil Accessibilité qui vérifie les PDF selon PDF/UA et corrige leurs balises dans la visionneuse
- Nouveau : signature par certificat repensée, avec placement automatique dans les champs de signature existants et tampon de signature visible
- Nouveau : modèles de caviardage courants (e-mails, numéros de téléphone, numéros de carte, IBAN) dans Caviardage automatique, et numérotation Bates dans Ajouter des numéros de page
- Modifié : la conversion PDF/A quitte Convertir pour son propre outil, Préparer pour l’archivage (PDF/A)
- Modifié : signer avec un alias de certificat inexistant échoue désormais au lieu de signer avec la première clé
- Corrections pour Niveaux de gris, Livret, Superposition, Diviser et la conversion PDF/X, ainsi que des améliorations de sécurité et de stabilité

[Notes de version complètes](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.0)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
