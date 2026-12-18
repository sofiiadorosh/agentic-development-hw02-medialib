# mediateka-api: product requirements

## Product

A REST API where a person keeps a personal list of books, movies, series and games: what they plan, what they are in the middle of, and what they finished and how they rate it.

Each user is one person with their own list. There are no other roles. The project is a learning project, runs only locally and has no frontend.

## Features

- **Account:** register, log in, log out, see the current user.
- **List:** add, view, edit and delete items.
- **Browse:** filter by status and type, page through the list, newest first or sorted by rating.
- **Complete:** mark an item as completed, with a rating if wanted.

There are no other features.

## Business rules

### Confirmed by the product owner

- Users never see each other's items.
- A rating is a whole number from 1 to 5.
- Only completed items have a rating.

### Current behaviour, taken from the code

The product owner has not confirmed these one by one. Those marked (Q) have an open question below.

Items:

- An item has a title (1 to 100 characters after trimming) and a type: book, movie, series or game.
  - Source: `src/media/media.schema.ts:7`, `src/media/media.schema.ts:12-13`, `prisma/schema.prisma:11-16`
- The status is planned, in progress or completed. A new item is planned unless the user sets another status.
  - Source: `prisma/schema.prisma:18-22`, `src/media/media.schema.ts:14`, `src/media/completion-rule.ts:20`
- Any status can change to any other. (Q2)
  - Source: `src/media/media.schema.ts:22`, `src/media/completion-rule.ts:20`
- Sending a rating for an item that is not completed is an error.
  - Source: `src/media/completion-rule.ts:22-31`
- An item can be completed without a rating. A rating can be changed later but not removed. (Q3)
  - Source: `src/media/media.schema.ts:15`, `src/media/media.schema.ts:23`, `src/media/completion-rule.ts:38`, `src/media/completion-rule.ts:43`
- The server sets the completion date when an item becomes completed. The user cannot set it. (Q4)
  - Source: `src/media/completion-rule.ts:43`, `src/media/media.service.ts:86-87`, `src/media/media.service.ts:106`, `src/media/media.schema.ts:11-16`, `src/media/media.schema.ts:19-24`
- Editing a completed item keeps its completion date.
  - Source: `src/media/completion-rule.ts:35-41`
- Moving an item out of completed erases its rating and completion date. (Q1)
  - Source: `src/media/completion-rule.ts:22`, `src/media/completion-rule.ts:32`
- Duplicates are allowed, and the type can be changed after creation. (Q5)
  - Source: `prisma/schema.prisma:42-55`, `src/media/media.schema.ts:21`, `src/media/media.service.ts:110`
- Deletion is permanent. (Q6)
  - Source: `src/media/media.service.ts:124-131`

List:

- A page has 20 items by default and 100 at most.
  - Source: `src/media/media.schema.ts:38`
- Unknown filters are ignored. (Q7)
  - Source: `src/media/media.schema.ts:31-39`, `src/middleware/validate.ts:15-17`

Account:

- One account per email; letter case does not matter.
  - Source: `src/auth/auth.schema.ts:3`, `prisma/schema.prisma:26`, `src/auth/auth.service.ts:48-53`
- A password has at least 8 characters.
  - Source: `src/auth/auth.schema.ts:7`
- Registration also logs the user in.
  - Source: `src/auth/auth.service.ts:45-46`, `src/auth/auth.controller.ts:15-16`
- A session lasts 7 days and is not extended by use. Logging out ends only the current session. (Q8)
  - Source: `src/auth/auth.service.ts:9`, `src/auth/auth.service.ts:32`, `src/auth/auth.service.ts:73-75`, `src/auth/auth.service.ts:77-96`

## Open questions

Asked on 2026-12-18 and not answered. Until they are, the current behaviour stays.

1. When an item leaves completed, should its rating and completion date be lost permanently, or come back if it is completed again?
2. Should every status change be allowed, including planned directly to completed?
3. Is completing without a rating intended? Should a user be able to remove a rating and keep the item completed?
4. Should a user be able to enter a past completion date?
5. Should duplicates (same title and type) be allowed? Should the type be editable after creation?
6. Should deletion be permanent?
7. Should an unknown query parameter return an error instead of being ignored?
8. Is a 7-day session without extension the right length?
9. What is planned next for the product?
10. Are automated tests required for new changes? There are none yet.
