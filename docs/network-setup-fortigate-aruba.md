# Network Setup Guide: FortiGate + Aruba 2930F + Aruba AP-505

A step-by-step build guide for a small-business / advanced-home network using:

| Role | Hardware | Notes |
|------|----------|-------|
| Firewall / Router / DHCP | Fortinet FortiGate (FortiOS 7.x) | All routing and inter-VLAN policy happens here |
| Core / access switch | Aruba 2930F (ArubaOS-Switch, a.k.a. AOS-S) | Layer 2 in this design; PoE+ model recommended |
| Wireless | Aruba AP-505 (Wi-Fi 6, 2x2:2) | Runs in **Instant mode** (built-in virtual controller — no separate controller needed) |

---

## 1. Target topology

```
Internet (ISP modem/ONT)
        │
   [WAN] FortiGate [LAN port, e.g. port2]  ← all VLANs tagged (802.1Q trunk)
        │
   [port 1] Aruba 2930F
        │            │
   [ports 2-40]   [PoE port 48]
   wired clients   Aruba AP-505  ← mgmt untagged, SSID VLANs tagged
   (untagged)          │
                    Wi-Fi clients (Main + Guest SSIDs)
```

### VLAN plan

| VLAN | Name | Subnet | Gateway (FortiGate) | Purpose |
|------|------|--------|---------------------|---------|
| 10 | MGMT | 10.10.10.0/24 | 10.10.10.1 | Switch + AP management |
| 20 | LAN | 10.10.20.0/24 | 10.10.20.1 | Wired clients |
| 30 | WIFI | 10.10.30.0/24 | 10.10.30.1 | Main SSID |
| 40 | GUEST | 10.10.40.0/24 | 10.10.40.1 | Guest SSID (internet-only) |

Design rules this guide follows:

- **FortiGate does all routing.** The 2930F stays Layer 2 (simpler; one place for firewall policy). The 2930F can route, but don't enable it unless you need line-rate inter-VLAN throughput.
- **FortiGate VLAN sub-interfaces are always tagged** — FortiOS has no "untagged VLAN" concept on a sub-interface. So the switch port facing the FortiGate must tag every VLAN.
- **Infrastructure gets its own VLAN** (VLAN 10): the switch management IP and the AP's own IP live here, separate from client traffic.
- **Guest VLAN is internet-only** — no policy to any internal VLAN.

### Power check (AP-505)

The AP-505 draws ~11 W. On an 802.3af (PoE, class 3) port it runs **fully functional except the USB port is disabled**; on 802.3at (PoE+, class 4) there are no restrictions. Any 2930F PoE+ model powers it without issue. If you have the *non-PoE* 2930F SKU, you'll need a PoE+ injector or the AP's 48 V DC adapter.

---

## 2. FortiGate configuration

Do this first — it becomes the DHCP server and gateway everything else relies on.

### 2.1 Initial access & hardening

