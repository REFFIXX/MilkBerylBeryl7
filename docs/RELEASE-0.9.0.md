# MilkBeryl7 0.9.0

<p align="center"><img src="https://github.com/REFFIXX/MilkBerylBeryl7/raw/main/milkflint/logo.svg" height="150" alt="The logo: a smiling milk drop with a 7"></p>

OpenWrt `main` · kernel **6.18.68** · GL.iNet GL-MT3600BE (Beryl 7) only · **Monokai milk** theme.

The first glass of milk for the Beryl 7. It is the firmware of MilkFlint4, made for a router with two ports and Wi-Fi 7 on two bands.

> [!WARNING]
> This is a **beta**. It passed all our tests in virtual routers, and nobody has run it on a real Beryl 7 yet. Flash it at home, with a cable, and read **Back to GL.iNet firmware** in the README first.

## What is in it

- **Wi-Fi 7** on 2.4 GHz and 5 GHz, with **Multi-Link** over both bands, guests, roaming, mesh, and a radar for the networks around you.
- **2.5G on both ports.** The internet is on WAN and your home on LAN, and you can swap them in the UI.
- **Burrow VPN**, **WireGuard**, and **Tailscale**, with a kill switch.
- **AdGuard Home**, **Device Control**, **Content Filtering**, and **banIP**.
- **Smart Queue**, against a high ping when somebody downloads.
- **USB**: share a disk, or use a modem or a phone as a second line.
- **Undo**: a change that cuts you off goes back by itself.

## Terminal

<p align="center"><img src="https://raw.githubusercontent.com/wiki/REFFIXX/MilkFlint4/images/terminal.webp" width="100%" alt="The Terminal page: a shell of the router in Monokai colours"></p>

**Advanced → Terminal** is the command line of your router in the browser. No SSH program needed.

- Monokai colours, and smooth scrolling with a mouse wheel or a finger.
- Copy and paste with buttons, or with the keys you know from a terminal.
- Smaller or bigger text, and one button makes it as big as the window.
- The shell goes on when you look at another page, and closes when you sign out.

You are `root` there, so a command can change or delete everything.

## A flat map in Live Traffic

<p align="center"><img src="https://raw.githubusercontent.com/wiki/REFFIXX/MilkFlint4/images/world-map.webp" width="100%" alt="Live Traffic on the flat map: moving lines from home to countries all over the world"></p>

- Choose between the **globe** and a **2D map**, with the same moving traffic.
- Scroll to zoom, drag to move, and click a dot for that country.
- The globe, the map, and the devices can each **fill the whole window**.

## History

**System → History** shows every change of your settings, step by step: when it was, and what was different. **Go back to before this change** brings the old settings back.

## Why Is It Slow?

**Speed & Latency → Why Is It Slow?** gives one answer: the internet line, the Wi-Fi, a full line, DNS, or the router. And it says what you can do.

## Not there yet

- A page for the fan, the side switch, and the lights. The fan works by itself.
- Travel mode: join the hotel Wi-Fi in a few clicks.

## Install

- **From GL.iNet stock:** use the recovery page of the router. The README has the steps.
- **From official OpenWrt:** turn **Keep settings** off.
- Use the file that ends in `squashfs-sysupgrade.bin`. The router restarts by itself after 3 to 5 minutes.
- Then open `http://192.168.1.1` with a cable in the LAN port.

## On-router checks

- A wired device and a phone both show online.
- The WAN link is up.
- Settings from the previous version are still there.
- Both Wi-Fi bands start, and a phone can join each of them.

Did it work, or not? [Tell us](https://github.com/REFFIXX/MilkBerylBeryl7/issues), with the text of **Network diagnostics → Diagnostics bundle**. It has no passwords in it.
