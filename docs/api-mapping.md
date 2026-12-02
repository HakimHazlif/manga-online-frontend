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
| `DELETE` | `/manga/{id}`                               | Delete a manga               | `id`                        |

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
