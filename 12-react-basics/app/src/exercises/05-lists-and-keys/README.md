# 05 · Lists and Keys

Render a list from an array, with a live search box and a category filter. Edit `FilterableList.jsx`.

## Requirements

`FilterableList({ items })` where each item looks like `{ id: 1, name: 'Apple', category: 'fruit' }`:

1. A search input: `<label htmlFor="search">Search</label>` + `<input id="search" type="search" />`
2. A category `<select>`: `<label htmlFor="category">Category</label>` with options:
   - `All` (value `all`, selected by default)
   - one option per **unique** category found in `items`, in the order they first appear (value and text = the category)
3. A `<ul>` with one `<li>` per visible item showing the item's name, using the item's `id` as the `key`
4. Only show items whose name contains the search text (**case-insensitive**) AND match the selected category
5. A `<p>` that says `Showing X of Y` (X visible, Y total)
6. When nothing matches, show `<p>No matches</p>` instead of the list

```bash
cd 12-react-basics/app
npm test -- 05-lists
```

## Tips

- Keep only the **inputs** in state (the search text and the selected category). The filtered list is **derived**: calculate it during render with `filter`. Don't store it in state!
- Unique categories: `[...new Set(items.map((item) => item.category))]`
