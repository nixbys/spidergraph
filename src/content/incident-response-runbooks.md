# Incident Response Runbooks

What to do when something has already gone wrong: twelve runbooks, A to L, one per common incident. Adapted from the Preparation → Detection → Containment → Eradication → Recovery → Lessons-Learned structure used in professional security operations.

Every runbook uses the same steps: **Detect** (how you'd notice), **Contain** (stop it getting worse, right away), **Eradicate** (shut the attacker out), **Recover** (get back to normal) and **Lessons learned** (close the gap so it doesn't happen again). If something is happening now, pick your runbook from the menu above and start at step 2.

Prevention lives in the [Personal Security Playbook](../playbook/), and the domains these runbooks point back to are there. Unfamiliar terms are in the [Glossary](../glossary/). To keep the first steps and your own fraud-line numbers on paper, print the [Incident Response Card](../incident-response-card/).

---

### Runbook A: Suspected Credential Compromise (phishing click, password reuse breach, suspicious login alert)

1. **Detect**: Login alert from an unfamiliar location/device, password manager breach-monitor flag, or you clicked something you shouldn't have.
2. **Contain (first 15 minutes)**: Change the password on the affected account immediately from a known-clean device (one you have no reason to think is infected). If it's your email, do this first, before anything else: email is the recovery path for everything else.
   - **If the breach notice says no password was exposed:** change the password only if you reused it. Expect scam messages that quote the leaked details, replace the leaked email with an alias, and check people-search sites for the leaked address and phone ([Domain 9](../playbook/#9-osint-digital-footprint)). If an ID or tax number (such as a US Social Security number) leaked, freeze your credit where your country allows it ([Domain 12](../playbook/#12-legal-documentation)) and see Runbook J.
3. **Eradicate**: Revoke all active sessions/devices on the account. Check and remove any unfamiliar forwarding rules, recovery emails, or connected apps that may have been added.
4. **Recover**: Re-enable 2FA/hardware key if it was somehow removed. Check every account that uses this one for password recovery: assume lateral compromise (the attacker using this account to get into those too) until verified otherwise.
5. **Lessons learned**: Was the password unique? If not, that's the actual root cause: fix the password manager gap, not just this one account.

### Runbook B: Lost or Stolen Device

1. **Detect**: You know immediately.
2. **Contain**: Trigger remote lock/wipe (Find My, Android Find My Device) within minutes. Change the passwords for any accounts that were logged in and not behind a separate app lock.
3. **Eradicate**: Revoke that device's sessions from your password manager and any service with "manage devices" (Signal, Proton, etc.).
4. **Recover**: Restore to a new device from your encrypted backup ([Domain 7](../playbook/#7-data-storage-backup): this is why the 3-2-1 exists).
5. **Lessons learned**: Was full-disk encryption on? If not, treat this as a full breach of everything on the device, not just a hardware loss.

### Runbook C: SIM Swap Attempt or Detected

1. **Detect**: Sudden loss of cell service, a carrier notice of a SIM change or number transfer you didn't ask for (US carriers must send one before processing it), unexpected "your SIM has been updated" notification, or 2FA codes stop arriving via SMS.
2. **Contain**: Call your carrier immediately using a second phone/line; request an immediate freeze on the account and SIM.
3. **Eradicate**: Change passwords on any account that had SMS-based 2FA, in order of sensitivity (email/financial first). This is the strongest argument in the entire document for hardware keys/TOTP over SMS 2FA: SMS is the attack vector (the way in), not the defense.
4. **Recover**: Turn on your carrier's free SIM-change and number-transfer (port-out) lock, which US carriers must offer under FCC rules, and set a carrier PIN or passcode. Outside the US, ask your carrier what protection it offers.
5. **Lessons learned**: Audit every account still using SMS 2FA and migrate it.

### Runbook D: Doxxing / Personal Info Exposed Publicly

1. **Detect**: You find (or someone alerts you to) your real name, address, or other PII posted publicly and tied to an identity you meant to keep separate.
2. **Contain**: Document everything (screenshots, URLs, timestamps) before it can be edited or deleted; you'll need this for platform reports and potentially law enforcement. Do not engage publicly.
3. **Eradicate**: File takedown/report requests with the hosting platform. If it's on a data broker/people-search site, expedite manual opt-out rather than waiting for the automated service's next cycle.
4. **Recover**: Assess whether physical safety is a concern; if so, this escalates beyond a document like this: involve law enforcement and consider a temporary change in routine.
5. **Lessons learned**: Trace back how the link was made (username reuse is the most common cause) and close that specific gap; this is exactly what [Domain 9](../playbook/#9-osint-digital-footprint)'s username audit is meant to prevent.

### Runbook E: Suspected Malware Infection

1. **Detect**: Unusual battery drain, unexpected pop-ups, programs you didn't install, antivirus alert.
2. **Contain**: Disconnect from the network immediately (kills most exfiltration and C2 communication: malware sending your data out or taking orders from the attacker).
3. **Eradicate**: Boot from a clean external OS/rescue media (a separate system on a USB drive) to scan, or in the worst case, wipe and reinstall from a known-clean backup (one made before the infection). Don't trust the infected OS to clean itself.
4. **Recover**: Restore data from backup, change every password that was ever entered on that device, treated as potentially compromised. Then sign out of all sessions on every account used on that device, and revoke app passwords, API tokens and SSH keys stored there. Malware that steals browser data takes logged-in session cookies, which keep working after a password change and get past 2FA ([CISA: Web Session Cookie, T1506](https://www.cisa.gov/eviction-strategies-tool/info-attack/T1506)). If files were encrypted or a ransom note appeared, go to Runbook K.
5. **Lessons learned**: How did it get in? Common causes: an email attachment, a browser extension, a pasted command from a fake CAPTCHA page, or an unofficial installer (a cracked app, or one from an ad or file-sharing site). Tighten that specific vector, and install only from the developer or the platform's store.

### Runbook F: Social Engineering Attempt (impersonation call, pretexting, vishing)

1. **Detect**: A call/message creating urgency around money, credentials, or access, especially claiming to be someone you know or a trusted institution. A voice that sounds exactly like a family member can be cloned from a few seconds of audio.
2. **Contain**: Do not act during the call. Hang up. Do not use any callback number they provided.
3. **Verify**: Call back using a number you already had on file, or the family passphrase system from [Domain 10](../playbook/#10-social-engineering-human-layer-defense).
4. **Recover**: If any information was given before you caught it, treat it like Runbook A/D depending on what was disclosed.
5. **Lessons learned**: Share the specific pretext used with anyone else who might be targeted the same way (family, close contacts); social engineers often run the same script against multiple people in a network.

### Runbook G: Financial Fraud / Unauthorized Transaction (on an account you already have)

1. **Detect**: An unrecognized charge, a bank/card fraud alert, or money missing that you didn't move. A new account or credit inquiry you didn't start is identity theft: go to Runbook J.
2. **Contain (first 15 minutes)**: Call the fraud line on the back of your card or your bank's official number, not a number from a text or email claiming to be them. Freeze the specific card/account if the institution supports instant in-app freezing; this is faster than waiting on hold and doesn't require explaining anything yet. Report it fast. What you can lose depends on whether the card itself was taken **(US)**. **Only the number was used** (you still have the card): you owe nothing on a credit card, and nothing on a debit card if you report it within 60 days of the statement. **The card was lost or stolen:** at most $50 on a credit card; on a debit card, $50 if you report within two business days of noticing, $500 within 60 days of the statement, and no cap after that ([FTC](https://consumer.ftc.gov/articles/lost-or-stolen-credit-atm-and-debit-cards)).
3. **Eradicate**: Dispute the specific transaction(s) formally, in writing where the institution allows it, not just verbally. If you find a new account or credit line in your name, follow Runbook J as well.
4. **Recover**: Change the password on the affected account and any account that shares a password with it, and check that the replacement card is what's saved with your merchants.
5. **Lessons learned**: Trace how the exposure likely happened (card skimmed, merchant breach, phished, or a data-broker-listed detail used for account takeover) and close that specific gap. This is exactly why the incident-contact list from the OPSEC Field Manual's Legal & Documentation domain (bank fraud line, carrier fraud line, non-emergency police line, written down _before_ you need it) is worth having ready rather than searched for mid-incident.

**Outside the US:** the limits and deadlines differ by country. Call your bank or card issuer straight away, ask what you're liable for and how long you have to dispute it, and check with your country's financial regulator or consumer-protection agency.

### Runbook H: Stuck Account (no delete option, deactivate-only, data kept after "deletion", or other services still sign in through it)

1. **Detect**: You looked for the deletion path (account settings first, then the privacy policy's "your rights" section) and it doesn't exist, only deactivates the account, or the service says it keeps your profile anyway. Before settling for less, send a formal deletion request: where the GDPR or a US state privacy law such as California's CCPA applies, the service has to answer one even when its settings have no delete button.
2. **Contain**: List what the account still exposes (profile fields, photos and posts, contacts, linked accounts, saved payment methods). Then cut its ties: remove the "Sign in with…" links other services rely on, detach any recovery email or phone that leads to an account you're protecting, and remove saved payment methods.
3. **Eradicate**: Overwrite what's left. Replace personal details with plausible made-up values, delete the photos and content you can, and turn off search visibility and "find me by email or phone". Leave alone any field you still need to sign in or recover the account. Some services' terms forbid false details; whether to overwrite there is your decision.
4. **Recover**: Write down which fields you changed, to what, and when, somewhere you'll find it again: the [Stuck Account Ledger](../stuck-account-ledger/) makes the replacement values in your browser and keeps this record, or use your password manager's notes. Reset flows and security questions may now depend on values you won't remember, and the record is what lets you get back in to close the account later.
5. **Verify**: Check again after 30 and 90 days that the new values stuck. Some services restore old profile data or suggest it back to you.
6. **Lessons learned**: Before signing up somewhere new, check whether you can leave. An email alias and the minimum real details ([Domain 2](../playbook/#2-identity-account-foundation)) keep the next stuck account harmless.

### Runbook I: Estate / Legacy Access (a family member has died or can no longer manage their accounts)

1. **Detect**: You're the executor, next of kin, or the person they named, and their accounts, devices and mail now need handling.
2. **Contain**: Secure their phone, computer and mail first. Don't sign in with their password: most services forbid it, and their own legacy process is the clean path. Emergency access they set up for you in advance is different: use it the way they arranged. Don't cancel their phone number, email, cloud storage or password manager yet, or the card that pays for them: you may need them for sign-in codes and files. Send each of the three credit bureaus a copy of the death certificate and ask for a deceased flag so no one can open credit in their name.
3. **Recover (here, before Eradicate)**: Save what the family needs (photos, documents) before closing anything, because a closed account's contents may be gone for good. If they set up Google's Inactive Account Manager or Apple's Legacy Contact, use that. If not, ask through [Google's request for a deceased person's account](https://support.google.com/accounts/troubleshooter/6357590) or [Apple's process](https://support.apple.com/en-us/102431), which may need a court order depending on where you live. Keep several certified copies of the death certificate; almost every institution asks for one.
4. **Eradicate**: Once you have the data, close or memorialize accounts through each service's own process, such as Facebook's memorialization. Then cancel the remaining subscriptions and cards so payments stop, leaving the email account and phone number until last.
5. **Lessons learned**: Set up your own legacy contacts now and fill in the [Digital Legacy Worksheet](../digital-legacy-worksheet/), so someone doing this for you doesn't have to start from nothing.

### Runbook J: Identity Theft (accounts, loans or tax returns in your name that you didn't open)

_Steps 2–4 use US services; outside the US, see the note after the steps._

1. **Detect**: An account you don't recognize on your credit report, a debt collector calling about a debt that isn't yours, an IRS notice about a second tax return, or credit denied for no reason you know of.
2. **Contain (first day)**: Freeze your credit at all three bureaus (free, and it blocks new accounts) and add a fraud alert, which one bureau passes to the others.
3. **Eradicate**: Report it at [identitytheft.gov](https://www.identitytheft.gov) for a recovery plan and an Identity Theft Report, then use that report with each company's fraud department to close the accounts and with the bureaus to dispute the entries. For tax fraud, request an IRS Identity Protection PIN.
4. **Recover**: Follow up in writing until every account is closed and every entry corrected. Check your reports at [AnnualCreditReport.com](https://www.annualcreditreport.com) (free every week) until they're clean.
5. **Lessons learned**: Keep the freezes in place and lift them only briefly when you apply for credit. Work out how your details got out: a breach (the [Breach Check Tracker](../breach-check-tracker/)) or a people-search listing (the [Broker Removal Tracker](../broker-removal-tracker/)).

**Outside the US:** report it to the police and to your country's fraud or consumer-protection agency, ask the credit bureaus there about a freeze or fraud alert, and contact each company's fraud department directly.

### Runbook K: Ransomware (files encrypted, a ransom note on screen or in folders)

1. **Detect**: Files are renamed or won't open, and a ransom note appears on screen or as a file in your folders.
2. **Contain (first 15 minutes)**: Disconnect the device from the network. **Unplug any backup drive before anything else**, so it isn't encrypted too. Don't sign in to anything else from that device. Photograph the ransom note. Don't pay: the FBI advises against it, because paying doesn't guarantee your files come back and it funds more attacks ([IC3: Ransomware](https://www.ic3.gov/CrimeInfo/Ransomware)).
3. **Eradicate**: Check [No More Ransom](https://www.nomoreransom.org) for a free decryptor for that strain. Report it (US: [IC3](https://www.ic3.gov); outside the US, your national police or cybercrime reporting service). Then wipe and reinstall. A system restore point isn't enough on its own, because your files and settings stay as they are.
4. **Recover**: Restore files (not programs or scripts) from a backup made before the infection, and restore overwritten cloud files from version history. Most ransomware now copies files before encrypting them, so treat it as a data leak too: Runbook A for accounts that were signed in on the device (including the session steps in Runbook E), Runbook D if personal information is published.
5. **Lessons learned**: How did it get in? Close that gap, and keep one backup disconnected except while a backup runs ([Domain 7](../playbook/#7-data-storage-backup)).

### Runbook L: Stalkerware or Hidden Tracker (someone seems to know where you are or what you said)

1. **Detect**: Someone knows where you've been or what you've said in private; an "unknown tracker travelling with you" alert; unfamiliar apps, or apps with device admin or accessibility permissions; location sharing, Find My or a family account you didn't set up.
2. **Contain: plan for safety first.** If the person may be a partner or ex, removing the tracker or app can tip them off and make things worse. EFF puts a safety plan before anything else ([EFF SSD: Detect Bluetooth Trackers](https://ssd.eff.org/module/how-to-detect-bluetooth-trackers)). The [Coalition Against Stalkerware](https://stopstalkerware.org/) lists support services that can help you plan.
3. **Eradicate**: Check the built-in unknown-tracker alerts on iOS and Android (or [AirGuard](https://github.com/seemoo-lab/AirGuard) on older Android). Review location sharing and linked devices on your Apple, Google and carrier accounts. Change passwords from a device the other person never had access to (Runbook A). For phone spyware, follow [EFF's guidance](https://ssd.eff.org/module/mobile-phones-malware); if you're a journalist, activist or human rights defender, Access Now's [Digital Security Helpline](https://www.accessnow.org/help/) can help for free.
4. **Recover**: Document what you found (screenshots, dates, where the device was) before removing anything, as in Runbook D, in case it's needed for a report or a protective order.
5. **Lessons learned**: Shared accounts, shared devices and old passcodes are the usual way in. Change passcodes the other person knew, and leave family-sharing groups you no longer want.
