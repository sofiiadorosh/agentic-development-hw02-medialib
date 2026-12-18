# Filter by type

## Goal

A user can narrow their list to one type, for example to see only their books.

## Behaviour

Done when:

- **Request:** the query parameter `type` filters the list by one type: `book`, `movie`, `series` or `game`. The list then contains only items of that type.
- **Totals:** the totals of items and pages count only the items that match the filter.
- **Status filter:** with both filters, the list contains only items that match the type and the status.
- **Sorting:** with sorting by rating, the list contains only the rated items of that type, and the totals count only them. Without sorting, the filtered list is newest first.
- **Pages:** the filter applies to the whole list, which is then split into pages. A page has 20 items by default and 100 at most.
- **No type requested:** the list is the same as before this feature, with items of all types.
- **Privacy:** a filtered list contains only the user's own items, and the totals count only them.

## Edge cases

- A valid type with no matching items succeeds and returns an empty list with 0 items and 0 pages.
- A page past the end of the filtered list succeeds and has no items; the totals stay correct.

These requests return 400:

- An unknown type, such as `podcast`.
- An empty type.
- A type in a different letter case, such as `Book`.
- `type` sent more than once, even with the same value.

## Out of scope

- Filtering by several types at once.
- Excluding a type, such as everything except games.
- The number of items of each type in the response.
- New types.
- Remembering the filter between requests.
- Changes to how other unknown query parameters are handled: they are still ignored.
- Automated tests. Check the behaviour with manual requests.

## Open questions

None for this feature.
