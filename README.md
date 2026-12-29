# timerboard-net-fozziesov

A filterable live view of sovereignty timers in EVE Online.

## Running

Requires [Node.js](https://nodejs.org) 18 or newer. There is nothing to install or build.

    npm start

Then open http://localhost:8080. Set `PORT` to change the port, or `HOST=0.0.0.0` to accept
connections from other machines.

## How it works

The browser fetches data directly from [ESI](https://developers.eveonline.com/api-explorer),
so there is no backend and no API key:

- `GET /sovereignty/campaigns`, polled every 15 seconds
- `POST /universe/names`, to turn system and alliance IDs into names (cached until the page is reloaded)

`ESI_COMPATIBILITY_DATE` in `index.html` pins the ESI version the page was written against.

`server.js` only serves static files. Any other web server works too, provided it returns
`index.html` for unknown paths, which filter links such as `/WorldWarBeeII` rely on.
