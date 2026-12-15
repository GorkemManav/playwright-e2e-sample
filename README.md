# Playwright E2E Sample

**English** · [Türkçe](#türkçe)

A small, readable end-to-end test suite written with **Playwright + TypeScript**. It runs against
[Sauce Demo](https://www.saucedemo.com), a public shop that exists for test practice, so anyone can
clone it and run it. It shows how I structure and write UI tests.

## What it covers

| Module                | What is checked                                                                                                         |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `tests/login`         | valid sign-in, four rejected sign-ins (data-driven), and the guard that sends a visitor without a session back to login |
| `tests/inventory`     | name and price sorting, cart badge on add and remove (it disappears at zero instead of showing 0)                       |
| `tests/checkout`      | the form's three required-field messages in order, and a full order whose total equals item total plus tax              |
| `tests/accessibility` | [axe-core](https://github.com/dequelabs/axe-core) scan for serious and critical WCAG 2.2 A/AA findings                  |

Every test runs on **Chromium, Firefox, WebKit and an iPhone 13 viewport**.

## How it is organised

```
config/env.ts            one place for URLs and credentials; an empty env value counts as absent
fixtures/base.fixture.ts a `shopPage` fixture that is already signed in
tests/<module>/
  <module>.spec.ts       test scenarios only
  <module>.page.ts       page object: UI actions and assertions, no test logic
  <module>.locators.ts   every selector lives here, nowhere else
  <module>.cases.ts      case data for data-driven tests
```

Conventions I follow, and the linter enforces where it can:

- **Locator priority:** test id, then role, then text, then CSS. The demo ships `data-test`
  attributes, so `testIdAttribute` is set to `data-test` in the config.
- **Specs hold scenarios only.** Tables of cases go in `.cases.ts`, selectors in `.locators.ts`.
- **No single-letter names** (ESLint `id-length`) and **no nested ternaries**.
- **Web-first assertions** that retry, never fixed sleeps.
- Multi-phase tests use `test.step` so a trace points at the failing phase.
- A page that measures layout (the accessibility scan) waits for it to settle first. An early
  version scanned too soon and failed one run in six on the phone viewport with a `target-size`
  finding; waiting for `load` and `document.fonts.ready` fixed it (20 of 20 passes afterwards).

## Run it

```bash
npm install
npx playwright install
npm test                 # all four projects
npm run test:chromium    # one project
npm run lint && npm run typecheck
```

`SAMPLE_BASE_URL` points the suite at another copy of the shop.

---

## Türkçe

**Playwright + TypeScript** ile yazılmış küçük ve okunaklı bir uçtan uca test paketi. Test
pratiği için hazırlanmış herkese açık bir mağazaya, [Sauce Demo](https://www.saucedemo.com)'ya karşı
çalışır; yani herkes indirip çalıştırabilir. UI testlerini nasıl kurduğumu ve yazdığımı gösterir.

### Neleri kapsar

| Modül                 | Kontrol edilen                                                                                                 |
| --------------------- | -------------------------------------------------------------------------------------------------------------- |
| `tests/login`         | geçerli giriş, reddedilen dört giriş (veri güdümlü) ve oturumsuz ziyaretçinin giriş ekranına geri gönderilmesi |
| `tests/inventory`     | isme ve fiyata göre sıralama, ekle/çıkar ile sepet rozeti (sıfırda "0" göstermez, kaybolur)                    |
| `tests/checkout`      | formun üç zorunlu alan mesajı sırasıyla ve toplamın ürün toplamı + vergiye eşit olduğu tam sipariş             |
| `tests/accessibility` | ciddi ve kritik WCAG 2.2 A/AA bulguları için [axe-core](https://github.com/dequelabs/axe-core) taraması        |

Her test **Chromium, Firefox, WebKit ve iPhone 13 görünümünde** çalışır.

### Yapı ve kurallar

Dosya düzeni yukarıdaki ağaçla aynıdır: `spec` yalnızca senaryoları, `page` UI eylemlerini ve
doğrulamaları, `locators` tüm seçicileri, `cases` veri tablolarını tutar. Locator önceliği test id,
sonra rol, metin ve CSS'tir. Tek harfli değişken adı ve iç içe ternary yoktur, ESLint bunu zorunlu
kılar. Doğrulamalar bekleyen (web-first) doğrulamalardır, sabit bekleme kullanılmaz.

Erişilebilirlik taramasının ilk sürümü sayfa oturmadan taradığı için telefon görünümünde altı
çalıştırmadan birinde `target-size` bulgusuyla başarısız oluyordu. Taramadan önce `load` ve
`document.fonts.ready` beklenince 20 çalıştırmanın 20'sinde geçti.

### Çalıştırma

```bash
npm install
npx playwright install
npm test
```

## License

MIT
