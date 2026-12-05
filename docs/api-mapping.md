# API Mapping Guide

This document provides a comprehensive mapping of the backend APIs used by the Manga Online Frontend. All endpoints are relative to the `SERVER_API_BASE` environment variable.

## 🔐 Authentication (`/auth`)

| Method  | Endpoint                       | Description                     | Body/Params                      |
| :------ | :----------------------------- | :------------------------------ | :------------------------------- |
| `POST`  | `/auth/signup`                 | Create a new user account       | `SignupFormData`                 |
| `POST`  | `/auth/login`                  | User login                      | `LoginFormData`                  |
| `GET`   | `/auth/refresh`                | Refresh session token           | -                                |
| `GET`   | `/auth/logout`                 | Terminate session               | -                                |
| `POST`  | `/auth/resend-verification`    | Resend email verification token | `ResendTokenBody`                |
| `PATCH` | `/auth/{process}/{token}`      | Confirm email verification      | `process`, `token`               |
| `POST`  | `/auth/password-forget`        | Request password reset          | `PasswordForgetData`             |
| `PATCH` | `/auth/password-reset/{token}` | Reset password                  | `token` (URL), `password` (Body) |
| `PATCH` | `/auth/update-username`        | Change username                 | `UpdateUsernameFormData`         |
| `PATCH` | `/auth/update-email`           | Change email address            | `EmailFormData`                  |
| `PATCH` | `/auth/update-password`        | Change password                 | `PasswordFormData`               |

## 📚 Manga (`/manga`)

_Note: The internal route constant is `manga`._

| Method   | Endpoint                                    | Description                  | Params/Body                 |
| :------- | :------------------------------------------ | :--------------------------- | :-------------------------- |
| `GET`    | `/manga`                                    | Get all manga                | -                           |
| `GET`    | `/manga?sortBy=views&limit=10`              | Get popular manga            | -                           |
| `GET`    | `/manga?hot=true`                           | Get hot manga                | -                           |
| `GET`    | `/manga/search?q={query}`                   | Search manga by query        | `query`                     |
| `GET`    | `/manga/id/{id}`                            | Get manga details by ID      | `id`                        |
| `GET`    | `/manga/slug/{slug}`                        | Get manga details by slug    | `slug`                      |
| `GET`    | `/manga/slug/{slug}/similar`                | Get similar manga            | `slug`                      |
| `GET`    | `/manga/slug/{slug}/chapters`               | Get paginated chapters       | `slug`, `sortOrder`, `page` |
| `GET`    | `/manga/slug/{slug}/all-chapters`           | Get all chapters for a manga | `slug`                      |
| `GET`    | `/manga/slug/{slug}/chapters/{chapterSlug}` | Get specific chapter details | `slug`, `chapterSlug`       |
| `GET`    | `/manga/mine?page={n}`                      | Manga the user can manage    | `page`                      |
| `POST`   | `/manga`                                    | Create a manga               | `CreateMangaBody` (JSON)    |
| `PATCH`  | `/manga/{id}`                               | Update a manga               | `id`, `UpdateMangaBody`     |
| `DELETE` | `/manga/{id}`                               | Delete a manga               | `id`                        |

### Dashboard manga management

The `/dashboard/manga` page lists manga with `GET /manga/mine` and creates, edits and deletes them. The backend decides which manga the list contains: the user's own manga, or also other users' manga when the user's permissions allow managing them. Edit and delete buttons are shown according to the permissions below. Request types are in `src/features/manga/types/manga.d.ts`; form rules are in `src/features/manga/schemas/manga.schema.ts`.

| Action | Permission (backend)                 | Body                                                                                                       |
| :----- | :----------------------------------- | :--------------------------------------------------------------------------------------------------------- |
| Create | `add_manga`                          | `name`, `slug`, `statusId`; optional `author`, `artist`, `otherNames`, `releaseDate`, `summary`, `caution` |
| Edit   | `edit_manga` or `edit_any_manga`     | `name`, `slug`, `statusId` (the only fields `UpdateMangaDto` accepts)                                      |
| Delete | `delete_manga` or `delete_any_manga` | -                                                                                                          |