1. Connect your PC to a LAN port (default LAN/`internal` is `192.168.1.99`, GUI at `https://192.168.1.99`, user `admin`, blank password on first boot — you'll be forced to set one).
2. Set hostname, timezone, and NTP (**System > Settings**).
3. Create a new admin account with a strong password and (ideally) two-factor auth; restrict it with **trusted hosts** (your MGMT subnet `10.10.10.0/24`). Disable HTTP/Telnet admin access everywhere; never enable admin access on the WAN interface.
4. Update firmware to the latest patch of your branch (**System > Firmware**) before configuring further.

### 2.2 WAN

**Network > Interfaces > wan1**: mode DHCP (or PPPoE / static per your ISP). Confirm you get a public IP and default route.

### 2.3 VLAN sub-interfaces

Pick the physical port that will cable to the switch (example: `port2`). Give the physical port **no IP** (or keep it dedicated), then create four VLAN sub-interfaces on it (**Network > Interfaces > Create New > Interface**, type *VLAN*):

CLI equivalent:

```
config system interface
    edit "MGMT"
        set vdom "root"
        set ip 10.10.10.1 255.255.255.0
        set allowaccess ping https ssh
        set interface "port2"
        set vlanid 10
        set role lan
    next
    edit "LAN"
        set vdom "root"
        set ip 10.10.20.1 255.255.255.0
        set allowaccess ping
        set interface "port2"
        set vlanid 20
        set role lan
    next
    edit "WIFI"
        set vdom "root"
        set ip 10.10.30.1 255.255.255.0
        set allowaccess ping
        set interface "port2"
        set vlanid 30
        set role lan
    next
    edit "GUEST"
        set vdom "root"
        set ip 10.10.40.1 255.255.255.0
        set interface "port2"
        set vlanid 40
        set role lan
    next
end
```

> Only MGMT gets HTTPS/SSH admin access. Client VLANs get ping at most.

### 2.4 DHCP servers

One per VLAN interface (**Network > Interfaces > edit interface > DHCP Server**). Reserve the low range for static/infrastructure addresses:

| Interface | Range | Notes |
|-----------|-------|-------|
| MGMT | 10.10.10.100–199 | Switch/AP get static IPs *below* .100 |
| LAN | 10.10.20.100–199 | |
| WIFI | 10.10.30.100–199 | |
| GUEST | 10.10.40.100–199 | Shorter lease (e.g. 4 h) is fine |

Set DNS to the FortiGate itself (`Same as interface IP`) or your preferred resolver.

### 2.5 Firewall policies

FortiOS default-denies everything — each VLAN needs explicit policies. Minimum set (**Policy & Objects > Firewall Policy**), all with **NAT enabled** on the WAN-bound rules:

| # | From | To | Action | Notes |
|---|------|----|--------|-------|
| 1 | LAN | wan1 | Accept | Wired → internet |
| 2 | WIFI | wan1 | Accept | Main Wi-Fi → internet |
| 3 | GUEST | wan1 | Accept | Guest → internet **only** — create no other GUEST policies |
| 4 | MGMT | wan1 | Accept | Lets switch/AP fetch firmware, NTP |
| 5 | LAN, WIFI | MGMT | Accept (optional, no NAT) | So you can reach switch/AP web UIs from your PC; tighten to your admin PC's IP later |
| 6 | LAN ↔ WIFI | — | Accept (optional, no NAT) | Only if wired and wireless clients must talk (printers, casting) |

Apply a security profile group (AV / web filter / IPS as licensed) to the internet-bound policies.

---

## 3. Aruba 2930F configuration

> **Syntax note:** the 2930F runs **ArubaOS-Switch (AOS-S)**, not Cisco IOS and not AOS-CX. There is no `switchport mode trunk` here — you assign VLANs to ports with `tagged`/`untagged`, and the word `trunk` in AOS-S means a **link aggregation (LACP) group**, not an 802.1Q trunk. Don't mix these up when reading generic guides.

Port plan for this example (adjust to your model's port count):

- **Port 1** — uplink to FortiGate `port2`: all VLANs tagged
- **Ports 2–40** — wired clients: untagged VLAN 20
- **Port 48** — AP-505: untagged VLAN 10 (AP management), tagged VLANs 30 + 40 (SSID traffic)

### 3.1 Console in and base setup

Connect via console cable (115200 8N1) or the default DHCP/`ftp` mgmt address, then:

```
enable
configure terminal

hostname "SW-CORE-01"
console inactivity-timer 10

; local admin credentials
password manager user-name admin plaintext <StrongPassword>

; time
timesync ntp
ntp unicast
ntp server 10.10.10.1
time timezone <your offset, e.g. 420>
```

### 3.2 VLANs and port assignment

```
vlan 10
   name "MGMT"
   tagged 1
   untagged 48
   ip address 10.10.10.2 255.255.255.0
   exit
vlan 20
   name "LAN"
   tagged 1
   untagged 2-40
   exit
vlan 30
   name "WIFI"
   tagged 1,48
   exit
vlan 40
   name "GUEST"
   tagged 1,48
   exit

; default gateway = FortiGate MGMT interface
ip default-gateway 10.10.10.1

; stop using VLAN 1 for management
no vlan 1 ip address
```

What this does:

- Port 1 carries every VLAN **tagged** → matches the FortiGate side, where every sub-interface is tagged.
- Ports 2–40 are plain access ports in VLAN 20.
- Port 48 delivers VLAN 10 **untagged** (the AP-505's own uplink/management traffic is untagged by default) plus VLANs 30/40 **tagged** for the SSIDs.

### 3.3 Management hardening + housekeeping

```
; management only from the MGMT VLAN
ip authorized-managers 10.10.10.0 255.255.255.0 access manager

no telnet-server
no web-management plaintext
web-management ssl
crypto key generate ssh
ip ssh

; spanning tree — FortiGate is not a switch, so the 2930F should be root
spanning-tree
spanning-tree priority 1

; verify PoE is delivering on the AP port
write memory
```

Useful verification commands: `show vlans`, `show vlans ports 1 detail`, `show power-over-ethernet 48`, `show lldp info remote-device` (the AP will appear here once booted).

### 3.4 (Optional) LACP uplink

If you later dedicate two cables to the FortiGate or to a second switch, AOS-S link aggregation looks like:

```
trunk 1-2 trk1 lacp
vlan 10 tagged trk1
vlan 20 tagged trk1
vlan 30 tagged trk1
vlan 40 tagged trk1
```

(On the FortiGate side create an `aggregate` interface and move the VLAN sub-interfaces onto it.)

---

## 4. Aruba AP-505 configuration (Instant mode)

The AP-505 "Unified" AP can run controller-based or **Instant** (controllerless) firmware. Standalone with no Mobility Controller and no Aruba Central subscription, it boots into Instant mode and acts as its own **virtual controller (VC)** — additional Instant APs added later auto-join the cluster and sync config from the VC.

### 4.1 First boot & provisioning

1. Plug the AP into **switch port 48**. It powers via PoE, gets a DHCP address from the FortiGate's MGMT scope (10.10.10.100–199), and boots (solid/flashing lights for ~3–5 min; it may auto-upgrade firmware first).
2. From a laptop, connect to the open provisioning SSID it broadcasts: **`SetMeUp-xx:xx:xx`**. Your browser is redirected to the setup portal (or browse to `https://setmeup.arubanetworks.com`).
   - Alternative: find the AP's IP in FortiGate **DHCP leases** (or `show lldp info remote-device` on the switch) and browse to `https://<ap-ip>:4343`.
3. Log in with defaults — username `admin`, password = the AP's **serial number** (recent Instant firmware; very old firmware used `admin`/`admin`). You'll be forced to change it.
4. Skip Aruba Central / cloud enrollment when offered (choose standalone / "manage locally").

### 4.2 Virtual controller & system settings

In the Instant UI (**Configuration > System**):

- **Name** the VC (e.g. `WLAN-VC`) and give it a **Virtual Controller IP** — a *spare static* IP in the MGMT subnet, e.g. `10.10.10.5`. This IP floats between APs and is the address you always manage the WLAN at.
- Set the AP itself to a static IP too (or make a DHCP reservation on the FortiGate): e.g. `10.10.10.6/24`, gateway `10.10.10.1`, DNS `10.10.10.1`.
- Set NTP (`10.10.10.1` or a public pool), timezone, and country code (fixed on -US/-RW SKUs).
- Update firmware: **Maintenance > Firmware** (the AP can fetch it directly if VLAN 10 → WAN is allowed, per policy #4 above).

### 4.3 SSIDs

**Configuration > Networks > +** — create two WLANs:

**Main SSID**
- Name: e.g. `HomeNet`
- Type: Employee
- **Client VLAN: Static, VLAN 30** (this is why port 48 tags VLAN 30 — traffic is bridged out tagged, and the FortiGate's WIFI interface serves DHCP)
- Security: **WPA3-Personal** (or WPA2/WPA3 mixed if you have older clients), strong passphrase
- Radio: both 2.4 GHz + 5 GHz

**Guest SSID**
- Name: e.g. `HomeNet-Guest`
- Type: Employee *(using VLAN separation for isolation — simpler than Instant's captive-portal "Guest" type; add the portal later if you want a splash page)*
- **Client VLAN: Static, VLAN 40**
- Security: WPA3/WPA2 passphrase
- Access: enable **"Deny inter-user bridging"** so guests can't see each other; the FortiGate policy set already blocks guests from internal VLANs

### 4.4 Radio sanity defaults

- 5 GHz: 40 MHz channel width (80 MHz only if you have few neighboring networks), auto channel/power via ARM is fine.
- 2.4 GHz: force 20 MHz width.
- Enable **band steering** (prefer 5 GHz) under the SSID's advanced options.

---

## 5. Order of operations (build day checklist)

1. ☐ Configure FortiGate fully (sections 2.1–2.5) with your PC directly on it.
2. ☐ Configure the 2930F via console (section 3) **before** cabling it to anything.
3. ☐ Cable FortiGate `port2` ↔ switch port 1. From a PC on switch ports 2–40, confirm: DHCP address in `10.10.20.x`, internet works, and you can reach `https://10.10.10.2` (switch) if policy #5 is in place.
4. ☐ Plug the AP-505 into port 48, wait for boot, provision via `SetMeUp` (section 4).
5. ☐ Connect a phone/laptop to each SSID and verify: Main SSID gets `10.10.30.x`, Guest gets `10.10.40.x`, both reach the internet, Guest **cannot** ping `10.10.20.x` / `10.10.10.x`.
6. ☐ Back up configs: FortiGate **System > Configuration > Backup**; switch `copy running-config tftp ...` (or just save `show running-config` output); Instant **Maintenance > Configuration > Backup**.

## 6. Troubleshooting quick reference

| Symptom | Likely cause / check |
|---------|----------------------|
| Client on switch gets no DHCP | VLAN 20 untagged on that port? Port 1 tagged 20? FortiGate DHCP enabled on `LAN`? |
| Wi-Fi client gets no DHCP but AP is up | Port 48 must be **tagged** 30/40 — untagged SSID VLANs won't match the FortiGate's tagged sub-interfaces |
| AP never appears / no lights | `show power-over-ethernet 48` — PoE denied or non-PoE switch SKU; use an injector |
| Can ping gateway but no internet | NAT not enabled on the WAN-bound firewall policy |
| Can't reach switch/AP web UI | Policy #5 missing, or `ip authorized-managers` on the switch excludes your source subnet |
| Everything on one VLAN works, others dead | VLAN missing from the FortiGate sub-interfaces or not tagged on switch port 1 — IDs must match end-to-end |

## 7. Sources

- [Fortinet: FortiOS NGFW deployment — Initial setup](https://docs.fortinet.com/document/fortigate/7.0.0/ngfw-deployment/99015/initial-setup)
- [Fortinet: FortiOS NGFW deployment — VLANs](https://docs.fortinet.com/document/fortigate/7.0.0/ngfw-deployment/589143/vlans)
- [FortiGate with FortiOS 7.6: First Configuration Steps (boll.ch)](https://blog.boll.ch/fortigate-with-fortios-7-6-first-configuration-steps/)
- [Aruba 2930M/F Management and Configuration Guide for AOS-S 16.10](https://arubanetworking.hpe.com/techdocs/AOS-Switch/16.10/Aruba%202930%20M&F%20Management%20and%20Configuration%20Guide%20for%20ArubaOS-S%2016.10.pdf)
- [Aruba 2930F/M Advanced Traffic Management Guide (VLANs) for AOS-S 16.11](https://arubanetworking.hpe.com/techdocs/AOS-Switch/16.11/Aruba%202930F&2930M%20Advanced%20Traffic%20Management%20Guide%20for%20AOS-S%2016.11.pdf)
- [Aruba 2930F Installation and Getting Started Guide](https://arubanetworking.hpe.com/techdocs/hardware/switches/2930/IGSG/Aruba_2930_IGSG.pdf)
- [Aruba AP Software Quick Start Guide (Instant provisioning / SetMeUp)](https://arubanetworking.hpe.com/techdocs/AP-QSG/Aruba-AP-Software-Quick-Start-Guide.pdf)
- [HPE Aruba 500 Series Access Points QuickSpecs (power specs)](https://www.zenitel.com/sites/default/files/2025-02/HPE%20Aruba%20Networking%20505%20datasheet.pdf)
- [Fortinet Community: FortiGate + Aruba VLAN tagging discussion](https://community.fortinet.com/t5/Support-Forum/Help-with-Setting-Up-VLANs/m-p/29631)
