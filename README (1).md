# Vārdu duelis — standarta vārdnīcas režīms

## Uzstādīšana GitHub Pages
1. Izpako ZIP. Repozitorija saknē (blakus README.md) augšupielādē **index.html un dictionary.js**, kā arī README.md un database.rules.json. Aizstāj vecos failus. Nav nepieciešams npm vai būvēšanas solis.
2. GitHub → Settings → Pages → Deploy from a branch → main → / (root) → Save (ja Pages jau darbojas, šo soli nevajag atkārtot).
3. Firebase projektā scrable-lv: Authentication → Sign-in method → Anonymous jābūt ieslēgtam. Realtime Database → Rules jābūt publicētiem database.rules.json noteikumiem (ja iepriekšējie noteikumi jau ir publicēti, tie nav mainīti).
4. Atver publicēto HTTPS adresi, nevis lokālu index.html. Ja auth/unauthorized-domain, pievieno GitHub Pages domēnu Firebase Authentication → Settings → Authorized domains.
5. Abiem spēlētājiem pārlādēt lapu (Ctrl+F5). Iesāktās spēles netiek dzēstas; jaunā versija izmanto to pašu Firebase datu struktūru ar papildu proposal un approved laukiem. Veco spēles versiju nelietot kopā ar jauno.
6. Pagaidi “Datubāze: savienota” un “Vārdnīca gatava”. Izveido spēli vai turpini esošo; nosūti saiti otram spēlētājam. Pārbaudei lieto divas atšķirīgas pārlūkprogrammas.

## Vārdnīca
- Standarta režīms: pārbauda visus jaunizveidotos vārdus horizontāli un vertikāli, izmantojot nspell un latviešu Hunspell vārdnīcu.
- Atļauti locījumi, darbības vārdu formas, novecojuši vārdi, apvidvārdi un žargons. Vārdnīca neietver visas šīs formas un kategorijas. Nav atsevišķas kategoriju klasifikācijas.
- Īpašvārdi un saīsinājumi nav atļauti: automātiski bloķē nederīgus simbolus un vārdus, ko vārdnīca atzīst tikai ar lielajiem burtiem. Tas ir aptuvens filtrs, nevis pilnīga īpašvārdu noteikšana; pārējos gadījumos spēlētāji ievēro noteikumus paši.
- Ja vārds nav atrasts, vari piedāvāt gājienu otram spēlētājam. Laukumā redzams piedāvājums, taču punkti un burti vēl netiek mainīti. Otrs apstiprina visus piedāvātos vārdus un gājienu vai noraida to. Noraidot, gājiens atgriežas tā autoram; apstiprinot, punkti un burti tiek saglabāti un jaunie vārdi turpmāk ir derīgi konkrētajā spēles istabā. Lēmuma gaidīšanas stāvoklis saglabājas Firebase.
- Vārdu pārbaudei ir atsevišķs ievades lauks zem spēles laukuma. Vārdnīcas ielādes kļūmes gadījumā vārdu gājieni ir bloķēti; izmanto “Mēģināt vēlreiz”.
- Spēle ielādē vārdnīcu no jsDelivr (aptuveni 1,9 MB datu) un pārbauda vārdus pārlūkprogrammā. Internets nepieciešams arī Firebase. Datu faili nav iekļauti arhīvā; nav jāizveido papildu API atslēga.

## Avoti un licences
- dictionary-lv 2.0.0 (LGPL-2.1): https://github.com/wooorm/dictionaries/tree/main/dictionaries/lv ; licences teksts: https://cdn.jsdelivr.net/npm/dictionary-lv@2.0.0/license
- nspell 2.1.5 (MIT): https://github.com/wooorm/nspell ; licence: https://cdn.jsdelivr.net/npm/nspell@2.1.5/license
- Datu faili: https://cdn.jsdelivr.net/npm/dictionary-lv@2.0.0/index.aff un https://cdn.jsdelivr.net/npm/dictionary-lv@2.0.0/index.dic

## Ierobežojumi un diagnostika
Anonīmā identitāte saglabājas pārlūkprogrammā; nedzēs vietnes datus. Privātajā logā identitāte var pazust, to aizverot. Spēle ir paredzēta savstarpēji uzticamiem spēlētājiem; klients un datubāzes noteikumi nav pilnvērtīga pretkrāpšanās sistēma. Vārdnīcas un Firebase faktiskā tīkla integrācija šajā izstrādes vidē nav pārbaudīta. Ja rodas Permission denied, pārbaudi Firebase Rules un spēlētāja identitāti. Ja vārdnīca neielādējas, pārbaudi, vai pārlūks neblokē cdn.jsdelivr.net.
