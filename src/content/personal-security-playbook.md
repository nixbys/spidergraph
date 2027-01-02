# Personal Security Playbook

### Budget → No-Limit, Zero to Full Coverage

What to do to protect your accounts, devices, money and personal information, one area (or _domain_) at a time. Each domain has a free starting point and paid upgrades, from **Budget** to **No-Limit**. It's modeled on the way real security teams organize their work, scaled down to one person or household. The companion **Stack Builder** checks what you use now against it.

**New to this?** Each domain opens with what it means in plain terms and one first step. The tables after that go deeper, for when you're ready. Every unfamiliar term is explained in the [Glossary](../glossary/).

**Where you live:** this is written for US readers. Most of it applies anywhere; steps that only work in the US are marked **(US)**, with a pointer for everyone else.

---

## How this document is organized

1. **Threat Modeling & Governance**: the meta-layer that decides how hard you should be working at all of this
2. **Twelve control domains** (sections 2 to 13), each with Budget / Mid / No-Limit tiers (the "spidergraph": coverage across every axis, not depth on one)
3. **Incident Response Runbooks**: what a security team actually does when something goes wrong, adapted to personal scale (on [their own page](../runbooks/))
4. **Maintenance Cadence**: the audit calendar that keeps this from decaying into a one-time project

A real security program isn't "buy the most expensive thing in every category." It's balanced coverage across domains, sized to an honest threat model. Skipping the threat model and jumping straight to hardware keys and a $130/month VPN is a classic mistake: professionals call it security theater when spend doesn't map to actual risk.

---

## 1. Threat Modeling & Governance

**In plain terms:** before buying anything, decide what you're protecting and from whom. That list is your _threat model_. Most people face scammers, data brokers and automated attacks, not someone targeting them personally, and that changes what's worth doing.

**Start here:** answer the four questions below and write the answers down. The <a href="../privacy-stack-builder/#intake">Stack Builder's intake</a> asks the same questions plus your budget, suggests a tier and where to start, and gives you a copy to keep.

Before any tier selection, answer these: write the answers down, revisit every 6 months:

| Question                               | Why it matters                                                                                                                                                                                                                                                                                                      |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| What am I actually protecting?         | Identity, financial access, location, communications, source material, reputation: pick your top 3, not all of them                                                                                                                                                                                                 |
| Who is the realistic adversary?        | Opportunistic (data brokers, credential-stuffing bots that try leaked passwords on other sites, spam) vs. targeted (an individual, a stalker, a competitor) vs. state-level: 95% of people are only ever facing the first category, and over-engineering for the third wastes money that should go toward the first |
| What's the cost of failure per domain? | A leaked email address costs you spam. A leaked home address costs you physical safety. Weight spend accordingly: this is why identity/OSINT hardening usually outranks VPN choice                                                                                                                                  |
| What's my actual friction tolerance?   | A $400/year tool you abandon in a month protects you less than a free tool you use daily                                                                                                                                                                                                                            |

**Professional framing worth adopting**: treat this like a security program with an owner (you), an asset inventory (accounts, devices, data), a risk register (what could go wrong, ranked), and a review cadence, not a shopping list.

---

## 2. Identity & Account Foundation

**In plain terms:** your email account and passwords are the keys to everything else. A _password manager_ is an app that creates and remembers a different strong password for every account. An _email alias_ is a forwarding address you give out instead of your real one.

**Start here:** install a free password manager such as Bitwarden, and give your email account a new, unique password first.

