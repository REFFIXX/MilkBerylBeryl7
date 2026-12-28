# MilkBeryl7 0.9.2

<p align="center"><img src="https://github.com/REFFIXX/MilkBerylBeryl7/raw/main/milkflint/logo.svg" height="150" alt="The logo: a smiling milk drop with a 7"></p>

OpenWrt `main` · kernel **6.18.68** · GL.iNet GL-MT3600BE (Beryl 7) only · **Monokai milk** theme.

> [!WARNING]
> This is a **beta**. It passed all our tests in virtual routers, and nobody has run it on a real Beryl 7 yet. Flash it at home, with a cable, and read **Back to GL.iNet firmware** in the README first.

A hotfix for **Smart Queue**, with four new things in the same carton. Do you use Smart Queue? Then take this one: **System → Upgrade** gets it with one button.

## New

- **A live log in AdGuard Home.** See each lookup as it happens: which device, which site, and why it was blocked. Pause it, search it, or show only what was blocked.
- **An iPhone as your backup internet.** Plug it in, press **Use this iPhone** on **Internet → USB modem or phone**, tap **Trust** on the phone, and turn on Personal Hotspot. The pairing service is off until you do.
- **DNS servers you allow.** Content Filtering can block encrypted DNS and still let the servers through that you name, by name or by address.
- **Your own files stay.** In **Backup & Reset** you name files and folders of your own, and they come along in every backup and upgrade. OpenSSH's settings and keys stay by themselves.

## Fixed

- **Smart Queue works on the internet port.** When you turned it on, it started on the LAN port. Downloads then got the speed that you set for uploads, and uploads the speed for downloads.
- **The upgrade puts it right by itself.** Your speeds and the switch stay as you set them. A queue that you put on another port yourself is left alone.
- **Smart Queue tells you** when it runs on a port of your home network.
- **Better channel advice in Nearby Networks.** It now adds up how loud the neighbours are, and not how many there are. It also shows the three quietest places with their numbers.
- **A restart is quicker.** The service behind the Weekly Report and the alerts ends at once.

Smart Queue is off until you turn it on.

## Install

- **From MilkBeryl7 0.9.0 or 0.9.1:** leave **Keep settings** on.
- **From GL.iNet stock:** use the recovery page of the router. The README has the steps.
- **From official OpenWrt:** turn **Keep settings** off.
- Use the file that ends in `squashfs-sysupgrade.bin`. The router restarts by itself after 3 to 5 minutes.
- Then open `http://192.168.1.1` with a cable in the LAN port.

## On-router checks

- A wired device and a phone both show online.
- The WAN link is up.
- Settings from the previous version are still there.
- With Smart Queue on, **More settings** on its page shows `eth0`, your internet port.
- Both Wi-Fi bands start, and a phone can join each of them.

Did it work, or not? [Tell us](https://github.com/REFFIXX/MilkBerylBeryl7/issues), with the text of **Network diagnostics → Diagnostics bundle**. It has no passwords in it.

## Thank you 🥛

- [@stoli412](https://github.com/stoli412) for the live log and the allowed DNS servers
- [@MilesTEG1](https://github.com/MilesTEG1) for the iPhone and for your own files in an upgrade
- [@MondayDecember](https://github.com/MondayDecember) for the channel advice, with the measurements and the formula
