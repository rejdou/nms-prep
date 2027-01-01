# NMS príprava

Statická študijná stránka pre predmet Numerická matematika a štatistika (TUKE FEI).

## Lokálne spustenie

```sh
cd nms-prep
python3 -m http.server 8000
```

Otvor http://localhost:8000/. Stránka funguje aj priamym otvorením `index.html`.

## GitHub Pages

Nahraj obsah tohto priečinka do koreňa repozitára a v Settings → Pages zvoľ vetvu a priečinok `/ (root)`. Všetky cesty sú relatívne.

## Obsah

Obsah je v `data/`. Formát opisuje `docs/data-schema.md`. Kontrola: `node tools/check-data.js`.
