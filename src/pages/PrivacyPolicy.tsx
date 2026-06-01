import React from "react";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="bento-card !p-0 overflow-hidden shadow-bento">
        <div className="p-8 sm:p-12 bg-slate-50">
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter mb-6">
            Privacy Policy
          </h1>
          
          <p className="text-[10px] sm:text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4 italic">
            Effective Date: May 17, 2026
          </p>
          
          <div className="space-y-6">
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                1. Introduction
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                Chingu Asian Market RSA Ltd ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website chinguasianmarket.co.za, use our services, or otherwise interact with us.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                By accessing or using our Services, you agree to the terms of this Privacy Policy. Please read this policy carefully to understand our policies and practices regarding your personal data.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                2. Information We Collect
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                We may collect various types of information from and about users of our Services, including:
              </p>
              <ul className="list-disc list-inside space-y-2 pl-5 text-[10px] sm:text-xs">
                <li><strong>Personal Information:</strong> Such as name, email address, phone number, postal address, and payment information when you register an account, make a purchase, or contact us.</li>
                <li><strong>Usage Data:</strong> Information about how you access and use our Services, including IP address, browser type, operating system, referring URLs, and pages viewed.</li>
                <li><strong>Cookies and Tracking Technologies:</strong> We use cookies and similar tracking technologies to track activity on our Services and hold certain information.</li>
                <li><strong>Location Data:</strong> With your permission, we may collect location data to calculate delivery distances and provide location-based services.</li>
              </ul>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                3. How We Use Your Information
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                We use the information we collect for various purposes, including:
              </p>
              <ul className="list-disc list-inside space-y-2 pl-5 text-[10px] sm:text-xs">
                <li>To provide, maintain, and improve our Services</li>
                <li>To process transactions and send you related information, including purchase confirmations and invoices</li>
                <li>To communicate with you about your account, new features, special offers, and other information</li>
                <li>To calculate local courier fees from 5 Woltemade St, eMalahleni to your delivery location</li>
                <li>To monitor and analyze trends, usage, and activities in connection with our Services</li>
                <li>To detect, prevent, and address technical issues</li>
                <li>To comply with legal obligations and resolve disputes</li>
              </ul>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                4. Legal Basis for Processing Personal Data (GDPR/POPIA)
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                If you are located in South Africa, we process your personal data under the following legal bases as per the Protection of Personal Information Act 4 of 2013 (POPIA):
              </p>
              <ul className="list-disc list-inside space-y-2 pl-5 text-[10px] sm:text-xs">
                <li><strong>Consent:</strong> We process your data when you have given us consent to do so for a specific purpose.</li>
                <li><strong>Contract Performance:</strong> Processing is necessary for the performance of a contract to which you are a party or to take steps at your request prior to entering into a contract.</li>
                <li><strong>Legal Obligation:</strong> Processing is necessary for compliance with a legal obligation to which we are subject.</li>
                <li><strong>Legitimate Interests:</strong> Processing is necessary for our legitimate interests, which are not overridden by your data protection rights.</li>
              </ul>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                5. Sharing of Your Information
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                We may share your information in the following situations:
              </p>
              <ul className="list-disc list-inside space-y-2 pl-5 text-[10px] sm:text-xs">
                <li><strong>Service Providers:</strong> We may share your information with third-party service providers who perform services on our behalf, such as payment processors, shipping companies, and analytics providers.</li>
                <li><strong>Business Transfers:</strong> In connection with, or during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion of our business to another company.</li>
                <li><strong>Legal Requirements:</strong> We may disclose your information where we are legally obligated to do so in order to comply with applicable law, governmental requests, court orders, or legal processes.</li>
                <li><strong>Protection of Rights:</strong> To protect our legal rights, privacy, safety, or property, and/or that of our users or others.</li>
              </ul>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                6. Data Retention
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                We will retain your personal data only for as long as necessary for the purposes set out in this Privacy Policy. We will retain and use your personal data to the extent necessary to comply with our legal obligations, resolve disputes, and enforce our agreements.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                7. Your Rights Under POPIA
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                If you are a resident of South Africa, you have the following rights under the Protection of Personal Information Act:
              </p>
              <ul className="list-disc list-inside space-y-2 pl-5 text-[10px] sm:text-xs">
                <li><strong>Right to Access:</strong> You have the right to request access to the personal data we hold about you.</li>
                <li><strong>Right to Correction:</strong> You have the right to request correction of any inaccurate personal data we hold about you.</li>
                <li><strong>Right to Deletion:</strong> You have the right to request deletion of your personal data under certain circumstances.</li>
                <li><strong>Right to Restriction:</strong> You have the right to request restriction of processing of your personal data.</li>
                <li><strong>Right to Data Portability:</strong> You have the right to receive your personal data in a structured, commonly used, and machine-readable format.</li>
                <li><strong>Right to Object:</strong> You have the right to object to processing of your personal data.</li>
                <li><strong>Right to Withdraw Consent:</strong> You have the right to withdraw your consent at any time where we relied on your consent to process your personal data.</li>
              </ul>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                To exercise any of these rights, please contact us at privacy@chinguasianmarket.co.za.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                8. International Data Transfers
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                Your information, including personal data, may be transferred to — and maintained on — computers located outside of your state, province, country or other governmental jurisdiction where the data protection laws may differ than those from your jurisdiction.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                If you are located outside South Africa and choose to provide information to us, please note that we transfer the data, including personal data, to South Africa and process it there.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                Your consent to this Privacy Policy followed by your submission of such information represents your agreement to that transfer.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                9. Security of Your Information
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                We adopt appropriate data collection, storage, and processing practices and security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal data, username, password, transaction information, and data stored on our Services.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                Sensitive and private data exchange between the Services and your device happens over a SSL / TLS encrypted communication channel and is encrypted and protected with digital signatures.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                10. Changes to This Privacy Policy
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
              </p>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-4">
                11. Contact Us
              </h2>
              <p className="text-[10px] sm:text-xs leading-relaxed mb-2">
                If you have any questions about this Privacy Policy, please contact us:
              </p>
              <ul className="list-disc list-inside space-y-2 pl-5 text-[10px] sm:text-xs">
                <li>By email: privacy@chinguasianmarket.co.za</li>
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

export default PrivacyPolicy;
