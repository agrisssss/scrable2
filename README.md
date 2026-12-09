# Vārdu duelis — 3. versija

1. Firebase projektā scrable2 ieslēdz Google un Anonymous autentifikāciju, autorizē agrisssss.github.io.
2. Realtime Database → Rules: aizstāj noteikumus ar `database.rules.json` saturu un nospied Publish.
3. GitHub repozitorija saknē augšupielādē index.html, dictionary.js, rules.html, database.rules.json un README.md.
4. Izveido jaunu spēli. Iepriekšējās spēles paliek vecajā `games` ceļā; jaunās izmanto `gamesV3`.
5. Pārbaudi vārdnīcas statusu, ievadi “māja”, “skola” un neeksistējošu vārdu. Ja CDN nav pieejams, izmēģini atkārtotu ielādi. Vārdnīca izmanto nspell (MIT) un dictionary-lv (LGPL-2.1), ārējās versijās; lokālo index.aff un index.dic var pēc vajadzības ievietot dictionary/ mapē no https://cdn.jsdelivr.net/npm/dictionary-lv@2.0.0/ kopā ar licences failu.
6. Topā redzami Google profilu publiskie vārdi un mīļākie vārdi, pabeigto spēļu skaits un gala punktu summa. Viesi topā netiek iekļauti. Vienas spēles rezultāts tiek saglabāts ar vienu spēles ID.

Izklaides projekts: spēles stāvokli un punktus aprēķina klienta pārlūks, tāpēc tehniski dalībnieks var manipulēt ar datiem un apskatīt citu burtus. Nav piemērots sacensībām ar likmēm. Pilnīgai aizsardzībai nepieciešams uzticams serveris. Ja kāds dalībnieks pazūd, spēle gaida viņa gājienu; automātiska aizvietošana nav ieviesta.
