# MilkBeryl7 0.9.0

<p align="center"><img src="https://github.com/REFFIXX/MilkBerylBeryl7/raw/main/milkflint/logo.svg" height="150" alt="The logo: a smiling milk drop with a 7"></p>

OpenWrt `main` · kernel **6.18.68** · GL.iNet GL-MT3600BE (Beryl 7) only · **Monokai milk** theme.

The first glass of milk for the Beryl 7. It is the firmware of MilkFlint4, made for a router with two ports and Wi-Fi 7 on two bands. It is a **test version**: flash it at home, with a cable, and read **Back to GL.iNet firmware** in the README first.

## What is in it

- **Wi-Fi 7** on 2.4 GHz and 5 GHz, with **Multi-Link** over both bands, guests, roaming, mesh, and a radar for the networks around you.
- **2.5G on both ports.** The internet is on WAN and your home on LAN, and you can swap them in the UI.
- **Burrow VPN**, **WireGuard**, and **Tailscale**, with a kill switch.
- **AdGuard Home**, **Device Control**, **Content Filtering**, and **banIP**.
- **Smart Queue**, against a high ping when somebody downloads.
- **USB**: share a disk, or use a modem or a phone as a second line.
- **Live Traffic** with a globe and a flat map, over the whole page if you like.
- **Terminal**: the command line of the router in the browser, in Monokai colours.
- **History** shows what changed, and **Why Is It Slow?** looks for the cause.
- **Undo**: a change that cuts you off goes back by itself.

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
