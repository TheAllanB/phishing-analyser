# URL Classification & Flagging Standards

This document outlines the key indicators and recognized industry standards used to classify URLs as Safe, Suspicious, or Malicious. These are based on cybersecurity best practices, threat intelligence frameworks, and the logic implemented in our Phishing Analyzer.

## 1. Structural Anomalies (Implemented Logic)
*   **IP Address Usage**: Legitimate public sites rarely use raw IP addresses (e.g., `http://192.168.1.1`). Presence strongly indicates hosting on compromised infrastructure or avoiding domain registration.
*   **URL Length**: Excessively long URLs (>75 chars) are often used to hide the true destination or carry malicious payloads (SQLi, XSS).
*   **Subdomain Abuse**: Multiple subdomains (e.g., `paypal.login.secure.update.com`) are used to confuse users into believing they are on a legitimate site by pushing the actual domain off-screen on mobile devices.
*   **Obfuscation**: Use of the `@` symbol (e.g., `user:pass@evil.com`) treats the first part as credentials and redirects the user to `evil.com`.

## 2. Brand Impersonation & Typosquatting (Implemented Logic)
*   **Levenshtein Distance**: A string metric for measuring the difference between two sequences. Used to detect domains that are 1-2 characters different from popular brands (e.g., `goggle.com` vs `google.com`).
*   **Homograph Attacks**: Substitutes characters that look similar (IDN Homograph Attacks), such as `rn` looking like `m` in `rnicrosoft.com`, or Cyrillic 'a' vs Latin 'a').
*   **Keyword Stuffing**: Presence of high-risk keywords like `login`, `secure`, `update`, `verification`, `account` in the URL path.

## 3. Protocol & Security
*   **Missing HTTPS**: Sites requesting sensitive info without SSL/TLS encryption are flagged.
*   **Certificate Validity**: Checks if the SSL certificate matches the domain, is not expired, and is issued by a trusted Certificate Authority (CA). Malicious sites often use free, automated certificates (e.g., Let's Encrypt) on fresh domains.

## 4. Reputation & Threat Intel
*   **Domain Age**: Newly registered domains (< 30 days old) are treated with high suspicion as they are often created for short-lived campaigns (Domain Generation Algorithms - DGA).
*   **Blocking Lists**: Checking URL against known threat databases (e.g., Google Safe Browsing, PhishTank, OpenPhish).

## 5. Industry Standards & Frameworks
These classifications align with several global cybersecurity standards and frameworks:

### NIST (National Institute of Standards and Technology)
*   **NIST SP 800-83 (Guide to Malware Incident Prevention and Handling)**: Defines vectors for malware, including "web-based" (malicious URLs) and provides standards for organization-wide detection.
*   **NIST SP 800-177 (Trustworthy Email)**: While focused on email, it defines the standards for authenticating the *source* of a URL (via SPF, DKIM, DMARC) to prevent phishing.

### MITRE ATT&CK Framework
*   **Technique T1566.002 (Phishing: Spearphishing Link)**: Our analyzer specifically detects the "malicious link" sub-technique used by adversaries to gain initial access.
*   **Technique T1583.001 (Acquire Infrastructure: Domains)**: Captures the "Typosquatting" behavior where attackers register domains similar to legitimate ones.

### IETF Standards (Internet Engineering Task Force)
*   **RFC 3986 (URI Generic Syntax)**: The base standard for URL structure. Our parser strictly enforces this to detect malformed or obfuscated URLs.
*   **RFC 6066 (TLS Extensions)**: Relevant for SNI (Server Name Indication) checks during HTTPS validation.

### APWG (Anti-Phishing Working Group)
*   follow the APWG's **Unifying Phishing Taxonomy** to categorize threats into "Deceptive" (social engineering), "Malware-based" (drive-by downloads), or "Technical Subterfuge" (DNS poisoning/IP spoofing).

## 6. Classification Levels
*   🟢 **SAFE**: Known legitimate domain, valid SSL, clean reputation, widely trusted (e.g., Alexa Top 1M).
*   🟡 **SUSPICIOUS**: New domain (<30 days), minor structural anomalies, unverified redirect, or low-confidence typosquatting match.
*   🔴 **MALICIOUS**: Matches known blocklist, blatant typosquatting (e.g., `paypa1.com`), credential harvesting keywords, or raw IP usage.

## 7. Project Verification Standards
The following specific technical standards and algorithms are implemented in the Phishing Analyzer's codebase (`RuleEngine` and `AIEngine`) to verify URL safety.

| Standard / Algorithm | Description | Organization / Author | Year | Usage in Project |
| :--- | :--- | :--- | :--- | :--- |
| **RFC 3986** | Uniform Resource Identifier (URI): Generic Syntax | **IETF** (Internet Engineering Task Force) | 2005 | Backend `urllib.parse` logic for decomposing URLs into scheme, netloc, and path. |
| **RFC 1035** | Domain Names - Implementation and Specification | **IETF** | 1987 | Validation of hostname structure and Top-Level Domains (TLDs). |
| **RFC 8446** | Transport Layer Security (TLS) Protocol Version 1.3 | **IETF** | 2018 | Enforcement of `https://` protocol and SSL certificate checks. |
| **RFC 791** | Internet Protocol (IPv4) | **DARPA / IETF** | 1981 | Detection of raw IP address usage (e.g., `192.168.1.1`) as a phishing indicator. |
| **RFC 8259** | The JSON Data Interchange Format | **IETF / ECMA** | 2017 | Standard API contract format between the React Frontend and Python Backend. |
| **Levenshtein Distance** | String Metric for measuring difference between sequences | **Vladimir I. Levenshtein** (Soviet Mathematician) | 1965 | Core logic for detecting Typosquatting (e.g., `google` vs `g0ogle`). |
| **MITRE ATT&CK** | Adversarial Tactics, Techniques, and Common Knowledge | **The MITRE Corporation** | 2013 | Framework for classifying threats like Phishing Links (T1566) and Typosquatting (T1583). |
