# Suhwitch: Discord Multi Account Manager

Suhwitch removes the 5-account cap from Discord's account switcher, so you can save as many accounts as you want. It starts at 20, and you can set your own number.

**Only works with [Vencord](https://github.com/Vendicated/Vencord).** It is a Vencord plugin, so it does nothing on its own. It won't work with plain Discord, BetterDiscord or the phone app.

It only removes the cap. It does not log in for you, run accounts at the same time, or automate anything.

## How it removes the cap

The 5-account cap is written into the Discord app itself, in two places:

1. **The saved account list.** Each time you log in, Discord cuts the list down to 5 and forgets the rest.
2. **The Manage Accounts popup.** It stops you from adding another account once you have 5.

Vencord lets plugins change Discord's code as it loads. This plugin swaps the 5 in both places for your own number. It does this in memory each time Discord starts, so the plugin doesn't edit Discord's files itself.

## Before you install

- **Discord does not allow client mods.** Vencord is one, so using this could get your accounts warned or banned. Use it at your own risk.
- **You may have to log in again one day.** If a Discord update breaks this plugin, or you turn it off or remove Vencord, Discord goes back to its limit of 5. It can then forget the extra accounts. The accounts themselves are fine, but make sure you know the passwords.
- **Never share your Discord token,** and don't install copies of this plugin from anywhere you don't trust.
- **I personally use this all the time on my main account and have never been banned or anything for it though, I dont think discord actually bans for stuff like this.
## Your login tokens

The plugin never reads, saves or sends your tokens, and it makes no internet requests. Discord keeps storing your logins itself, the same way it always does. The plugin only changes the number 5 in Discord's code. It is one short file, `index.ts`, so you can check.

More saved accounts does mean more logins on one PC, so anyone who gets into your PC could reach all of them.

## Install (Windows)

Vencord's normal installer can't add outside plugins, so you build Vencord yourself. Use a normal PowerShell window, not one run as administrator.

1. Install [Git](https://git-scm.com) and [Node.js](https://nodejs.org) (the LTS version).
2. Run these one at a time:

   ```powershell
   npm install -g pnpm
   git clone https://github.com/Vendicated/Vencord
   cd Vencord
   pnpm install --frozen-lockfile
   ```

3. On this page, click **Code**, then **Download ZIP**, and unzip it.
4. Inside the `Vencord` folder, open `src` and make a folder called `userplugins`. Inside that, make one called `suhwitch` and put `index.ts` in it. You should end up with `Vencord\src\userplugins\suhwitch\index.ts`.
5. Back in PowerShell, still in the `Vencord` folder, run:

   ```powershell
   pnpm build
   pnpm inject
   ```

   Pick your Discord when it asks.
6. Quit Discord completely (right-click its icon by the clock, then Quit) and open it again. Ctrl+R is not enough the first time.

The plugin turns itself on. Keep the `Vencord` folder, because Discord loads Vencord from it.

## Change the limit

Go to Discord Settings, then Vencord, Plugins, Suhwitch, and click the gear. Anything below 5 counts as 20. Press Ctrl+R afterwards.

## If it stops working

If you see the 5-account message again, a Discord update has probably changed the code this plugin edits. The plugin will need an update.

## Licence

GPL-3.0-or-later, the same as Vencord, which this plugin is built on. See `LICENSE`. Not made or approved by Discord or the Vencord team.
