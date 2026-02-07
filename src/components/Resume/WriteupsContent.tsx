import { useState, useCallback } from "react";
import { CollapsibleWriteup } from "./CollapsibleWriteup";
import { ExpandableSection } from "./ExpandableSection";

/** Resume writeups: EHE report and expandable sections. */
export function WriteupsContent() {
  const [writeupOpenIds, setWriteupOpenIds] = useState<Set<string>>(new Set(["writeup-ehe"]));
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  const toggleWriteup = useCallback((id: string) => {
    setWriteupOpenIds((prev: Set<string>) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggle = useCallback((id: string) => {
    setOpenIds((prev: Set<string>) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return (
    <>
      <CollapsibleWriteup
        id="writeup-ehe"
        title="EHE Certification Report"
        isOpen={writeupOpenIds.has("writeup-ehe")}
        onToggle={() => toggleWriteup("writeup-ehe")}
      >
        <>
      <section className="resume-section project-chunk writeup-intro" id="intro">
        <h1 className="resume-name">EHE Capstone Report</h1>
        <p className="resume-title">Ethical Hacking Essentials – Lab Assessment</p>
        <div className="resume-section__content project-meta">
          <p><strong>Candidate:</strong> Hayden Kaufmann</p>
          <p><strong>Date:</strong> February 4, 2025</p>
        </div>
      </section>

      <ExpandableSection
        id="challenge-1"
        title="Challenge 1: Web Reconnaissance & Email Discovery"
        isOpen={openIds.has("challenge-1")}
        onToggle={() => toggle("challenge-1")}
      >
        <div className="writeup-expandable__inner">
          <h3 className="project-h3">Objective</h3>
          <p>Extract company data from <strong>https://www.certifiedhacker.com</strong> and identify the <strong>support email address</strong> used on the site.</p>
          <h3 className="project-h3">Thought Process</h3>
          <ul>
            <li>Goal: find exposed email addresses (that could possibly be used for phishing or social engineering.)</li>
            <li>Scan with OWASP ZAP to crawl the site and collect links, forms, and embedded text.</li>
            <li>Email addresses could appear in HTML, JavaScript, comments, or response headers.</li>
          </ul>
          <h3 className="project-h3">Tools Used</h3>
          <ul><li><strong>OWASP ZAP</strong> – automated web application security scanner.</li></ul>
          <h3 className="project-h3">Steps Performed</h3>
          <table className="project-table">
            <thead>
              <tr><th>Step</th><th>Action</th><th>Purpose</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Set web proxy</td><td>Configure browser to route traffic through ZAP for interception.</td></tr>
              <tr><td>2</td><td>Create a new OWASP ZAP project</td><td>Isolate this assessment and save session/history.</td></tr>
              <tr><td>3</td><td>Configure target URL: <code>https://www.certifiedhacker.com</code></td><td>Set scope for the scan.</td></tr>
              <tr><td>4</td><td>Set scanning policy</td><td>Choose or customize rules for spider and active scan.</td></tr>
              <tr><td>5</td><td>Run <strong>Automated Scan</strong> (or “Attack”)</td><td>Spider + active scanning to discover pages and test for issues.</td></tr>
              <tr><td>6</td><td>Review <strong>Alerts</strong>, <strong>Sites</strong> tree, and <strong>Search</strong> (e.g. “support@”, “@certifiedhacker”)</td><td>Locate the support email in responses or stored data.</td></tr>
            </tbody>
          </table>
          <h3 className="project-h3">Findings</h3>
          <ul>
            <li>ZAP found multiple email addresses (informational alerts)</li>
            <li>In four of the HTTP responses, the string "support@introspire.web" is found (Correct Answer!).</li>
          </ul>
          <h3 className="project-h3">Screenshots</h3>
          <div className="report-figures">
            <figure className="report-fig">
              <img src="/report/Ch1.png" alt="Challenge 1 – Web reconnaissance and email discovery" className="report-fig__img" />
              <figcaption className="report-fig__caption">Ch 1 – Web reconnaissance &amp; email discovery</figcaption>
            </figure>
          </div>
        </div>
      </ExpandableSection>

      <ExpandableSection
        id="challenge-2"
        title="Challenge 2: Network Discovery & Android Host Identification"
        isOpen={openIds.has("challenge-2")}
        onToggle={() => toggle("challenge-2")}
      >
        <div className="writeup-expandable__inner">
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
          <p><strong>Answer:</strong> The open TCP port of the Android machine: 5555!</p>
          <h3 className="project-h3">Screenshots</h3>
          <div className="report-figures">
            <figure className="report-fig">
              <img src="/report/Ch2.png" alt="Challenge 2 – Network discovery and Android host" className="report-fig__img" />
              <figcaption className="report-fig__caption">Ch 2 – Network discovery &amp; Android host</figcaption>
            </figure>
          </div>
        </div>
      </ExpandableSection>

      <ExpandableSection
        id="challenge-3"
        title="Challenge 3: Password Audit & Hash Cracking"
        isOpen={openIds.has("challenge-3")}
        onToggle={() => toggle("challenge-3")}
      >
        <div className="writeup-expandable__inner">
          <h3 className="project-h3">Objective</h3>
          <p>Analyze a <strong>password audit target file</strong> (e.g. <code>target-file</code>) stored on the <strong>EH Workstation – 1</strong> machine. <strong>Extract the password of user <code>lois</code></strong> using John the Ripper.</p>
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
          <div className="project-commands">
            <pre className="project-pre"><code>John --wordlist=Passwords.txt target-file</code></pre>
            <pre className="project-pre"><code>john --show target-file</code></pre>
          </div>
          <p><strong>Answer:</strong> The password for user lois (<strong>$upR10r</strong>)!.</p>
          <h3 className="project-h3">Screenshots</h3>
          <div className="report-figures">
            <figure className="report-fig">
              <img src="/report/Ch3.png" alt="Challenge 3 – Password audit and hash cracking" className="report-fig__img" />
              <figcaption className="report-fig__caption">Ch 3 – Password audit &amp; hash cracking</figcaption>
            </figure>
          </div>
        </div>
      </ExpandableSection>

      <ExpandableSection
        id="challenge-4"
        title="Challenge 4: RAT Analysis & Malware File Identification"
        isOpen={openIds.has("challenge-4")}
        onToggle={() => toggle("challenge-4")}
      >
        <div className="writeup-expandable__inner">
          <h3 className="project-h3">Objective</h3>
          <p>Identify malicious application file <strong>“medley.exe”</strong> on a target server using a <strong>RAT (Remote Access Trojan)</strong>. Provide the <strong>file size</strong> of <strong>medley.exe</strong>.</p>
          <h3 className="project-h3">Tools Used</h3>
          <ul>
            <li><strong>Nmap</strong> (previous scan output) – to find host with open 3389/21.</li>
            <li><strong>Theef</strong> – to connect to the target.</li>
          </ul>
          <h3 className="project-h3">Steps Performed</h3>
          <ol>
            <li><strong>Review nmap logs</strong> for a host with <strong>RDP (usually 3389)</strong> and/or <strong>FTP (usually 21)</strong> open (e.g. <strong>192.168.10.16</strong>).</li>
            <li>Open the <strong>RAT tool (Theef)</strong> and connect to that IP.</li>
            <li>In the RAT’s <strong>File Manager</strong>, browse the remote filesystem and locate <strong>medley.exe</strong>.</li>
            <li>Note the <strong>file size</strong> (e.g. in bytes) – this value is the answer.</li>
          </ol>
          <p><strong>Answer:</strong> The file size of medley.exe (45kb)!.</p>
          <h3 className="project-h3">Screenshots</h3>
          <div className="report-figures">
            <figure className="report-fig">
              <img src="/report/Ch4.png" alt="Challenge 4 – RAT analysis (1)" className="report-fig__img" />
              <figcaption className="report-fig__caption">Ch 4 – RAT analysis &amp; malware file identification</figcaption>
            </figure>
            <figure className="report-fig">
              <img src="/report/Ch4.1.png" alt="Challenge 4 – RAT analysis (2)" className="report-fig__img" />
              <figcaption className="report-fig__caption">Ch 4.1 – medley.exe file size</figcaption>
            </figure>
          </div>
        </div>
      </ExpandableSection>

      <ExpandableSection
        id="challenge-5"
        title="Challenge 5: Phishing Detection & Cipher Suite Analysis"
        isOpen={openIds.has("challenge-5")}
        onToggle={() => toggle("challenge-5")}
      >
        <div className="writeup-expandable__inner">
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
          <p><strong>Answer:</strong> TLS_AES_256_GCM_SHA384!</p>
          <h3 className="project-h3">Screenshots</h3>
          <div className="report-figures">
            <figure className="report-fig">
              <img src="/report/Ch5.png" alt="Challenge 5 – Phishing detection and cipher suite" className="report-fig__img" />
              <figcaption className="report-fig__caption">Ch 5 – Phishing detection &amp; cipher suite analysis</figcaption>
            </figure>
          </div>
        </div>
      </ExpandableSection>

      <ExpandableSection
        id="challenge-6"
        title="Challenge 6: FTP Dictionary Attack & Data Exfiltration"
        isOpen={openIds.has("challenge-6")}
        onToggle={() => toggle("challenge-6")}
      >
        <div className="writeup-expandable__inner">
          <h3 className="project-h3">Objective</h3>
          <p>Perform a <strong>dictionary attack</strong> on the <strong>FTP</strong> service of the target <strong>webserver</strong>, crack the <strong>FTP credentials for user <code>Grace</code></strong>, and determine the <strong>head office location</strong> stored in <strong>Branches.txt</strong>.</p>
          <h3 className="project-h3">Tools Used</h3>
          <ul>
            <li><strong>Nmap</strong> output – to get IP and confirm FTP (21).</li>
            <li><strong>Hydra</strong> (or Medusa) – FTP dictionary attack.</li>
            <li><strong>FTP client</strong> – to retrieve Branches.txt once credentials are known.</li>
          </ul>
          <h3 className="project-h3">Commands Run</h3>
          <div className="project-commands">
            <pre className="project-pre"><code>hydra -l Grace -P Passwords.txt ftp://192.168.10.19</code></pre>
            <pre className="project-pre"><code>ftp 192.168.10.19 #login as Grace, get Branches.txt</code></pre>
          </div>
          <p><strong>Answer:</strong> The head office location is Malaysia!</p>
          <h3 className="project-h3">Screenshots</h3>
          <div className="report-figures">
            <figure className="report-fig">
              <img src="/report/Ch6.png" alt="Challenge 6 – FTP dictionary attack (1)" className="report-fig__img" />
              <figcaption className="report-fig__caption">Ch 6.1 – FTP dictionary attack</figcaption>
            </figure>
            <figure className="report-fig">
              <img src="/report/ch6.1.png" alt="Challenge 6 – FTP (2)" className="report-fig__img" />
              <figcaption className="report-fig__caption">Ch 6.2 – FTP credentials / data exfiltration</figcaption>
            </figure>
            <figure className="report-fig">
              <img src="/report/Ch6.2.png" alt="Challenge 6 – Branches.txt" className="report-fig__img" />
              <figcaption className="report-fig__caption">Ch 6.3 – Head office location (Branches.txt)</figcaption>
            </figure>
          </div>
        </div>
      </ExpandableSection>

      <ExpandableSection
        id="challenge-7"
        title="Challenge 7: DoS Attack Analysis via Packet Capture"
        isOpen={openIds.has("challenge-7")}
        onToggle={() => toggle("challenge-7")}
      >
        <div className="writeup-expandable__inner">
          <h3 className="project-h3">Objective</h3>
          <p>A <strong>denial-of-service (DoS)</strong> attack was launched against a target. Analyze <strong>“Strange_storm.pcap”</strong> (Documents folder, EH Workstation – 2) and determine the <strong>number of attacks</strong> performed.</p>
          <h3 className="project-h3">Tools Used</h3>
          <ul><li><strong>Wireshark</strong> – to open and analyze Strange_storm.pcap.</li></ul>
          <h3 className="project-h3">Steps Performed</h3>
          <ol>
            <li>Open <strong>Wireshark</strong> and load <strong>Strange_storm.pcap</strong>.</li>
            <li>Go to <strong>Statistics → Conversations</strong> → <strong>TCP</strong> tab.</li>
            <li>Sort or look for the conversation where <strong>Bytes A→B</strong></li>
          </ol>
          <p><strong>Answer:</strong> The number of attacks is 2552!</p>
          <h3 className="project-h3">Screenshots</h3>
          <div className="report-figures">
            <figure className="report-fig">
              <img src="/report/Ch7.png" alt="Challenge 7 – DoS attack packet capture" className="report-fig__img" />
              <figcaption className="report-fig__caption">Ch 7 – DoS attack analysis (Strange_storm.pcap)</figcaption>
            </figure>
          </div>
        </div>
      </ExpandableSection>

      <ExpandableSection
        id="challenge-8"
        title="Challenge 8: Parameter Tampering & IDOR"
        isOpen={openIds.has("challenge-8")}
        onToggle={() => toggle("challenge-8")}
      >
        <div className="writeup-expandable__inner">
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
            <li>^Or just do it in the url as it is much easier for this step... /profile?id=1,2,3,... you get the idea.</li>
          </ol>
          <p><strong>Answer:</strong> The address of user steve is Down Town.</p>
          <h3 className="project-h3">Screenshots</h3>
          <div className="report-figures">
            <figure className="report-fig">
              <img src="/report/Ch8.png" alt="Challenge 8 – Parameter tampering (1)" className="report-fig__img" />
              <figcaption className="report-fig__caption">Ch 8.1 – Parameter tampering &amp; IDOR</figcaption>
            </figure>
            <figure className="report-fig">
              <img src="/report/Ch8.1.png" alt="Challenge 8 – IDOR (2)" className="report-fig__img" />
              <figcaption className="report-fig__caption">Ch 8.2 – User steve address</figcaption>
            </figure>
            <figure className="report-fig">
              <img src="/report/Ch8.2.png" alt="Challenge 8 – IDOR (3)" className="report-fig__img" />
              <figcaption className="report-fig__caption">Ch 8.3 – Response / finding</figcaption>
            </figure>
          </div>
        </div>
      </ExpandableSection>

      <ExpandableSection
        id="challenge-9"
        title="Challenge 9: SQL Injection & Database Extraction"
        isOpen={openIds.has("challenge-9")}
        onToggle={() => toggle("challenge-9")}
      >
        <div className="writeup-expandable__inner">
          <h3 className="project-h3">Objective</h3>
          <p>Perform <strong>SQL injection</strong> on <strong>www.moviescope.com</strong>, extract <strong>Movie_Details</strong> from the <strong>moviescope</strong> database, and determine the <strong>budget of the X Men movie in millions</strong>.</p>
          <h3 className="project-h3">Tools Used</h3>
          <ul>
            <li><strong>Browser Developer Tools</strong> (Console) – to capture session cookie.</li>
            <li><strong>sqlmap</strong> – automated SQL injection and database enumeration.</li>
          </ul>
          <h3 className="project-h3">Steps Performed</h3>
          <ol>
            <li>Log in to www.moviescope.com and navigate to <strong>View Profile</strong> (<code>viewprofile.aspx?id=4</code> or similar).</li>
            <li>Open <strong>Developer Tools → Console</strong> and run <code>document.cookie</code> to capture the session cookie (e.g. <code>mscope-1jWydNf8wro-; ui-tabs-1-8</code>).</li>
            <li>Use <strong>sqlmap</strong> with the profile URL and the <code>--cookie</code> flag so the request is sent as an authenticated session. Enumerate databases with <code>--dbs</code>; confirm back-end <strong>Microsoft SQL Server</strong> and the <strong>moviescope</strong> database.</li>
            <li>Use sqlmap to dump the <strong>Movie_Details</strong> table from the <strong>moviescope</strong> database (e.g. <code>-D moviescope -T Movie_Details --dump</code>).</li>
            <li>From the extracted table (columns: <code>srno</code>, <code>movie_stars</code>, <code>movie_title</code>, <code>movie_budget</code>, <code>movie_director</code>), find the <strong>X Men</strong> row and read the budget.</li>
          </ol>
          <h3 className="project-h3">Commands Run</h3>
          <div className="project-commands">
            <pre className="project-pre"><code>sqlmap -u "http://www.moviescope.com/viewprofile.aspx?id=1" --cookie "mscope=1jWydNf8wro=; ui-tabs-1=0" --dbs</code></pre>
            <pre className="project-pre"><code>sqlmap -u "http://www.moviescope.com/viewprofile.aspx?id=1" --cookie "mscope=1jWydNf8wro=; ui-tabs-1=0" -D moviescope -T Movie_Details --dump</code></pre>
          </div>
          <p><strong>Answer:</strong> The budget of the X Men movie is $75 million!</p>
          <h3 className="project-h3">Screenshots</h3>
          <div className="report-figures">
            <figure className="report-fig">
              <img src="/report/Ch9.png" alt="Challenge 9 – View Profile and document.cookie in DevTools" className="report-fig__img" />
              <figcaption className="report-fig__caption">Ch 9.1 – View Profile page; capturing session cookie via <code>document.cookie</code> in Console</figcaption>
            </figure>
            <figure className="report-fig">
              <img src="/report/Ch9.1.png" alt="Challenge 9 – sqlmap database enumeration" className="report-fig__img" />
              <figcaption className="report-fig__caption">Ch 9.2 – sqlmap <code>--dbs</code>; Microsoft SQL Server 2017, moviescope database identified</figcaption>
            </figure>
            <figure className="report-fig">
              <img src="/report/Ch9.2.png" alt="Challenge 9 – Movie_Details dump, X Men budget" className="report-fig__img" />
              <figcaption className="report-fig__caption">Ch 9.3 – Movie_Details table dump; X Men budget $75 million</figcaption>
            </figure>
          </div>
        </div>
      </ExpandableSection>

      <ExpandableSection
        id="challenge-10"
        title="Challenge 10: IoT Packet Analysis & MQTT Topic"
        isOpen={openIds.has("challenge-10")}
        onToggle={() => toggle("challenge-10")}
      >
        <div className="writeup-expandable__inner">
          <h3 className="project-h3">Objective</h3>
          <p>Examine <strong>“IOTcap.pcapng”</strong> (music folder, EH Workstation – 1). Find the topic <strong>DPR_4091514FBE49/data1</strong> in the published messages and determine the <strong>message length</strong>.</p>
          <h3 className="project-h3">Tools Used</h3>
          <ul><li><strong>Wireshark</strong> – to open IOTcap.pcapng.</li></ul>
          <h3 className="project-h3">Steps Performed</h3>
          <ol>
            <li>Load <strong>IOTcap.pcapng</strong> in Wireshark.</li>
            <li>Search for <strong>DPR_4091514FBE49/data1</strong> (or filter: <code>frame contains DPR_4091514FBE49/data1</code>).</li>
            <li>In the MQTT Publish packet, check the <strong>Payload</strong> (or “Message”) length in bytes.</li>
          </ol>
          <p><strong>Answer:</strong> The message length is 422.</p>
          <h3 className="project-h3">Screenshots</h3>
          <div className="report-figures">
            <figure className="report-fig">
              <img src="/report/Ch10.png" alt="Challenge 10 – IoT packet analysis and MQTT" className="report-fig__img" />
              <figcaption className="report-fig__caption">Ch 10 – IoT packet analysis &amp; MQTT topic DPR_4091514FBE49/data1</figcaption>
            </figure>
          </div>
        </div>
      </ExpandableSection>

      <ExpandableSection
        id="conclusions"
        title="Conclusions"
        isOpen={openIds.has("conclusions")}
        onToggle={() => toggle("conclusions")}
      >
        <div className="writeup-expandable__inner">
          <h3 className="project-h3">Summary of Outcomes</h3>
          <div className="project-commands">
            <pre className="project-pre"><code>Ch1: support@introspire.web</code></pre>
            <pre className="project-pre"><code>Ch2: 5555</code></pre>
            <pre className="project-pre"><code>Ch3: $upR10r</code></pre>
            <pre className="project-pre"><code>Ch4: 45kb</code></pre>
            <pre className="project-pre"><code>Ch5: TLS_AES_256_GCM_SHA384</code></pre>
            <pre className="project-pre"><code>Ch6: Malaysia</code></pre>
            <pre className="project-pre"><code>Ch7: 2552</code></pre>
            <pre className="project-pre"><code>Ch8: Down Town</code></pre>
            <pre className="project-pre"><code>Ch9: 75</code></pre>
            <pre className="project-pre"><code>Ch10: 422</code></pre>
          </div>
        </div>
      </ExpandableSection>
        </>
      </CollapsibleWriteup>
    </>
  );
}
