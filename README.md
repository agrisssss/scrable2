# Vārdu duelis v4
Augšupielādē index.html, rules.html, README.md un database.rules.json GitHub. Firebase Realtime Database Rules sadaļā publicē database.rules.json saturu. Vecā dictionary.js vairs nav vajadzīga.
Vārdu pārbaude ir dalībnieku ziņā. Nākamais dalībnieks pieņem vai apstrīd gājienu; autors labo vai noraida apstrīdējumu. Manas spēles izmanto privātu lietotāja indeksu. Vecākas spēles var pievienot sarakstam, atverot tās pēc koda. Trīs aktīvo spēļu limits tiek pārbaudīts klientā; tas nav servera garantēts limits vienlaicīgi vairākās ierīcēs. Gaidīšanas telpas arī skaitās aktīvas.

## Uzstādīšana
1. Firebase projektā scrable2: Authentication → Sign-in method: Anonymous un Google (Enabled).
2. Authentication → Settings → Authorized domains: agrisssss.github.io.
3. Realtime Database → Rules: aizstāj noteikumus ar database.rules.json saturu un nospied Publish.
4. GitHub repozitorijā agrisssss/scrable2 augšupielādē visus četrus failus saknes mapē; aizstāj vecos failus. Izdzēs dictionary.js, ja tas palicis.
5. Pārbaudi GitHub Pages publicēšanu un atver https://agrisssss.github.io/scrable2/.
6. Pārbaudi viesa un Google pieslēgšanos, spēli ar 2–4 dalībniekiem, apstrīdēšanu, spēļu pārslēgšanu un vēsturi.

Ielādes ekrāns izmanto CSS animāciju ar burtu kauliņiem un aizsedz tehniskos uzrakstus; pēc 20 sekundēm neveiksmīgas ielādes piedāvā mēģināt vēlreiz. JavaScript sintakse un JSON formāts ir pārbaudīti lokāli; Firebase noteikumi un vairāku ierīču darbība nav testēti dzīvajā vidē. Noteikumi latviešu valodā ir kopsavilkums, nevis oficiālais tulkojums.
