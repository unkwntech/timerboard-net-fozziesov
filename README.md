# timerboard-net-fozziesov

A filterable live view of sovereignty timers in EVE Online.

## Running

Requires [Node.js](https://nodejs.org) 18 or newer. There is nothing to install or build.

    npm start

Then open http://localhost:8080. Set `PORT` to change the port, or `HOST=0.0.0.0` to accept
connections from other machines.

## Hosting

GitHub Pages serves the `master` branch as is, so pushing to it updates the site:

- Main page: https://unkwntech.github.io/timerboard-net-fozziesov/
- Stream overlay: https://unkwntech.github.io/timerboard-net-fozziesov/stream.html

## Filter links

`/?filter=Delve,active` opens the main page with those filters set. Older links that have the
filter in the path, such as `/Delve,active`, are redirected by `404.html`.

## Stream overlay

`/stream.html` shows up to 8 systems in a row, each with a ring that closes as the defender score
rises, on a transparent background. The most defended
system is on the left. If there are more than 8, the timers that start earliest are shown. If a system has several timers, the earliest is shown.

- `?filter=` takes the same terms as the main page, e.g. `/stream.html?filter=Delve,active`.
  Use `|` to pick specific systems: `?filter=1DQ1-A|T5ZI-S`
- `?bg=` sets a flat background for chroma keying: a hex code without the `#`, or a CSS colour name, e.g. `?bg=00ff00`

The "Stream overlay" link on the main page opens it with the current filter.

## How it works

The browser fetches data directly from [ESI](https://developers.eveonline.com/api-explorer),
so there is no backend and no API key:

- `GET /sovereignty/campaigns`, polled every 15 seconds
- `POST /universe/names`, to turn system and alliance IDs into names (cached until the page is reloaded)

`ESI_COMPATIBILITY_DATE` in `js/esi.js` pins the ESI version the pages were written against.

`server.js` only serves static files. Any other web server works too. Have it return
`404.html` for unknown paths if you want older filter links to keep working.
