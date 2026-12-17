# Third-party assets

Every image, icon and font that ships with the app, with its source and license.
Add a row whenever you add an asset.

| Asset                              | Files                                                                                                                                        | Source                                                        | License                                      |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | -------------------------------------------- |
| "world-pin" icon (the LinkUp logo) | `src/assets/logo.svg`, `public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`, `public/logo192.png`, `public/logo512.png` | [Tabler Icons](https://tabler.io/icons/icon/world-pin) 3.59.0 | MIT, see below                               |
| Material Icons (UI icons)          | via `@mui/icons-material`                                                                                                                    | [Google Material Icons](https://fonts.google.com/icons)       | Apache 2.0                                   |
| Map marker                         | via `leaflet`                                                                                                                                | [Leaflet](https://leafletjs.com)                              | BSD 2-Clause                                 |
| Map tiles                          | loaded at runtime                                                                                                                            | [OpenStreetMap](https://www.openstreetmap.org/copyright)      | ODbL; the maps show the required attribution |

The PNG and ICO icons are rendered from `public/favicon.svg`.

## Tabler Icons license

```
MIT License

Copyright (c) 2020-2026 Paweł Kuna

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
