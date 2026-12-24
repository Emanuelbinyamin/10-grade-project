<div align="center">

# 🌐 10-grade-project

### Full-Stack Blazor Server Portal · Games, Matrix Rain, SQL CRUD & Language Guides

![.NET 7](https://img.shields.io/badge/.NET-7.0-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)
![Blazor Server](https://img.shields.io/badge/Blazor-Server-7B2CBF?style=for-the-badge&logo=blazor&logoColor=white)
![C#](https://img.shields.io/badge/Language-C%23-239120?style=for-the-badge&logo=csharp&logoColor=white)
![JS Interop](https://img.shields.io/badge/JS_Interop-12_Functions-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Routes](https://img.shields.io/badge/Pages-19_Razor_Routes-00B4D8?style=for-the-badge)
![Styles](https://img.shields.io/badge/CSS-12_Stylesheets-4CAF50?style=for-the-badge&logo=css3&logoColor=white)

**A multi-page 10th-grade computer science web portal uniting an RGB Matrix rain entry screen, SQL-backed user management, programming language guides, a Homer Simpson mood gallery, an animated Hanukkiyah, and two playable Blazor mini-games.**

</div>

---

## 🎨 Visual Theme & Palette

![Matrix Black](https://img.shields.io/badge/Entry_BG-%23000000-000000?style=flat-square)
![Rain RGB](https://img.shields.io/badge/Binary_Rain-%2300FF00-00FF00?style=flat-square)
![Navbar Teal](https://img.shields.io/badge/Navbar_Cyan-%2317D6D4-17D6D4?style=flat-square)
![Navbar Deep](https://img.shields.io/badge/Navbar_Teal-%231E7C87-1E7C87?style=flat-square)
![Active Purple](https://img.shields.io/badge/Active_Tab-%235D26C1-5D26C1?style=flat-square)
![Game Lavender](https://img.shields.io/badge/Games_%2F_About-%23B697CC-B697CC?style=flat-square)
![Form Teal](https://img.shields.io/badge/Inputs-%23479EA1-479EA1?style=flat-square)
![Action Green](https://img.shields.io/badge/Actions-%234CAF50-4CAF50?style=flat-square)
![Error Gold](https://img.shields.io/badge/Alerts-%23FFD700-FFD700?style=flat-square)

```text
+------------------------------------------------------------------------+
| [Set color]  Home   GALERY   Programming languages v   ** Games ** v  🕒|
+------------------------------------------------------------------------+
|  Entry (/)          : 500 RGB falling raindrops -> [Log in] [Sign Up]  |
|  Main (/Main)       : Intro + Host prompt + Date + Time greeting       |
|  CRUD               : /Input  ·  /Login  ·  /Receive  ·  /Update /Del  |
|  Guides             : /Python ·  /C-sharp ·  /HTML (+ Goku cards)      |
|  Gallery & Bio      : /Galery (9 Homer moods) · /AboutMe (Chess & YT)  |
|  Mini-Games & FX    : /Word_Guessing_game · /cards_memory · /hanocia   |
+------------------------------------------------------------------------+
```

---

## 🗺️ Site Architecture & Navigation Map

```mermaid
flowchart TD
    Entry["/ · Matrix Rain Entry (500 drops)"] --> Login["/Login · User Sign-In"]
    Entry --> Input["/Input · User Sign-Up"]
    Login --> Main["/Main · Hub & Live Clock"]
    Input --> Main

    Main --> Lang["📚 Language Guides"]
    Lang --> Py["/Python"]
    Lang --> Cs["/C-sharp"]
    Lang --> Ht["/HTML"]

    Main --> Games["🎮 Games & Animations"]
    Games --> WG["/Word_Guessing_game (2P Hangman)"]
    Games --> CM["/cards_memory (6 · 8 · 12 Cards)"]
    Games --> HN["/hanocia (Animated Hanukkiyah)"]
    CM -.-> V4["/V4eazy · /V4hard · /V4extreme"]

    Main --> Host["/Receive · Host User Table"]
    Host --> Upd["/Update/... · Edit User"]
    Host --> Del["/DeleteUser/... · Delete User"]

    Main --> Gal["/Galery · 9 Homer Moods"]
    Main --> About["/AboutMe · Host Profile & Chess"]
    Entry -.-> Rain["/d & zerooneraining.html"]
```

---

## ✨ What's Inside Each Module

### 🟢 1. Entry Screen, Auth & User CRUD Panel
| Route | Component | What It Does |
| :--- | :--- | :--- |
| `/` | `Pages/EnteryPage.razor` | Spawns **500 raindrops** (`0.35–6.35 s` fall duration) cycling `#FF0000` → `#00FF00` → `#0000FF` every `3000 ms` behind **Log in** and **Sign Up** buttons. |
| `/Input` | `Pages/Input.razor` | Validates `age` (`10–30`), `FirstName`, `LastName`, and `password` (length `> 1`), inserts into `[Table]` via `Dal.Execute(...)`, and renders a `/Main` link or yellow error card. |
| `/Login` | `Pages/Login.razor` | Loads `[Table]` via `Dal.GetDataTable(...)` and compares `FirstName`, `LastName`, and `password` to show either an `enter` link (`/Main`) or `SIGN UP` (`/Input`). |
| `/Receive` | `Pages/Receive.razor` | Displays all users ordered by name/birth/age in a dotted-purple table with age hover tooltips, total count, and **Update 🔄** / **Delete ⛔** links. |
| `/Update/...` | `Pages/Update.razor` | Receives `{id:int}/{FirstName}/{LastName}/{age:int}/{Birth:int}/{password}` via route parameters, updates `[Table]`, and redirects to `/Receive`. |
| `/DeleteUser/...` | `Pages/DeleteUser.razor` | Displays the chosen user record and runs `DELETE FROM [Table] WHERE [Id] = {id}`, then redirects to `/Receive`. |

### 🔵 2. Main Hub, Language Guides & Personality Pages
| Route | Component | What It Does |
| :--- | :--- | :--- |
| `/Main` | `Pages/Main.razor` | Introduces programming languages, runs a live clock (`displayTime`), date badge (`date`), time-of-day greeting (`getName`), random `<p>`/`<pre>` colorizer (`fun3`), and the `"Are you the Host?"` card (`/Receive` or `ff()` reveal → `/AboutMe`). |
| `/Python` | `Pages/Python.razor` | Python overview, advantages, 4 learning links, hover-resizing `<h2>`, color-cycling `<h1>`, and Goku reaction image (`goko2.png`). |
| `/C-sharp` | `Pages/C#.razor` | C# overview, advantages, 4 learning links, hover-resizing `<h2>`, color-cycling `<h1>`, and Goku reaction image (`goko4.jpg`). |
| `/HTML` | `Pages/HTML.razor` | HTML overview, semantics summary, 4 learning links, hover-resizing `<h2>`, color-cycling `<h1>`, and Goku reaction image (`goko6.jpg`). |
| `/Galery` | `Pages/Galery.razor` | 9-card **Homer Simpson** mood gallery (`sad`, `happy`, `depressed`, `tired`, `love`, `Furious`, `genius`, `Dead`, `surprised`) linking thumbnails to full reaction images. |
| `/AboutMe` | `Pages/AboutMe.razor` | Personal 10th-grade intro, chess cognitive skills list (8 items), hover JS alerts (`alertmypic`, `AlertMyPicChannel`), and YouTube channel link. |

### 🟣 3. Embedded Mini-Games & Visual Experiments
| Route / File | Component | What It Does |
| :--- | :--- | :--- |
| `/Word_Guessing_game` | `Pages/Word_Guessing_game.razor` | **2-player hot-seat Hangman** with selectable word length (`3–8`, default `5`), `change! Length` lock, full QWERTY keyboard, `Del` / `OK` controls, duplicate-letter reveals, 6 error stages (`myimage (2).jpg` → `hanged6.jpeg`), typewriter `"winnerrr!"` / `"losserr!"` reveal (`200 ms`/char), and reload reset. |
| `/cards_memory` | `Pages/Cards_memory_game.razor` | **Simpsons Memory Match** starting with `12` shuffled cards (`6` pairs), `700 ms` mismatch delay, `2 × cards` flip budget, and in-page difficulty buttons (`Easy` `6` / `Hard` `8` / `Extreme!` `12`). |
| `/V4eazy` · `/V4hard` · `/V4extreme` | `Pages/V4*.razor` | Standalone multi-page memory game variants (`6`, `8`, and `12` cards) linking across difficulty levels. |
| `/hanocia` | `Pages/Hanocia.razor` | **Animated Hanukkiyah**: 8 side candles (`4 + 4`) + central Shamash (`40 × 100 px`), 5 stepped bars (`500 → 400 → 300 → 200 → 700 px`), pulsing candle heights (`20 → 80 px`), randomized flame (`orange`/`red`/`purple`) & connector colors, alternating fireworks (`zikokin.png`), and expanding banner (`subscribe.png`). |
| `/d` & `zerooneraining.html` | `Pages/Printone_zero_s.razor` | Falling green `#00ff00` binary rain (`'0'`, `'1'`, `'.'`), spawning a drop every `10 ms` and removing it after `6000 ms`. |

---

## ⚠️ Running Locally & Missing Dependency

> [!WARNING]
> **External `Data` Project Not Included:** `Empty.csproj` references `..\Data\Data.csproj`, which supplies the `Dal` class used by `/Input`, `/Login`, `/Receive`, `/Update`, and `/DeleteUser`. Because that sibling project is outside this repository, `dotnet run` requires adding or stubbing a matching `Data.csproj` first.

The minimal contract expected by the pages is:
```csharp
public static class Dal
{
    public static bool Execute(string sql) { /* runs INSERT / UPDATE / DELETE */ }
    public static DataTable GetDataTable(string sql) { /* runs SELECT */ }
}
```
Expected database table: **`[Table]`** with columns **`Id`** (`int`), **`FirstName`** (`string`), **`LastName`** (`string`), **`Birth`** (`int`), **`age`** (`int`), and **`password`** (`string`).

> [!TIP]
> You can still preview the standalone binary rain animation immediately with zero setup — just open **`zerooneraining.html`** in any browser.

---

## 📂 Project Structure

```text
10-grade-project/
├── Program.cs                     # Blazor Server host & middleware pipeline
├── App.razor                      # Router (default layout: MainLayout)
├── MainLayout.razor               # Top navbar, dropdowns, live clock & JS triggers
├── OtherLayout.razor              # Minimal <main> @Body layout for forms & games
├── _Imports.razor                 # Shared Razor imports
├── Empty.csproj / Empty.sln       # Target: net7.0 (references ..\Data\Data.csproj)
├── zerooneraining.html            # Standalone green 0/1/. Matrix rain page
├── Pages/                         # 19 Razor pages + _Host.cshtml
│   ├── EnteryPage.razor           # /
│   ├── Main.razor                 # /Main
│   ├── Input.razor / Login.razor  # /Input, /Login
│   ├── Receive.razor              # /Receive
│   ├── Update.razor               # /Update/{id}/...
│   ├── DeleteUser.razor           # /DeleteUser/{id}/...
│   ├── Python.razor / C#.razor / HTML.razor
│   ├── Galery.razor / AboutMe.razor
│   ├── Word_Guessing_game.razor   # /Word_Guessing_game
│   ├── Cards_memory_game.razor    # /cards_memory
│   ├── V4easy.razor / V4hard.razor / V4extreme.razor
│   ├── Hanocia.razor              # /hanocia
│   └── Printone_zero_s.razor      # /d
└── wwwroot/
    ├── JS/                        # JS_To_All_Progect.js & rainingEffect.js
    ├── css/                       # 12 custom page/component stylesheets
    └── images/                    # Backgrounds, Goku, Homer/Simpsons, Hangman & Hanukkah assets
```

---

<details>
<summary><b>🧩 JS Interop, Stylesheets & Legacy Archive Notes</b></summary>

### JavaScript Interop Inventory
* **`wwwroot/JS/JS_To_All_Progect.js` (12 functions):** `getName()`, `ff()`, `fun3()`, `displayTime()`, `date()`, `changecolor()`, `changeFontSize()`, `changeFontSizeBack()`, `MyAlertToTheImageClick()`, `alertmypic()`, `AlertMyPicChannel()`, `setActiveElement(itemId)`.
* **`wwwroot/JS/rainingEffect.js`:** `window.rainingEffect.initRainingEffect()` (`['0', '1']`, `10 ms` interval, `4000 ms` lifetime — kept as an unused helper module).

### Stylesheets (`wwwroot/css/`, 12 files)
`AboutMeStyle.css` · `Entery.css` · `Galery.css` · `Galery_memory_game.css` · `Guessing_game.css` · `Hanocia.css` · `inputpage.css` · `languepages.css` · `mainpagestyle.css` · `site.css` · `StyleSheet.css` · `table.css`

### Known Legacy Quirks & Security Notes
> [!NOTE]
> Preserved as an authentic 10th-grade learning snapshot — notable items to keep in mind if reading or refactoring the code:
> * **SQL & Auth patterns:** `Input.razor`, `Update.razor`, and `DeleteUser.razor` build SQL via raw string interpolation (instead of parameterized queries); `Login.razor` checks plaintext passwords in memory and nests an `<a>` tag inside a `<button>`; `/Update` and `/DeleteUser` pass `{password}` in route URLs.
> * **Navigation & links:** In `MainLayout.razor`, the `"Word order"` menu item links to `/C-sharp`; in `Pages/V4extreme.razor`, the `Exterme!` replay link routes to `/` instead of `/V4extreme`.
> * **Rendering & leftover code:** `MainLayout.razor` calls `OnAfterRender` without an `if (firstRender)` check; `Pages/Python.razor` keeps a hardcoded local image tag (`c:\users\user\source\repos\empty\wwwroot\images\python.jpg`) next to the working relative image; `Pages/Printone_zero_s.razor` embeds an inline `<script>` inside a Razor component (use `zerooneraining.html` directly); `Cards_memory_game.razor` sets `alloptoin` on the first click, so the counter starts at `0 / 0`; `V4*.razor` pages don't link `Galery_memory_game.css` directly.
> * **Case-sensitivity on Linux/macOS:** Five references differ in casing from disk filenames (fine on Windows, worth matching on Linux):
>   * `MainLayout.razor`: `css/stylesheet.css` vs `StyleSheet.css`
>   * `Pages/_Host.cshtml`: `js/js_to_all_progect.js` vs `JS/JS_To_All_Progect.js`
>   * `Pages/AboutMe.razor`: `css/aboutmestyle.css` vs `AboutMeStyle.css`
>   * `Pages/Cards_memory_game.razor`: `css/galery_memory_game.css` vs `Galery_memory_game.css`
>   * `Pages/Galery.razor`: `css/galery.css` vs `Galery.css`
> * **Threading style:** Background animations in `Hanocia.razor`, `Cards_memory_game.razor`, `V4*.razor`, and `Word_Guessing_game.razor` use `Task.Run` + `Thread.Sleep` + `async void` (modern Blazor would use `PeriodicTimer` / `await Task.Delay`).

</details>

---

<div align="center">

<sub>Solution: `Empty.sln` · Namespace: `Empty` · Target: `net7.0` · Built in 10th grade</sub>

</div>
