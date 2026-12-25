import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.6.3:0',
  releaseNotes: {
    en_US: `Updated Stirling PDF to 3.6.3.

**Features**

- Shared signing: signers can choose their own stamp with a live preview, and sign into an existing field or a custom box
- Annotation tools let you set the style before drawing and remember it; new text boxes match the document’s font and size
- PDF to Excel can put tables on one sheet, one sheet per page, or one sheet per table
- Large PDFs use much less memory when opened in the viewer

**Fixes**

- Form fields can be filled with Cyrillic, Chinese, Arabic, Thai and other non-Latin text
- Split no longer fails or returns the wrong pages when page numbers are out of order
- Repair reports password-protected or unreadable PDFs instead of returning a blank page
- Security and stability improvements

**Breaking changes for API scripts**

- \`/api/v1/security/redact\` has been removed. Use \`/api/v1/security/redact-execute\`, which takes a different request format
- \`/auto-redact\` and \`/redact-execute\` now return an error when text cannot be fully removed, and reject search terms over 4,096 characters

[Full release notes](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.3)`,
    es_ES: `Stirling PDF actualizado a 3.6.3.

**Novedades**

- Firma compartida: cada firmante puede elegir su propio sello con vista previa en directo y firmar en un campo existente o en un recuadro propio
- Las herramientas de anotación permiten definir el estilo antes de dibujar y lo recuerdan; los cuadros de texto nuevos adoptan la fuente y el tamaño del documento
- PDF a Excel puede colocar las tablas en una sola hoja, en una hoja por página o en una hoja por tabla
- Los PDF grandes usan mucha menos memoria al abrirse en el visor

**Correcciones**

- Los campos de formulario se pueden rellenar con texto cirílico, chino, árabe, tailandés y otros alfabetos no latinos
- Dividir ya no falla ni devuelve páginas incorrectas cuando los números de página están desordenados
- Reparar avisa de los PDF ilegibles o protegidos con contraseña en lugar de devolver una página en blanco
- Mejoras de seguridad y estabilidad

**Cambios incompatibles para scripts de la API**

- Se ha eliminado \`/api/v1/security/redact\`. Usa \`/api/v1/security/redact-execute\`, que tiene un formato de solicitud distinto
- \`/auto-redact\` y \`/redact-execute\` ahora devuelven un error cuando el texto no se puede eliminar por completo y rechazan términos de búsqueda de más de 4096 caracteres

[Notas de la versión completas](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.3)`,
    de_DE: `Stirling PDF auf 3.6.3 aktualisiert.

**Neue Funktionen**

- Gemeinsames Signieren: Unterzeichner können ihren eigenen Stempel mit Live-Vorschau wählen und in einem vorhandenen Feld oder einem eigenen Rahmen signieren
- Bei Anmerkungswerkzeugen lässt sich der Stil vor dem Zeichnen festlegen und wird gemerkt; neue Textfelder übernehmen Schriftart und -größe des Dokuments
- PDF zu Excel kann Tabellen auf einem Blatt, einem Blatt pro Seite oder einem Blatt pro Tabelle ablegen
- Große PDFs benötigen beim Öffnen im Betrachter deutlich weniger Speicher

**Fehlerbehebungen**

- Formularfelder lassen sich mit kyrillischem, chinesischem, arabischem, thailändischem und anderem nicht lateinischen Text ausfüllen
- Teilen schlägt bei ungeordneten Seitenzahlen nicht mehr fehl und liefert keine falschen Seiten mehr
- Reparieren meldet passwortgeschützte oder unlesbare PDFs, statt eine leere Seite zurückzugeben
- Verbesserungen bei Sicherheit und Stabilität

**Inkompatible Änderungen für API-Skripte**

- \`/api/v1/security/redact\` wurde entfernt. Verwenden Sie \`/api/v1/security/redact-execute\` mit einem anderen Anfrageformat
- \`/auto-redact\` und \`/redact-execute\` geben nun einen Fehler zurück, wenn Text nicht vollständig entfernt werden kann, und lehnen Suchbegriffe mit mehr als 4096 Zeichen ab

[Vollständige Versionshinweise](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.3)`,
    pl_PL: `Zaktualizowano Stirling PDF do wersji 3.6.3.

**Nowości**

- Wspólne podpisywanie: podpisujący mogą wybrać własny stempel z podglądem na żywo i podpisać się w istniejącym polu lub we własnej ramce
- Narzędzia adnotacji pozwalają ustawić styl przed rysowaniem i go zapamiętują; nowe pola tekstowe przejmują czcionkę i rozmiar z dokumentu
- PDF do Excela może umieszczać tabele w jednym arkuszu, w osobnym arkuszu dla każdej strony lub dla każdej tabeli
- Duże pliki PDF zużywają znacznie mniej pamięci po otwarciu w przeglądarce dokumentów

**Poprawki**

- Pola formularzy można wypełniać cyrylicą oraz tekstem chińskim, arabskim, tajskim i innym niełacińskim
- Dzielenie nie kończy się już błędem ani nie zwraca niewłaściwych stron, gdy numery stron nie są podane po kolei
- Naprawa zgłasza pliki PDF chronione hasłem lub nieczytelne, zamiast zwracać pustą stronę
- Ulepszenia bezpieczeństwa i stabilności

**Niezgodne zmiany dla skryptów API**

- Usunięto \`/api/v1/security/redact\`. Należy używać \`/api/v1/security/redact-execute\`, które ma inny format żądania
- \`/auto-redact\` i \`/redact-execute\` zwracają teraz błąd, gdy tekstu nie da się całkowicie usunąć, i odrzucają wyszukiwane frazy dłuższe niż 4096 znaków

[Pełne informacje o wydaniu](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.3)`,
    fr_FR: `Mise à jour de Stirling PDF vers la version 3.6.3.

**Nouveautés**

- Signature partagée : chaque signataire peut choisir son propre tampon avec aperçu en direct, et signer dans un champ existant ou un cadre personnalisé
- Les outils d’annotation permettent de définir le style avant de dessiner et le mémorisent ; les nouvelles zones de texte reprennent la police et la taille du document
- PDF vers Excel peut placer les tableaux sur une seule feuille, une feuille par page ou une feuille par tableau
- Les PDF volumineux utilisent beaucoup moins de mémoire à l’ouverture dans la visionneuse

**Corrections**

- Les champs de formulaire acceptent le cyrillique, le chinois, l’arabe, le thaï et d’autres écritures non latines
- La division n’échoue plus et ne renvoie plus de mauvaises pages lorsque les numéros de page sont dans le désordre
- La réparation signale les PDF illisibles ou protégés par mot de passe au lieu de renvoyer une page blanche
- Améliorations de la sécurité et de la stabilité

**Changements incompatibles pour les scripts d’API**

- \`/api/v1/security/redact\` a été supprimé. Utilisez \`/api/v1/security/redact-execute\`, dont le format de requête est différent
- \`/auto-redact\` et \`/redact-execute\` renvoient désormais une erreur lorsque le texte ne peut pas être entièrement supprimé, et refusent les termes de recherche de plus de 4 096 caractères

[Notes de version complètes](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.3)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
