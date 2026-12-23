```
PS C:\Users\Mariam\Downloads\S01> node delivery.js
C:\Users\Mariam\Downloads\S01\delivery.js:16
const decision;
      ^^^^^^^^

SyntaxError: Missing initializer in const declaration
    at wrapSafe (node:internal/modules/cjs/loader:1900:18)
    at Module._compile (node:internal/modules/cjs/loader:1942:20)
    at Object..js (node:internal/modules/cjs/loader:2108:10)
    at Module.load (node:internal/modules/cjs/loader:1690:32)
    at Module._load (node:internal/modules/cjs/loader:1480:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:173:5)
    at node:internal/main/run_main_module:33:47

Node.js v26.14.0
PS C:\Users\Mariam\Downloads\S01> node delivery.js
შეკვეთა 20 ლარია, მანძილი 4 კმ, მიტანა უფასოა.
PS C:\Users\Mariam\Downloads\S01> node delivery.js
შეკვეთა 50 ლარია, მანძილი 10 კმ, მიტანა უფასოა.
PS C:\Users\Mariam\Downloads\S01> node delivery.js
შეკვეთა 15 ლარია, მანძილი 20 კმ, მიტანა 13 ლარი ღირს.
PS C:\Users\Mariam\Downloads\S01> 
```
## სატესტო შემთხვევები

1. წევრი (20 ლარი, 4 კმ): მიტანა უფასოა.
2. დიდი შეკვეთა (50 ლარი, 10 კმ): მიტანა უფასოა.
3. პატარა შეკვეთა შორს (15 ლარი, 20 კმ): მიტანა 13 ლარი ღირს.

## შეცდომა და როგორ გავასწორე

შემხვდა SyntaxError, რადგან const decision; ცარიელი დავტოვე, const-ს კი მნიშვნელობა იმავე ხაზზე სჭირდება.
გავასწორე ასე: const შევცვალე let-ით, რადგან decision მნიშვნელობას მოგვიანებით, if / else-ში იღებს.
