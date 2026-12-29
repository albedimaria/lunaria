import type { Library } from './library.it';

export const libraryEn: Library = {
  title: 'Library',
  note: 'Periods, pain, fertility, sex, products and myths, explained with sources.',
  search: 'Search for a topic',
  clearSearch: 'Clear the search',
  results: (n) => (n === 1 ? 'One article found' : `${n} articles found`),
  noResults: 'No article contains these words. Try a single term.',
  saved: 'Saved',
  save: 'Save the article',
  unsave: 'Remove from saved',
  more: 'On the same topic',
  topics: {
    basi: { title: 'The basics', note: 'Start here.' },
    dolore: { title: 'Pain and conditions', note: 'Cramps, endometriosis, adenomyosis, fibroids, polycystic ovaries.' },
    premestruo: { title: 'Before her period', note: 'Premenstrual syndrome, dysphoric disorder, how to talk about it.' },
    fertilita: { title: 'Fertility and contraception', note: 'Fertile days, tests, methods, emergency contraception.' },
    sesso: { title: 'Sex and the cycle', note: 'Desire, periods, pain, infections.' },
    prodotti: { title: 'Discharge and products', note: 'What is normal, what to choose, what to avoid.' },
    benessere: { title: 'Sleep, food and exercise', note: 'What helps, and how strong the evidence is.' },
    miti: { title: 'Myth or fact', note: 'Sixteen common beliefs, checked.' },
    glossario: { title: 'Glossary', note: 'The words you find in the articles and at the doctor’s.' },
  },
  evidenceTitle: 'How strong the evidence is',
  evidenceNote: 'The level is our own assessment, based on the sources at the bottom of the page.',
  evidence: { buone: 'Good evidence', limitate: 'Limited evidence', assenti: 'No evidence' },
  verdict: { mito: 'Myth', fatto: 'Fact', inParte: 'Partly true' },
  articles: {
    mestruazione: {
      title: 'What a period is',
      lead: 'The lining of the womb comes away and leaves the body with some blood, about once a month.',
      sections: [
        {
          title: 'Why it happens',
          text: [
            'In the first part of the cycle, oestrogen makes the lining of the womb grow. This lining is called the endometrium. After ovulation, progesterone gets it ready to receive a fertilised egg.',
            'If no pregnancy begins, both hormones fall. The endometrium is no longer needed, so it comes away and the womb contracts to push it out.',
          ],
        },
        {
          title: 'When periods start and stop',
          text: [
            'The first period comes at around 12 on average and can appear between 8 and 15. The last one usually falls between 45 and 55, with the menopause.',
            'Periods stop during pregnancy.',
          ],
        },
        {
          title: 'How to count the cycle',
          text: [
            'Day 1 is the first day of bleeding. The cycle lasts until the day before the next bleed.',
            'The average is around 28 days. According to the NHS, a length between 21 and 35 is common. Other sources consider 24 to 38 normal.',
          ],
        },
      ],
    },
    durata: {
      title: 'How long it lasts and how much blood is lost',
      lead: 'Bleeding lasts from 2 to 7 days, usually about 5. The first two are the heaviest.',
      sections: [
        {
          title: 'The amount',
          text: [
            'Over a whole period the loss is between 20 and 90 millilitres of blood, or one to five tablespoons. It often feels like much more, because the blood is mixed with other fluids and tissue.',
          ],
        },
        {
          title: 'The colour',
          text: ['Blood is bright red when bleeding is heavy. It can be pink or brown at the start and at the end, when it flows more slowly.'],
        },
        {
          title: 'When it is too much',
          text: [
            'Bleeding is considered heavy if she has to change her pad or tampon every one or two hours, if it lasts more than 7 days, if she passes clots larger than 2.5 centimetres or if blood stains clothes and sheets.',
            'Over time heavy bleeding can lead to anaemia, with tiredness and shortness of breath. It is worth talking to a doctor, because treatments exist.',
          ],
        },
      ],
    },
    cambio: {
      title: 'Pads, tampons and cups: how often to change them',
      lead: 'Each product collects blood in a different way and has its own timing.',
      sections: [
        {
          title: 'Pads',
          text: ['A pad sticks to her underwear and absorbs blood outside the body. It is changed every few hours, more often on heavy days. Longer sizes exist for the night.'],
        },
        {
          title: 'Tampons',
          text: [
            'A tampon is a small cylinder of cotton or rayon that goes into the vagina and absorbs the blood there. It comes out by pulling the string.',
            'It is changed every 4 to 8 hours and must not stay in for more than 8 hours. The right choice is the lowest absorbency that suits her flow, to reduce the risk of toxic shock.',
            'There is no need to take it out to pee, because urine comes out of a different opening.',
          ],
        },
        {
          title: 'The menstrual cup',
          text: ['It is made of silicone or rubber, goes into the vagina and collects the blood. It is emptied and rinsed at least every 12 hours. When her period ends it is boiled and kept for the next one.'],
        },
        {
          title: 'Period pants',
          text: ['They have an absorbent layer sewn inside. Many can be worn for a whole day and then washed.'],
        },
        {
          title: 'What you can do',
          text: ['Ask her which product she uses, with brand and size, and keep some at your place. A bin with a lid in the bathroom solves a problem she may never have mentioned to you.'],
        },
      ],
    },
    'perche-male': {
      title: 'Why it hurts',
      lead: 'The womb contracts to shed its lining, and the contraction can be painful.',
      sections: [
        {
          title: 'What happens',
          text: [
            'The womb is a muscle. When it contracts strongly it presses on nearby blood vessels and gets less oxygen for a moment. This is where the pain comes from.',
            'Prostaglandins drive the contractions. Women who make more of them feel stronger cramps.',
          ],
        },
        {
          title: 'What it feels like',
          text: ['The pain can come in waves or stay constant. It starts in the lower tummy and can spread to the back and thighs. Sometimes nausea, a headache or diarrhoea come with it.'],
        },
        {
          title: 'How common it is',
          text: ['More than half of women have some pain during their period. According to the MSD Manual, cramps interfere with daily life for at least three in ten.'],
        },
        {
          title: 'What helps',
          text: ['A hot-water bottle, a warm bath, a massage, gentle movement and a painkiller that suits her. The article on period pain explains when she needs a doctor.'],
        },
      ],
    },
    normale: {
      title: 'What is normal and what is not',
      lead: 'The normal range is wide. Changes from her usual pattern matter most.',
      sections: [
        {
          title: 'Within the normal range',
          text: [
            'A cycle between 21 and 35 days, with a few days’ difference from month to month. Some sources go up to 38. Bleeding that lasts 2 to 7 days.',
            'Cramps that pass in two or three days and respond to heat or painkillers. Brown blood at the start or at the end.',
          ],
        },
        {
          title: 'Worth a check-up',
          text: [
            'Cycles shorter than 21 days or longer than 35, or three missed periods in a row.',
            'Bleeding that lasts more than 7 days or makes her change every one or two hours.',
            'Pain that keeps her from work, study or sleep, or that gets worse over the months.',
            'Bleeding between periods or after sex: it should be checked in every case.',
          ],
        },
        {
          title: 'Needs help at once',
          text: ['Strong tummy pain with a late period, especially with bleeding or fainting. It can be a pregnancy outside the womb.'],
        },
        {
          title: 'Why a period can be missed',
          text: ['Pregnancy, stress, weight changes, too much exercise, hormonal contraceptives, thyroid problems, polycystic ovaries and the approach of the menopause are the most common causes.'],
        },
      ],
    },
    pillola: {
      title: 'What changes with the pill',
      lead: 'The combined pill stops ovulation. The natural phases of the cycle are no longer there.',
      sections: [
        {
          title: 'The bleed during the break',
          text: [
            'With many pills she takes 21 tablets and then has a 7-day break, or switches to tablets without hormones. A bleed usually comes on those days.',
            'The drop in the hormones contained in the tablets causes it. It looks like a period and is often lighter and less painful.',
            'Some women shorten the break or skip it, in agreement with their doctor or pharmacist.',
          ],
        },
        {
          title: 'When it protects',
          text: [
            'If she starts within the first five days of her cycle, it protects straight away. If she starts later, it takes 7 days, and a condom is needed in the meantime.',
            'Vomiting within 3 hours of a tablet, diarrhoea for more than 24 hours and some medicines can make it less effective. The leaflet and the pharmacist say what to do.',
          ],
        },
        {
          title: 'What it does not do',
          text: ['It does not protect against sexually transmitted infections. It does not cause infertility: after stopping, fertility returns, usually within about a month.'],
        },
        {
          title: 'The mini pill',
          text: ['It contains progestogen only. With this pill bleeding can become irregular, get lighter or stop.'],
        },
        {
          title: 'In Lunaria',
          text: ['If she uses a hormonal contraceptive, turn on the option in Settings. The app stops estimating ovulation and phases.'],
        },
      ],
    },
    incinta: {
      title: 'When she can get pregnant',
      lead: 'Pregnancy is most likely in the days around ovulation. No day of the cycle rules it out completely.',
      sections: [
        {
          title: 'Why those days',
          text: [
            'The egg lives for 24 hours at most. Sperm can survive in the body for up to 7 days, so sex before ovulation can lead to a pregnancy.',
            'Ovulation usually falls 10 to 16 days before the next period.',
          ],
        },
        {
          title: 'Why it cannot be predicted with certainty',
          text: [
            'Ovulation shifts even in women with regular cycles. In a study of 221 women, the fertile days fell entirely between day 10 and day 17 in only 30% of them.',
            'The dates in Lunaria are estimates and cannot be used to avoid a pregnancy.',
          ],
        },
        {
          title: 'During her period',
          text: ['It is possible, although less likely. With a short cycle, ovulation can come a few days after bleeding ends, and sperm may still be there.'],
        },
        {
          title: 'If you are not trying for a baby',
          text: ['You need a contraceptive method on every day of the month. Contraception concerns you both: read up on it, ask, share the cost.'],
        },
      ],
    },
    'non-dire': {
      title: 'What to avoid saying',
      lead: 'Some phrases close the conversation. Others open it.',
      sections: [
        {
          title: '“Are you on your period?”, during an argument',
          text: ['It moves the attention from what she is saying to her body. Her reason for being angry is valid on any day of the month. Reply to what she said.'],
        },
        {
          title: '“All women get it”',
          text: ['Pain varies a lot from person to person. It is better to ask: “How bad is it today?”.'],
        },
        {
          title: '“It’s that time of the month”',
          text: ['Mood before a period varies a lot. In a review of 47 studies, only 14.9% linked negative mood to the premenstrual phase alone.'],
        },
        {
          title: '“The app says that…”',
          text: ['Forecasts are averages. Use them to organise yourself, and let her tell you how she is.'],
        },
        {
          title: 'What to say',
          text: [
            '“Would you like company, or would you rather have some quiet?” “Shall I take care of it tonight?” “What helped you last time?”',
            'In a study on premenstrual syndrome, couples who had talked about it together with a psychologist reported more understanding and a better relationship.',
          ],
        },
      ],
    },
    dismenorrea: {
      title: 'Period pain',
      lead: 'Doctors call it dysmenorrhoea. When it limits daily life it deserves a check-up.',
      sections: [
        {
          title: 'Two types',
          text: [
            'Primary dysmenorrhoea comes from the contractions of the womb and has no illness behind it. It usually appears in the first years of periods and tends to ease with age.',
            'Secondary dysmenorrhoea has a specific cause, such as endometriosis, adenomyosis or fibroids. It often starts later and gets worse over time.',
          ],
        },
        {
          title: 'Timing',
          text: ['Primary pain begins with bleeding or shortly before, is strongest after about 24 hours and passes in two or three days.'],
        },
        {
          title: 'What helps',
          text: [
            'Heat on the tummy reduces pain in several studies. Regular exercise, about three times a week, can reduce it a lot: a Cochrane review of 854 women points to this, with low-quality evidence.',
            'Anti-inflammatories such as ibuprofen act on prostaglandins and work better when taken as the pain starts. They do not suit everyone: she decides with her doctor or pharmacist.',
            'If that is not enough, the doctor can suggest another painkiller or a hormonal contraceptive.',
          ],
        },
        {
          title: 'When to see a doctor',
          text: [
            'If the pain gets worse, stops normal activities, or appears during sex or when she goes to the toilet, or if there is bleeding between periods.',
            'The same day, if it is very strong and painkillers do not work.',
          ],
        },
      ],
    },
    endometriosi: {
      title: 'Endometriosis',
      lead: 'Tissue similar to the lining of the womb grows in other parts of the body. It affects about one woman in ten.',
      sections: [
        {
          title: 'What it feels like',
          text: [
            'Very strong period pain, heavy bleeding, pain during or after sex, pain when she goes to the toilet during her period. Many women feel exhausted.',
            'Some have mild symptoms or none.',
          ],
        },
        {
          title: 'Why the diagnosis takes so long',
          text: ['According to the World Health Organization it takes 4 to 12 years on average. The pain is often considered normal, both by those who feel it and by those who hear about it.'],
        },
        {
          title: 'Treatment',
          text: [
            'There is no definitive cure. Painkillers, hormonal treatments and surgery can reduce the symptoms.',
            'Endometriosis can make it harder to get pregnant. Many women who have it still do.',
          ],
        },
        {
          title: 'What you can do',
          text: [
            'Believe her when she describes the pain. Offer to go with her to appointments and ask if she would like you to take notes.',
            'If she is happy with it, help her keep a symptom diary: it is useful to the doctor. The history in Lunaria can be a starting point.',
            'If sex hurts her, stop and talk about it. Intimacy takes many forms.',
            'The illness weighs on you too. Talk about it with her and with someone you trust.',
          ],
        },
      ],
    },
    adenomiosi: {
      title: 'Adenomyosis',
      lead: 'The lining of the womb grows into its muscle wall. It is more common after the age of 35.',
      sections: [
        {
          title: 'What it feels like',
          text: ['Painful, heavy periods, pain in the lower tummy on other days too, pain during sex. Some women have no symptoms.'],
        },
        {
          title: 'How it differs from endometriosis',
          text: ['In endometriosis the tissue grows outside the womb. In adenomyosis it stays within its wall.'],
        },
        {
          title: 'Treatment',
          text: [
            'Anti-inflammatories, the hormonal coil and other hormones reduce pain and bleeding. Removing the womb cures the condition and is considered only if other treatments are not enough.',
            'Adenomyosis can make it harder to start a pregnancy or carry it to term.',
          ],
        },
        {
          title: 'When to see a doctor',
          text: ['If bleeding is so heavy or painful that it affects her days, or if the pain returns outside her period.'],
        },
      ],
    },
    fibromi: {
      title: 'Fibroids',
      lead: 'They are benign growths in the wall of the womb or around it. Many women have them without knowing.',
      sections: [
        {
          title: 'What it feels like',
          text: ['Often nothing. When they cause symptoms, the most common are heavy bleeding, tummy or back pain, a frequent need to pee, constipation and discomfort during sex.'],
        },
        {
          title: 'Who gets them most often',
          text: ['They are more common in women of African and Asian origin and in those whose mother or sister has had them.'],
        },
        {
          title: 'Treatment',
          text: ['Without symptoms, monitoring them is usually enough. In other cases there are medicines that reduce bleeding or their size, and various procedures. The choice depends on where they are and on whether she wants a pregnancy.'],
        },
        {
          title: 'Fibroids and pregnancy',
          text: ['In most cases they do not prevent it.'],
        },
      ],
    },
    'ovaio-policistico': {
      title: 'Polycystic ovary syndrome',
      lead: 'It is a common hormonal disorder: it affects 10 to 13% of women of childbearing age, and many do not know they have it.',
      sections: [
        {
          title: 'How to recognise it',
          text: [
            'There are three main signs: irregular or absent periods, high levels of androgen hormones and a particular look of the ovaries on an ultrasound. Two are enough for the diagnosis.',
            'Androgens can cause acne and hair on the face or body. The name is misleading, because there may be no cysts. Some British sources now use a new name, PMOS.',
          ],
        },
        {
          title: 'What it involves',
          text: [
            'Ovulation can be rare, and this makes Lunaria’s forecasts unreliable. A pregnancy can take longer, and treatment often helps.',
            'In the long term the risks of diabetes, cardiovascular problems and cancer of the womb increase, so check-ups matter.',
          ],
        },
        {
          title: 'Treatment',
          text: ['There is no definitive cure. Exercise, diet, the pill, metformin and other medicines are chosen according to her symptoms and plans.'],
        },
        {
          title: 'What you can do',
          text: ['Avoid comments on weight, skin and hair. If she changes her habits, change them with her.'],
        },
      ],
    },
    'sindrome-premestruale': {
      title: 'Premenstrual syndrome',
      lead: 'It is a set of physical and emotional symptoms that returns in the days before bleeding.',
      sections: [
        {
          title: 'Timing',
          text: ['Symptoms appear in the days before her period, for several months in a row, and end within about four days of the start of bleeding. If they last all month there may be another cause.'],
        },
        {
          title: 'What she may feel',
          text: [
            'Irritability, anxiety, sadness, tiredness, broken sleep, bloating, sore breasts, headache, spots, a change in appetite. Each woman has her own, and they can change from month to month.',
            'More than nine women in ten notice at least one symptom. For most of them it stays manageable.',
          ],
        },
        {
          title: 'What helps',
          text: [
            'Regular exercise, about 8 hours of sleep, small and frequent meals, less alcohol, caffeine and salt. A painkiller for aches, if she can take it.',
            'A diary of at least two cycles helps the doctor recognise the syndrome.',
            'If that is not enough, the doctor can suggest cognitive behavioural therapy, the combined pill or some antidepressants.',
          ],
        },
        {
          title: 'What you can do',
          text: ['Make those days lighter: a meal ready, a commitment moved, less noise. When her period is over, ask her what was useful.'],
        },
      ],
    },
    'disturbo-disforico': {
      title: 'Premenstrual dysphoric disorder',
      lead: 'It is a much more severe form of premenstrual syndrome, recognised by medicine.',
      sections: [
        {
          title: 'The difference',
          text: [
            'Symptoms start one or two weeks before bleeding and improve within a few days of its start. They disrupt work, study and relationships.',
            'Emotional symptoms prevail: deep sadness, anxiety, anger, a sense of being overwhelmed. It affects up to 5% of women of childbearing age.',
          ],
        },
        {
          title: 'What causes it',
          text: ['The exact cause is unknown. The leading theory is a particular sensitivity to the normal hormonal changes of the cycle. Her character has nothing to do with it.'],
        },
        {
          title: 'Treatment',
          text: ['Talking therapy, antidepressants taken every day or only in part of the cycle, some contraceptive pills. Many women improve with the right treatment.'],
        },
        {
          title: 'If she talks about hurting herself',
          text: ['The disorder can bring thoughts of suicide. Take them seriously, stay with her and get emergency help at once. Call your local emergency number.'],
        },
      ],
    },
    parlarne: {
      title: 'How to talk about it',
      lead: 'One conversation on a quiet day is worth more than many kind gestures on the wrong day.',
      sections: [
        {
          title: 'When',
          text: ['Choose a calm moment, away from the difficult days and from an argument. Tell her why you want to understand and ask if she feels like talking about it.'],
        },
        {
          title: 'What to ask',
          text: [
            '“How can you tell when it is about to start?” “What weighs on you most in those days?” “Would you rather I ask how you are, or wait?”',
            'Her profile in Lunaria collects these questions. You can fill it in together.',
          ],
        },
        {
          title: 'How to listen',
          text: [
            'Let her finish. Avoid suggesting a remedy straight away: first ask whether she wants a solution or someone to listen.',
            'Say what you feel and what you need too. Neither of you should have to guess.',
          ],
        },
        {
          title: 'What the studies say',
          text: ['In a study of 83 women with serious premenstrual symptoms, 84% of those who had done the therapy as a couple said their partner understood better. Among those who had done it alone the figure was 39%.'],
        },
        {
          title: 'If she would rather not',
          text: ['Respect her choice. You can read, take care of things at home and be available when she wants to talk.'],
        },
      ],
    },
    'finestra-fertile': {
      title: 'The fertile window',
      lead: 'These are the days when sex can lead to a pregnancy: the ones before ovulation and the day of ovulation.',
      sections: [
        {
          title: 'How it is worked out',
          text: [
            'The egg can be fertilised for 12 to 24 hours. Sperm usually survive 3 to 5 days, sometimes up to 7. This is why the window opens before ovulation.',
            'The chances are highest in the three days before ovulation and on the day itself.',
          ],
        },
        {
          title: 'When ovulation comes',
          text: [
            'In a study of over 612,000 cycles, ovulation came around day 17 on average and only 13% of cycles lasted 28 days.',
            'Counting 14 days from the start of bleeding is therefore often misleading.',
          ],
        },
        {
          title: 'The signs',
          text: ['Before ovulation, discharge becomes more plentiful, clear and stretchy. Some women feel a twinge on one side. None of these signs shows the exact day.'],
        },
        {
          title: 'If you are trying for a baby',
          text: ['Sex every two or three days throughout the month gives good chances with no need for calculations. Most couples succeed within a year. After that time a check-up is useful for you both.'],
        },
      ],
    },
    gravidanza: {
      title: 'Chance of pregnancy and tests',
      lead: 'If her period is late and you have had sex, a test settles the doubt.',
      sections: [
        {
          title: 'When to take the test',
          text: [
            'From the first day of a missed period. If she does not know when to expect it, at least 21 days after the last unprotected sex.',
            'A positive result is almost always correct. A negative one is less certain if the test was done early: it is repeated after a few days.',
          ],
        },
        {
          title: 'When there is a chance',
          text: ['After sex without contraception, with a split condom or with missed pills. This applies at any point in the cycle.'],
        },
        {
          title: 'A late period without a pregnancy',
          text: ['Stress, illness, travel, weight changes and a lot of sport can shift the cycle. After three missed periods she needs a doctor, even with a negative test.'],
        },
        {
          title: 'What you can do',
          text: ['Avoid pressure and jokes. Offer to buy the test and to be there when she takes it, if she wants. Whatever the result, the first question is about her.'],
        },
        {
          title: 'When she needs help at once',
          text: ['Strong tummy pain, especially on one side, with bleeding, fainting or pain in the shoulder. Call the emergency services.'],
        },
      ],
    },
    metodi: {
      title: 'Contraceptive methods',
      lead: 'Perfect use and typical use give different results. Methods that do not rely on memory are the most reliable.',
      sections: [
        {
          title: 'What the numbers mean',
          text: ['An effectiveness of 91% means that in a year about 9 women in 100 who use the method get pregnant. The lower percentages describe typical use, with missed doses and mistakes.'],
        },
        {
          title: 'Fitted once, for years',
          text: ['The implant, the hormonal coil and the copper coil are over 99% effective even in typical use. They last from 3 to 10 years depending on the type and can be removed earlier.'],
        },
        {
          title: 'They need attention',
          text: ['The injection reaches 94% in typical use. The pill, the mini pill, the patch and the ring reach 91%. Used perfectly, they are all over 99% effective.'],
        },
        {
          title: 'Used at the time',
          text: ['The male condom is 82% effective in typical use and 98% when used correctly. The female condom is 79% and 95% effective.'],
        },
        {
          title: 'Natural methods and withdrawal',
          text: ['Methods based on tracking fertility stop at around 76% in typical use. Lunaria’s estimates are not a contraceptive. Withdrawal is not considered a reliable method.'],
        },
        {
          title: 'Infections',
          text: ['Only condoms also protect against sexually transmitted infections. They can be used together with another method.'],
        },
        {
          title: 'The choice',
          text: ['The method almost always acts on her body, so she decides. You can read up on it, go with her and share the costs.'],
        },
      ],
    },
    effetti: {
      title: 'How contraceptives change her period',
      lead: 'Many methods change the bleeding. Knowing what to expect saves worry.',
      sections: [
        {
          title: 'Pill, patch and ring',
          text: ['Bleeding becomes regular, usually lighter and less painful. In the first months light bleeding can appear on other days.'],
        },
        {
          title: 'Mini pill',
          text: ['Bleeding can become lighter, more frequent or irregular, or stop. Spots and sore breasts can appear at the start and usually pass within a few months.'],
        },
        {
          title: 'Hormonal coil',
          text: ['Bleeding becomes lighter, shorter and less painful, and in some women it disappears. For this reason it is also used to treat heavy periods.'],
        },
        {
          title: 'Implant and injection',
          text: [
            'With the implant bleeding is unpredictable. About one woman in five no longer has periods, and one in four has frequent or prolonged bleeding.',
            'With the injection bleeding gets lighter or stops. After stopping, fertility can take up to a year to return.',
          ],
        },
        {
          title: 'Copper coil',
          text: ['It contains no hormones and the natural cycle continues. Bleeding can be heavier and more painful, especially in the first months.'],
        },
        {
          title: 'When to see a doctor',
          text: ['If the bleeding bothers her, lasts a long time or appears after sex. Changing method is often possible.'],
        },
      ],
    },
    emergenza: {
      title: 'Emergency contraception',
      lead: 'It is for use after unprotected sex or a mistake. The sooner it is used, the better it works.',
      sections: [
        {
          title: 'The three options',
          text: [
            'The levonorgestrel pill is taken within 72 hours, the ulipristal acetate pill within 120.',
            'The copper coil, fitted by a doctor within 5 days, is the most effective method.',
          ],
        },
        {
          title: 'Where to get it',
          text: ['The rules change from country to country. A pharmacist can say which pill is suitable and whether it needs a prescription.'],
        },
        {
          title: 'Afterwards',
          text: ['Her period can come a few days early or late. If she vomits soon after taking the pill, she should ask the pharmacist. If her period is late, she needs a test.'],
        },
        {
          title: 'Missed pills',
          text: ['What to do depends on the type of pill, how many she has missed and the week. The leaflet or the pharmacist gives the right answer for hers.'],
        },
        {
          title: 'What you can do',
          text: ['Time matters: go to the pharmacy with her, share the cost and stay close by in the hours that follow.'],
        },
      ],
    },
    desiderio: {
      title: 'Desire during the cycle',
      lead: 'On average desire rises towards ovulation and falls in the second half of the cycle. Every woman is different.',
      sections: [
        {
          title: 'What the studies say',
          text: [
            'Studies that measured hormones day by day find a positive link with oestrogen and a negative one with progesterone. The results do not all agree.',
            'These effects are small and are averages. They do not say what she wants tonight.',
          ],
        },
        {
          title: 'What else matters',
          text: ['Tiredness, stress, pain, how the relationship is going and trust all carry weight in any phase.'],
        },
        {
          title: 'On days when it is lower',
          text: ['A hug can stay a hug. If she knows that affection does not have to lead to anything else, she will seek it more freely.'],
        },
        {
          title: 'With hormonal contraceptives',
          text: ['Desire can increase, decrease or stay the same. If it changes after starting a method and this bothers her, she can talk to her doctor.'],
        },
        {
          title: 'The rule that always applies',
          text: ['Lunaria’s thermometer suggests a tone. Consent comes from her, in any phase. Ask her.'],
        },
      ],
    },
    'durante-la-mestruazione': {
      title: 'Intimacy during her period',
      lead: 'From a health point of view it is possible. What matters is that you are both comfortable.',
      sections: [
        {
          title: 'If she feels like it',
          text: ['Some women want it in those days, others prefer to avoid it. Ask once, simply, and accept the answer without insisting.'],
        },
        {
          title: 'Protection is needed',
          text: [
            'A pregnancy is possible in these days too.',
            'Some sexually transmitted infections pass more easily during bleeding. A condom protects against both.',
          ],
        },
        {
          title: 'Practical advice',
          text: [
            'A dark towel and a shower nearby solve almost everything.',
            'A tampon must come out first: it can be pushed up and become hard to reach.',
            'If she is in pain, choose closeness and leave the rest for another day.',
          ],
        },
      ],
    },
    'rapporti-dolorosi': {
      title: 'When sex hurts',
      lead: 'Pain during sex is a symptom. It has specific causes and in most cases it can be treated.',
      sections: [
        {
          title: 'The most common causes',
          text: [
            'Dryness, from low arousal, breastfeeding, the menopause or some contraceptives. Infections, such as thrush. Irritation from soaps or condoms.',
            'A deeper pain can come from endometriosis, adenomyosis or fibroids.',
            'In vaginismus the muscles tighten by themselves when something comes near. She cannot control it, and it does not mean that she does not want you.',
          ],
        },
        {
          title: 'What helps',
          text: [
            'More time, more attention to foreplay and a water-based lubricant. Oil-based ones can damage latex condoms.',
            'There are effective treatments for vaginismus, with relaxation exercises and the support of a specialist. A partner can take part, if she wants.',
          ],
        },
        {
          title: 'What you can do',
          text: ['Stop as soon as she feels pain, without showing disappointment. Carrying on through gritted teeth makes the problem worse. Suggest other ways of being close.'],
        },
        {
          title: 'When to see a doctor',
          text: ['If the pain keeps coming back, if there is unusual discharge or bleeding after sex, or if dryness has lasted for weeks.'],
        },
      ],
    },
    infezioni: {
      title: 'Common infections',
      lead: 'Thrush, vaginosis and cystitis are common and can be treated. None of the three is a sign of poor hygiene or cheating.',
      sections: [
        {
          title: 'Thrush',
          text: ['It is a fungus. It causes itching, burning and thick white discharge, without a strong smell. With treatment it passes in one or two weeks. A partner needs treatment only if he has symptoms.'],
        },
        {
          title: 'Bacterial vaginosis',
          text: ['It comes from an imbalance in the normal bacteria. Discharge is grey and watery, with a fishy smell. Half of women notice no symptoms. It needs antibiotics prescribed by a doctor.'],
        },
        {
          title: 'Cystitis',
          text: [
            'It is an infection of the bladder: burning when she pees and a need to go to the toilet often. Peeing soon after sex helps to prevent it.',
            'Fever, back pain, blood in the urine or a pregnancy call for a doctor the same day.',
          ],
        },
        {
          title: 'Sexually transmitted infections',
          text: ['Many cause no symptoms. A check-up for you both, before you stop using condoms, is a form of respect.'],
        },
        {
          title: 'What to avoid',
          text: ['Douches and perfumed washes upset the natural balance. For the outside, water or a mild soap is enough.'],
        },
      ],
    },
    perdite: {
      title: 'Discharge',
      lead: 'It is a fluid that keeps the vagina clean and protected. Having it is normal.',
      sections: [
        {
          title: 'How it changes through the cycle',
          text: [
            'It is usually clear or white, without an unpleasant smell. Near ovulation it becomes more plentiful, slippery and stretchy.',
            'It also increases in pregnancy, with arousal and with some contraceptives.',
          ],
        },
        {
          title: 'When it points to a problem',
          text: ['A change in colour, smell or texture, or itching, burning and pain. A doctor should see green, yellow or frothy discharge, and any with blood outside her period.'],
        },
        {
          title: 'Hygiene',
          text: ['The vagina cleans itself. Internal washing and perfumes increase the risk of infections.'],
        },
        {
          title: 'What you can do',
          text: ['No faces and no jokes. A mark on her underwear is part of a body that works.'],
        },
      ],
    },
    scegliere: {
      title: 'Choosing a product',
      lead: 'The best product is the one she is comfortable with. It can change with the day and the flow.',
      sections: [
        {
          title: 'Pads',
          text: ['Simple to use and suitable for the night. They do not work in water.'],
        },
        {
          title: 'Tampons',
          text: ['Handy for sport and swimming. Sizes indicate absorbency, from lowest to highest. The limit is 8 hours, at night too.'],
        },
        {
          title: 'Menstrual cup',
          text: ['It costs more at first and lasts for years. It takes a little practice and a bathroom where she can rinse it. Women with a coil should ask their doctor first, because the cup can move it.'],
        },
        {
          title: 'Period pants',
          text: ['Washable and comfortable for light days, for the night or as extra protection.'],
        },
        {
          title: 'If you are the one buying them',
          text: ['Ask her for a photo of the packet. If in doubt, get a medium size with wings and one for the night.'],
        },
        {
          title: 'If something gets stained',
          text: ['Help her without making a fuss. Sheets can be washed.'],
        },
      ],
    },
    'shock-tossico': {
      title: 'Toxic shock syndrome',
      lead: 'It is rare and serious. Toxins from some bacteria cause it, and tampons left in too long increase the risk.',
      sections: [
        {
          title: 'The signs',
          text: ['Sudden high fever, vomiting or diarrhoea, dizziness, fainting, a rash that looks like sunburn.'],
        },
        {
          title: 'What to do',
          text: ['Take out the tampon or cup at once and go to A&E. Tell the staff that she was using it.'],
        },
        {
          title: 'How to reduce the risk',
          text: [
            'Wash hands, choose the lowest suitable absorbency, change the tampon every 4 to 8 hours and use only one at a time.',
            'Alternate with pads on light days. The cup is emptied within 12 hours.',
          ],
        },
        {
          title: 'If the tampon seems lost',
          text: ['It cannot go far, because the neck of the womb closes the top of the vagina. If she cannot take it out herself, a doctor can do it in a few minutes.'],
        },
      ],
    },
    sonno: {
      title: 'Sleep',
      lead: 'In the week before bleeding, sleep can be lighter. Some habits help all month.',
      sections: [
        {
          title: 'What to try',
          text: ['Regular hours, a cool, dark room, no screens in the last hour. Coffee and alcohol well away from the evening.'],
        },
        {
          title: 'What you can do',
          text: ['If you sleep together, follow her hours in those days. Bring an extra blanket and let her choose the temperature.'],
        },
        {
          title: 'When to see a doctor',
          text: ['If she has slept badly for months or if tiredness makes her days difficult.'],
        },
      ],
      evidence: [
        { claim: 'Regular hours and good habits improve insomnia', level: 'buone', text: 'They are the first step the NHS recommends, at any time of the month.' },
        { claim: 'Sleep is worse before a period', level: 'limitate', text: 'Many women report it in the week before bleeding, especially with premenstrual syndrome.' },
        { claim: 'Sleeping about 8 hours eases premenstrual symptoms', level: 'limitate', text: 'Health services recommend it. The sources we consulted do not measure the effect.' },
      ],
    },
    alimentazione: {
      title: 'Food',
      lead: 'No food cures period symptoms. Regular meals and enough iron are the most useful points.',
      sections: [
        {
          title: 'What to try',
          text: [
            'Small meals every two or three hours in the days before bleeding. Less salt, alcohol and caffeine if she notices that they bother her.',
            'Pulses, meat, fish and leafy vegetables for iron. Vitamin C helps the body absorb it, while tea and coffee with the meal reduce absorption.',
          ],
        },
        {
          title: 'Supplements',
          text: ['Iron tablets are taken only after a blood test and on a doctor’s advice. Vitamins too can cause side effects or interact with medicines.'],
        },
        {
          title: 'What you can do',
          text: ['Cook, or order something she likes. Leave out calories, diets and judgements.'],
        },
      ],
      evidence: [
        { claim: 'Heavy bleeding can cause a lack of iron', level: 'buone', text: 'It is a recognised cause of anaemia. A blood test shows it.' },
        { claim: 'Women eat more before a period', level: 'limitate', text: 'About 168 more calories a day on average, according to a review of 15 sets of data. The studies measure in different ways.' },
        { claim: 'Calcium reduces premenstrual symptoms', level: 'limitate', text: 'Some studies find a benefit. It is best to ask a doctor before taking a supplement.' },
        { claim: 'Magnesium, vitamin B6 and omega-3 work', level: 'limitate', text: 'The results are mixed.' },
        { claim: 'Vitamin E and evening primrose oil soothe sore breasts', level: 'limitate', text: 'According to the NHS there is little evidence in favour.' },
      ],
    },
    movimento: {
      title: 'Exercise',
      lead: 'Exercise during a period is safe and can ease pain. She decides how much.',
      sections: [
        {
          title: 'What to try',
          text: ['A walk, swimming, cycling, yoga or stretching. On hard days ten minutes are enough, or nothing at all.'],
        },
        {
          title: 'What you can do',
          text: ['Suggest a walk together and accept a no. Avoid presenting it as a cure: “It would do you good” sounds like a reproach.'],
        },
        {
          title: 'When it is too much',
          text: ['Very intense training, with little food, can make periods stop. In that case she needs a doctor.'],
        },
      ],
      evidence: [
        { claim: 'Regular exercise reduces cramps', level: 'limitate', text: 'A Cochrane review of 12 studies finds a large effect with 45 to 60 minutes, three times a week. The quality of the evidence is low.' },
        { claim: 'Exercise helps mood before a period', level: 'limitate', text: 'Health services recommend it for premenstrual syndrome. The sources we consulted do not measure the effect.' },
        { claim: 'Sport during a period is harmful', level: 'assenti', text: 'The NHS recommends gentle exercise on the very days when cramps occur.' },
      ],
    },
    'mito-o-fatto': {
      title: 'Myth or fact',
      lead: 'Some beliefs about periods have lasted for generations. Here is what the studies say.',
      sections: [],
      myths: [
        { claim: 'Women who live together synchronise their cycles', verdict: 'mito', text: 'One study followed 186 students in dormitories for over a year and found no synchrony. Cycles of different lengths sometimes coincide by chance.' },
        { claim: 'Ovulation happens on day fourteen', verdict: 'mito', text: 'Across over 612,000 cycles the average was around day 17, with wide differences from woman to woman.' },
        { claim: 'She cannot get pregnant during her period', verdict: 'mito', text: 'It is less likely, and it remains possible: sperm live for up to 7 days.' },
        { claim: 'A tampon can get lost in the body', verdict: 'mito', text: 'The neck of the womb closes the way. It can move up and become awkward to remove.' },
        { claim: 'She cannot pee with a tampon in', verdict: 'mito', text: 'Urine comes out of the urethra, a different opening. Moving the string aside is enough.' },
        { claim: 'Using a tampon takes away virginity', verdict: 'mito', text: 'The hymen is a stretchy membrane that usually already has an opening. Virginity is a cultural idea and no examination can measure it.' },
        { claim: 'A period means losing a huge amount of blood', verdict: 'mito', text: 'From 20 to 90 millilitres in all, or one to five tablespoons.' },
        { claim: 'The moon controls the cycle', verdict: 'mito', text: 'Studies of hundreds of women find no link with the phases of the moon. A few small studies report temporary coincidences in some women.' },
        { claim: 'She has to rest in those days', verdict: 'mito', text: 'Gentle exercise is safe and can reduce cramps. If she prefers the sofa, the sofa is fine.' },
        { claim: 'Very strong pain is normal', verdict: 'mito', text: 'Mild cramps are common. Pain that brings her days to a halt deserves a check-up, also to rule out endometriosis.' },
        { claim: 'The pill makes women infertile', verdict: 'mito', text: 'The World Health Organization rules this out for all modern contraceptives. After the injection, fertility can take up to a year to return.' },
        { claim: 'All women are in a bad mood before their period', verdict: 'inParte', text: 'Many notice changes. In a review of 47 studies only 14.9% linked negative mood to the premenstrual days alone.' },
        { claim: 'Stress can delay a period', verdict: 'fatto', text: 'It is one of the recognised causes of irregular or missed periods, along with weight changes.' },
        { claim: 'Period blood can be brown', verdict: 'fatto', text: 'It happens when the flow is slow, usually at the start and at the end.' },
        { claim: 'Heat eases cramps', verdict: 'fatto', text: 'Several reviews of studies point in this direction. A hot-water bottle is a simple, low-risk help.' },
        { claim: 'A menstrual cup can stay in for up to 12 hours', verdict: 'fatto', text: 'This is the stated limit. Then it is emptied and rinsed. For a tampon the limit is 8 hours.' },
      ],
    },
    glossario: {
      title: 'Glossary',
      lead: 'The words used most in the articles, in alphabetical order.',
      sections: [],
      terms: [
        { term: 'Amenorrhoea', text: 'Absence of periods.' },
        { term: 'Anaemia', text: 'Too few red blood cells or too little haemoglobin in the blood. It causes tiredness and paleness, and can come from heavy bleeding.' },
        { term: 'Cervix', text: 'The neck of the womb, the lower part that opens into the vagina.' },
        { term: 'Coil', text: 'A small device placed in the womb, made of copper or releasing a hormone, that prevents pregnancy for years.' },
        { term: 'Corpus luteum', text: 'What remains of the follicle after ovulation. It makes progesterone for about two weeks.' },
        { term: 'Dysmenorrhoea', text: 'The medical name for period pain.' },
        { term: 'Endometrium', text: 'The inner lining of the womb. It grows during the cycle and leaves the body with the period.' },
        { term: 'Follicle', text: 'The small sac in the ovary where an egg matures.' },
        { term: 'Follicular phase', text: 'The first part of the cycle, from bleeding to ovulation. Its length varies.' },
        { term: 'FSH', text: 'Hormone that stimulates the follicles to grow.' },
        { term: 'LH', text: 'Hormone that rises suddenly and sets off ovulation within a day or two. It is the one ovulation tests look for.' },
        { term: 'Luteal phase', text: 'The second part of the cycle, from ovulation to the next bleed. It lasts 12 days on average.' },
        { term: 'Menarche', text: 'The first period.' },
        { term: 'Menopause', text: 'It is considered reached after 12 months without periods.' },
        { term: 'Menorrhagia', text: 'Very heavy or prolonged bleeding.' },
        { term: 'Oestrogen', text: 'Hormone that makes the endometrium grow. It peaks shortly before ovulation.' },
        { term: 'Ovulation', text: 'The moment when the ovary releases an egg.' },
        { term: 'Perimenopause', text: 'The years before the menopause, often with irregular cycles.' },
        { term: 'Progesterone', text: 'Hormone of the second half of the cycle. It prepares the womb for a pregnancy and falls before bleeding.' },
        { term: 'Prostaglandins', text: 'Substances that make the womb contract. In large amounts they make cramps more painful.' },
        { term: 'Spotting', text: 'Light bleeding outside a period. If it keeps happening, she should tell a doctor.' },
        { term: 'Vulva', text: 'The outer part of the genitals. The vagina is the inner canal.' },
        { term: 'Withdrawal bleed', text: 'The blood that comes during the break from the pill, caused by the drop in hormones.' },
      ],
    },
  },
};
