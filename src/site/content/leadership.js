// Leadership & Board, from aleph-institute.org/staff (checked Dec 1, 2026). Photos are saved in
// public/img/leadership/<slug>.jpg (scripts/fetch-leadership-photos.mjs). Personal staff emails
// that appeared inside some bios are left out on purpose.
export const GROUPS = [
  {
    id: 'board',
    label: 'Board of directors',
    people: [
      { slug: 'sholom-lipskar', name: 'Rabbi Sholom D. Lipskar <span class="obm">OBM</span>', plain: 'Rabbi Sholom D. Lipskar', title: 'Founder', bio: [
        'Rabbi Sholom Dovber Lipskar was a revered spiritual leader and community builder whose life’s work created a profound and enduring impact on Jewish life in Florida and beyond. His life was marked by a deep commitment to education, humanitarian work, and spiritual guidance.',
        'Rabbi Lipskar was ordained at the Central Lubavitch Yeshiva in Brooklyn in 1968. He pursued advanced studies at the Chabad Lubavitch Graduate School of Theology and Applied Rabbinics and at the Kollel Avreichim – Lubavitcher Rebbe’s Graduate School.',
        'In 1969, he was appointed a Shliach (Emissary) by the world leader of Chabad Lubavitch, Rabbi Menachem M. Schneerson. His assignment led him to the Landow Yeshiva Center in Miami Beach, where he founded the Yeshiva Gedolah Rabbinical College and served as Principal and Dean of elementary, secondary, and high school studies.',
        'A pivotal moment in his career came in 1981 when he founded The Shul in Bal Harbour, where he served as Head Rabbi for decades. In the same year, he established the Aleph Institute, a national Jewish educational and humanitarian organization dedicated to improving the quality of life for incarcerated individuals and members of the military and their families.',
        'Rabbi Lipskar also served as the official endorser of chaplains for the Department of Defense and the Educational Academy for the Elderly. In this capacity, he was responsible for the development of pilot programs that restructured the educational priorities of elderly citizens.',
        'His dedication to education extended to academia, where he was an Adjunct Professor of Religious Studies at Florida International University. In 2004, his vision for higher Jewish education materialized with the founding of the Chaim Yakov Shlomo College of Jewish Studies. The college offered Bachelor’s and Master’s degrees in Hebrew Letters and Rabbinical Ordination, attracting students from across the globe.',
      ] },
      { slug: 'joy-fishman', name: 'Joy Fishman', title: 'Secretary', bio: [
        'Joy Fishman co-founded the establishment of the first and only needle exchange program in Miami-Dade County and lobbied successfully to extend the program throughout the entire state of Florida.',
        'Due to her personal experience of caring for a loved one who was struggling with addiction and having a child who was incarcerated, she was motivated to become involved in drug policy reform. Joy was married to the creator of Naloxone, Jack Fishman, until his death in 2013. She is a member of the Miami Committee of Human Rights Watch, the international program calling attention to human rights violations throughout the world.',
        'Joy also serves on the board of the Drug Policy Alliance, where she is involved in efforts to advance the legality of marijuana and change laws to protect substance users through harm reduction policies.',
      ] },
      { slug: 'seth-heller', name: 'Seth Heller', title: 'Director', bio: [
        'Seth Heller began his career in real estate private equity, where he worked his way up to become a Managing Partner. During the financial crisis, Seth founded Pontis Advisors and Heller and Company – two boutique professional services firms engaged in forensic accounting and complex commercial business litigation support.',
        'Seth also founded FHCP, LLC, to provide financing for low-leverage real estate asset loans. Seth has completed hundreds of real estate-backed loans in the form of senior secured debt, junior or mezzanine debt, and preferred capital. He has developed, financed, acquired, and developed billions of dollars of real estate.',
        'Seth is involved in many communal for-profit and not-for-profit institutions. He currently sits on the board of various family offices and advises on capital deployment decisions. Seth is also a Board member of the Greater Miami Jewish Federation and is a volunteer teacher of entrepreneurship at local schools.',
      ] },
      { slug: 'dina-leeds', name: 'Dina Leeds', title: 'Director', bio: [
        'Dina Leeds is the former owner of a medical equipment company that was the number-one West Coast distributor of its product line, helping cancer patients suffering from treatment side effects. She currently serves as Vice President of Fred Leeds Properties.',
        'Dina is committed to numerous causes and serves on the boards of the UCLA Health Systems, the Los Angeles Ballet, and Pepperdine University. She is a former board member of both the national and Western Region boards of the American Friends of Magen David Adom.',
        'Dina also serves as Vice President of Israel Christian Nexus and is a founding co-chair of Circle of Majesty for Beit T’Shuva. Dina attended UCLA.',
      ] },
      { slug: 'abi-goldstein', name: 'Abi Goldstein', title: 'Treasurer', bio: [
        'Abi Goldstein has an MBA specialization in global business. For several years, he worked in his family business in the manufacturing sector as a business analyst in the industrial engineering department, analyzing data for process improvement and optimization.',
        'In 2017, Abi moved to Miami, dedicated a year to Aleph as head of business development, and then joined a real estate company, working as an underwriter. When Covid hit, he jumped into PPE, making government, hospital, and other sales in the Covid supply business, and then transitioned into real estate and other businesses and investments.',
        'Abi’s leadership on the board is informed by his work with Aleph’s programs, and he is proud to share his own story of more than 13 years of sobriety to encourage others in their journey.',
      ] },
    ],
  },
  {
    id: 'executive',
    label: 'Executive leadership',
    people: [
      { slug: 'aaron-lipskar', name: 'Rabbi Aaron Lipskar', title: 'Chief Executive Officer', bio: [
        'Rabbi Lipskar serves as Aleph’s Chief Executive Officer, operating out of our headquarters in South Florida. He oversees key aspects of the organization including board and program development, finance and administration, fundraising, communications, and government relations with the Pentagon, the Department of Justice, the Bureau of Prisons, and the Department of Corrections nationwide.',
        'In 1995, Rabbi Lipskar began serving as an Aleph volunteer, conducting national prison visits, and in 2000, he joined the organization as a full-time employee. A highlight of his Aleph experience was leading High Holiday services at GITMO for Jewish military personnel.',
        'After concluding formal Talmudic and rabbinic studies in the Central Lubavitch Yeshiva, Rabbi Lipskar studied in Israel and received rabbinical ordination from the Chief Rabbinate of Israel. He has taught in the United States, Israel, Canada, and South Africa.',
      ] },
    ],
  },
  {
    id: 'program',
    label: 'Program leadership',
    people: [
      { slug: 'lipa-boyarsky', name: 'Rabbi Lipa Boyarsky', title: 'Director of International Advocacy', bio: [
        'As the Director of International Advocacy, Rabbi Boyarsky handles cases of individuals who are incarcerated outside of the United States. Along with his dedicated team, he ensures that inmates have access to kosher food, tefillin, books, holiday packages, and much more.',
        'Rabbi Boyarsky also advocates for prisoners whenever they are in need of emotional, mental, or physical support, and when possible, arranges sessions of Torah study between prisoners and Aleph volunteers.',
      ] },
      { slug: 'zvi-boyarsky', name: 'Rabbi Zvi Boyarsky', title: 'Director of National Policy', bio: [
        'Rabbi Boyarsky serves as Aleph’s Director of National Policy, operating in our West Coast Offices and overseeing cases all around the country.',
        'In addition to a number of initiatives within Aleph, he has been instrumental in the formation of our 2016 and 2019 Alternative Sentencing Summits to advance criminal justice reform through collaboration with legal, academic, and field experts – convening several hundred key stakeholders from the judicial, prosecutorial, probation and pretrial, defense, and advocacy sectors. After Aleph was fortunate to play a pivotal role in advocating for the First Step Act, we received national recognition when Rabbi Boyarsky was invited to speak at the White House in 2019.',
        'Rabbi Boyarsky has led countless successful clemency and compassionate release efforts, and he has transformed Aleph’s advocacy approach to address hundreds of thousands of the individual needs of prisoners and their families. He’s deeply passionate about developing a more humane, successful, and dignified justice system in the United States, and his work has also been critical to the success of multiple life-saving initiatives, both domestically and abroad.',
        'With unwavering determination and compassion, he advocates for the rehabilitation of those in prison and their successful reentry into the community. He’s likewise fiercely dedicated to supporting, guiding, and serving their shattered families struggling through the incarceration as well.',
        'Rabbi Boyarsky received his rabbinical ordination at the Rabbinical College of America, Lubavitch: Tomchei Tmimim.',
      ] },
      { slug: 'shua-brook', name: 'Rabbi Shua Brook', title: 'Director of Family Services', bio: [
        'Rabbi Brook serves as Aleph’s Family Services Director and oversees our official New York office.',
        'Over the course of 13 years with Aleph, Rabbi Brook has transformed Aleph’s Family services department, reaching thousands of previously underserved families struggling with the incarceration of a loved one. He also pioneered Aleph’s children’s camp program, expanded therapy assistance, and increased urgent financial aid funds.',
        'Rabbi Brook graduated from Yeshiva Oholei Torah in Brooklyn and studied in Tomchei Tmimim Lubavitch in Israel, Canada, and France, before receiving rabbinical ordination from Chief Chabad Rabbis in Israel. He resides in Brooklyn, NY, with his wife Hindy and their nine children.',
      ] },
      { slug: 'yossi-bryski', name: 'Rabbi Yossi Bryski', title: 'Director of Alternative Sentencing', bio: [
        'Rabbi Bryski serves as Aleph’s Director of Alternative Sentencing, where he oversees a dedicated team that works in conjunction with defense counsel to craft, present, and implement alternative sentencing proposals for minor offenders.',
        'Under his direction, alternative plans are devised to restructure personal priorities and goals, maintain the integrity of essential family ties, and promote deterrence through fostering respect for our justice system.',
        'Rabbi Bryski ensures that debts are appropriately paid to society while simultaneously allowing precious families to remain together. Thanks to his tireless efforts, countless federal and state courts nationwide have accepted Aleph’s alternative sentencing proposals.',
        'Rabbi Bryski received his Rabbinic ordination from the Chief Rabbi of Italy in Venice. He moved to Arizona to serve as the Rabbi of Young Israel and currently resides in Scottsdale with his wife and children.',
      ] },
      { slug: 'yossi-cohen', name: 'Rabbi Yossi Cohen', title: 'Director of Religious Education', bio: [
        'As Aleph’s Director of Religious Education, Rabbi Cohen ensures that Jewish education is readily available to all those in the prison system and the military, as well as their families. As the Lubavitcher Rebbe taught, Rabbi Cohen’s work reflects the fact that if a person is incarcerated, the goal should not be punishment but rather, to give them a chance to reflect on their negative actions and subsequently work at self-improvement and towards a more honest, peaceful future.',
        'Rabbi Cohen joined the Aleph team in 2020, and shortly thereafter, in 2021, received his Bachelor’s of Hebrew Letters. He grew up in Montreal, Canada, and received rabbinical ordination from Rabbi Yitzchok Yehuda Yaroslavsky, head of the Chabad Beis Din of Israel.',
      ] },
      { slug: 'joyce-colker', name: 'Joyce Colker', title: 'Director of Reentry Services', bio: [
        'Raised in Los Angeles, Joyce has been involved in many Jewish organizations throughout the community. As the founder of the Aleph Reentry Department in the Fall of 2016, she drew upon her varied life experiences in navigating available resources and social services in one’s time of need.',
        'With a degree in Automated Manufacturing and a diverse career that included positions in Operations & Management, Joyce’s background in recruiting, hiring, and training individuals helped her establish the Aleph reentry model, which focuses on assisting clients in securing employment. She assists each of her clients with extra sensitivity and compassion, helping pave the way for their successful reentry.',
      ] },
      { slug: 'sanford-dresin', name: 'Rabbi Sanford L. Dresin, Col. (Ret.)', title: 'Director of Military Programs', bio: [
        'Rabbi Dresin serves as Aleph’s Director of Military Programs, where he leads and oversees a number of programs, including “Operation Enduring Traditions,” which Aleph established to service the unique needs of Jewish members of the United States Armed Forces stationed worldwide.',
        'Rabbi Dresin has been instrumental in building Aleph’s military program into the nation’s largest provider of religious and educational materials to Jewish military personnel and their families.',
        'Prior to Aleph, he served for over 26 years as an active duty army chaplain, retiring with the rank of colonel. Among his military awards and decorations are: the Legion of Merit with one oak leaf cluster; the Bronze Star with one oak leaf cluster; and, the Meritorious Service Medal with four oak leaf clusters.',
        'Rabbi Dresin was selected by the Army for a graduate program in clinical pastoral education and psychotherapy at Yale University and is a graduate of the National Defense University, Washington, DC. He holds four graduate degrees.',
      ] },
      { slug: 'mendy-katz', name: 'Rabbi Mendy Katz', title: 'Director of Prison Outreach', bio: [
        'Rabbi Katz serves as Aleph’s Director of Outreach Programs. He directs Aleph’s extensive supply infrastructure, ensuring that military and prison personnel have all the religious Jewish supplies and study material they need.',
        'By dedicating himself to helping Jewish inmates and their families, Rabbi Katz embodies the important commandment of loving a fellow Jew as oneself. He is instrumental in ensuring that kosher food is provided in states and institutions all around the country.',
        'Rabbi Katz grew up in Miami Beach, Florida and graduated from Yeshiva Oholei Torah, in New York, in 1992. Two years later, he was ordained by Rabbi Yekusiel Farkash, and started working for Aleph shortly thereafter.',
      ] },
      { slug: 'aviva-lahmany', name: 'Aviva Lahmany', title: 'Chief of Staff &amp; Director of Human Resources', bio: [
        'Aviva joined the Aleph team in 2017, and currently serves in the dual roles of Aleph’s Chief of Staff and Director of Human Resources. She focuses primarily on making Aleph and its staff a more competitive, efficient, and harmonious organization, while promoting a positive and successful working environment for each individual employee.',
        'Aviva has a Bachelor of Arts degree in Philosophy from Boston University. She lives in Arizona with her family.',
      ] },
      { slug: 'levi-landa', name: 'Rabbi Levi Landa', title: 'Director of Awareness &amp; Prevention Programs', bio: [
        'Rabbi Landa directs and oversees our Awareness and Prevention initiatives. Recently, he spearheaded the development and launch of Project 432 – a community based program that provides education, awareness, and tools to promote ethics and integrity, inspire greater fidelity to the law, and help people avoid entanglement in the criminal justice system and the devastating consequences of incarceration.',
        'Rabbi Landa studied at yeshivas in France, Israel, and Great Britain before attending the Rabbinical College of America, where he received his Rabbinic Ordination from the former Chief Rabbi of Israel, Rabbi Mordechai Eliyahu. He lives in Toronto, Canada with his wife and children.',
      ] },
      { slug: 'yosie-lipskar', noPhoto: true, name: 'Rabbi Yosie Lipskar', title: 'Chief Financial Officer', bio: [
        'Rabbi Lipskar is a founding member of the Aleph Institute. He has operated as Aleph’s CFO for more than 30 years.',
      ] },
      { slug: 'berel-paltiel', name: 'Rabbi Berel Paltiel', title: 'Director of Advocacy', bio: [
        'Rabbi Paltiel oversees Aleph’s advocacy department and helps coordinate national advocacy efforts with local, state, and federal agencies. Alongside his dedicated team, he advocates for the spiritual and humanitarian rights of incarcerated individuals in state and federal prisons all over the United States.',
        'Rabbi Paltiel also deals directly with designation, treaty transfers, and policy issues, and ensures that all advocacy cases, whether for religion, health, furloughs, or any other issue are handled with the utmost care and professionalism.',
        'Rabbi Paltiel received his rabbinic ordination at Chabad’s central Yeshivah in Crown Heights. He lives with his family in Lynwood, Washington.',
      ] },
      { slug: 'yossi-kass', name: 'Yossi Kass', title: 'Director of IT', bio: [] },
      { slug: 'yaffi-spodek', name: 'Yaffi Spodek', title: 'Director of Communications', bio: [
        'Yaffi joined Aleph in 2021 and serves as Director of Communications. She oversees Aleph’s communications strategy and calendar, leading her team to create compelling emails, publications, and marketing materials to showcase the impactful work being done across the organization. Yaffi also manages Aleph’s fundraising campaigns, PR efforts, and social media presence to ensure consistent branding and messaging for both internal and external stakeholders.',
        'Yaffi holds a Master’s degree in journalism from Columbia University and a Bachelor’s degree in communications from Yeshiva University. She lives in Florida with her husband and children.',
      ] },
    ],
  },
];

