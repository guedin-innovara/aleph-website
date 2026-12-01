// Transparency: reports and policies from aleph-institute.org (/financials, /aleph-annual-report,
// /whistle-blower-policy, /additional-policies), checked Dec 1, 2026. Wording kept as published.
const U = 'https://aleph-institute.org/wp-content/uploads/';

export const REQUEST_EMAIL = 'admin@aleph-institute.org';

export const REPORTS = [
  { title: 'Annual Report 2025', note: 'PDF · our year in programs, people and numbers', href: `${U}2026/01/Aleph_AnnualReport-2025.pdf` },
  { title: 'Form 990 · 2022', note: 'PDF · federal tax return for tax-exempt organizations', href: `${U}2025/01/2022-990-TAX-RETURN.pdf` },
];

const sec = (title, ...paras) => `<h4>${title}</h4>${paras.map((p) => `<p>${p}</p>`).join('')}`;

export const POLICIES = [
  {
    id: 'donor-privacy',
    title: 'Donor privacy',
    body:
      sec('Our commitment to our donors',
        'We will not sell, trade or share our donors’ names or personal information with any other entity, nor send mailings to our donors on behalf of other organizations. This policy applies to all information received by The Aleph Institute, both online and offline, on any Platform, as well as any electronic, written, or oral communications.',
        'To the extent any donations are processed through a third-party service provider, our donors’ information will only be used for purposes necessary to process the donation.'),
  },
  {
    id: 'whistleblower',
    title: 'Whistleblower policy',
    body: [
      '<p>The Aleph Institute requires directors, officers and employees to observe high standards of business and personal ethics in the conduct of their duties and responsibilities. As employees and representatives of The Aleph Institute, we must practice honesty and integrity in fulfilling our responsibilities and comply with all applicable laws and regulations.</p>',
      sec('Reporting responsibility', 'This Whistleblower Policy is intended to encourage and enable employees and others to raise serious concerns internally so that The Aleph Institute can address and correct inappropriate conduct and actions. It is the responsibility of all board members, officers, employees and volunteers to report concerns about violations of The Aleph Institute’s code of ethics or suspected violations of law or regulations that govern The Aleph Institute’s operations.'),
      sec('No retaliation', 'It is contrary to the values of The Aleph Institute for anyone to retaliate against any board member, officer, employee or volunteer who in good faith reports an ethics violation, or a suspected violation of law, such as a complaint of discrimination, or suspected fraud, or suspected violation of any regulation governing the operations of The Aleph Institute. An employee who retaliates against someone who has reported a violation in good faith is subject to discipline up to and including termination of employment.'),
      sec('Reporting procedure', 'The Aleph Institute has an open-door policy and suggests that employees share their questions, concerns, suggestions or complaints with their supervisor. If you are not comfortable speaking with your supervisor or you are not satisfied with your supervisor’s response, you are encouraged to speak with your branch director. Supervisors and managers are required to report complaints or concerns about suspected ethical and legal violations in writing to Aviva Lahmany, Chief of Staff of the organization, and who sits on the Compliance Committee. This individual has the responsibility to investigate all reported complaints. Employees with concerns or complaints may also submit their concerns in writing to Rabbi Aaron Lipskar, the Executive Director.'),
      sec('Role of the Compliance Committee', 'The Aleph Institute’s Compliance Committee is responsible for ensuring that all complaints about unethical or illegal conduct are investigated and resolved. The Chief of Staff will advise the Executive Director, and Compliance Committee when necessary, of all complaints and the resolution, and will report at least annually to the Chief Financial Officer on compliance activity relating to accounting or alleged financial improprieties.'),
      sec('Accounting and auditing matters', 'The Aleph Institute’s Chief of Staff shall immediately notify the Compliance Committee, Chief Executive Officer and Chief Financial Officer of any concerns or complaint regarding corporate accounting practices, internal controls or auditing and work with the appropriate officers until the matter is resolved.'),
      sec('Acting in good faith', 'Anyone filing a written complaint concerning a violation or suspected violation must be acting in good faith and have reasonable grounds for believing the information disclosed indicates a violation. Any allegations that prove not to be substantiated and which prove to have been made maliciously or knowingly to be false will be viewed as a serious disciplinary offense.'),
      sec('Confidentiality', 'Violations or suspected violations may be submitted on a confidential basis by the complainant. Reports of violations or suspected violations will be kept confidential to the extent possible, consistent with the need to conduct an adequate investigation.'),
      sec('Handling of reported violations', 'The Aleph Institute’s Chief of Staff will notify the person who submitted a complaint and acknowledge receipt of the reported violation or suspected violation. All reports will be promptly investigated and appropriate corrective action will be taken if warranted by the investigation.', 'Compliance Officer / Committee Member: Aviva Lahmany · Rabbi Aaron Lipskar'),
    ].join(''),
  },
  {
    id: 'conflict-of-interest',
    title: 'Conflict of interest',
    body: [
      '<p>The Aleph Institute seeks to address and avoid situations in which a conflict of interest may exist between the personal, professional or business interests of the members of the board or the directors of the Aleph Institute, and the interests of the organization itself. The purposes of this policy are to protect the integrity of the Aleph Institute’s decision-making process, to enable our constituencies to have confidence in our integrity, and to protect the integrity and reputations of volunteers, staff and board members. This includes avoiding potential and actual conflicts of interests, as well as perceptions of conflicts of interest.</p>',
      '<p>It is required that any interest in a transaction where a board member or director (including their business or other nonprofit affiliations), their family and/or significant other, employer, or close associates will receive benefit or gain, be disclosed to the board and/or other executive staff. After disclosure, the person with an identified conflict of interest will not be permitted to vote on the matter in question. This policy is meant to supplement good judgement in the matters above and we request directors and board members of the Aleph Institute to abide by both its spirit and its wording.</p>',
    ].join(''),
  },
  {
    id: 'records-retention',
    title: 'Records retention',
    body: '<p>In accord with IRS guidelines, the Aleph Institute maintains its records for the terms necessary and securely destroys its data at the term’s conclusion with a secure, third party service.</p>',
  },
  {
    id: 'equal-opportunity',
    title: 'Equal opportunity employer',
    body: '<p>The Aleph Institute provides equal employment opportunities (EEO) to all employees and applicants for employment without regard to race, color, religion, sex, national origin, age, disability or genetics. In addition to federal law requirements, The Aleph Institute complies with applicable state and local laws governing nondiscrimination in employment in every location in which the company has facilities. This policy applies to all terms and conditions of employment, including recruiting, hiring, placement, promotion, termination, layoff, recall, transfer, leaves of absence, compensation and training.</p>',
  },
  {
    id: 'sms-terms',
    title: 'SMS text messaging terms',
    body: [
      '<p>By providing your phone number on a donation or registration form with The Aleph Institute, you consent to receive occasional SMS (text) messages from us. These messages may include important updates, reminders, and appeals during major campaigns or events relevant to our mission.</p>',
      sec('Frequency', 'Messages will be sent occasionally, typically around major campaigns, and will not exceed 4 messages per month.'),
      sec('Opt-out', 'You may opt out of receiving SMS messages at any time by replying STOP to any message. After you send STOP, you will no longer receive SMS messages from us. If you want to join again, just provide your phone number again via a donation or registration form.'),
      sec('Message and data rates may apply', 'Depending on your mobile service plan, standard message and data rates may apply. Please consult with your wireless carrier for more information.'),
      sec('Privacy', 'Your phone number will be kept secure and will never be shared or sold.'),
    ].join(''),
  },
];
