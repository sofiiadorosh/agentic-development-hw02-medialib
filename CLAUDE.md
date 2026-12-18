# mediateka-api

REST API for personal media lists. Runs locally only. `README.md` covers setup, running and the demo user.

## Checks

Run all three after every change; each must exit 0:

```sh
npm run lint
npm run typecheck
npm run format:check
```

`format:check` covers Markdown too.

There are no tests yet. Vitest and Supertest are configured; a Vitest run deletes and recreates `test.db`.

## Reuse before writing new

Each feature is `router → controller → service` plus a `*.schema.ts`. Controllers only map HTTP to service calls; logic and database access live in services.

| Need                                | Use                                                                                              |
| ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| Validate body, query or params      | `validate({ body, query, params })` in `src/middleware/validate.ts`                              |
| Require login, get the current user | `authenticate`, then `getAuthUser(res)` in `src/middleware/authenticate.ts`                      |
| Read, set or clear the cookie       | `readSessionToken`, `setSessionCookie`, `clearSessionCookie` in `src/middleware/authenticate.ts` |
| Hash a session token                | `hashToken` in `src/helpers/hash-token.ts`                                                       |
| Compute status, rating, completedAt | `applyCompletionRule` in `src/media/completion-rule.ts`                                          |
| Shape a media item for a response   | `mediaSelect` in `src/media/media.service.ts`                                                    |
| Return an HTTP error                | Throw `createError(status, message)` from `http-errors`; `errorHandler` formats it               |
| Return a 400 for one field          | Throw a `ZodError` with `path`, as `applyCompletionRule` does                                    |
| Access the database, config or logs | `prisma` in `src/db/prisma.ts`, `env` in `src/config/env.ts`, `logger` in `src/logger.ts`        |

Schemas to reuse or extend:

- `src/media/media.schema.ts`: `mediaTypeSchema`, `mediaStatusSchema`, `ratingSchema`, `createMediaSchema`, `updateMediaSchema`, `listMediaQuerySchema` (status and type filters, rating sort and pagination), `mediaIdParamsSchema`. `titleSchema` is private to the file; export it when another file needs it.
- `src/auth/auth.schema.ts`: `registerSchema`, `loginSchema`. `emailSchema` is private to the file.
- Derive input types with `z.infer`. Use `z.strictObject` for bodies so that unknown fields return 400.

## Pitfalls

- **Validated input:** the parsed body replaces `req.body`, but parsed query and params are in `res.locals.query` and `res.locals.params`. `req.query` and `req.params` stay raw strings.
- **Completion rule:** the database has no constraint on rating, status or title. Pass every write of `status`, `rating` or `completedAt` through `applyCompletionRule`.
- **Clearing a rating:** `rating: null` returns 400. In `applyCompletionRule`, an undefined rating means "keep the current one".
- **Ownership:** put `userId` in the `where` of every media query, writes included. Another user's item returns 404, the same as a missing one.
- **Concurrent PATCH:** `update` in `src/media/media.service.ts` reads, computes, then writes the full completion state without a transaction, so parallel requests can overwrite each other.
- **Unknown query parameters** are silently ignored: `?title=dune` returns the unfiltered list.
- **Prisma errors:** the error handler turns them into 500. Map the expected codes in the service, as the existing code does for `P2002` (409) and `P2025` (404).
- **Environment:** importing `src/config/env.ts`, directly or through `app.ts`, exits the process when `DATABASE_URL` is missing. Run scripts with `node --env-file=.env`.
- **Generated client:** `generated/` is git-ignored Prisma output. Change `prisma/schema.prisma` and regenerate.
- **`npm run db:reset` deletes all data in `dev.db`.** Ask the user before running it.

## Docs

- `PRD.md`: product features, business rules and open questions. Read it before adding or changing API behaviour, validation limits or the data model. If the task depends on an open question, ask the user.
- `ROADMAP.md`: planned tasks in priority order. Read it when choosing or starting the next task.
- `docs/openapi.yaml`: OpenAPI description of every endpoint, shown at `/docs`. Read the matching path before calling an endpoint or changing its request, response or errors, and reuse the shared `components` when adding an endpoint. If it disagrees with the code, the code is what runs: report the mismatch to the user. An endpoint change is unfinished until this file is updated with it.
- `specs/`: one specification per feature. Read the matching file before building, changing or reviewing that feature.
