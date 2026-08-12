# NestJS Project Template

Template reusable untuk project NestJS baru dengan standarisasi struktur:

- Global prefix `/api` (`src/main.ts`)
- `ConfigModule.forRoot` global (`src/app.module.ts`)
- `DatabaseModule` MySQL connection pool dengan `mysql2/promise` (`src/database/`)
- `APIResponse` sebagai bentuk respons standar (`src/common/responses/`)
- `HttpExceptionFilter` global untuk format error (`src/common/filters/`)

## Cara pakai

1. Salin folder ini ke lokasi project baru.
2. Jalankan `npm install`.
3. Buat file `.env` dari `.env.example`: `Copy-Item .env.example .env`, lalu sesuaikan nilai-nilainya.
4. Jalankan `npm run start:dev`.

## Struktur folder

```
src/
├── app.controller.ts
├── app.controller.spec.ts
├── app.module.ts
├── app.service.ts
├── main.ts
├── common/
│   ├── filters/
│   │   └── http-exception.filter.ts
│   └── responses/
│       ├── api-response.interface.ts
│       └── api-response.ts
└── database/
    ├── database.module.ts
    └── database.service.ts
```

## Pola feature module

Buat folder per fitur, contoh pola yang sudah terbukti:

```
src/<feature>/
├── <feature>.module.ts
├── <feature>.controller.ts
├── dto/          # create-*.dto.ts, update-*.dto.ts
├── interfaces/   # <entity>.interface.ts
├── repositories/ # <entity>.repository.ts
└── services/     # <feature>.service.ts
```

## Standar yang perlu diperhatikan

- `@Param` selalu string di runtime — gunakan `ParseIntPipe` untuk id numerik.
- `mysql2` `query()` mengembalikan tuple `[rows, fields]` — selalu destructure elemen pertama.
- Modul yang memakai provider harus meng-import modul penyedianya.
- Impor class yang di-inject jangan pakai `import type` (akan terhapus saat runtime).