**Tools for this area:** [Stack Builder: identity slots](../privacy-stack-builder/#domain-identity-accounts) · [Breach Check Tracker](../breach-check-tracker/) · [Stuck Account Ledger](../stuck-account-ledger/)

The root layer. Everything downstream depends on this being solid first.

|                             | **Budget ($0–50/yr)**                                                                                                                                                                                                                                                                                                              | **Mid ($50–300/yr)**                                                                                                                                                                                                                                                                                                         | **No-Limit ($300+/yr)**                                                                                                |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Password manager            | Bitwarden free tier, or KeePassXC to keep the vault on your own device                                                                                                                                                                                                                                                             | Bitwarden Premium ($20/yr) or Proton Pass (bundled)<span class="verified-tag">✓ verified 2026-11-29</span><span class="legacy-note"><b>Legacy:</b> previously listed at $10/yr; corrected to $20/yr on 2026-08-07 following Bitwarden's January 2026 price increase ($9.99→$19.80/yr, its first change in ten years).</span> | 1Password with Families/Business-grade admin controls + dedicated secrets manager for any dev work                     |
| Email                       | Proton Mail or Tuta free tier                                                                                                                                                                                                                                                                                                      | Proton Mail Plus, Tuta or Mailbox Mail paid plan, or full Proton Unlimited                                                                                                                                                                                                                                                   | Proton Unlimited + a second, fully compartmentalized provider (e.g. Tuta) for identity separation, custom domain email |
| Email aliasing              | SimpleLogin free tier (10 aliases) or Addy.io free tier (unlimited standard aliases, 10 shared-domain)<span class="verified-tag">✓ verified 2026-11-16</span><span class="legacy-note"><b>Legacy:</b> previously listed both as "10 aliases"; Addy.io's free tier allows unlimited standard aliases (corrected 2026-11-16).</span> | SimpleLogin Premium (bundled free in Proton Unlimited)                                                                                                                                                                                                                                                                       | Custom domain + catch-all aliasing so every relationship gets a unique, revocable address                              |
| Unique passwords everywhere | Generated by the free password manager; change one only if it's reused, weak or exposed                                                                                                                                                                                                                                            | Same, fully enforced                                                                                                                                                                                                                                                                                                         | Same + breach-monitoring integration (Have I Been Pwned API watch on all aliases)                                      |
| Sign-in method              | Prefer an alias, a unique password and a passkey over "Sign in with..." ([single sign-on](../glossary/)). Use it only where you need it, and protect the big account with your strongest 2FA                                                                                                                                       | Same                                                                                                                                                                                                                                                                                                                         | Same                                                                                                                   |

**Moving off "Sign in with...".** Privacy Guides suggests limiting it to where you need it, because losing the big account affects every site tied to it. The upside is that a site with weak login options inherits the big account's stronger 2FA ([Account Creation](https://www.privacyguides.org/en/basics/account-creation/)). Switch accounts one at a time, and confirm the new login works before removing the old one.

**Non-negotiable at every tier**: every account gets a unique, generated password. This is the single highest-leverage action in the entire document and it's free.

---

## 3. Authentication & Hardware Security

**In plain terms:** a password alone isn't enough. _Two-factor authentication (2FA)_ adds a second step when you log in: a six-digit code from an app (_TOTP_) or a small _hardware security key_ you plug in or tap (such as a YubiKey; _FIDO2_ is the standard it uses). Either one stops someone who only has your password, and a key also stops fake login pages.

**Start here:** turn on 2FA with a free code app for your email and your password manager, and write the recovery codes on paper.

**Tools for this area:** [Stack Builder: 2FA slot](../privacy-stack-builder/#domain-authentication)

|              | **Budget**                                                                                                                                                | **Mid**                                                                                                                              | **No-Limit**                                                                                                                                                                             |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2FA method   | Free TOTP app (Ente Auth, Aegis), and a passkey wherever a service offers one (free and phishing-resistant)                                               | Same, on every account that supports it                                                                                              | Same, plus...                                                                                                                                                                            |
| Hardware key | None yet (skip until budget allows)                                                                                                                       | 2x hardware security keys (for example YubiKey or Nitrokey, $25–60 each) on email + password manager, the backup kept somewhere else | 2x YubiKeys (primary + geographically separate backup), registered on every FIDO2-capable account, plus a dedicated key reserved solely for a cold-storage/crypto use case if applicable |
| Device-level | Screen lock, auto-encrypt (usually free/default)                                                                                                          | Full-disk encryption verified on every device (LUKS, FileVault, BitLocker)                                                           | Hardware security module (TPM) attestation checked, Secure Boot enforced, tamper-evident device storage when traveling                                                                   |
| Recovery     | Write down recovery codes, store offline (paper, safe). If you get a set of single-use codes, use one after setup to confirm they work, then cross it off | Same + a dedicated fireproof document safe                                                                                           | Same + a secondary offsite location (safe deposit box) for recovery materials, split-knowledge for anything truly critical                                                               |

**Why two keys:** a lost or broken key otherwise leaves only recovery codes, or a lockout. Privacy Guides recommends a pair of keys with the same access ([Multifactor Authentication](https://www.privacyguides.org/en/basics/multi-factor-authentication/)).

**Turn off the weaker fallbacks.** 2FA is only as strong as the weakest method still switched on ([Privacy Guides](https://www.privacyguides.org/en/basics/multi-factor-authentication/)). Once a code app is on, remove SMS and email codes; once a security key or passkey is on, remove codes and SMS where the service allows. Runbook C's last step (move every account off SMS 2FA) is the same job.

**Check the recovery routes too.** This is reasoning rather than a sourced claim: a recovery email or phone number can bypass strong 2FA. Where the service allows it, rely on recovery codes or a second key and remove the phone number. If your main email needs a recovery address, use one at a different provider, secure it just as well, and sign in often enough that it isn't closed for inactivity.

**Where second factors live.** Privacy Guides doesn't address this directly, so this is reasoning rather than a sourced claim:

- For most accounts, keeping codes or passkeys in your password manager is fine and far better than SMS.
- For your email account and the password manager itself, keep the second factor outside the vault (a hardware key or a separate code app). Otherwise the vault alone opens them.
- Never keep the password manager's own recovery codes only inside the password manager.

**Key clarification often missed at the Mid/No-Limit tier**: [NIST SP 800-63B](https://pages.nist.gov/800-63-4/sp800-63b.html) (Rev. 4) accepts synced passkeys, the kind stored in a password manager or phone, at its second assurance level (AAL2); a passkey kept on a hardware key, which can't be copied off it, meets the highest (AAL3). Support still varies: some services use a security key only as a _second factor alongside a password_, not as a passwordless login, so check each service before relying on it. The community-maintained [Passkeys Directory](https://passkeys.2fa.directory/) lists which sites support passkeys and how. CISA ranks phishing-resistant methods (security keys and passkeys) above code apps and SMS ([CISA: More than a Password](https://www.cisa.gov/MFA)).

---

## 4. Operating Systems & Endpoint

**In plain terms:** _endpoint_ just means your devices, your computer and phone. The biggest wins are free: install updates promptly and turn on the protections already built in. Switching to a different operating system is an advanced step, not a requirement.

**Start here:** turn on automatic updates on every device, and delete apps you no longer use. Install software only from the developer or your platform's app store: cracked or "free" copies of paid software, and installers from ads or file-sharing sites, are a common way malware gets in ([FTC](https://consumer.ftc.gov/articles/malware-how-protect-against-detect-and-remove-it)).

**Tools for this area:** [Stack Builder: OS slots](../privacy-stack-builder/#domain-endpoint)

OS hardening rows are split by platform below: pick the row(s) matching what you actually run, desktop and mobile independently.

**Step-by-step hardening for each platform:** Privacy Guides keeps current guides for [Windows](https://www.privacyguides.org/en/os/windows/), [macOS](https://www.privacyguides.org/en/os/macos-overview/), [Linux](https://www.privacyguides.org/en/os/linux-overview/), [iOS](https://www.privacyguides.org/en/os/ios-overview/) and [Android](https://www.privacyguides.org/en/os/android-overview/). The rows below say what to aim for at each tier; those guides walk through the settings.

**Why the sources favor Linux:** Privacy Guides, The New Oil and Techlore rate Linux (desktop) and GrapheneOS (Android) as the stronger privacy choice for reasons you can check: open-source code, no telemetry you can't switch off, and full control over what runs. That's their view, credited to them, not a rule here. Neither source treats staying on Windows, macOS, or iOS as a failure to correct, though: Techlore has written explicitly against shaming people for the informed, often practical decision to stay in an ecosystem (work software, hardware, comfort). The rows below give every platform, including Windows and macOS, a real Budget → No-Limit hardening ceiling, not just a nudge to switch.

_Sources: Privacy Guides, [Linux Overview](https://www.privacyguides.org/en/os/linux-overview/), [Desktop](https://www.privacyguides.org/en/desktop/) and [Windows Overview](https://www.privacyguides.org/en/os/windows/); Techlore, ["The Real Privacy Enemy is Ourselves"](https://techlore.tech/the-real-privacy-enemy-is-ourselves/)._

|                              | **Budget**                                                                                                                                                               | **Mid**                                                                                                                | **No-Limit**                                                                                                                                                                                                                 |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop OS: Windows          | Fully patched, local account (not a Microsoft account), device encryption/BitLocker verified on                                                                          | Windows Pro + Group Policy privacy hardening (Recall and Copilot telemetry disabled, default OneDrive backup off)      | Windows Pro or Education, hardened, + Windows Sandbox or a Hyper-V isolated VM for untrusted/sensitive tasks; avoid modified ISOs like Tiny11 or Windows AME, they fall behind on security updates and antivirus definitions |
| Desktop OS: macOS            | Fully patched, FileVault enabled, firewall on                                                                                                                            | Same + Lockdown Mode enabled, Advanced Data Protection (or iCloud sync disabled), Standard (non-admin) daily account   | Apple Silicon Mac (M2 or newer, for Secure Page Table Monitor/Trusted Execution Monitor) + Lockdown Mode as standing default, firewall set to block all incoming, MAC address randomized per network                         |
| Desktop OS: Linux            | Any mainstream distro, fully patched, auto-update on. Fedora Linux is named by Privacy Guides and Techlore; Privacy Guides also lists openSUSE Tumbleweed and Arch Linux | An atomic (immutable) distro: Fedora Atomic Desktops (Privacy Guides, The New Oil, Techlore) or NixOS (Privacy Guides) | Qubes OS for compartmentalized, VM-isolated computing (Privacy Guides, Techlore); Privacy Guides also lists Secureblue and Kicksecure                                                                                        |
| Mobile OS: iOS               | Stock iOS, hardened settings ("Allow Apps to Request to Track" off, Personalized Ads off)                                                                                | Same + quarterly privacy/permission report audits                                                                      | Lockdown Mode as standing default                                                                                                                                                                                            |
| Mobile OS: Android           | Stock Android, hardened settings (advertising ID deleted, or opted out and reset where deleting isn't offered; Play Protect on)                                          | Same + quarterly permission audits, sensitive apps isolated in a separate profile                                      | GrapheneOS on a Pixel (only Pixel hardware supports it, due to firmware/bootloader requirements); check the apps you rely on in [Plexus](https://plexus.techlore.tech/) before switching                                     |
| Antivirus/EDR                | Built-in OS protection (Windows Defender, macOS XProtect, genuinely sufficient for most threat models                                                                    | Same + Malwarebytes on-demand scans                                                                                    | Enterprise-grade EDR (e.g. CrowdStrike-class tooling scaled to personal use is usually overkill; better spent on the OS hardening line above)                                                                                |
| Sensitive/high-risk browsing | Not needed                                                                                                                                                               | Whonix or Tails on a spare USB for anything genuinely sensitive                                                        | Dedicated air-gapped machine for the highest-sensitivity work (e.g. cold storage key generation)                                                                                                                             |

**If you may be targeted by spyware** (journalists, activists, human rights defenders): Access Now's [Digital Security Helpline](https://www.accessnow.org/help/) gives free, 24/7 help, and [Citizen Lab](https://citizenlab.ca/) publishes research on the spyware used against people in your position.

**Going further, on any desktop.** The same three kinds of step for each platform, so no platform gets more depth than another:

|             | Settings script or guide                                                                  | Official baseline                                                                                                                                                                                  | Application firewall (asks before an app connects out)                                                                         |
| ----------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **Windows** | [privacy.sexy](https://privacy.sexy/) (open source; review each script before running it) | [Microsoft Security Baselines](https://learn.microsoft.com/en-us/windows/security/operating-system-security/device-management/windows-security-configuration-framework/windows-security-baselines) | [Portmaster](https://safing.io/) or [Simplewall](https://github.com/henrypp/simplewall)                                        |
| **macOS**   | [privacy.sexy](https://privacy.sexy/)                                                     | [NIST macOS Security Compliance Project](https://github.com/usnistgov/macos_security)                                                                                                              | [LuLu](https://objective-see.org/products/lulu.html) or [Little Snitch](https://www.obdev.at/products/littlesnitch/index.html) |
| **Linux**   | [privacy.sexy](https://privacy.sexy/)                                                     | Your distribution's own security guide; on Fedora, [linux-hardening](https://github.com/nixbys/linux-hardening) applies it section by section, each undoable with `--rollback` (Advanced)          | [Portmaster](https://safing.io/) or [OpenSnitch](https://github.com/evilsocket/opensnitch)                                     |

The baselines are written for organizations, so expect more settings than a home user needs: use them as a checklist, not a script to apply wholesale. Each application firewall here is named by at least one of the five sources (The New Oil, Techlore or IntelTechniques). CIS Benchmarks also cover all three platforms but need registration to download.

---

## 5. Network & Infrastructure

**In plain terms:** this is about how your internet traffic travels. A _VPN_ hides the sites you visit from your internet provider and hides your location (your _IP address_) from those sites, but it doesn't make you anonymous or stop tracking on its own. _DNS_ is the internet's phone book, and changing it is a small gain. Your browser and its ad blocker matter more than either.

**Start here:** use Firefox with the uBlock Origin extension, or Brave.

**Tools for this area:** [Stack Builder: network slots](../privacy-stack-builder/#domain-network)

|         | **Budget**                                                                                                                                                                                                                                                                                          | **Mid**                                                | **No-Limit**                                                                                       |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| VPN     | Proton VPN free tier (VPNs are legal in most countries but blocked or restricted in some; check local law)                                                                                                                                                                                          | Mullvad, IVPN, or Proton VPN paid (~$60–120/yr)        | Same, plus a self-hosted WireGuard exit node on a rented VPS for full trust control                |
| DNS     | Encrypted DNS via Mullvad DNS or Quad9 (free; the ISP default is fine for most threat models, see note below)                                                                                                                                                                                       | Same                                                   | Self-hosted Pi-hole/AdGuard Home + upstream DoH, full control of resolution and logging            |
| Router  | Stock ISP firmware, admin password changed from default; Wi-Fi Protected Setup (WPS, sometimes labeled "router PIN" or "external registrar"), remote management and UPnP turned off ([CISA Project Upskill, Module 5](https://www.cisa.gov/audiences/high-risk-communities/projectupskill/module5)) | OpenWrt or similar open firmware on a supported router | OPNsense/pfSense on dedicated hardware, VLAN-segmented network (IoT isolated from primary devices) |
| Browser | Firefox + uBlock Origin, or Brave                                                                                                                                                                                                                                                                   | Same, disciplined container/profile separation         | Mullvad Browser for fingerprint-resistant sessions, Tor Browser for anonymity-grade needs          |

**Comparing VPNs:** Techlore's [VPN Finder](https://vpn.techlore.tech/) compares providers on an open dataset and can hide providers that run affiliate programs. Use it to check a provider beyond the ones named here.

**Note on DNS**: changing DNS provider alone is frequently oversold: your ISP can often still see traffic patterns via other means regardless. It's a real but secondary control, not a foundational one; don't let it eat budget that should go to Domain 2 or 3 first.

### When sites break

Hardened settings break some sites. Knowing what breaks, and fixing it for that one site, keeps you from turning protection off everywhere.

**What commonly breaks:**

- **Lockdown Mode (iPhone, iPad, Mac):** some web features are blocked, so sites may load slowly or not work, web fonts may not show and images may be replaced with a placeholder ([Apple](https://support.apple.com/en-us/105120)).
- **Firefox's Resist Fingerprinting:** times show in the wrong time zone (it reports UTC), canvas images come back as noise (image editors, some CAPTCHAs), and some sites misbehave. Mozilla suggests most people use Fingerprinting Protection in Enhanced Tracking Protection instead ([Mozilla](https://support.mozilla.org/en-US/kb/resist-fingerprinting)).
- **Tor Browser's Safer and Safest levels:** JavaScript is limited or off, and some fonts and media don't load ([Tor Project](https://tb-manual.torproject.org/security-settings/)).
- **Strict content blocking and script blockers:** logins, embedded checkout and video players.

**What to do, in this order:**

1. Make a per-site exception: exclude that site from Lockdown Mode in Safari, turn uBlock Origin off for that site only, or change that site's permissions in Firefox.
2. For the few sites that still need more, use a separate browser profile, and keep your main browser hardened.
3. A site that refuses visitors because of their privacy settings (ad-blocker walls, blocking Tor) has made a choice. Use another source or the separate profile rather than weakening your main browser.

---

## 6. Communications

**In plain terms:** use messaging apps with _end-to-end encryption_, meaning only you and the people you're talking to can read the messages, not the company running the app.

**Start here:** install Signal and move your closest contacts to it.

**Tools for this area:** [Stack Builder: messaging slots](../privacy-stack-builder/#domain-communications)

|                                | **Budget**    | **Mid**                                                                                                                       | **No-Limit**                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------ | ------------- | ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Primary messaging              | Signal (free) | Same, with disappearing messages + registration lock enforced org-wide (family/close contacts)                                | Same + SimpleX Chat for any relationship requiring zero persistent identifier                                                                                                                                                                                                                                                                             |
| High-risk/activist-grade needs | –             | –                                                                                                                             | Briar (peer-to-peer, mesh/Tor-capable)                                                                                                                                                                                                                                                                                                                    |
| Voice/video                    | Signal calls  | Same + a free Google Voice number (US) for anything lower-trust than your real number (marketplace listings, one-off signups) | Same + a dedicated burner number (Burner ~$5/mo or Hushed ~$7/mo) for anything requiring full compartmentalization from a real number<span class="verified-tag">✓ verified 2026-11-16</span><span class="legacy-note"><b>Legacy:</b> Hushed was listed at ~$5/mo; corrected to ~$7/mo on 2026-11-16 (its cheapest recurring plan is now $6.99/mo).</span> |

---

## 7. Data Storage & Backup

**In plain terms:** keep copies of what you can't afford to lose, and keep private files where the storage company can't read them. The _3-2-1 rule_ means three copies, on two kinds of storage, with one kept somewhere else. _Client-side encryption_ means files are locked on your own device before they're uploaded.

**Start here:** copy your photos and important documents to an external drive, and keep one copy in the cloud.

**Tools for this area:** [Stack Builder: storage and backup slots](../privacy-stack-builder/#domain-data)

|                        | **Budget**                                                                       | **Mid**                                                                                                                                                                                                                                                                                                   | **No-Limit**                                                                                                  |
| ---------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Cloud storage          | Proton Drive free (5GB) or Filen free tier                                       | Proton Drive (bundled) for sensitive/small data + Filen (~$90/yr for 2TB) for bulk<span class="verified-tag">✓ verified 2026-07-25</span><span class="legacy-note"><b>Legacy:</b> previously listed at ~$115/yr; corrected to ~$90/yr (Filen's actual current Pro III annual price) on 2026-07-25.</span> | Same, plus a self-hosted Nextcloud instance for full data ownership, encrypted offsite via Backblaze B2/Storj |
| Client-side encryption | Cryptomator desktop (free) for anything going to a non-zero-knowledge provider   | Same + paid mobile app for read/write on the go (~$40 one-time, varies by region)<span class="verified-tag">✓ verified 2027-01-01</span><span class="legacy-note"><b>Legacy:</b> previously listed at ~$30; corrected on 2027-01-01 (Cryptomator lists €39.99, the US App Store $39.99).</span>           | Same + VeraCrypt containers for local-only high-sensitivity archives                                          |
| Backup strategy        | 3-2-1: local drive + one cloud copy; unplug the drive except while a backup runs | 3-2-1 with versioned backup software for the second local copy (Syncthing only with file versioning on: it copies deletions and encrypted files to every device, so it isn't a backup by itself)                                                                                                          | Same + offline cold backup (encrypted drive in a fireproof safe or safe deposit box)                          |

**Keep one copy disconnected.** A drive that stays plugged in, or a sync folder, gets encrypted along with everything else; ransomware also looks for backups to delete ([CISA #StopRansomware Guide](https://www.cisa.gov/stopransomware/ransomware-guide)). Syncthing's own FAQ says it isn't a backup tool, because changes and deletions reach every device ([Syncthing FAQ](https://docs.syncthing.net/users/faq.html)).

**Test a restore every quarter, at every tier** (Domain 13). A backup that has never been restored is a hope, not a backup.

### AI chat assistants

**In plain terms:** anything you type into an online AI chat service can be read and stored by the company running it. Privacy settings change what happens afterwards (training, how long chats are kept), not whether the company sees it.

**Start here:** in every AI service you use, turn off "use my chats to improve the model" (model training) and any memory feature you don't need.

|                       | **Budget**                                                           | **Mid**                                                                                                    | **No-Limit**                                                                |
| --------------------- | -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| AI chat               | Training and memory off; no names, account numbers or health details | Same + a lower-exposure service such as Duck.ai for anything personal (the provider still sees the prompt) | Same + a local model (Ollama, Llamafile, Kobold.cpp) for anything sensitive |
| Your data in training | Opt out of AI training on the social platforms you use               | Same + delete old posts you no longer need (Domain 9)                                                      | Same                                                                        |

- **Cloud services see your prompts.** Opt-outs and retention settings are policy, not technical protection; even "zero data retention" settings have fallen short in testing ([Techlore](https://techlore.tech/researchers-tested-the-best-ai-privacy-setting-it-failed/)). Privacy Guides advises against sharing sensitive information with cloud AI and recommends only local tools ([Privacy Guides: AI Chat](https://www.privacyguides.org/en/ai-chat/)).
- **Lower-exposure services differ.** Duck.ai strips your IP address and identity before passing prompts on; Proton Lumo encrypts saved history, but Proton still sees each prompt while answering ([Techlore's AI privacy guide](https://techlore.tech/the-ultimate-ai-privacy-guide-how-to-use-ai-without-giving-up-your-data/)). Services that run prompts inside sealed hardware (trusted execution environments) are promising, but Privacy Guides doesn't recommend any cloud option yet.
- **Local models keep data on the device.** Get models from trusted sources and check their checksums, as Privacy Guides advises. Techlore also lists Jan, PocketPal and LM Studio (the last isn't open source).
- **Agents and assistants with file, email or screen access** see everything they're given. The risky mix is an agent that reads private data, also reads untrusted content (web pages, email, shared files) and can act or send data out: a hidden instruction in a web page can then leak your data (_prompt injection_). Connect only tools you trust, give the narrowest access, and require approval for actions.
- **Prompt habits:** share only what the task needs, swap real names for placeholders, and strip metadata from files before uploading.
- **Chats aren't privileged.** Unlike talking to a lawyer or doctor, AI chats can be requested in court; a US federal judge ruled in 2026 that a person's chats weren't covered by attorney-client privilege ([Techlore](https://techlore.tech/the-ultimate-ai-privacy-guide-how-to-use-ai-without-giving-up-your-data/)).

---

## 8. Financial & Transactional

**In plain terms:** limit what a thief can do with your cards and your credit. _Card masking_ gives each shop its own virtual card number, so a leak at one store doesn't expose your real card.

**Start here:** turn on transaction alerts in your bank app, and freeze your credit (Domain 12).

**Tools for this area:** [Stack Builder: card and credit slots](../privacy-stack-builder/#domain-financial) · [Incident Response Card](../incident-response-card/)

|                            | **Budget**                                                                              | **Mid**                                                                                                                                                         | **No-Limit**                                                                                                           |
| -------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Card masking               | Bank's built-in virtual card feature if available (often free)                          | Privacy.com (free tier or ~$5–10/mo for advanced limits; US only)                                                                                               | Dedicated per-vendor virtual cards on every recurring subscription, spend-limit automation                             |
| Credit monitoring          | Free weekly reports (annualcreditreport.com), free credit freezes at all 3 bureaus (US) | Same + a paid monitoring service alert layer                                                                                                                    | Full identity theft insurance/restoration service (e.g. through an existing insurer or a dedicated provider)           |
| Privacy-respecting payment | Cash for in-person where feasible                                                       | Same + Monero for the rare transaction requiring real privacy (legal status and exchange availability vary by country) (not Bitcoin: pseudonymous, not private) | Same, with disciplined separation between the identity used for financial privacy tools and any public-facing identity |

---

## 9. OSINT & Digital Footprint

**In plain terms:** _OSINT_ (open-source intelligence) is whatever anyone can find out about you from public sources: search engines, old accounts, people-search sites. _Data brokers_ collect that information and sell it. This domain is about finding it and shrinking it.

**Start here:** search your own name, email addresses, phone number and usernames, and note what comes up.

**Tools for this area:** [Broker Removal Tracker](../broker-removal-tracker/) · [Breach Check Tracker](../breach-check-tracker/) · [Stack Builder: removal slot](../privacy-stack-builder/#domain-digital-footprint)

|                     | **Budget**                                                                                                              | **Mid**                                                   | **No-Limit**                                                                                                                                                                                                                                                                                                                                                |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Self-audit          | Manual search of your own name/usernames/phone/address, Have I Been Pwned check: free, do this first regardless of tier | Same, quarterly instead of one-time                       | Same + a professional OSINT self-assessment modeled on Bazzell's "Extreme Privacy" workbook methodology                                                                                                                                                                                                                                                     |
| Data broker removal | Manual opt-outs via Bazzell's/EFF's free broker lists                                                                   | EasyOptOuts ($19.99/yr)                                   | EasyOptOuts + DeleteMe layered together<span class="verified-tag">✓ verified 2027-01-01</span><span class="legacy-note"><b>Legacy:</b> also listed Optery Ultimate; removed on 2027-01-01 to match the Stack Builder. It costs $249/yr, and its lead over EasyOptOuts in Consumer Reports' 2024 test (68% vs 65%) was not statistically significant.</span> |
| Username hygiene    | Audit every handle for reuse across a public-facing identity and a personal one                                         | Same, formalized: dedicated alias set per public identity | Same + periodic professional re-audit as public profile grows                                                                                                                                                                                                                                                                                               |

**This is the domain most people under-invest in relative to its actual leverage.** A perfect VPN setup doesn't matter if a handle you use publicly is one Google search away from your real name via a decade-old forum account.

### How people-search sites actually work

Sites like Spokeo, BeenVerified, Whitepages, MyLife, Radaris, PeekYou, Intelius, TruthFinder, and dozens of smaller ones are **data brokers**: they buy bulk records from public sources (voter files, property records, court filings) and commercial data feeds (marketing lists, app SDKs, loyalty programs), stitch them into a profile under your name, and sell access, either per-lookup or via subscription, to anyone who searches you. A handful of parent companies own many brands at once (PeopleConnect alone owns Intelius, TruthFinder, USSearch, and Instant Checkmate), so one company's data mistake or breach can propagate your listing across several "different" sites simultaneously.

Two things follow from that:

- **Opting out removes a listing, not the underlying record.** These sites re-scrape their sources on a cycle, so a removed profile can reappear weeks or months later: this is why "verified removed" is never a permanent state, only a snapshot, and why quarterly re-checking matters more than the initial opt-out itself.
- **Opting out at one broker doesn't touch the others.** There's no shared suppression list across companies (aside from the PeopleConnect-family exception above): each site's opt-out only ever covers that site.

**DIY vs. paying someone else to do it**, concretely:

|                          | **Manual (free)**                          | **Paid automated**                                                                                                                                                                                                    |
| ------------------------ | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| What you're paying for   | Nothing: your own time, repeated quarterly | Someone else re-submitting requests on a recurring schedule so you don't have to remember to                                                                                                                          |
| Coverage                 | As wide as the list you work from          | Whatever that vendor covers: varies by vendor, check their published broker list                                                                                                                                      |
| Documented effectiveness | N/A: depends on your own follow-through    | Varies significantly by vendor; Consumer Reports' 2024 test found EasyOptOuts (65% removal) meaningfully outperformed DeleteMe (27%) despite costing far less; see the Recommendations Report for the full comparison |
| Best for                 | Anyone willing to spend ~1 hour/quarter    | Anyone who has tried the manual route and knows they won't keep up with it, or who wants broader coverage than a free list provides                                                                                   |

**Use the <a href="../broker-removal-tracker/">Broker Removal Tracker</a>** to work through opt-out requests for the ~16 highest-traffic broker sites directly, with progress tracked locally in your browser. It links out to each site's own official opt-out page: never a third party claiming to submit it "for" you for free, which is itself a common scam pattern in this space.

**Outside the US:** the sites in the tracker are mostly American. In the EU and UK, data-protection law (GDPR) lets you ask any organisation to delete the personal data it holds about you, and it generally has one month to respond ([ICO guidance](https://ico.org.uk/for-the-public/your-right-to-get-your-data-deleted/)).

**Depends on your US state:** California residents can use [DROP](https://privacy.ca.gov/drop/about-drop-and-the-delete-act/), the state's free Delete Request and Opt-out Platform: one request goes to every registered data broker (more than 650), and from 2027 brokers must process requests every 30 days (every 45 days before that). Several other states give residents a right to ask a company to delete their data; the [IAPP's state privacy law tracker](https://iapp.org/resources/article/us-state-privacy-legislation-tracker/) shows which. Privacy Rights Clearinghouse keeps a [database of registered data brokers](https://privacyrights.org/data-brokers) built from the state registries, useful for finding brokers beyond the tracker's list.

### Web archives: the copy that outlives the deletion

Deleting an old account, blog or post doesn't touch the copies the Internet Archive's Wayback Machine or archive.today (archive.ph) may already hold. Both are standard OSINT lookups precisely because they surface what someone already cleaned up.

- **Delete at the source first.** A request about a page that's still live just gets recaptured. Remove the original, then go after the copies.
- **Find the captures.** Search `web.archive.org/web/*/example.com/*` and archive.ph for every old domain, profile URL and username from your self-audit, and list the exact capture URLs.
- **Domains you own:** Bazzell's free <a href="https://inteltechniques.com/archive">Archive Site Removal guide</a> has the full procedure and templates for both services: a `verify.txt` file at the site root, a request sent from an address on that domain, and domain purchase receipts (as PDFs, not screenshots) if they ask for proof. Archive.today requests go through the "report bug or abuse" link on a capture.
- **Pages on sites you don't own:** email info@archive.org with the URLs, the time period to exclude, the period you controlled the account (if it was yours, such as an old profile), and why you want them excluded (<a href="https://help.archive.org/help/how-do-i-request-to-remove-something-from-archive-org/">Internet Archive help</a>). Review is case by case and nothing is guaranteed. A copyright (DMCA) notice only fits material you actually hold the rights to, such as your own photo: it's a statement under penalty of perjury, not a general removal form.
- **Exclusion isn't a promise of deletion.** An approved request takes pages off web.archive.org; the Archive doesn't say it destroys its own copies. Save requests for material that genuinely matters.
- **robots.txt and `noarchive` won't do it alone.** Per Bazzell's guide, the Wayback Machine no longer honors them. A robots.txt block is part of the request, not a substitute for it.
- **Mind which identity sends the request.** It ties the sending address to the URLs, so send it from an address in the same compartment as the content.
- **Paid "Wayback removal" services** can't do anything you can't do yourself, and nobody can guarantee an archive removal.

Unlike broker opt-outs, archive cleanup is mostly one-time per old site, but check again whenever you delete something new.

---

## 10. Social Engineering & Human-Layer Defense

**In plain terms:** _social engineering_ means tricking people instead of breaking into computers: fake emails (_phishing_), scam calls (_vishing_), scam texts (_smishing_), or a made-up story to get information out of you (_pretexting_).

**Start here:** if a message or call pushes you to act fast, stop. Contact the company through a number, website or app you already have, not the one in the message.

**Tools for this area:** [OPSEC Field Manual: social engineering](../opsec-field-manual/#domain-social-engineering-human-layer-defense)

This is the domain with no dollar cost and the highest neglect rate: most breaches start here, not with a technical exploit.

|                                | **Budget / Mid / No-Limit: same controls at every tier; this domain is about discipline, not spend**                                                                                                                                                                                                                                                                                                                        |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Phishing                       | Verify sender domain character-by-character before clicking; never act on urgency alone; confirm unusual requests (even from known contacts) through a second channel. A message that knows your real details isn't proof it's genuine: breaches leak them                                                                                                                                                                  |
| Vishing (voice phishing)       | Establish a family/close-contact verbal passphrase for any request involving money, credentials, or access. Scammers can clone a voice from a few seconds of audio, so a familiar voice isn't proof; the FBI recommends the same secret word or phrase ([IC3 PSA I-120324](https://www.ic3.gov/PSA/2024/PSA241203)). A calm hang-up-and-call-back-on-a-known-number habit defeats nearly all voice-based social engineering |
| Pretexting                     | Assume any unsolicited contact claiming to be a bank, government agency, or service provider is false until verified independently (call the number on the actual card/bill, not the number they give you). Before helping someone into a locked device or account, confirm it's theirs                                                                                                                                     |
| Physical social engineering    | Be skeptical of unsolicited technicians, deliveries, or "can I use your phone" requests; don't discuss travel plans or home-alone windows on public/social channels. Don't plug in a USB drive you found or were handed unexpectedly ([CISA](https://www.cisa.gov/news-events/news/using-caution-usb-drives))                                                                                                               |
| Training the people around you | This only works if immediate family/close contacts are onboarded too: a hardened account with a socially-engineerable family member sharing your info is still exposed. If you're moving contacts to a more secure messenger, have the same "why" conversation about security basics, not just the app switch                                                                                                               |

**Current tricks worth knowing by name:**

- **Paste-a-command pages (ClickFix).** A fake CAPTCHA or "fix it" page copies a command and tells you to paste it into Run, Terminal or PowerShell, which installs malware, often an infostealer. No real website or support process asks for this ([CISA/FBI AA25-141B](https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-141b); [MITRE ATT&CK T1204.004](https://attack.mitre.org/techniques/T1204/004/)).
- **Login prompt spam (push bombing).** Someone who has your password sends approval prompts until one gets approved out of annoyance. Approve only a prompt you started yourself; an unexpected one means your password is known (Runbook A). Number matching, or a passkey or security key, stops it ([CISA](https://www.cisa.gov/news-events/alerts/2022/10/31/cisa-releases-guidance-phishing-resistant-and-numbers-matching-multifactor-authentication)).
- **Link-based IP logging.** Opening any link shows your IP address to the server behind it, which is enough to estimate your rough location and internet provider; a short or disguised link can record it before redirecting ([EFF SSD: IP address](https://ssd.eff.org/glossary/ip-address)). Don't open links from strangers, or open them through a VPN or Tor ([EFF SSD: Choosing a VPN](https://ssd.eff.org/module/choosing-vpn-thats-right-you)).

**No-limit add-on**: a professional social engineering penetration test (red-team engagement) against your own household, genuinely available as a service, mostly relevant if your public profile or net worth justifies it.

---

## 11. Physical Security

**In plain terms:** locks, screens, and what's in view when you're out or traveling.

**Start here:** set a passcode on your phone (not just a swipe or pattern) and a short auto-lock time.

**Tools for this area:** [OPSEC Field Manual: physical security](../opsec-field-manual/#domain-physical-security)

|                          | **Budget**                                                                                                                                                                                                                     | **Mid**                                                                                                      | **No-Limit**                                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| Device physical security | Auto-lock timers set aggressively, Find My/anti-theft enabled                                                                                                                                                                  | Cable locks for stationary equipment, privacy screens in public                                              | Faraday bags for travel with sensitive devices, tamper-evident seals                                          |
| Home                     | Standard door/window security, don't broadcast an empty-house schedule on social media                                                                                                                                         | Smart locks/cameras on a segmented IoT VLAN (ties back to Domain 5)                                          | Professional security assessment, monitored alarm system                                                      |
| Hidden trackers          | Turn on your phone's built-in unknown-tracker alerts (iOS and Android have them; AirGuard on older Android) and check location sharing on your accounts. If a tracker turns up, plan for safety before removing it (Runbook L) | Same, plus a periodic check of devices, accounts and family-sharing settings you didn't set up               | Same                                                                                                          |
| Travel                   | Don't overshare real-time location; use offline maps where possible                                                                                                                                                            | Burner device or a wiped/minimal-data device for higher-risk travel                                          | Dedicated travel-only hardware with no sensitive data ever synced to it                                       |
| Car keys (keyless entry) | If the car unlocks without pressing the fob, keep the fob away from outside walls, doors and windows, and turn off keyless entry if the car allows it                                                                          | A signal-blocking pouch you have tested next to the car (the doors should stay locked), plus a steering lock | Same, or a car whose key checks its distance by ultra-wideband (UWB), the best-protected kind in ADAC's tests |

**Keyless car theft.** Relay equipment carries the fob's signal from inside your home to the car outside, so thieves open and start it while the key stays on your hall table. The German automobile club ADAC has tested more than 850 keyless cars since 2016: almost half could be opened this way, and about one in three started ([ADAC](https://presse.adac.de/meldungen/adac-ev/technik/zehn-jahre-keyless-test-oft-noch-unsicher.html)). Cars whose keys use ultra-wideband (UWB) to check the key's distance were the best protected.

**Test any Faraday bag before relying on it.** In Matt Blaze's lab tests, two commercial phone pouches blocked cellular, Wi-Fi and Bluetooth signals well; Mylar bags didn't, aluminum foil was inconsistent, and fit and closure made a large difference ([Matt Blaze](https://www.mattblaze.org/blog/faraday/)). To check yours, seal the phone inside and call it, or seal an AirTag inside and try to find it. On most trips, airplane mode or switching the phone off does the same job.

**Public USB charging is oversold.** The FCC says "juice jacking" has been shown possible as a proof of concept but knows of no confirmed case ([FCC](https://www.fcc.gov/juice-jacking-tips-to-avoid-it)), and current phones ask before sharing data over a cable ([Hacklore](https://www.hacklore.org/myths/usb-charging)). Your own plug or a power bank removes the question; a special adapter isn't needed.

---

## 12. Legal & Documentation

**In plain terms:** paperwork that protects you. A _credit freeze_ stops anyone opening loans or cards in your name; it's free in the US at Equifax, Experian and TransUnion, and you can lift it when you apply for credit yourself. The [CFPB](https://www.consumerfinance.gov/ask-cfpb/what-is-a-credit-freeze-or-security-freeze-on-my-credit-report-en-1341/) explains how freezes work. Outside the US, ask your country's credit bureaus whether they offer a freeze, a lock or a fraud alert. A _digital legacy_ plan lets someone you trust handle your accounts if you can't. Keep passwords and private usernames out of your will: in many places, including much of the US, a will becomes a public record once it goes through probate (the court process that settles an estate).

**Check what emergency access opens:** [Bitwarden's](https://bitwarden.com/help/emergency-access/) covers your individual vault, to view or take over. [Proton's](https://proton.me/support/emergency-access) gives your contact access to your account, not only your passwords. If you keep separate identities in one account, assume that person will see them all.

**Start here:** freeze your credit at all three bureaus (US), or use whatever your country's bureaus offer.

**Tools for this area:** [Digital Legacy Worksheet](../digital-legacy-worksheet/) · [OPSEC Field Manual: legal and documentation](../opsec-field-manual/#domain-legal-documentation)

|                                    | **Budget**                                                                                                                 | **Mid**                                                                                                            | **No-Limit**                                                            |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| Credit freezes                     | Free at all 3 bureaus (US): do this regardless of tier                                                                     | Same + calendar reminder to review annually                                                                        | Same + monitoring service that auto-manages temporary lifts when needed |
| Digital legacy                     | A written, offline document listing account recovery info location for a trusted person, without exposing live credentials | Emergency access through your password manager or account (Bitwarden and Proton offer this)                        | Formal estate planning inclusion of digital assets with an attorney     |
| Business/creator entity separation | Keep personal and content-creator/business accounts distinct (ties to Domain 9)                                            | Consider an LLC or equivalent once that work starts generating real revenue, for liability and identity separation | Full legal review of content/IP exposure as revenue grows               |

---

## 13. Maintenance Cadence

**In plain terms:** security isn't a one-time job. These are small check-ins on a schedule, and the domain that turns this from a project into a habit.

**Start here:** put a reminder in your calendar every three months to go through the Quarterly row.

**Tools for this area:** [OPSEC Field Manual: audit cadence](../opsec-field-manual/#domain-maintenance-audit-cadence)

| Frequency     | Action                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Weekly        | Patch/update check across OS, browser, apps (mostly automatic, spot-check). An update that fixes a flaw in CISA's [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) is being used in attacks now: install it the same day                                                                                                                        |
| Monthly       | Review recent account activity/login alerts on email, financial accounts                                                                                                                                                                                                                                                                                                                               |
| Quarterly     | Re-run OSINT self-audit; review app permissions on mobile; review apps connected to your main accounts and remove any you don't use; verify backups actually restore                                                                                                                                                                                                                                   |
| Semi-annually | Revisit the Threat Model (Section 1): has anything about your exposure changed?                                                                                                                                                                                                                                                                                                                        |
| Annually      | Full credential review: change only reused, weak or exposed passwords ([NIST SP 800-63B](https://pages.nist.gov/800-63-4/sp800-63b.html) advises against routine rotation), add 2FA where it's missing, delete accounts you no longer use; re-evaluate every tool in this document against current Privacy Guides/Consumer Reports data: this space moves fast enough that a stale list is a liability |

---

## Incident Response Runbooks

The twelve runbooks (A to L) for when prevention fails have their own page: **[Incident Response Runbooks](../runbooks/)**. Each one walks from spotting the incident through containing it to recovery and lessons learned.

---

## Closing note on tier selection

The right answer for most people isn't "max out every row." It's: fully cover Domains 2, 3, 9, and 10 (passwords and email, two-factor login, your public footprint, and spotting scams) at whatever tier you can sustain (these are the highest-leverage, and largely free or near-free) before spending real money climbing the tiers in Domains 4–8. A No-Limit VPN and a Budget password manager is a worse security posture than the reverse.
