import { Link } from "@/i18n/navigation";

export const meta = {
  title: "Terms of Use | VINK SIM",
  description:
    "Terms of Use of the VINK SIM service — rules for using the website, app and service.",
};

export default function Content() {
  return (
    <>
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
        Terms of Use
      </h1>
      <p className="text-sm text-gray-500 mb-2">
        for the VINK SIM service
      </p>
      <p className="text-sm text-gray-500 mb-8">
        Version No. 1 · Publication date: February 24, 2026 · Website: vinksim.com
      </p>

      <div className="space-y-8 text-gray-700 leading-relaxed">
        <p>
          These Terms of Use (hereinafter, the “Agreement”) govern the use of the
          website, web app, mobile app and other digital interfaces of the VINK SIM
          service.
        </p>
        <p>
          By using VINK SIM, the User confirms that they have read this Agreement
          and accept its terms in full.
        </p>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Information about the Service and the Company</h2>
          <ul className="space-y-1 text-gray-600">
            <li><span className="text-gray-800 font-medium">Service:</span> VINK SIM</li>
            <li><span className="text-gray-800 font-medium">Service operator / right holder:</span> Vink Corp. LLP</li>
            <li><span className="text-gray-800 font-medium">BIN:</span> 260240007600</li>
            <li><span className="text-gray-800 font-medium">Address:</span> Kazakhstan, Almaty, Bostandyk District, 137 Klochkov Street, Apt. 25, postal code 050057</li>
            <li><span className="text-gray-800 font-medium">Phone:</span> +7 706 709 67 89</li>
            <li><span className="text-gray-800 font-medium">E-mail:</span>{" "}
              <a className="text-cyan hover:text-aqua transition-colors" href="mailto:info@vinksim.com">info@vinksim.com</a>
            </li>
            <li><span className="text-gray-800 font-medium">Support:</span> on weekdays from 10:00 to 18:00 (Kazakhstan time)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">2. Definitions</h2>
          <div className="space-y-3">
            <p><strong className="text-gray-800">2.1. User</strong> — a person who uses the VINK SIM Service via the website, web app and/or mobile app.</p>
            <p><strong className="text-gray-800">2.2. VINK SIM Service (the “Service”)</strong> — an IT service that provides functionality for managing eSIMs, VINK SIM balance top-ups, displaying usage data and other related features.</p>
            <p><strong className="text-gray-800">2.3. Account / Personal Dashboard</strong> — the User’s account in the Service.</p>
            <p><strong className="text-gray-800">2.4. eSIM</strong> — a digital SIM profile used on the User’s compatible device.</p>
            <p><strong className="text-gray-800">2.5. VINK SIM Balance</strong> — an internal account in the Service that reflects the funds credited for use within the VINK SIM functionality.</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">3. Subject of the Agreement</h2>
          <div className="space-y-3">
            <p><strong className="text-gray-800">3.1.</strong> This Agreement sets out the rules for accessing and using the VINK SIM Service, including:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>registration and use of the Account;</li>
              <li>use of the eSIM functionality and the VINK SIM Balance;</li>
              <li>rules for interacting with the Service interfaces;</li>
              <li>restrictions and prohibitions when using the Service;</li>
              <li>grounds for restricting or terminating access to the Service.</li>
            </ul>
            <p><strong className="text-gray-800">3.2.</strong> This Agreement does not replace or cancel the terms of payment, refunds and provision of paid services, which are governed by separate VINK SIM documents, including:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>the <Link href="/offer" className="text-cyan hover:text-aqua transition-colors">Public Offer</Link>;</li>
              <li>the <Link href="/refund" className="text-cyan hover:text-aqua transition-colors">Refund Policy</Link>;</li>
              <li>the <Link href="/privacy" className="text-cyan hover:text-aqua transition-colors">Privacy Policy</Link>.</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Acceptance of the Agreement</h2>
          <div className="space-y-3">
            <p><strong className="text-gray-800">4.1.</strong> The User accepts this Agreement from the moment they begin using the Service, including (but not limited to):</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>visiting the website;</li>
              <li>registering an Account;</li>
              <li>logging in to the Personal Dashboard;</li>
              <li>using the web app or mobile app;</li>
              <li>using any VINK SIM functionality.</li>
            </ul>
            <p><strong className="text-gray-800">4.2.</strong> If the User does not agree with the terms of the Agreement, they must stop using the Service.</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Registration and Account</h2>
          <div className="space-y-3">
            <p><strong className="text-gray-800">5.1.</strong> To use certain features of the Service, the User may be required to register an Account (Personal Dashboard).</p>
            <p><strong className="text-gray-800">5.2.</strong> The User undertakes to provide accurate and up-to-date information when registering and using the Service.</p>
            <p><strong className="text-gray-800">5.3.</strong> The User is responsible for:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>keeping access to the Account secure;</li>
              <li>the confidentiality of login credentials;</li>
              <li>all actions performed through their Account, unless proven otherwise.</li>
            </ul>
            <p><strong className="text-gray-800">5.4.</strong> The User undertakes to notify VINK SIM support immediately of any suspected unauthorized access to the Account.</p>
            <p><strong className="text-gray-800">5.5.</strong> The Company may apply additional security measures (confirmation of transactions, verification of actions, access restrictions) in order to prevent fraud and abuse.</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Use of eSIM and Technical Conditions</h2>
          <div className="space-y-3">
            <p><strong className="text-gray-800">6.1.</strong> VINK SIM provides eSIM-related functionality solely within the technical capabilities of the Service and the partner infrastructure.</p>
            <p><strong className="text-gray-800">6.2.</strong> The User is solely responsible for:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>having a compatible device that supports eSIM;</li>
              <li>correct installation/activation of the eSIM;</li>
              <li>correct device settings (including mobile data, roaming, system settings, etc.);</li>
              <li>internet access required for installation/activation and for the operation of certain features of the Service.</li>
            </ul>
            <p><strong className="text-gray-800">6.3.</strong> The Company does not guarantee the compatibility of the Service with all devices, models, operating system versions, firmware and custom settings of the User.</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Rules for Using the Service</h2>
          <div className="space-y-3">
            <p><strong className="text-gray-800">7.1.</strong> The User may use the Service only in a lawful manner and in accordance with this Agreement.</p>
            <p><strong className="text-gray-800">7.2.</strong> The User is prohibited from:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>using the Service for the purposes of fraud, circumventing restrictions or committing unlawful acts;</li>
              <li>interfering with the operation of the Service, its code, API, infrastructure or security mechanisms;</li>
              <li>attempting to gain unauthorized access to systems, data or accounts of other users;</li>
              <li>using automated tools (bots, scripts, parsers, etc.) without the Company’s written permission;</li>
              <li>transferring, reselling, renting out, licensing or otherwise commercializing access to the Service, unless expressly permitted by the Company;</li>
              <li>using the Service in a manner that places excessive load on the infrastructure or disrupts the operation of the Service;</li>
              <li>providing false, misleading or another person’s information when registering or contacting support;</li>
              <li>violating the rights of the Company, its partners or third parties.</li>
            </ul>
            <p><strong className="text-gray-800">7.3.</strong> The Company may also classify as abuse other actions not expressly listed above if they are objectively aimed at disrupting the normal operation of the Service, obtaining an unjustified benefit or circumventing the rules.</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">8. User Support</h2>
          <div className="space-y-3">
            <p><strong className="text-gray-800">8.1.</strong> The User may contact VINK SIM support through the following channels:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>email: <a className="text-cyan hover:text-aqua transition-colors" href="mailto:info@vinksim.com">info@vinksim.com</a></li>
              <li>phone: +7 706 709 67 89</li>
              <li>other channels available in the Service interfaces (if applicable)</li>
            </ul>
            <p><strong className="text-gray-800">8.2.</strong> Support is provided on weekdays from 10:00 to 18:00 (Kazakhstan time), unless other hours are specified separately.</p>
            <p><strong className="text-gray-800">8.3.</strong> The Company makes reasonable efforts to process requests but does not guarantee an immediate response or a resolution within a specific timeframe, unless a different timeframe is established in a separate document (for example, in the Refund Policy or the Public Offer).</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">9. Intellectual Property</h2>
          <div className="space-y-3">
            <p><strong className="text-gray-800">9.1.</strong> All rights to the VINK SIM Service, including (but not limited to):</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>software code;</li>
              <li>interface design;</li>
              <li>texts;</li>
              <li>graphics;</li>
              <li>brand elements, logos, designations;</li>
              <li>databases (to the extent owned by the Company),</li>
            </ul>
            <p>belong to the Company and/or its right holders, partners and suppliers.</p>
            <p><strong className="text-gray-800">9.2.</strong> The User is granted a limited, non-exclusive, non-transferable, revocable right to use the Service solely for personal/internal use in accordance with its intended purpose.</p>
            <p><strong className="text-gray-800">9.3.</strong> Nothing in this Agreement shall be construed as a transfer to the User of any exclusive rights to the Service or its elements.</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">10. Availability of the Service and Changes</h2>
          <div className="space-y-3">
            <p><strong className="text-gray-800">10.1.</strong> The Company may at any time:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>change the functionality of the Service;</li>
              <li>add or remove features;</li>
              <li>change the interface, structure and technical parameters;</li>
              <li>carry out updates and maintenance work;</li>
              <li>temporarily restrict access to certain features or to the Service as a whole.</li>
            </ul>
            <p><strong className="text-gray-800">10.2.</strong> The Company does not guarantee that the Service will operate continuously, without errors and at any given time, including due to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>maintenance work;</li>
              <li>updates;</li>
              <li>failures of external systems and partner infrastructure;</li>
              <li>actions of third parties;</li>
              <li>circumstances beyond the Company’s control.</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">11. Restriction and Termination of Access</h2>
          <div className="space-y-3">
            <p><strong className="text-gray-800">11.1.</strong> The Company may, without prior notice (or with notice, at its own discretion), restrict, suspend or terminate the User’s access to the Service in whole or in part if:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>the User violates this Agreement;</li>
              <li>there are signs of fraud, abuse or suspicious activity;</li>
              <li>the User’s actions create risks for the Company, the Service, partners or other users;</li>
              <li>the Company is required to do so by law, by the requirements of payment partners, or for technical or security reasons.</li>
            </ul>
            <p><strong className="text-gray-800">11.2.</strong> Restriction of access to the Service under this section does not in itself entail an automatic refund of funds. Payment and refund matters are governed by the{" "}
              <Link href="/offer" className="text-cyan hover:text-aqua transition-colors">Public Offer</Link> and the{" "}
              <Link href="/refund" className="text-cyan hover:text-aqua transition-colors">Refund Policy</Link>.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">12. Disclaimer of Warranties and Limitation of Liability</h2>
          <div className="space-y-3">
            <p><strong className="text-gray-800">12.1.</strong> VINK SIM is an IT service that provides access to the relevant functionality. The Company is not a telecommunications operator and does not fully control the operation of external networks, operators, banks, payment systems, platforms, or device and software manufacturers.</p>
            <p><strong className="text-gray-800">12.2.</strong> The Service is provided on an “as is” and “as available” basis to the extent permitted by applicable law.</p>
            <p><strong className="text-gray-800">12.3.</strong> The Company does not guarantee:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>continuous and error-free operation of the Service;</li>
              <li>compatibility with all devices and software versions;</li>
              <li>availability of particular features at any given time;</li>
              <li>the absence of failures caused by external systems and third parties.</li>
            </ul>
            <p><strong className="text-gray-800">12.4.</strong> The Company shall not be liable for:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>the quality, coverage, speed and availability of communication/data transmission services provided by third parties;</li>
              <li>actions/omissions of telecom operators, payment providers, banks, platforms and other third parties;</li>
              <li>failures of the User’s devices, OS, applications and settings;</li>
              <li>indirect losses, lost profits, loss of data and other indirect consequences of the use of or inability to use the Service.</li>
            </ul>
            <p><strong className="text-gray-800">12.5.</strong> Nothing in this Agreement excludes or limits the Company’s liability to the extent that such exclusion or limitation is prohibited by applicable law.</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">13. Personal Data and Privacy</h2>
          <div className="space-y-3">
            <p><strong className="text-gray-800">13.1.</strong> Matters relating to the processing of personal data are governed by the{" "}
              <Link href="/privacy" className="text-cyan hover:text-aqua transition-colors">VINK SIM Privacy Policy</Link>, published on the website vinksim.com.
            </p>
            <p><strong className="text-gray-800">13.2.</strong> By using the Service, the User confirms that they have read the Privacy Policy and consents to the processing of data in accordance with it.</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">14. Communications with the User</h2>
          <div className="space-y-3">
            <p><strong className="text-gray-800">14.1.</strong> The Company may send the User service notifications related to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>the operation of the Account;</li>
              <li>security;</li>
              <li>transactions;</li>
              <li>changes to functionality;</li>
              <li>updates to documents and terms of use.</li>
            </ul>
            <p><strong className="text-gray-800">14.2.</strong> Marketing communications (email, push, SMS, messengers) are sent in accordance with the User’s settings/consent and applicable rules. The User may opt out of marketing messages by contacting support.</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">15. Third-Party Services and Links</h2>
          <div className="space-y-3">
            <p><strong className="text-gray-800">15.1.</strong> The Service may contain links, integrations and features of third-party services (including payment systems, analytics platforms, messengers and other services).</p>
            <p><strong className="text-gray-800">15.2.</strong> The Company is not responsible for the content, availability and terms of use of third-party services, or for their processing of the User’s data.</p>
            <p><strong className="text-gray-800">15.3.</strong> The User is advised to independently review the terms of use and privacy policies of such services.</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">16. Amendments to the Agreement</h2>
          <div className="space-y-3">
            <p><strong className="text-gray-800">16.1.</strong> The Company may amend this Agreement at any time.</p>
            <p><strong className="text-gray-800">16.2.</strong> The current version is published on the website vinksim.com. A new version takes effect from the moment of its publication, unless a different effective date is additionally specified.</p>
            <p><strong className="text-gray-800">16.3.</strong> Continued use of the Service after the publication of a new version constitutes the User’s acceptance of the amended terms.</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">17. Governing Law and Disputes</h2>
          <div className="space-y-3">
            <p><strong className="text-gray-800">17.1.</strong> This Agreement is governed by the laws of the Republic of Kazakhstan.</p>
            <p><strong className="text-gray-800">17.2.</strong> Before going to court, the User is advised to send a request/claim to support at:{" "}
              <a className="text-cyan hover:text-aqua transition-colors" href="mailto:info@vinksim.com">info@vinksim.com</a>.
            </p>
            <p><strong className="text-gray-800">17.3.</strong> Disputes shall be resolved in the manner prescribed by the applicable laws of the Republic of Kazakhstan, taking into account the terms of the{" "}
              <Link href="/offer" className="text-cyan hover:text-aqua transition-colors">Public Offer</Link> (if the dispute relates to payment/provision of services).
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">18. Final Provisions</h2>
          <div className="space-y-3">
            <p><strong className="text-gray-800">18.1.</strong> If any provisions of this Agreement are found to be invalid or unenforceable, the remaining provisions shall remain in force.</p>
            <p><strong className="text-gray-800">18.2.</strong> This Agreement is valid indefinitely until it is revoked or replaced by a new version.</p>
          </div>
        </section>
      </div>
    </>
  );
}
