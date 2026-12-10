# SauceDemo Automation

Repositori automation test untuk SauceDemo, terdiri dari dua project terpisah:

| Folder | Platform | Tool | Bahasa |
|---|---|---|---|
| [`web/`](./web) | Web | [Playwright](https://playwright.dev) | TypeScript |
| [`mobile/`](./mobile) | Mobile | [WebdriverIO](https://webdriver.io) | TypeScript |

Setiap folder berdiri sendiri: punya `package.json`, dependensi, dan konfigurasi masing-masing.

## Struktur Repositori

```
saucedemo/
├── web/
│   ├── tests/              # spec per fitur (*.spec.ts)
│   ├── pages/              # Page Object Model
│   ├── fixtures/           # custom fixtures
│   ├── test-data/          # data test
│   ├── utils/              # helper
│   └── playwright.config.ts
├── mobile/
│   ├── test/
│   ├── pageobjects/
│   └── wdio.conf.ts
└── README.md
```

## Prasyarat

- [Node.js](https://nodejs.org) LTS (disarankan v20 atau lebih baru)
- npm
- [Allure Report](https://allurereport.org) (untuk laporan)
- Khusus mobile: Appium, Android Studio / Xcode, dan emulator/simulator atau device fisik

## Web (Playwright)

### Instalasi

```bash
cd web
npm install
npx playwright install
```

### Menjalankan test

```bash
# semua test
npx playwright test

# satu file
npx playwright test tests/login.spec.ts

# dengan browser terlihat
npx playwright test --headed

# berdasarkan tag
npx playwright test --grep @smoke

# UI mode (debugging interaktif)
npx playwright test --ui
```

### Laporan Allure

Hasil mentah ditulis ke folder `allure-result`. Folder ini dibersihkan otomatis sebelum run (lewat script `package.json`), supaya hasil run lama tidak menumpuk.

```bash
# buat laporan HTML dari hasil terakhir
npx allure generate allure-result --clean -o allure-report

# buka laporan di browser
npx allure open allure-report
```

Folder `allure-result/` dan `allure-report/` adalah hasil generate dan tidak di-commit ke Git.

## Mobile (WebdriverIO)

### Instalasi

```bash
cd mobile
npm install
```

### Menjalankan test

```bash
npx wdio run wdio.conf.ts
```

> Bagian ini akan dilengkapi seiring project mobile dikembangkan (konfigurasi device/emulator, capabilities, dan lainnya).

## Konvensi

- **Satu fitur, satu file spec**, contoh `login.spec.ts`. Jika sebuah modul membesar, kelompokkan ke subfolder per modul (`tests/login/`).
- **Locator**: utamakan `getByRole` dan `getByTestId`. Hindari XPath dan CSS selector yang rapuh.
- **Page Object**: logika halaman ada di `pages/`, bukan di dalam spec.
- **Test independen**: tidak boleh bergantung pada urutan atau hasil test lain.
- **Tag** untuk memilih suite: `@smoke`, `@regression`.
- **Penamaan**: file dan folder memakai huruf kecil dan tanda hubung (`kebab-case`).

## Menambah Test Baru

1. Buat Page Object di `pages/` jika halaman belum ada.
2. Daftarkan sebagai fixture di `fixtures/` (jika dipakai berulang).
3. Tulis spec di `tests/<nama-fitur>.spec.ts`.
4. Jalankan lokal, pastikan lolos dan stabil.
5. Buat pull request.

## Environment

Salin `.env.example` menjadi `.env` lalu isi sesuai environment yang dituju. Jangan commit file `.env`.

## CI/CD

Pipeline berada di `.github/workflows/`. Detail akan ditambahkan setelah pipeline dibuat.

## Test Report

- GitHub Pages: https://USERNAME.github.io/saucedemo-automation/
- GitLab Pages: <link dari Deploy → Pages>
