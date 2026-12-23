export const COMPANY = {
  name: "Stana Commerce Limited",
  registration: "80441408",
  address: "Unit 903A, 9/F., Cameron Comm Centre, 458–468 Hennessy Road, Causeway Bay, Hong Kong",
  email: "support@aenor.ai",
} as const

type Section = { heading: string; paragraphs: readonly string[] }
type Policy = { slug: string; title: string; linkLabel: string; summary: string; sections: readonly Section[] }

export const POLICIES: readonly Policy[] = [
  {
    slug: "terms", title: "Terms of Service", linkLabel: "Terms",
    summary: "The terms governing access to AENOR's AI creative studio.",
    sections: [
      { heading: "1. Your agreement", paragraphs: [
        "AENOR is an AI creative service operated by Stana Commerce Limited, registered in Hong Kong under registration number 80441408. These Terms apply to your use of aenor.ai, its creative tools and associated services. If you use AENOR on behalf of an organization, you must have authority to act for it.",
        "Please read these Terms, our Acceptable Use Policy and Privacy Policy before creating an account. Do not use AENOR if you cannot lawfully enter into this agreement. You must be at least 18 years old."
      ] },
      { heading: "2. Accounts and organizations", paragraphs: [
        "Provide accurate information, safeguard your account and notify us if you suspect unauthorized access. Access to generations and credits is organized by workspace. Organization administrators manage membership; members can access content and use credits within their organization. Only join or upload material to a workspace if authorized to do so.",
        "You are responsible for actions you authorize. If you leave an organization, you may lose access to its content and credit balance."
      ] },
      { heading: "3. Creative tools and credits", paragraphs: [
        "You can submit prompts, reference media and settings to generate or edit images, video and audio using third-party AI models. Model availability, processing times and results vary. Credits are service-use units, not money, deposits, investment products or transferable stored value. Their cost varies by model and settings and is shown before starting a generation.",
        "Credits are deducted from the organization when a generation is requested. A generation recorded as failed is eligible for restoration of the credits used. A successful generation may still differ from your expectations. Keep copies of anything you need; deleting a result is not a request for a credit refund.",
        "Paid credit-package checkout is not currently available. Prices shown in the pricing preview are illustrative; saving a draft order does not create a charge or add credits. If purchases become available, the applicable price, currency, tax, allocation, any expiry and cancellation terms will be disclosed before purchase. Our Credits and Refund Policy explains the distinction between credits and monetary refunds."
      ] },
      { heading: "4. Inputs, outputs and AI rights", paragraphs: [
        "You retain any rights you already hold in material you submit. You grant us permission to process, temporarily store, reproduce and transmit your inputs and outputs as needed to provide the service, including sending relevant material to model providers and making results accessible to authorized workspace members.",
        "Only submit material you have the right to use, including necessary permissions from people depicted or whose voices are used. You are responsible for evaluating outputs before use and checking applicable model terms, copyright, likeness, privacy, advertising and other legal requirements.",
        "As between you and AENOR, we do not claim ownership of your inputs or any rights in generated outputs that belong to you. Any rights AENOR can grant in outputs are subject to underlying third-party rights and model terms. Outputs may be similar to those produced for others; exclusivity, copyright protection, accuracy and fitness for commercial use are not guaranteed."
      ] },
      { heading: "5. Responsible use", paragraphs: [
        "Use AENOR lawfully and follow our Acceptable Use Policy. Do not infringe rights, impersonate people deceptively, distribute unlawful intimate imagery, exploit children, commit fraud, abuse infrastructure, or attempt to bypass safety, access or credit controls.",
        "We may restrict or remove unlawful or policy-violating content and suspend access where reasonably necessary for security, legal obligations or breaches. Where appropriate and safe, we will explain the reason and provide a way to contact us about the decision."
      ] },
      { heading: "6. Availability and liability", paragraphs: [
        "AI outputs can be inaccurate, unexpected or unsuitable. Do not rely on them as professional advice or as verified evidence. We may update or discontinue features and models. We do not promise uninterrupted service or permanent storage.",
        "To the extent permitted by applicable law, we are not responsible for losses caused by unlawful use or by reliance on generated content without appropriate review. Nothing in these Terms excludes or limits liability that cannot lawfully be excluded, including liability for fraud, or removes mandatory consumer rights."
      ] },
      { heading: "7. Ending the agreement and changes", paragraphs: [
        "You may stop using AENOR and contact support about account closure or data deletion. Workspace administrators may need to act on behalf of their organization. Cancellation and any eligible refund rights are unaffected.",
        "We may update these Terms to reflect service or legal changes. Material changes will be communicated as appropriate; changes do not remove rights already accrued. These Terms are governed by Hong Kong law, without depriving consumers of mandatory protections or access to courts available under the laws of their place of residence."
      ] },
      { heading: "8. Contact", paragraphs: [
        "For questions, complaints or requests concerning these Terms, contact the AENOR support team using the email or registered address below."
      ] },
    ],
  },
  {
    slug: "privacy", title: "Privacy Policy", linkLabel: "Privacy",
    summary: "How AENOR handles account information, creative content and service data.",
    sections: [
      { heading: "1. Who is responsible", paragraphs: [
        "Stana Commerce Limited operates AENOR and is responsible for personal data it controls. The company is registered in Hong Kong, registration number 80441408. Contact the Privacy Team at support@aenor.ai or write to the registered address at the end of this notice.",
        "This notice describes how we collect, use, disclose and retain personal data in connection with aenor.ai. It also explains how to exercise applicable privacy rights."
      ] },
      { heading: "2. Information we collect and why", paragraphs: [
        "Account and organization information: sign-in identity, email address, profile information provided by your chosen sign-in method, account and organization identifiers, roles and membership. We use it to authenticate you, manage workspaces and authorize access. You must provide required account details to use authenticated features; otherwise you may browse public pages but cannot generate content.",
        "Creative content: prompts, uploaded reference images, videos or audio, selected models and settings, generated files, job status and timestamps. We use these to run your requests, make results available in your organization, troubleshoot failures and account for credits. Providing creative content is voluntary, but we cannot complete requests without the required inputs. Avoid uploading sensitive personal data or other people's identifiable material without permission.",
        "Credit and order information: organization and member identifiers, credit amounts, generation charges, refunds, draft package selections, illustrative prices and order status. We use these to maintain balances, prevent duplicate or unauthorized charges and resolve disputes. Checkout is not currently enabled, so the pricing preview does not collect card details.",
        "Technical and support information: device/browser information, IP address, timestamps, security events, error diagnostics, and messages you send us. We use these to maintain service reliability, investigate misuse, respond to requests and meet legal obligations."
      ] },
      { heading: "3. Google sign-in and Google user data", paragraphs: [
        "Google sign-in is optional. If you choose Continue with Google, AENOR uses Clerk, our authentication service provider, to request the OpenID Connect, email and basic profile permissions (openid, userinfo.email and userinfo.profile). These permissions allow Clerk to receive your Google account's unique identifier, email address and verification status, name and profile picture when available. Google authenticates you directly; AENOR does not receive your Google password. We do not request access to Gmail messages, Google Drive files, calendars, contacts, photos or other private Google account content.",
        "We use Google sign-in data to create or recognize your AENOR account, verify your identity and email address, sign you in, maintain secure sessions, display your account profile, link a verified email to an existing account when appropriate, support account recovery and protect access to your creative workspace. We do not sell Google user data, use it for advertising or advertising profiles, or automatically supply Google account information or OAuth tokens to AI generation models for training or generation. Creative prompts and media you separately submit to AENOR are handled as described elsewhere in this Privacy Policy.",
        "Google identity and authorization information is managed by Clerk for authentication and account management. AENOR's Railway-hosted application database stores Clerk-generated user and organization identifiers in generation history, credit records and draft orders, rather than storing Google access or refresh tokens in those records. Trigger.dev processes those identifiers and generation records to perform the work you request. Your name and profile picture, where available, may be displayed through Clerk's account and organization interface to you and authorized members of your workspace as appropriate. We may share necessary account information with service providers acting on our behalf to provide and secure authentication and account features, or disclose information where legally required or necessary to investigate security incidents. We do not disclose Google user data to advertisers, data brokers or unrelated third parties.",
        "To protect Google user data, sign-in and account communications use HTTPS, and Clerk manages authentication credentials and sessions. AENOR checks user and organization authorization on its protected generation, credit and media APIs. Our account and workspace access controls limit access to authorized users; service credentials are kept server-side. We restrict access to account information to authorized personnel and service providers who need it for the stated purposes. These measures reduce risk but cannot guarantee absolute security.",
        "Clerk retains your sign-in identity and account profile while your AENOR account remains active, subject to necessary security and legal retention. You may revoke AENOR's Google connection through the third-party connections settings in your Google Account. Revoking Google's permission stops that connection but does not by itself delete your AENOR account or historical records. To request deletion of Google sign-in information, removal of a linked Google account, or closure of your AENOR account, email support@aenor.ai with the subject 'Account and Google data deletion'. Include your AENOR sign-in email, but never send passwords or verification codes. We will verify your identity, process the request with our authentication provider where appropriate, and explain any remaining workspace, legal, security or credit records that must be retained. If you belong to a shared organization, its authorized administrator may need to address shared creative content separately. Deletion is subject to applicable law and necessary retention described below.",
        "AENOR's use and disclosure of information received through Google sign-in is governed by the Google API Services User Data Policy, including its Limited Use requirements where applicable. We will update this notice and provide any required notification or consent before materially changing our use of Google user data."
      ] },
      { heading: "4. Legal grounds and choices", paragraphs: [
        "Where a legal basis is required, we process account and creative information to deliver the requested service and perform our agreement; security, reliability and fraud-prevention information to pursue our legitimate interests subject to your rights; and records where required by law. Where consent is required for optional storage, marketing or other processing, we must obtain it and allow withdrawal.",
        "We do not require consent to optional marketing to use the service. You may object to direct marketing at any time. We will seek consent or another lawful basis before using personal data for a materially different purpose where required."
      ] },
      { heading: "5. Service providers and disclosures", paragraphs: [
        "Clerk provides authentication and organization management; if you select an external sign-in provider such as Google, that provider and Clerk exchange account information needed for login. Google and other sign-in providers have their own privacy notices.",
        "Railway hosts the app, PostgreSQL database and private media storage. Trigger.dev runs and monitors background generation jobs. Vercel AI Gateway routes generation requests to selected AI model providers, which receive the necessary prompts, settings and reference content, including temporary access links where needed. These services may process technical and content data as needed for the generation you requested; their handling, retention and usage terms can vary by provider and model.",
        "If configured, Sentry provides diagnostic error reporting and monitoring. We may disclose information to authorized organization members, professional advisers, regulators or authorities where necessary and lawful, and to a successor operator in a lawful business transfer. Payment providers may process payment information if paid checkout is introduced; the provider and details will be disclosed then.",
        "Do not assume inputs sent to third-party AI providers are confidential or excluded from model improvement; the applicable provider terms and configurations determine that. Contact us before submitting sensitive or confidential content."
      ] },
      { heading: "6. International processing and retention", paragraphs: [
        "As a Hong Kong company using cloud services, we and our providers may process data in Hong Kong and other countries. Where applicable law requires transfer safeguards, we must establish appropriate mechanisms before the transfer; you may contact us for information about applicable safeguards.",
        "Reference uploads are designed to expire after 24 hours in AENOR's storage, with scheduled cleanup and possible delay for retries or failures. Generated files and job records are stored to support workspace access and generation history; you can remove generations in the app. Some credit records remain after a generation is removed. Removal may not immediately delete backups, diagnostic records or copies held by providers.",
        "We retain account, support, security and transaction records only for as long as reasonably necessary for the stated purposes, legal obligations, security and dispute resolution. Download important outputs separately."
      ] },
      { heading: "7. Security and privacy rights", paragraphs: [
        "We use account and workspace access controls and private media storage with time-limited access links. No service can guarantee absolute security. Do not share your credentials or private media links.",
        "Under Hong Kong's Personal Data (Privacy) Ordinance you can request access to and correction of your personal data, subject to the law. Depending on where you live, you may also have rights to deletion, restriction, portability, objection, withdrawal of consent, and to complain to a competent data protection authority. You may complain to Hong Kong's Privacy Commissioner for Personal Data or your local regulator where applicable.",
        "To exercise your rights, contact the Privacy Team at support@aenor.ai. We may need to verify your identity and authority to request workspace data. We will respond within applicable legal time limits."
      ] },
      { heading: "8. Children, cookies and updates", paragraphs: [
        "AENOR is intended for adults aged 18 or over. If you believe a child has provided personal information, contact us so we can investigate and take appropriate action.",
        "See our Cookie Policy for information about browser storage. We may update this notice as the service and its providers change, and will communicate material changes as required."
      ] },
    ],
  },
  {
    slug: "cookies", title: "Cookie Policy", linkLabel: "Cookies",
    summary: "Information about cookies, browser storage and related technologies.",
    sections: [
      { heading: "1. Essential technologies", paragraphs: [
        "AENOR and its authentication provider, Clerk, use cookies and related browser storage to maintain sign-in sessions, secure requests and support account and organization functionality. Some cookies are temporary; others remain until their expiry, sign-out or deletion. Sign-in providers such as Google may set their own cookies on their services."
      ] },
      { heading: "2. Optional technologies and diagnostics", paragraphs: [
        "Service diagnostics may collect technical information when error monitoring is enabled. Optional analytics, session recording, advertising and similar non-essential technologies should only be enabled where the required notice and consent mechanisms are in place. We do not treat your decision to browse AENOR as consent to non-essential technologies.",
        "We will update this notice and provide appropriate controls before introducing optional tracking that requires consent."
      ] },
      { heading: "3. Managing browser storage", paragraphs: [
        "You can review, block or remove cookies using your browser settings. Blocking essential storage may prevent authentication or other features from working. Where an optional-cookie consent control is offered, you can change your preferences through that control. For questions about the technologies used in your session, contact support@aenor.ai."
      ] },
    ],
  },
  {
    slug: "refunds", title: "Credits and Refund Policy", linkLabel: "Credits & refunds",
    summary: "How generation credits work and how to request help with charges.",
    sections: [
      { heading: "1. Current checkout status", paragraphs: [
        "AENOR's credit-package prices are currently shown as a preview. Paid checkout is not available, and creating a draft order neither charges your card nor grants credits. Do not send card numbers or other payment credentials by email."
      ] },
      { heading: "2. Generation credits", paragraphs: [
        "Credits belong to the active organization and are used to request generation services. The cost depends on the model and generation settings. The service deducts credits when a generation is started and is designed to restore the amount charged if the generation is recorded as failed, including eligible dispatch failures.",
        "A successful generation is not automatically refunded just because its creative result differs from expectations. If there is a faulty output, incorrect deduction, duplicate charge or missing credit restoration, contact support and include the generation identifier and a description. We will investigate and correct verified errors or provide any remedy required by law."
      ] },
      { heading: "3. Future paid purchases", paragraphs: [
        "Before payment is introduced, checkout will identify the seller, package, final price and currency, applicable taxes, credit delivery and relevant expiry, cancellation and refund terms. Credits restored to an app balance are separate from a monetary refund. Any monetary refund that is due will be handled through the applicable payment channel unless you lawfully agree otherwise.",
        "Nothing in this policy limits statutory rights to cancellation, refunds or remedies for digital services or content. Where consumer cancellation rights apply, early performance or loss of a cancellation right will be handled only in accordance with applicable law, including any required express consent and acknowledgment. We do not impose a blanket no-refund rule."
      ] },
      { heading: "4. Contact and complaints", paragraphs: [
        "Email support@aenor.ai for billing or credit issues. State the organization, relevant generation or order ID and the problem; do not send passwords or full payment credentials. We will review your request and explain any next steps and applicable remedies."
      ] },
    ],
  },
  {
    slug: "acceptable-use", title: "Acceptable Use Policy", linkLabel: "Acceptable use",
    summary: "Safety and responsible-use rules for AI-generated content.",
    sections: [
      { heading: "1. Permissions and transparency", paragraphs: [
        "You must have the rights and permissions to use all submitted content, including any identifiable person's likeness, voice, personal information, copyrighted work or brand assets. Obtain valid consent where necessary. Clearly identify synthetic media where the law, a platform's rules or the context requires it."
      ] },
      { heading: "2. Prohibited content and conduct", paragraphs: [
        "Do not use AENOR to create, upload, request, distribute or promote child sexual exploitation or abuse; non-consensual intimate or sexual imagery; sexual exploitation; targeted harassment, stalking or doxxing; hateful threats; or material that facilitates serious violence, terrorism or other unlawful harm.",
        "Do not use AI to deceive people through impersonation, identity or biometric fraud, fake endorsements, financial scams, unauthorized voice cloning, fabricated evidence or misleading public-interest media intended to cause harm. Do not generate adult sexual content or facilitate sexual services.",
        "Do not infringe intellectual property, privacy or other rights, violate applicable sanctions or export restrictions, attempt to access other organizations' data, circumvent model safeguards, automate abuse, resell or transfer credits without authorization, or interfere with service security and availability."
      ] },
      { heading: "3. Reporting and enforcement", paragraphs: [
        "Report suspected abuse, rights infringement or harmful content to support@aenor.ai with a description and any relevant non-sensitive evidence. Avoid forwarding unlawful intimate or exploitative material.",
        "We may investigate reports, remove content, limit functionality or suspend accounts when warranted, and cooperate with lawful requests from authorities. We may not detect every violation; users remain responsible for their actions. Contact support if you believe a restriction was applied in error."
      ] },
    ],
  },
  {
    slug: "contact", title: "Contact & Company Information", linkLabel: "Contact",
    summary: "AENOR's company and customer support details.",
    sections: [
      { heading: "Customer support", paragraphs: [
        "For questions about AENOR, account access, generation credits, complaints or rights requests, email support@aenor.ai. Include relevant account, generation or order identifiers where needed, but never email passwords, authentication codes or complete card details."
      ] },
      { heading: "Our service", paragraphs: [
        "AENOR is an online AI creative studio offering image, video and audio generation and editing tools. The service is delivered digitally. The current credit-package checkout is a preview only; no paid order can be placed through it."
      ] },
      { heading: "Company information", paragraphs: [
        "AENOR is operated by Stana Commerce Limited. Our Hong Kong registration number and registered office are listed below."
      ] },
    ],
  },
]

export function getPolicy(slug: string) {
  return POLICIES.find((policy) => policy.slug === slug)
}

export const LEGAL_UPDATED = "23 December 2026"
