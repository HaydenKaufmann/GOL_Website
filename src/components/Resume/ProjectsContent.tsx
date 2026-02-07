export function ProjectsContent() {
  return (
    <>
      <section className="resume-section project-chunk" id="intro">
        <h1 className="resume-name">EHE Certification Report</h1>
        <p className="resume-title">Ethical Hacking Essentials – Lab Assessment</p>
        <div className="resume-section__content project-meta">
          <p><strong>Candidate:</strong> [Your Name]</p>
          <p><strong>Date:</strong> February 2, 2025</p>
          <p><strong>Assessment:</strong> Ethical Hacking Lab Challenges (1–10)</p>
        </div>
        <h2 className="resume-section__title">Executive Summary</h2>
        <div className="resume-section__content">
          <p>
            This report documents the completion of ten ethical hacking lab challenges
            covering web reconnaissance, network scanning, password auditing, remote access
            trojan (RAT) analysis, SSL/TLS assessment, credential attacks, traffic analysis,
            parameter tampering, SQL injection, and IoT protocol inspection. Each challenge
            was approached with a clear methodology: define the objective, select tools,
            execute steps, and document findings. All activities were performed in a
            controlled lab environment for educational and certification purposes.
          </p>
        </div>
      </section>

      <section className="resume-section project-chunk" id="challenge-1">
        <h2 className="resume-section__title">Challenge 1: Web Reconnaissance &amp; Email Discovery</h2>
        <h3 className="project-h3">Objective</h3>
        <p>Extract company data from <strong>https://www.certifiedhacker.com</strong> and identify the <strong>support email address</strong> used on the site.</p>
        <h3 className="project-h3">Thought Process</h3>
        <ul>
          <li>Goal: find exposed email addresses (e.g. <code>support@</code>) that could be used for phishing or social engineering.</li>
          <li>Automated scanning with OWASP ZAP is appropriate to crawl the site and collect links, forms, and embedded text.</li>
          <li>Email addresses may appear in HTML, JavaScript, comments, or response headers.</li>
        </ul>
        <h3 className="project-h3">Tools Used</h3>
        <ul><li><strong>OWASP ZAP</strong> (Zed Attack Proxy) – automated web application security scanner.</li></ul>
        <h3 className="project-h3">Steps Performed</h3>
        <table className="project-table">
          <thead>
            <tr><th>Step</th><th>Action</th><th>Purpose</th></tr>
          </thead>
          <tbody>
            <tr><td>1</td><td>Create a new OWASP ZAP project</td><td>Isolate this assessment and save session/history.</td></tr>
            <tr><td>2</td><td>Configure target URL: <code>https://www.certifiedhacker.com</code></td><td>Set scope for the scan.</td></tr>
            <tr><td>3</td><td>Run <strong>Automated Scan</strong> (or “Attack”)</td><td>Spider + active scanning to discover pages and test for issues.</td></tr>
            <tr><td>4</td><td>Review <strong>Alerts</strong>, <strong>Sites</strong> tree, and <strong>Search</strong> (e.g. “support@”, “@certifiedhacker”)</td><td>Locate the support email in responses or stored data.</td></tr>
          </tbody>
        </table>
        <h3 className="project-h3">Expected Output / Findings</h3>
        <ul>
          <li>ZAP spider discovers multiple URLs under the target domain.</li>
          <li>In one or more HTTP responses (HTML/JS), the string <strong>support@[domain]</strong> (e.g. <strong>support@certifiedhacker.com</strong>) is found.</li>
          <li><strong>Answer:</strong> The support email address identified (e.g. <strong>support@certifiedhacker.com</strong> – confirm with your actual scan result).</li>
        </ul>
      </section>

      <section className="resume-section project-chunk" id="challenge-2">
        <h2 className="resume-section__title">Challenge 2: Network Discovery &amp; Android Host Identification</h2>
        <h3 className="project-h3">Objective</h3>
        <p>Perform an <strong>intense scan</strong> on the subnet <strong>192.168.10.0/24</strong> and determine the <strong>open TCP port</strong> of the <strong>Android</strong> machine in the network.</p>
        <h3 className="project-h3">Thought Process</h3>
        <ul>
          <li>Need host discovery, port scanning, and OS/version detection in one go.</li>
          <li>Nmap’s “intense” options (<code>-A</code> or similar) combine aggressive scan types with OS and service detection.</li>
          <li>The result is saved to a file; then we search for the host that Nmap identifies as “Android” and note its open TCP port(s).</li>
        </ul>
        <h3 className="project-h3">Tools Used</h3>
        <ul><li><strong>Nmap</strong> – network discovery and port scanning.</li></ul>
        <h3 className="project-h3">Commands Run</h3>
        <pre className="project-pre"><code>nmap -v -A 192.168.10.0/24 &gt; output.txt</code></pre>
        <p><strong>Flag breakdown:</strong></p>
        <ul>
          <li><code>-v</code> : Verbose output.</li>
          <li><code>-A</code> : Enables OS detection, version detection, script scanning, and traceroute (aggressive).</li>
          <li><code>192.168.10.0/24</code> : Full Class C subnet.</li>
          <li><code>&gt; output.txt</code> : Redirect all output to <code>output.txt</code> for later analysis.</li>
        </ul>
        <h3 className="project-h3">Expected Output</h3>
        <p><strong>Answer:</strong> The open TCP port of the Android machine (e.g. <strong>5555</strong> if ADB – confirm from your <code>output.txt</code>).</p>
      </section>

      <section className="resume-section project-chunk" id="challenge-3">
        <h2 className="resume-section__title">Challenge 3: Password Audit &amp; Hash Cracking</h2>
        <h3 className="project-h3">Objective</h3>
        <p>Analyze a <strong>password audit target file</strong> (e.g. <code>Passwords.txt</code>) stored on the <strong>EH Workstation – 1</strong> machine. <strong>Extract the password of user <code>lois</code></strong> using John the Ripper.</p>
        <h3 className="project-h3">Tools Used</h3>
        <ul><li><strong>John the Ripper</strong> (<code>john</code>) – password hash cracking.</li></ul>
        <h3 className="project-h3">Steps Performed</h3>
        <table className="project-table">
          <thead>
            <tr><th>Step</th><th>Action</th></tr>
          </thead>
          <tbody>
            <tr><td>1</td><td>Copy or move <code>Passwords.txt</code> into your working directory.</td></tr>
            <tr><td>2</td><td>(Optional) Inspect hashes: <code>head Passwords.txt</code> to see format.</td></tr>
            <tr><td>3</td><td>Run John: <code>john Passwords.txt</code> (or <code>john --format=... Passwords.txt</code> if format is known).</td></tr>
            <tr><td>4</td><td>View cracked hashes: <code>john --show Passwords.txt</code>.</td></tr>
            <tr><td>5</td><td>Find the line for user <strong>lois</strong>; the second field is the cracked password.</td></tr>
          </tbody>
        </table>
        <h3 className="project-h3">Commands Run</h3>
        <pre className="project-pre"><code># Run John the Ripper (auto-detect hash type)
john Passwords.txt

# Display cracked passwords
john --show Passwords.txt</code></pre>
        <p><strong>Answer:</strong> The password for user <strong>lois</strong> (e.g. <strong>password123</strong> – replace with your actual cracked value).</p>
      </section>

      <section className="resume-section project-chunk" id="challenge-4">
        <h2 className="resume-section__title">Challenge 4: RAT Analysis &amp; Malware File Identification</h2>
        <h3 className="project-h3">Objective</h3>
        <p>Identify malicious application file <strong>“medley.exe”</strong> on a target server using a <strong>RAT (Remote Access Trojan)</strong>. Provide the <strong>file size</strong> of <strong>medley.exe</strong>.</p>
        <h3 className="project-h3">Tools Used</h3>
        <ul>
          <li><strong>Nmap</strong> (previous scan output) – to find host with open 3389/21.</li>
          <li><strong>Theef</strong> (or similar RAT client) – to connect to the target.</li>
        </ul>
        <h3 className="project-h3">Steps Performed</h3>
        <ol>
          <li><strong>Review nmap logs</strong> for a host with <strong>RDP (3389)</strong> and/or <strong>FTP (21)</strong> open (e.g. <strong>192.168.10.16</strong>).</li>
          <li>Open the <strong>RAT tool (Theef)</strong> and connect to that IP.</li>
          <li>In the RAT’s <strong>File Manager</strong>, browse the remote filesystem and locate <strong>medley.exe</strong>.</li>
          <li>Note the <strong>file size</strong> (e.g. in bytes) – this value is the answer.</li>
        </ol>
        <p><strong>Answer:</strong> The <strong>file size</strong> of medley.exe (numeric value as specified by the lab).</p>
      </section>

      <section className="resume-section project-chunk" id="challenge-5">
        <h2 className="resume-section__title">Challenge 5: Phishing Detection &amp; Cipher Suite Analysis</h2>
        <h3 className="project-h3">Objective</h3>
        <p>Use <strong>Netcraft</strong> to perform a phishing/security assessment of <strong>https://www.certifiedhacker.com</strong> and determine the <strong>cipher suite</strong> (or SSL/TLS configuration) for the target site.</p>
        <h3 className="project-h3">Tools Used</h3>
        <ul><li><strong>Netcraft Site Report</strong> – https://sitereport.netcraft.com/</li></ul>
        <h3 className="project-h3">Steps Performed</h3>
        <ol>
          <li>Go to <strong>https://sitereport.netcraft.com/</strong>.</li>
          <li>Enter <strong>https://www.certifiedhacker.com</strong> and submit.</li>
          <li>Scroll to the <strong>SSL/TLS</strong> section and note the <strong>cipher suite(s)</strong> listed.</li>
        </ol>
        <p><strong>Answer:</strong> The exact cipher suite string(s) shown for the target.</p>
      </section>

      <section className="resume-section project-chunk" id="challenge-6">
        <h2 className="resume-section__title">Challenge 6: FTP Dictionary Attack &amp; Data Exfiltration</h2>
        <h3 className="project-h3">Objective</h3>
        <p>Perform a <strong>dictionary attack</strong> on the <strong>FTP</strong> service of the target <strong>webserver</strong>, crack the <strong>FTP credentials for user <code>Grace</code></strong>, and determine the <strong>head office location</strong> stored in <strong>Branches.txt</strong>.</p>
        <h3 className="project-h3">Tools Used</h3>
        <ul>
          <li><strong>Nmap</strong> output – to get IP and confirm FTP (21).</li>
          <li><strong>Hydra</strong> (or Medusa) – FTP dictionary attack.</li>
          <li><strong>FTP client</strong> – to retrieve Branches.txt once credentials are known.</li>
        </ul>
        <h3 className="project-h3">Commands Run</h3>
        <pre className="project-pre"><code># FTP dictionary attack for user Grace (replace with your wordlist path)
hydra -l Grace -P /usr/share/wordlists/rockyou.txt ftp://192.168.10.x -t 4

# After cracking: ftp 192.168.10.x, login as Grace, get Branches.txt</code></pre>
        <p><strong>Answer:</strong> The <strong>head office location</strong> as written in Branches.txt.</p>
      </section>

      <section className="resume-section project-chunk" id="challenge-7">
        <h2 className="resume-section__title">Challenge 7: DoS Attack Analysis via Packet Capture</h2>
        <h3 className="project-h3">Objective</h3>
        <p>A <strong>denial-of-service (DoS)</strong> attack was launched against a target. Analyze <strong>“Strange_storm.pcap”</strong> (Documents folder, EH Workstation – 2) and determine the <strong>number of attacks</strong> performed.</p>
        <h3 className="project-h3">Tools Used</h3>
        <ul><li><strong>Wireshark</strong> – to open and analyze Strange_storm.pcap.</li></ul>
        <h3 className="project-h3">Steps Performed</h3>
        <ol>
          <li>Open <strong>Wireshark</strong> and load <strong>Strange_storm.pcap</strong>.</li>
          <li>Go to <strong>Statistics → Conversations</strong> → <strong>TCP</strong> tab.</li>
          <li>Sort or look for the conversation where <strong>Bytes A→B</strong> equals <strong>2552</strong> (or use this to correlate with “number of attacks” as defined by the lab).</li>
        </ol>
        <p><strong>Answer:</strong> The <strong>number of attacks</strong> (e.g. <strong>2552</strong> or a count derived from the capture – confirm with lab instructions).</p>
      </section>

      <section className="resume-section project-chunk" id="challenge-8">
        <h2 className="resume-section__title">Challenge 8: Parameter Tampering &amp; IDOR</h2>
        <h3 className="project-h3">Objective</h3>
        <p>Perform <strong>parameter tampering</strong> on <strong>www.moviescope.com</strong> to find the <strong>address of user <code>steve</code></strong>.</p>
        <h3 className="project-h3">Tools Used</h3>
        <ul><li><strong>Firefox</strong> (or another browser) – configured to use Burp proxy.</li><li><strong>Burp Suite</strong> – Proxy and Repeater.</li></ul>
        <h3 className="project-h3">Steps Performed</h3>
        <ol>
          <li>Configure Firefox proxy to Burp (e.g. 127.0.0.1:8080).</li>
          <li>In Burp, Proxy → Intercept is On. Go to www.moviescope.com and log in (Username: <strong>sam</strong>, Password: <strong>test</strong>).</li>
          <li>Navigate to the user profile page; Burp captures the request (e.g. <code>/profile?id=1</code>).</li>
          <li>Send to Repeater; change <code>id=1</code> to <code>id=2</code>, <code>id=3</code>, etc. until the response shows <strong>steve</strong> and his <strong>address</strong>.</li>
        </ol>
        <p><strong>Answer:</strong> The <strong>address of user steve</strong> (full string as shown in the response).</p>
      </section>

      <section className="resume-section project-chunk" id="challenge-9">
        <h2 className="resume-section__title">Challenge 9: SQL Injection &amp; Database Extraction</h2>
        <h3 className="project-h3">Objective</h3>
        <p>Perform <strong>SQL injection</strong> on <strong>www.moviescope.com</strong>, extract <strong>Movie_Details</strong> from the <strong>moviescope</strong> database, and determine the <strong>budget of the X Men movie in millions</strong>.</p>
        <h3 className="project-h3">Steps Performed</h3>
        <ol>
          <li>Log in to www.moviescope.com. Locate a feature that queries the database (search, “movies,” or console).</li>
          <li>Craft a <strong>UNION SELECT</strong> to dump <strong>Movie_Details</strong> (e.g. <code>UNION SELECT id, title, budget, ... FROM Movie_Details--</code>).</li>
          <li>Find the row for <strong>X Men</strong> and read the <strong>budget</strong> value; convert to millions if needed.</li>
        </ol>
        <h3 className="project-h3">Example Injection</h3>
        <pre className="project-pre"><code>' UNION SELECT id, title, budget FROM Movie_Details--</code></pre>
        <p><strong>Answer:</strong> The <strong>budget of the X Men movie in millions</strong> (e.g. <strong>150</strong> – use your actual result).</p>
      </section>

      <section className="resume-section project-chunk" id="challenge-10">
        <h2 className="resume-section__title">Challenge 10: IoT Packet Analysis &amp; MQTT Topic</h2>
        <h3 className="project-h3">Objective</h3>
        <p>Examine <strong>“IOTcap.pcapng”</strong> (music folder, EH Workstation – 1). Find the topic <strong>DPR_4091514FBE49/data1</strong> in the published messages and determine the <strong>message length</strong>.</p>
        <h3 className="project-h3">Tools Used</h3>
        <ul><li><strong>Wireshark</strong> – to open IOTcap.pcapng.</li></ul>
        <h3 className="project-h3">Steps Performed</h3>
        <ol>
          <li>Load <strong>IOTcap.pcapng</strong> in Wireshark.</li>
          <li>Search for <strong>DPR_4091514FBE49/data1</strong> (or filter: <code>mqtt.topic == "DPR_4091514FBE49/data1"</code>).</li>
          <li>In the MQTT Publish packet, check the <strong>Payload</strong> (or “Message”) length in bytes.</li>
        </ol>
        <pre className="project-pre"><code>mqtt.topic == "DPR_4091514FBE49/data1"</code></pre>
        <p><strong>Answer:</strong> The <strong>message length</strong> (numeric, in bytes).</p>
      </section>

      <section className="resume-section project-chunk" id="conclusions">
        <h2 className="resume-section__title">Conclusions &amp; Recommendations</h2>
        <h3 className="project-h3">Summary of Outcomes</h3>
        <ul>
          <li><strong>Challenge 1:</strong> Support email identified via OWASP ZAP automated scan.</li>
          <li><strong>Challenge 2:</strong> Android host and its open TCP port identified via Nmap intense scan.</li>
          <li><strong>Challenge 3:</strong> User <strong>lois</strong> password recovered using John the Ripper.</li>
          <li><strong>Challenge 4:</strong> medley.exe file size obtained via RAT (Theef) file manager.</li>
          <li><strong>Challenge 5:</strong> Cipher suite for certifiedhacker.com obtained via Netcraft.</li>
          <li><strong>Challenge 6:</strong> FTP credentials for Grace cracked; head office location read from Branches.txt.</li>
          <li><strong>Challenge 7:</strong> Number of attacks (or metric 2552) derived from Wireshark TCP conversations.</li>
          <li><strong>Challenge 8:</strong> User <strong>steve</strong>’s address obtained via parameter tampering/IDOR in Burp.</li>
          <li><strong>Challenge 9:</strong> X Men movie budget (in millions) extracted via SQL injection.</li>
          <li><strong>Challenge 10:</strong> Message length for MQTT topic DPR_4091514FBE49/data1 found in IOTcap.pcapng.</li>
        </ul>
        <h3 className="project-h3">Recommendations</h3>
        <ul>
          <li><strong>Web:</strong> Harden input validation, implement access control to prevent IDOR, and avoid exposing sensitive data in client-accessible content.</li>
          <li><strong>Network:</strong> Restrict unnecessary services (FTP, RDP) and use strong authentication; disable debugging services (e.g. ADB) on production devices.</li>
          <li><strong>Passwords:</strong> Enforce strong policies and avoid default/weak passwords; use modern hashing and rate limiting on login.</li>
          <li><strong>Encryption:</strong> Prefer strong TLS cipher suites and disable legacy/weak ciphers.</li>
          <li><strong>IoT:</strong> Use TLS for MQTT and restrict topic/pub-sub permissions.</li>
        </ul>
        <p className="project-footer"><em>Report generated for EHE certification. All activities were conducted in an authorized lab environment.</em></p>
      </section>
    </>
  );
}
