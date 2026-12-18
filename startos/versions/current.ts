import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.6.2:0',
  releaseNotes: {
    en_US:
      'Updated Stirling PDF to 3.6.2. Repair now recovers far more broken files, Merge can add a table of contents page, the accessibility editor can embed missing fonts and reorder reading order, PDF to Excel/CSV keeps tables with coloured rows, and thumbnails show text in Japanese, Chinese, Korean, Arabic and other non-embedded fonts. Full notes: https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2',
    es_ES:
      'Stirling PDF actualizado a 3.6.2. Reparar ahora recupera muchos más archivos dañados, Combinar puede añadir una página de índice, el editor de accesibilidad puede incrustar fuentes que faltan y reordenar el orden de lectura, PDF a Excel/CSV conserva las tablas con filas coloreadas y las miniaturas muestran el texto en japonés, chino, coreano, árabe y otras fuentes no incrustadas. Notas completas: https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2',
    de_DE:
      'Stirling PDF auf 3.6.2 aktualisiert. Reparieren stellt nun deutlich mehr beschädigte Dateien wieder her, Zusammenführen kann eine Inhaltsverzeichnisseite hinzufügen, der Barrierefreiheits-Editor kann fehlende Schriftarten einbetten und die Lesereihenfolge ändern, PDF zu Excel/CSV behält Tabellen mit farbigen Zeilen bei, und Miniaturansichten zeigen Text in Japanisch, Chinesisch, Koreanisch, Arabisch und anderen nicht eingebetteten Schriftarten. Vollständige Hinweise: https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2',
    pl_PL:
      'Zaktualizowano Stirling PDF do wersji 3.6.2. Naprawa odzyskuje teraz znacznie więcej uszkodzonych plików, Scalanie może dodać stronę spisu treści, edytor dostępności potrafi osadzać brakujące czcionki i zmieniać kolejność czytania, konwersja PDF do Excel/CSV zachowuje tabele z kolorowymi wierszami, a miniatury pokazują tekst w czcionkach japońskich, chińskich, koreańskich, arabskich i innych nieosadzonych. Pełne informacje: https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2',
    fr_FR:
      'Mise à jour de Stirling PDF vers la version 3.6.2. La réparation récupère désormais beaucoup plus de fichiers endommagés, la fusion peut ajouter une page de table des matières, l’éditeur d’accessibilité peut incorporer les polices manquantes et réordonner l’ordre de lecture, la conversion PDF vers Excel/CSV conserve les tableaux à lignes colorées, et les miniatures affichent le texte en japonais, chinois, coréen, arabe et autres polices non incorporées. Notes complètes : https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
