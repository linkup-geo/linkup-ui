# Third-party assets

Every image, icon and font that ships with the app, with its source and license.
Add a row whenever you add an asset.

| Asset                     | Files                                                                                                                | Source                                                   | License                                      |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------- |
| LinkUp logo and app icons | `src/assets/logo.svg`, `public/favicon.*`, `public/apple-touch-icon.png`, `public/logo*.png`, `public/maskable*.png` | Drawn for this project                                   | Part of this repository                      |
| Map marker                | `src/utils/defaultMarkerIcon.ts`                                                                                     | Drawn for this project                                   | Part of this repository                      |
| Inter (font)              | via `@fontsource-variable/inter`                                                                                     | [Inter](https://rsms.me/inter/)                          | SIL Open Font License 1.1                    |
| Material Icons (UI icons) | via `@mui/icons-material`                                                                                            | [Google Material Icons](https://fonts.google.com/icons)  | Apache 2.0                                   |
| Map tiles                 | loaded at runtime                                                                                                    | [OpenStreetMap](https://www.openstreetmap.org/copyright) | ODbL; the maps show the required attribution |

The PNG icons are rendered from `src/assets/logo.svg`. `favicon.svg` and
`favicon.ico` use a simpler drawing that stays readable at 16 px.
