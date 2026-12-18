# Sort by rating

## Goal

A user can order their list by rating, to find what they liked most or least.

## Behaviour

Done when:

- **Request:** the query parameter `sort=rating` on the list turns sorting on.
- **Direction:** `order=desc` sorts from the highest rating to the lowest, `order=asc` from the lowest to the highest. `sort=rating` without `order` sorts from the highest.
- **Rated items only:** a sorted list contains only items that have a rating. The totals of items and pages count only those items.
- **Equal ratings:** items with the same rating go newest first by the date they were added, in both directions.
- **Status filter:** sorting and the status filter work together: the list contains the rated items with that status, in rating order.
- **Pages:** the order applies to the whole list, which is then split into pages. While the list does not change, going through all pages shows every rated item exactly once. The page size stays 20 by default and 100 at most.
- **No sorting requested:** the list is the same as before this feature: newest first, with unrated items included.
- **Privacy:** a sorted list contains only the user's own items.

## Edge cases

- Sorting with the status filter set to planned or in progress succeeds and returns an empty list with 0 items and 0 pages, because only completed items have a rating.
- Sorting a list that has no rated items gives the same empty result.
- An item completed without a rating is absent from the sorted list, even with the status filter set to completed.
- A page past the end of the sorted list succeeds and has no items; the totals stay correct.

These requests return 400, as an invalid status does:

- An unknown or empty value of `sort` or `order`.
- `order` without `sort`.
- `sort` or `order` sent more than once, even with the same value.

## Out of scope

- Sorting by other fields, such as title or completion date.
- Filtering by rating.
- Filtering by type, which is a separate `ROADMAP.md` task.
- Remembering the chosen sorting between requests.
- Changes to the rating rules.
- Automated tests. Check the behaviour with manual requests.

## Open questions

None for this feature.
