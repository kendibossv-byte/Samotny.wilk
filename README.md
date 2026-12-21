# Nocne.Dźwięki

Responsywna strona internetowego radia. Otwórz `index.html` lokalnie albo opublikuj
repozytorium jako statyczną stronę (np. GitHub Pages).

## Konfiguracja

Edytuj `config.js` i uzupełnij adresy HTTPS:

- `streamUrl` — adres strumienia audio.
- `nowPlayingUrl` — opcjonalny adres API z metadanymi zgodnymi z formatem
  `now_playing.song.title` i `now_playing.song.artist`.
- `adminUrl` — opcjonalny adres panelu administracyjnego.

Pozostawienie adresów pustych pozwala wyświetlić stronę bez aktywnego strumienia.
API z metadanymi musi zezwalać na zapytania z domeny strony (CORS).