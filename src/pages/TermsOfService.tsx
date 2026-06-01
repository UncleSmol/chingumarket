import React from "react";
import { Link } from "react-router-dom";

const TermsOfService = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="bento-card !p-0 overflow-hidden shadow-bento">
        <div className="p-8 sm:p-12 bg-slate-50">
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter mb-6">
            Terms of Service
          </h1>
          
          <p className="text-[10px] sm:text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4 italic">
            Effective Date: May 17, 2026
          </p>
          
          <div className="space-y-6">
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                1. Acceptance of Terms
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                By accessing or using the Chingu Asian Market website and services ("Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to all of the terms, then you may not access the Service.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                2. Description of Service
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                Chingu Asian Market RSA Ltd provides an e-commerce platform for purchasing Asian grocery, pantry, snack, beverage, and household market products. Our service includes product browsing, purchasing, payment processing, order tracking, and delivery coordination.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                Local courier is available only in Witbank/eMalahleni and surrounding areas. Fees are calculated from 5 Woltemade St, eMalahleni, using a buying-capacity charge of R2.56 per R88.88 spent, capped at R80, plus R2.56 per kilogram per kilometer from the delivery address.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                3. User Accounts
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                To access certain features of the Service, you may need to create an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                You are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your password, whether your password is with our Service or a third-party service.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                You agree to notify us immediately of any unauthorized use of your account or any other breach of security. We will not be liable for any loss or damage arising from your failure to comply with this section.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                4. Product Information and Pricing
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                While we strive to provide accurate product descriptions and pricing, errors may occur. We reserve the right to refuse or cancel any orders placed for product listed at an incorrect price due to typographical errors or inaccuracies in product or pricing information.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                We also reserve the right to refuse or cancel any orders if fraud or an unauthorized or illegal transaction is suspected.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                5. Payment
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                We accept various payment methods including credit/debit cards and electronic fund transfers. All payments must be made in South African Rand (ZAR).
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                You agree to pay all charges, including taxes and delivery fees, at the prices in effect at the time you incur such charges. We may change our prices at any time without prior notice.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                Delivery fees are local to Witbank/eMalahleni and surrounding areas. The estimate uses R2.56 per R88.88 spent, capped at R80, plus R2.56 per kilogram per kilometer from 5 Woltemade St, eMalahleni to the delivery address.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                6. Shipping and Delivery
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                Courier delivery is limited to Witbank/eMalahleni and surrounding areas. Delivery times vary depending on distance, order size, and product availability.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                Delivery fees are calculated from 5 Woltemade St, eMalahleni. The fee includes a buying-capacity component of R2.56 per R88.88 spent, capped at R80, and a distance/weight component of R2.56 per kilogram per kilometer.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                We are not responsible for delays caused by circumstances beyond our reasonable control, including but not limited to natural disasters, acts of government, labor disputes, or transportation disruptions.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                7. Returns and Refunds
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                Our return policy allows returns within 7 days of delivery for unused products in their original packaging. Certain products may be non-returnable due to hygiene or safety reasons.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                To be eligible for a return, your item must be unused and in the same condition that you received it. It must also be in the original packaging.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                We will not accept returns for items that are damaged or not in their original condition due to reasons other than our own error.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                8. Prohibited Uses
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                You may use our Service only for lawful purposes and in accordance with these Terms. You agree not to use the Service:
              </p>
              <ul className="list-disc list-inside space-y-2 pl-5 text-[10px] sm:text-xs">
                <li>In violation of any applicable laws or regulations</li>
                <li>To transmit, or procure the sending of, any advertising or promotional material without our prior written consent, including any "junk mail," "chain letters," or "spam"</li>
                <li>To impersonate or attempt to impersonate us, a us employee, another user, or any other person or entity</li>
                <li>To engage in any unlawful, harassing, abusive, or harmful conduct</li>
                <li>To upload, or otherwise transmit, any viruses, spyware, malware, or any other malicious code</li>
              </ul>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                We reserve the right to terminate or suspend your access to the Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                9. Intellectual Property
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                The Service and its original content, features, and functionality are and will remain the exclusive property of Chingu Asian Market RSA Ltd and its licensors. The Service is protected by copyright, trademark, and other laws of both South Africa and foreign countries.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of Chingu Asian Market RSA Ltd.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                10. Disclaimer of Warranty
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                YOUR USE OF THE SERVICE IS AT YOUR SOLE RISK. THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS. WE EXPRESSLY DISCLAIM ALL WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                WE MAKE NO WARRANTY THAT THE SERVICE WILL BE UNINTERRUPTED OR ERROR-FREE, THAT DEFECTS WILL BE CORRECTED, OR THAT THE SERVICE WILL BE FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                11. Limitation of Liability
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                IN NO EVENT SHALL Chingu Asian Market RSA Ltd, NOR ITS DIRECTORS, EMPLOYEES, OR AGENTS, BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, ARISING FROM YOUR USE OF THE SERVICE, WHETHER OR NOT WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                OUR TOTAL LIABILITY TO YOU FOR ANY AND ALL DAMAGES, LOSSES, AND CAUSES OF ACTION, WHETHER IN CONTRACT, TORT (INCLUDING NEGLIGENCE), OR OTHERWISE, SHALL NOT EXCEED THE TOTAL AMOUNT PAID BY YOU THROUGH THE SERVICE DURING THE SIX (6) MONTHS PRECEDING THE CLAIM.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                12. Indemnification
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                You agree to defend, indemnify and hold harmless Chingu Asian Market RSA Ltd and its subsidiaries, affiliates, officers, agents, employees, and suppliers from and against any claims, liabilities, damages, losses, and expenses, including reasonable attorneys' fees, arising out of or in any way connected with your access to or use of the Service or your violation of these Terms.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                13. Governing Law
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                These Terms shall be governed and construed in accordance with the laws of South Africa, without regard to its conflict of law provisions.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                Any dispute arising under these Terms shall be subject to the exclusive jurisdiction of the state or federal courts located in Emalahleni, South Africa.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                14. Changes to Terms
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                By continuing to access or use our Service after any revisions become effective, you agree to be bound by the revised terms. If you do not agree to the new terms, please discontinue using the Service.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                15. Contact Us
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                If you have any questions about these Terms, please contact us:
              </p>
              <ul className="list-disc list-inside space-y-2 pl-5 text-[10px] sm:text-xs">
                <li>By email: legal@chinguasianmarket.co.za</li>
                <li>By phone: +27 13 690 1234</li>
                <li>By mail: Chingu Asian Market RSA Ltd, 123 Mandela Street, Emalahleni, 1035, South Africa</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
