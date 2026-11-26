# 04 · Tables

Build a page that shows your study plan as a table.

## Tasks

Create `index.html` with the boilerplate, then:

1. Add an `h1`: `My Study Plan`.
2. Build a table with a `<caption>` of `Weekly schedule`.
3. Use `<thead>` with a header row of `<th scope="col">` cells: `Day`, `Topic`, `Hours`, `Done?`.
4. Use `<tbody>` with a row for each day from Monday to Sunday. Make up topics and hours (use `Rest` for at least one day).
5. Add a `<tfoot>` with a row: `Total` in the first cell, and the total hours in the `Hours` column.
   - Hint: the `Total` cell can span two columns with `colspan="2"`.
6. Below the table, add a second, smaller table comparing 3 programming languages you've heard of (columns: `Language`, `Used for`, `Year created`). Look up the years.

> Tables look plain without CSS. That's fine! You'll style them in the next module. If you want borders now, you can temporarily add `border="1"` to the `<table>` tag (old-school, but handy for checking your structure).

## ✅ Checklist

- [ ] `caption`, `thead`, `tbody`, and `tfoot` are all used
- [ ] Header cells use `th` with `scope="col"`
- [ ] `colspan` is used correctly in the footer
- [ ] Two tables total
- [ ] Validator shows no errors
