# Glossary

Plain-language meanings of the terms used across Spidergraph. Each entry starts with what the term means for you, then adds the more technical detail where it helps. The [Playbook](../playbook/) and the [runbooks](../runbooks/) explain each term again the first time it matters.

---

## Accounts and logging in

### Password manager

An app that creates a different strong password for every account and remembers them all, so you only remember one. Good ones encrypt your vault on your device before it's synced, so the company can't read it (see [zero-knowledge](#zero-knowledge)).

### Two-factor authentication (2FA)

A second step when you log in, after your password: a code, a tap on a key, or an approval on your phone. Someone who steals or guesses your password still can't get in. Also called multi-factor authentication (MFA).

### TOTP

The six-digit codes from an authenticator app (such as Ente Auth or Aegis) that change every 30 seconds. Short for "time-based one-time password." Stronger than codes sent by text message, but a convincing fake login page can still trick you into typing one in.

### Hardware security key

A small USB or NFC device (such as a YubiKey) you plug in or tap to log in. It checks the website's real address, so it can't be phished by a fake login page. Uses the [FIDO2](#fido2) standard. Register two, so losing one doesn't lock you out.

### FIDO2

The open standard behind hardware security keys and [passkeys](#passkey). The login is tied cryptographically to the real website, which is what makes it phishing-resistant.

### Passkey

A login that replaces the password with a key stored on your phone, computer, password manager or hardware key, unlocked with your fingerprint, face or PIN. Built on [FIDO2](#fido2).

### Recovery codes

One-time backup codes a service gives you when you turn on 2FA. They get you back in if you lose your phone or key. Keep them offline, on paper or in a safe place, not in the same place as your password.

### Email alias

A forwarding address you give to a website instead of your real email. If that site leaks it or sells it, you turn the alias off. Services such as SimpleLogin and Addy.io make them.

### Credential stuffing

When attackers take usernames and passwords leaked from one site and try them automatically on many others. It only works on reused passwords, which is why a password manager matters most.

---

## Scams and attacks

### Social engineering

Tricking a person rather than breaking into a computer: getting someone to hand over a password, a code, money or information. Most real-world compromises start here.

### Phishing

A fake email, message or website made to look like a real company, to get you to log in, pay or open something. Variants: **smishing** (by text message) and **vishing** (by phone call).

### Pretexting

A made-up story used to get information or access, such as a caller "from your bank" who needs to "verify" your details. The story is the pretext.

### SIM swap

When someone convinces your mobile carrier to move your phone number to their SIM card. They then receive your calls and text-message codes. A carrier account PIN or port-out lock helps prevent it.

### Malware

Software that does something harmful on your device: spying, stealing passwords, encrypting your files for ransom (ransomware) or using your device for an attacker. It usually arrives through an attachment, a fake download or a malicious browser extension.

### Doxxing

Publishing someone's private details, such as a home address, phone number or workplace, to harass or intimidate them. It usually draws on [data brokers](#data-broker) and old accounts.

### Identity theft

Someone using your personal details to open accounts, take out loans or file taxes in your name. A [credit freeze](#credit-freeze) is the strongest free protection in the US.

---

## Your information out there

### Data broker

A company that collects personal information from public records, apps and marketing lists, combines it into profiles and sells them. **People-search sites** (Spokeo, Whitepages and others) are the brokers that publish those profiles for anyone to look up.

### Opt-out

A request to a data broker to remove your listing. It removes the listing, not the underlying record, so listings can come back, which is why the Playbook says to re-check every quarter.

### OSINT

Short for open-source intelligence: what anyone can find out about you from public sources, such as search engines, social media, old forum accounts, people-search sites and web archives. A self-audit means running those searches on yourself.

### Digital footprint

Everything about you that exists online, including what you posted, what others posted about you, and what companies hold.

### Breach

When a company's data is stolen or exposed, such as customer emails, passwords or addresses. [Have I Been Pwned](https://haveibeenpwned.com) is a free site that shows which known breaches included your email address.

### Metadata

Data about your data: who you contacted, when, from where and for how long, but not what you said. It can reveal a lot even when the message itself is encrypted.

### Telemetry

Usage data that apps and operating systems send back to their makers. Sometimes useful for fixing bugs, often more than you'd choose to share.

### Fingerprinting

Identifying your browser by the combination of its settings, screen size, fonts and other details, so sites can track you even without cookies.

---

## Devices and networks

### Endpoint

Any device you use, such as a computer, phone or tablet. "Endpoint security" just means protecting those devices.

### Encryption

Scrambling data so only someone with the right key can read it. **Full-disk encryption** (BitLocker, FileVault, LUKS) protects everything on a device if it's lost or stolen. **End-to-end encryption** means only the people in a conversation can read the messages, not the company carrying them.

### Zero-knowledge

A service that encrypts your data on your device before uploading it, so the company stores it but can't read it. Also called client-side encryption.

### VPN

A virtual private network sends your internet traffic through another company's server. Your internet provider can't see which sites you visit, and those sites see the VPN's address instead of yours. It moves trust to the VPN company; it doesn't make you anonymous or stop tracking on its own.

### IP address

The number that identifies your connection on the internet. It reveals your rough location and your internet provider.

### DNS

The internet's phone book: it turns names like example.com into addresses. Whoever runs your DNS can see which sites you look up. Encrypted DNS hides that from your local network, but it's a smaller gain than it's often sold as.

### Open source

Software whose code anyone can read. It doesn't guarantee safety, but it lets independent experts check what the software actually does. Look for an independent **audit** as well.

### Secure Boot and TPM

Hardware features that check your computer starts only trusted software (Secure Boot) and keep encryption keys in a protected chip (TPM, trusted platform module). Both are on by default on most recent Windows computers.

### 3-2-1 backup

Three copies of your data, on two different kinds of storage, with one copy kept somewhere else (another building or the cloud). One fire, theft or failed drive can't take everything.

---

## Money and paperwork

### Credit freeze

A free US lock on your credit file at the three bureaus (Equifax, Experian and TransUnion). No one, including you, can open new credit until you lift it, which you can do temporarily in minutes.

### Fraud alert

A note on your credit file asking lenders to verify your identity before opening credit. Weaker than a freeze, but one bureau passes it to the other two.

### Card masking

Using a separate virtual card number for each shop or subscription, so a leak at one exposes a number you can close, not your real card.

### Digital legacy

Plans for who can reach your accounts and files if you die or can't manage them, and how. The [Digital Legacy Worksheet](../digital-legacy-worksheet/) helps you write one without writing down live passwords.

---

## Security-team words

### Threat model

Your answer to "what am I protecting, from whom, and how bad would it be?" It decides how far to go. Most people face scammers and automated attacks, not someone targeting them personally.

### OPSEC

Operational security: the habits that keep information from leaking, such as what you post, who you tell and how you check a request is real. The [OPSEC Field Manual](../opsec-field-manual/) is a checklist of them.

### Tier

How far a recommendation goes and roughly what it costs. On this site: **Budget** (free or nearly), **Mid** and **No-Limit** (the strongest option regardless of cost).

### Domain

One area of your security, such as passwords, devices or money. The Playbook has twelve, plus threat modeling.

### Incident response

What to do when something has already gone wrong. A **runbook** is a step-by-step plan for one kind of incident. Spidergraph's [runbooks](../runbooks/) follow the steps security teams use: detect, contain, eradicate, recover, lessons learned.

### NIST CSF 2.0

The US National Institute of Standards and Technology's Cybersecurity Framework, a standard many organizations use to organize their security. The Playbook and runbooks are tagged with its categories (like `PR.AA-03`) for readers who work with it; you can ignore the tags otherwise.