// Source photo for each person on aleph-institute.org (largest square crop available)
const U = 'https://aleph-institute.org/wp-content/uploads/';
export const PHOTO_SOURCES = {
  'sholom-lipskar': `${U}2023/02/Rabbi-Sholom-705x705.webp`,
  'joy-fishman': `${U}2023/03/Joy-Fishman-705x705.webp`,
  'seth-heller': `${U}2024/12/seth-heller-2024-resized-1014x1030.webp`,
  'dina-leeds': `${U}2023/04/dina_leeds-2-705x705.webp`,
  'abi-goldstein': `${U}2023/03/Abi-Goldstein-705x705.webp`,
  'aaron-lipskar': `${U}2023/02/Rabbi-Aaron-Lipskar-705x705.webp`,
  'lipa-boyarsky': `${U}2023/02/Rabbi-Lipa-Boyarsky-705x705.webp`,
  'zvi-boyarsky': `${U}2023/03/Rabbi-Zvi-Boyarsky2.png.jpg-705x705.webp`,
  'shua-brook': `${U}2023/02/Rabbi-Shua-Brook-705x705.webp`,
  'yossi-bryski': `${U}2025/09/rabbi-bryski-headshot-705x705.png`,
  'yossi-cohen': `${U}2023/02/Rabbi-Yossi-Cohen-705x705.webp`,
  'joyce-colker': `${U}2023/04/Joyce-Colker-705x705.webp`,
  'sanford-dresin': `${U}2023/02/Rabbi-Sanford-L.-Dresin-705x705.webp`,
  'mendy-katz': `${U}2023/02/Rabbi-Mendy-Katz-705x705.webp`,
  'aviva-lahmany': `${U}2023/02/Aviva-Lahmany-705x705.webp`,
  'levi-landa': `${U}2024/02/Profile-Picture-705x705.webp`,
  // 'yosie-lipskar': the site only has a generic avatar, so the page shows initials instead
  'berel-paltiel': `${U}2024/02/Rabbi-Berel-Paltiel-2-705x705.webp`,
  'yossi-kass': `${U}2025/02/ykass-headshot.webp`,
  'yaffi-spodek': `${U}2023/02/Yaffi-Spodek-705x705.webp`,
};
