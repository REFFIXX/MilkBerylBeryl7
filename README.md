> [!IMPORTANT]
> **MilkBeryl7 is now [LinkWRT](https://github.com/REFFIXX/LinkWRT).** The same firmware with a more professional name and look, and one home for all five routers. New versions come only there.
>
> **Your settings come along.** Get the `sysupgrade.bin` for your Beryl 7 from [LinkWRT 4.0.0](https://github.com/REFFIXX/LinkWRT/releases/tag/v4.0.0-gl-mt3600be), open **System → Upgrade**, choose the file, and leave Keep settings on. Everything here stays online.

<p align="center">
  <img src="media/banner.svg" width="100%" alt="MilkBeryl7. The Beryl 7, unlocked. For the GL-MT3600BE: Wi-Fi 7 in your pocket. Now in beta.">
</p>

<p align="center">
  <b>The milk you know from home, now in your pocket.</b><br>
  Hotel, camper, or train. No account. No cloud. Your own network, everywhere.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-beta-ffd866?style=flat-square&labelColor=2d2a2e" alt="Beta">
  <a href="https://openwrt.org"><img src="https://img.shields.io/badge/base-OpenWrt-78dce8?style=flat-square&labelColor=2d2a2e" alt="Based on OpenWrt"></a>
  <a href="https://milkflint.dk/demo4/"><img src="https://img.shields.io/badge/taste%20it-live%20demo-a9dc76?style=flat-square&labelColor=2d2a2e" alt="Live demo"></a>
  <a href="https://milkflint.dk"><img src="https://img.shields.io/badge/website-milkflint.dk-ab9df2?style=flat-square&labelColor=2d2a2e" alt="milkflint.dk"></a>
</p>

<h2><img src="https://img.shields.io/badge/%E2%97%8F-ff6188?style=flat-square" alt=""> The first glass</h2>

Hotel Wi-Fi is a bad host. The **GL.iNet Beryl 7 (`GL-MT3600BE`)** is a very good guest: small, fast, and powered by USB-C. **MilkBeryl7** is open-source firmware for it: stock **OpenWrt**, open Wi-Fi drivers, and the smooth UI of the Flints.

**MilkBeryl7 0.9.2** is a **beta**. It is for people who like to try things first, and who know the way back (it is below). What is in it: the [release notes](docs/RELEASE-0.9.2.md).

It follows **[MilkFlint4](https://github.com/REFFIXX/MilkFlint4)**, just like **[MilkFlint2](https://github.com/REFFIXX/MilkFlint2)** does: new features and fixes are made there first, and then they trickle down to here.

<table>
  <tr>
    <td width="50%"><a href="https://milkflint.dk/demo4/#/dashboard"><img src="media/home.png" alt="Home: ping, internet, Wi-Fi, and devices"></a></td>
    <td width="50%"><a href="https://milkflint.dk/demo4/#/vlans"><img src="media/vlans.png" alt="VLANs and Ports: a map of the sockets on the router"></a></td>
  </tr>
</table>

<p align="center"><sub>This is MilkFlint4, where it all comes from. <b><a href="https://milkflint.dk/demo4/">▶ Click around in the live demo</a></b>, no router needed.</sub></p>

<h2><img src="https://img.shields.io/badge/%E2%97%8F-fc9867?style=flat-square" alt=""> What it brings to the Beryl 7</h2>

<table>
  <tr>
    <td width="50%" valign="top">
      <p><b>🧳 Your network travels with you</b><br>
      Your phones and laptops know one Wi-Fi: yours. The Beryl 7 joins the hotel, and everything else just works.</p>
    </td>
    <td width="50%" valign="top">
      <p><b>📶 Wi-Fi 7 that makes sense</b><br>
      Names, guests, and roaming with simple switches, and Multi-Link over both bands. A radar shows the networks around you, so you can pick a quiet channel.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <p><b>🔐 A private line on public Wi-Fi</b><br>
      <b>Burrow VPN</b>, <b>WireGuard</b>, and <b>Tailscale</b>, with a kill switch. Come home from anywhere.</p>
    </td>
    <td width="50%" valign="top">
      <p><b>⚡ 2.5G on both ports</b><br>
      Plug it into a fast line and it is a real router. <b>Smart Queue</b> keeps the ping low when somebody downloads.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <p><b>🛟 You can’t lock yourself out</b><br>
      A change that cuts you off goes back by itself. That matters most when you are far from home.</p>
    </td>
    <td width="50%" valign="top">
      <p><b>🛡️ Block the bad stuff</b><br>
      <b>AdGuard Home</b> and secure DNS, also on the Wi-Fi you do not trust.</p>
    </td>
  </tr>
</table>

<h2><img src="https://img.shields.io/badge/%E2%97%8F-78dce8?style=flat-square" alt=""> The router</h2>

<table>
  <tr>
    <th width="150"></th>
    <th align="left">GL.iNet Beryl 7 (<code>GL-MT3600BE</code>)</th>
  </tr>
  <tr>
    <td width="150"><b>Processor</b></td>
    <td>MediaTek MT7987A, 4 × Arm Cortex-A53</td>
  </tr>
  <tr>
    <td width="150"><b>Memory</b></td>
    <td>512 MB DDR4</td>
  </tr>
  <tr>
    <td width="150"><b>Storage</b></td>
    <td>512 MB NAND</td>
  </tr>
  <tr>
    <td width="150"><b>Wi-Fi</b></td>
    <td>Wi-Fi 7, BE3600: 2.4 GHz (688 Mbit/s) and 5 GHz (2882 Mbit/s), with Multi-Link (MT7990)</td>
  </tr>
  <tr>
    <td width="150"><b>WAN</b></td>
    <td>1 × 2.5 Gbit/s</td>
  </tr>
  <tr>
    <td width="150"><b>LAN</b></td>
    <td>1 × 2.5 Gbit/s</td>
  </tr>
  <tr>
    <td width="150"><b>USB</b></td>
    <td>1 × USB 3.0, for a disk, a modem, or a phone</td>
  </tr>
  <tr>
    <td width="150"><b>Controls</b></td>
    <td>Reset button and a switch on the side</td>
  </tr>
  <tr>
    <td width="150"><b>Cooling</b></td>
    <td>A fan that turns by itself when it gets warm</td>
  </tr>
  <tr>
    <td width="150"><b>Power</b></td>
    <td>USB-C with PD: 5, 9, or 12 V</td>
  </tr>
  <tr>
    <td width="150"><b>OpenWrt</b></td>
    <td><code>mediatek/filogic</code>, <code>glinet_gl-mt3600be</code></td>
  </tr>
</table>

<h2><img src="https://img.shields.io/badge/%E2%97%8F-fc9867?style=flat-square" alt=""> Try it</h2>

> [!WARNING]
> This is a beta. Do not flash it on a trip: do it at home, with a cable, and with another way to get online.

**1. Download** the file that ends in `sysupgrade.bin` from the [releases](https://github.com/REFFIXX/MilkBerylBeryl7/releases):

```text
milkberyl7-*-glinet_gl-mt3600be-squashfs-sysupgrade.bin
```

**2. Flash** it. From GL.iNet stock, use the recovery page of the router, as OpenWrt says:

1. Connect a cable to the **LAN** port. Give your computer the address `192.168.1.10`, mask `255.255.255.0`.
2. Hold **Reset** while you connect the power, and keep it for 5 seconds.
3. Open `http://192.168.1.1`, and upload the file.

| You have already | Open | Keep settings |
|---|---|---|
| **Official OpenWrt** | **System → Backup / Flash Firmware** | **Off** |
| **MilkBeryl7** | **System → Upgrade** | **On** |

Wait **3–5 minutes**, and do not unplug the router.

**3. Open** `http://192.168.1.1`. There is no password yet, and Wi-Fi is off: a short checklist helps you with both.

<details>
<summary><b>Back to GL.iNet firmware</b></summary>

1. Connect a cable to the **LAN** port. Give your computer the address `192.168.1.10`, mask `255.255.255.0`.
2. Hold **Reset** while you connect the power, until the recovery page answers.
3. Open `http://192.168.1.1`, and upload the firmware from [dl.gl-inet.com](https://dl.gl-inet.com/).

</details>

<h2><img src="https://img.shields.io/badge/%E2%97%8F-ffd866?style=flat-square" alt=""> The road to milk</h2>

- [x] 🧪 Prove it on one router: **[MilkFlint4](https://github.com/REFFIXX/MilkFlint4)**
- [x] 👯 Prove it can move to others: **[MilkFlint2](https://github.com/REFFIXX/MilkFlint2)** and **[MilkBerylAX](https://github.com/REFFIXX/MilkBerylAX)**
- [x] 🐧 OpenWrt supports the Beryl 7
- [x] 🔍 Teach the UI to find out what a router can do
- [x] 🔧 Build the first image for the `GL-MT3600BE`
- [ ] 🧩 Fan, side switch, and lights on their own page
- [ ] 🧭 **Travel mode**: join the hotel Wi-Fi in a few clicks, with its login page
- [x] 🤖 Test every change by itself, before it gets to your router
- [ ] 🤝 First testers with a Beryl 7
- [ ] 🚀 First stable release
- [ ] 🥛 Milk for everyone :D :D

The stable release comes when it is smooth.

<h2><img src="https://img.shields.io/badge/%E2%97%8F-ab9df2?style=flat-square" alt=""> The milk family</h2>

| Firmware | Router | What it is | Status |
|---|---|---|---|
| [MilkFlint4](https://github.com/REFFIXX/MilkFlint4) | Flint 4 (`GL-BE14000`) | Wi-Fi 7 router, where it all starts | **[Ready](https://github.com/REFFIXX/MilkFlint4/releases/latest)** |
| [MilkFlint2](https://github.com/REFFIXX/MilkFlint2) | Flint 2 (`GL-MT6000`) | Wi-Fi 6 router | **[Ready](https://github.com/REFFIXX/MilkFlint2/releases/latest)** |
| **MilkBeryl7** | Beryl 7 (`GL-MT3600BE`) | Travel router with Wi-Fi 7 | You are here |
| [MilkBerylAX](https://github.com/REFFIXX/MilkBerylAX) | Beryl AX (`GL-MT3000`) | Travel router with Wi-Fi 6 | [Beta](https://github.com/REFFIXX/MilkBerylAX/releases) |
| [MilkBeryl](https://github.com/REFFIXX/MilkBeryl) | Beryl (`GL-MT1300`) | Small travel router with a microSD slot | Coming Soon™ |
| [MilkBrume2](https://github.com/REFFIXX/MilkBrume2) | Brume 2 (`GL-MT2500 / A`) | Security gateway without Wi-Fi | [Beta](https://github.com/REFFIXX/MilkBrume2/releases) |
| [MilkUI](https://github.com/REFFIXX/MilkUI) | Any OpenWrt router | The UI as a package | [Beta](https://github.com/REFFIXX/MilkUI/releases) |

<h2><img src="https://img.shields.io/badge/%E2%97%8F-a9dc76?style=flat-square" alt=""> Want to help?</h2>

- ⭐ **Star the repo**, so that more people find it.
- 💬 **[Open an issue](https://github.com/REFFIXX/MilkBerylBeryl7/issues)** and tell us what works on your router, and what does not.
- 🧈 Have a Flint 2 or Flint 4? You can have the whole thing **today**: [MilkFlint2](https://github.com/REFFIXX/MilkFlint2) · [MilkFlint4](https://github.com/REFFIXX/MilkFlint4)

<br>

<p align="center">
  <b>Smooth. Milky. AMAZE AMAZE.</b><br>
  <sub>MilkBeryl7 is a community project for <a href="https://openwrt.org">OpenWrt</a>, and not made by GL.iNet or the OpenWrt project.</sub>
</p>
