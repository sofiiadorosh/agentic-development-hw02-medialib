# API documentation

## Goal

A person running the project can learn the whole API and try it from one page in the browser, before they have an account. There is no frontend, so the page is a convenient alternative to `curl`.

## Behaviour

Done when:

- **Page:** `/docs` shows a Swagger UI page to everyone, logged in or not.
- **Coverage:** `docs/openapi.yaml` is an OpenAPI description of all 9 existing endpoints (4 under `/auth`, 5 under `/media`), each with its successful response and every error it can return. The page shows this description.
- **Offline:** the page works without an internet connection.
- **Accuracy:** the description matches what the API does today, including the edge cases below. It presents that behaviour as fact, with no "unconfirmed" or "may change" notes.
- **Requests:** every endpoint can be called from the page, including the ones that create, edit and delete. They go to the same server that served the page, so changing `PORT` needs no edit to the description.
- **Warning:** one short sentence in the page's introduction says that requests run against the real database and that deletion is permanent. Requests are sent without an extra confirmation.
- **Examples:** every request with a body has an example that can be sent without editing. Login uses the demo user from `README.md`, `john@doe.com` with the password `password`; registration uses a different fictional email. For editing an item, the person enters the item's `id` themselves.
- **Session:** after registering or logging in from the page, later requests from the page run as that user. After logging out from the page, they no longer do.
- **Language:** the description is in English.
- **Upkeep rule:** `CLAUDE.md` says that an endpoint change is unfinished until `docs/openapi.yaml` is updated with it.
- **README:** `README.md` mentions the page and its address.

## Edge cases

On the page:

- Opening `/docs` without a session works, but calling a protected endpoint from it returns 401, as it does anywhere else.
- A user sees and changes only their own items from the page.
- The login example works only when the demo data is loaded.
- Sending the registration example a second time returns 409, because the email is taken.

At startup:

- If `docs/openapi.yaml` is missing or cannot be parsed, the server does not start and shows a clear error that names the file.
- If the file is valid YAML but not an OpenAPI description, for example an empty file, the server starts. The API works and only the page is broken.

The description states these API behaviours explicitly, because a reader would not guess them:

- A rating sent for an item that is not completed is an error.
- An item can be completed without a rating.
- A rating can be changed but not removed: `rating: null` returns 400.
- The server sets the completion date; the user cannot. Editing a completed item keeps it.
- Moving an item out of completed erases its rating and completion date.
- Unknown query parameters are ignored: `?title=dune` returns the unfiltered list.
- A session lasts 7 days and is not extended by use. Logging out ends only the current session.

## Out of scope

- Changes to API behaviour, validation or error texts. Report bugs found while writing the description to the user and describe the current behaviour.
- Sorting by rating and filtering by type. Each is a separate `ROADMAP.md` task and enters the description when it is built.
- Automated tests, and any automatic check that the description matches the code.
- A separate address that serves the OpenAPI description itself. Only the page is served.
- Custom page design, multiple documentation versions, and publishing beyond the local server.

## Open questions

None for this feature.

Open questions 1 to 8 in `PRD.md` concern the API itself and do not block this feature: the description follows the current behaviour, and changes with it once they are answered.
