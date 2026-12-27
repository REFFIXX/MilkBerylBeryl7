# MilkBeryl7 0.9.1

<p align="center"><img src="https://github.com/REFFIXX/MilkBerylBeryl7/raw/main/milkflint/logo.svg" height="150" alt="The logo: a smiling milk drop with a 7"></p>

OpenWrt `main` · kernel **6.18.68** · GL.iNet GL-MT3600BE (Beryl 7) only · **Monokai milk** theme.

The first glass of milk for the Beryl 7. It is the firmware of MilkFlint4, made for a router with two ports and Wi-Fi 7 on two bands.

> [!WARNING]
> This is a **beta**. It passed all our tests in virtual routers, and nobody has run it on a real Beryl 7 yet. Flash it at home, with a cable, and read **Back to GL.iNet firmware** in the README first.

It has everything of MilkFlint4 3.2.12 that fits the Beryl 7. Almost all of it is a wish or a report of one of you.

**In short**

- **Upgrade with one button**: the router finds the newest version, and gets it by itself.
- **Internet from another Wi-Fi**, such as the hotspot of a phone, also as a backup for the cable.
- **Eight guest and IoT networks**, each with its own VLAN and roaming when you want it.
- **The Terminal shows the icons of your prompt**, and takes a font of your own.

## Upgrade with one button

**System → Upgrade → Look for a new version.** Press **Get it**, and the router downloads the right file for its model and checks its checksum. You choose if your settings stay, and press **Install**. Nothing is installed before that.

This version you still install the old way. The next one comes with the button.

## Internet from another Wi-Fi

On **Internet** and **Multi-WAN**, the router joins a phone's hotspot or another Wi-Fi in reach. Use it as your internet, or as the backup for the cable. Your own Wi-Fi goes on beside it, also when the other network is away. In a hotel or on the road, that is all a travel router needs.

## Guest and IoT networks

- **Eight** in place of three, each with its own addresses and its own firewall.
- **The VLAN ID is on the page itself.** Give a network an ID and a port, and it goes to another access point or a switch over the same cable as your main network.
- **Wi-Fi Roaming** has a switch for each of them. A second switch, **One guest network on all routers**, is for homes where a VLAN joins them.

## Also new

- **Terminal**: the icons of a prompt come from a Nerd Font, when your computer has a common one. The new font button takes any other font of your computer.
- **Software & Packages** installs a package from an `.apk` file, and brings it back after an upgrade.
- **Notifications** can tell you that your public address changed, with the new one and the one before. It is off until you turn it on.
- **Devices** has icons for an air conditioner, a robot vacuum, a TV box, and a gaming PC, and the logos of PlayStation, Xbox, ASUS ROG, and Razer.
- **The browser tab** starts with the name of your router.
- **Quick setup** asks if this is a router or an access point, and **Import reservations** has a clear button for the file.

## Fixed

- **Live Traffic** shows the real speed with hardware offload on, for the internet over a VLAN or PPPoE.
- **Wi-Fi Health** goes by the signal. A device at rest right next to the router was called weak.
- **Import reservations** on an access point no longer warns about addresses outside the network.

## Safer

- **Each release proves where it comes from.** GitHub signs which commit and which workflow made the files. Check it with `gh attestation verify <file> -R REFFIXX/MilkBerylBeryl7`.
- Every tool that builds the firmware is fixed to one exact version.

## Thank you 🥛

- **Mikey** aka [@mikeyjmatthews](https://github.com/mikeyjmatthews), who is **AMAZE AMAZE** 😻, for internet from another Wi-Fi, the eight networks with their VLAN, and the alert for a new address.
- [@Format88](https://github.com/Format88), for the upgrade button, packages from a file, and the icons.
- [@venomin30](https://github.com/venomin30), for roaming on guest and IoT networks, and for finding when fast roaming has to stay off.
- [@donmimo](https://github.com/donmimo), who found **and fixed** the speed in Live Traffic.
- [@MilesTEG1](https://github.com/MilesTEG1), for the fonts in the Terminal, and for the first steps on a new router, seen with fresh eyes.
- [@MondayDecember](https://github.com/MondayDecember), for the report on Wi-Fi Health, from a real Beryl 7.

## Not there yet

- A page for the fan, the side switch, and the lights. The fan works by itself.
- Travel mode: a page for the login of a hotel Wi-Fi.

## Install

- **From MilkBeryl7 0.9.0:** leave **Keep settings** on.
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