The status list comes from `GET /manga/statuses`, which requires `read_manga_statuses`.

The `/dashboard/hot-manga` page is shown to users with the `manage_hot_manga` permission. It lists `GET /manga?hot=true`, searches with `GET /manga/search?q={query}`, and adds or removes a manga with `PATCH /manga/{id}` and body `{ hot: boolean }`.

> **Backend requirement:** hot management works only after the backend accepts `hot` in `UpdateMangaDto`, seeds the `manage_hot_manga` permission, and lets that permission pass `restrictTo('edit_manga', 'edit_any_manga')` and `strictToOwner` on `PATCH /manga/{id}`. Until then the request returns `403`, or `200` with `hot` silently dropped.

## 📖 Chapters (`/chapters`)

| Method | Endpoint                                         | Description                            | Params/Body                |
| :----- | :----------------------------------------------- | :------------------------------------- | :------------------------- |
| `GET`  | `/chapters?mangaId={id}...`                      | Get first chapter of a manga           | `mangaId`                  |
| `GET`  | `/manga/slug/{mangaSlug}/chapters/{chapterSlug}` | Get chapter by slugs (via Manga route) | `mangaSlug`, `chapterSlug` |

## 📝 Posts (`/posts`)

| Method | Endpoint                                           | Description      | Params/Body |
| :----- | :------------------------------------------------- | :--------------- | :---------- |
| `GET`  | `/posts?sortBy=createdAt&sortOrder=DESC&limit={n}` | Get recent posts | `limit`     |

The recent posts response `data` is `RecentPost[]` (`src/features/post/types/post.d.ts`): `Post` fields `id`, `title`, `createdAt`, the author as `user`, `manga` (`name`, `slug`) or `null`, and `commentsCount`.

## 📊 Dashboard (`/dashboard`)

The backend must provide these endpoints. All require an authenticated user with the `view_dashboard` permission and return the standard `{ status, data }` response. Response types are in `src/features/dashboard/types/dashboard.d.ts`.

| Method | Endpoint                       | `data`               | Source models and rules                                                                                                                                                                                                                                                                                                                                 |
| :----- | :----------------------------- | :------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `GET`  | `/dashboard/stats`             | `DashboardStats`     | Counts of `Manga`, `Chapter`, `Page`, `User`; `recent` counts `createdAt` in the last 30 days. `views` is the sum of `Manga.views`. `comments` counts `active` rows of `MangaComment`, `ChapterComment`, `PostComment`. `favorites` and `bookmarks` count manga and chapter records. `rating` is the average and count of `Rating.score` (`0` if none). |
| `GET`  | `/dashboard/growth?months={n}` | `MonthlyGrowth[]`    | New `Manga`, `Chapter`, `User` rows per month, oldest first, including the current month and months with zero.                                                                                                                                                                                                                                          |
| `GET`  | `/dashboard/manga-statuses`    | `MangaStatusCount[]` | `Status` with its number of `Manga`.                                                                                                                                                                                                                                                                                                                    |
| `GET`  | `/dashboard/recent-chapters`   | `RecentChapter[]`    | `Chapter` by `createdAt` descending, with manga `name` and `slug`.                                                                                                                                                                                                                                                                                      |
| `GET`  | `/dashboard/recent-comments`   | `RecentComment[]`    | `active` comments from the three comment models, merged, newest first. `user` exposes only `id`, `username`, `avatar`, `providerId`.                                                                                                                                                                                                                    |

The "most viewed" list reuses `GET /manga?sortBy=views&limit=10`.

---

## 🛠️ Implementation Reference

To find the frontend implementation of these calls, refer to the following directories:

- **Endpoint Maps**: `src/features/[feature]/apis/*.api.ts`
- **Execution Logic**: `src/features/[feature]/services/*.service.api.ts`
- **Types**: `src/features/[feature]/types/`
