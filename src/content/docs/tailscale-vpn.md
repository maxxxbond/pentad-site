---
title: "Tailscale and VPN on Linux: switch, exit nodes and a connection check"
nav: Tailscale and VPN
description: "Turn Tailscale on and off, pick an exit node, copy device addresses and see why the internet is slow, from Pentad's control center on Hyprland. Also WireGuard, Mullvad, NetBird and WARP."
---

To use Tailscale on Linux without the terminal, open Pentad's control center (**Super+A**), right-click the **Wi-Fi** tile, choose **Details** and press **VPN** on the network page. Tailscale has its own card there: a switch, this computer's address, the exit node and every device in your tailnet with its address and whether the path to it is direct or relayed. WireGuard and other NetworkManager VPNs, Mullvad, NetBird and Cloudflare WARP are listed under it when they are installed.

![The control center's Network page with live download and upload speeds, the Network details page with a connection check and addresses, and the VPN page with Tailscale connected and four devices](../../assets/docs/integrations/network-vpn.png)

<figure class="demo tall"><video src="/docs/video/tailscale-vpn.mp4" poster="/docs/video/tailscale-vpn.jpg" autoplay muted loop playsinline preload="metadata" aria-label="Tailscale switched on in Pentad, an exit node picked and a device address copied"></video><figcaption>Turning Tailscale on, picking home-server as the exit node and copying a device address. Rendered from Pentad's code with sample devices.</figcaption></figure>


## What you need

Nothing for the network page itself. For the VPN page, the program of each service you use:

```sh
sudo pacman -S tailscale
sudo systemctl enable --now tailscaled
sudo tailscale up            # sign in once in the browser
sudo tailscale set --operator=$USER
```

The last line lets your user switch Tailscale and pick exit nodes without `sudo`. Without it Pentad still shows the status, and the page tells you what to run when a switch is refused. Mullvad, NetBird and Cloudflare WARP appear only when their command-line programs (`mullvad`, `netbird`, `warp-cli`) are installed. A program that isn't installed is simply not listed.

## Read the network page

Press **Super+A** (or click the right half of the bar), right-click the **Wi-Fi** tile and choose **Details**. The page leads with the network you are on:

- its name, with the signal strength drawn into the Wi-Fi mark;
- **Download speed** and **Upload speed** right now, each with a line of the last minute;
- the other networks in range, then two rows: **VPN** (which private networks are on) and **Details** (your address).

The speeds are what your computer moves at the moment, not a speed test. Start a download and watch the line climb.

## Switch Tailscale on or off

1. Open **VPN** from the network page.
2. Use the switch on the Tailscale card. The line under the name says *Connected · your-tailnet*, *Off*, *Signed out* or *Service not running*.

When Tailscale is signed out, the card shows **Sign in**. If [Trayscale](https://github.com/DeedleFake/trayscale) is installed, **Open Trayscale** sits at the bottom of the page for everything Pentad doesn't do.

## Copy a device's address

Every device in your tailnet is a row: its name, its Tailscale address, and **direct** or **relay fra** (the relay's code) for how traffic gets there. Offline devices are faded and say when they were last seen. The copy button next to a row puts the address on the clipboard, ready for `ssh` or a browser. The first six devices show at once; **Show all** lists the rest.

## Send your traffic through an exit node

An exit node is another device of yours that your internet traffic leaves from, for example a home server while you are in a café.

1. On the Tailscale card, press **Exit node**.
2. Pick a device. Only devices that offer themselves as exit nodes are listed, online ones first.
3. Pick **None** to go back to your own connection.

## Find out where a connection breaks

Open **Details** from the network page. Pentad runs a check from your computer outwards and marks each step green, amber or red:

| Step | What it tells you |
| --- | --- |
| **Wi-Fi link** or **Cable** | the link speed, or *Weak signal* |
| **Router** | how long the router takes to answer |
| **Name lookup** | whether DNS works, and how fast |
| **Internet** | *Online*, *Limited*, or *Sign in to the network* for a hotel or train Wi-Fi |
| **Tailscale** | direct paths to your devices, or *Relay only, no direct path* |

The first red step is where to look. Router red: restart the router or move closer. Name lookup red while the router is fine: change DNS in **Settings → Network**. **Check again** runs it once more. Under the check are your addresses (IPv4, IPv6, router, DNS, hardware address), each with a copy button.

The check only contacts your router and the address NetworkManager already uses for its own connectivity check. Pentad never asks an outside service for your public address.

## WireGuard and other VPN profiles

WireGuard and OpenVPN profiles that NetworkManager knows show under **Other connections** with their own switch. Import a `.conf` or `.ovpn` file in **Settings → Network → VPN**, or drop the file on that card. Mullvad, NetBird and WARP rows switch their own apps.

## Troubleshooting

- **The switch does nothing and the page mentions the operator.** Run `sudo tailscale set --operator=$USER` once.
- **"Service not running".** Start the daemon: `sudo systemctl enable --now tailscaled`.
- **A device always says relay.** Both sides are behind strict NAT or a firewall. It still works, only slower. See Tailscale's own guide on direct connections.
- **No speeds on the network page.** You are not connected through Wi-Fi or Ethernet (for example only through a phone over USB).

## Related

- [Features](/docs/features/): the control center and the rest of the shell.
- [Spotlight](/docs/spotlight/): type `vpn` to jump to Settings → Network → VPN.
