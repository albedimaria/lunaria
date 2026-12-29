import { SOURCES, type Guide } from './guide.it';

export const guideEn: Guide = {
  title: 'The phases of the cycle',
  note: 'What they are, and what changes in her body and mood.',
  intro: [
    'The menstrual cycle prepares the body for a possible pregnancy. It runs from the first day of bleeding to the day before the next bleed. The typical length is 28 days, and anything from 24 to 38 is within the normal range.',
    'Ovulation splits it into two halves. In the first, the follicular phase, an egg matures. In the second, the luteal phase, the uterus gets ready to receive it.',
    'Lunaria separates five moments, because the first and last days are the ones she feels most. In medicine, the period belongs to the follicular phase and the premenstrual days belong to the luteal phase.',
  ],
  phasesTitle: 'The five phases',
  days: (from, to, length) => (from === to ? `Day ${from} of a ${length}-day cycle` : `Days ${from}-${to} of a ${length}-day cycle`),
  estimate: 'Estimated from the average length of her cycles.',
  readAll: (name) => `${name}: read the full guide`,
  allPhases: 'All phases',
  previous: 'Previous phase',
  next: 'Next phase',
  general: [
    {
      title: 'The hormones of the cycle',
      text: [
        'FSH: made by the pituitary, a gland at the base of the brain. It makes the follicles grow, the small sacs in the ovary that hold the eggs.',
        'LH: also made by the pituitary. Its surge releases the egg from the ovary.',
        'Oestrogen: made mostly by the follicles. It rebuilds the lining of the uterus and peaks shortly before ovulation.',
        'Progesterone: arrives after ovulation. It makes the lining of the uterus suitable for a pregnancy and raises body temperature slightly.',
      ],
    },
    {
      title: 'Why the days change',
      text: [
        'The length of the cycle depends mostly on the first half. In a study of over 600,000 cycles the follicular phase lasted 17 days on average, ranging from 10 to 30. The luteal phase lasted 12 days on average, ranging from 7 to 17.',
        'A late period is therefore often the result of a later ovulation. The dates in the app remain an estimate.',
      ],
    },
    {
      title: 'With hormonal contraception',
      text: [
        'The pill, the ring and the patch usually stop ovulation. Hormones stay steadier, and the bleed during the break is a reaction to pausing the medicine. The phases described here do not apply.',
      ],
    },
    {
      title: 'When to see a doctor',
      text: [
        'Cycles shorter than 24 days or longer than 38, or irregular after a regular stretch.',
        'No period for three months, or a late period with a possible pregnancy.',
        'Bleeding that lasts more than 8 days, needs a change every one or two hours, or has clots larger than 2.5 cm.',
        'Bleeding between periods or after sex.',
        'Pain that stops normal activities or that over-the-counter painkillers do not relieve. If it is severe and sudden, she needs a doctor the same day.',
      ],
    },
  ],
  sourcesTitle: 'Sources',
  sources: SOURCES,
  disclaimer: 'These pages give general information and do not replace a doctor’s advice. The estimated dates cannot be used to avoid a pregnancy.',
  phases: {
    mestruale: {
      name: 'Menstrual phase',
      short: 'Menstrual',
      lead: 'This is her period. The uterus sheds the lining it had prepared in the previous cycle.',
      sections: [
        {
          title: 'What it is',
          text: [
            'The first day of bleeding is day 1 of the cycle. Bleeding usually lasts 4 to 8 days and is heaviest around the second.',
            'The average loss is about 30 ml of blood, or two tablespoons. Tissue from the lining, called the endometrium, leaves with the blood.',
          ],
        },
        {
          title: 'Hormones',
          text: [
            'No pregnancy began in the previous cycle, so oestrogen and progesterone have dropped. Without their support the endometrium breaks down.',
            'At the same time FSH rises slightly and starts the growth of new follicles. As one cycle closes, the next has already begun.',
          ],
        },
        {
          title: 'In the body',
          text: [
            'The uterus is a muscle and contracts to push out the lining. This causes cramps in the lower abdomen, which can reach the back and thighs.',
            'Pain usually starts with the bleeding, or shortly before, and lasts up to three days. Headache, tiredness and an upset stomach can come with it.',
          ],
        },
        {
          title: 'Mood and energy',
          text: [
            'Premenstrual symptoms usually ease within a few days of the start of bleeding, so her mood can improve while her period is still on.',
            'Pain and broken sleep drain energy. Women with strong cramps often sleep worse in these days.',
          ],
        },
        {
          title: 'What eases the pain',
          text: [
            'Heat on the abdomen, with a hot-water bottle wrapped in a cloth or a warm bath.',
            'Gentle movement, such as walking, swimming or yoga.',
            'Over-the-counter painkillers, ibuprofen for example, if she can take them.',
          ],
        },
        {
          title: 'When to see a doctor',
          text: [
            'If pain keeps her from working or studying, if it gets worse month after month, or if bleeding is very heavy. Disabling pain can have a cause that needs treatment, such as endometriosis.',
          ],
        },
      ],
    },
    follicolare: {
      name: 'Follicular phase',
      short: 'Follicular',
      lead: 'It runs from the end of bleeding to ovulation. An egg matures in the ovary and the uterus rebuilds its lining.',
      sections: [
        {
          title: 'What it is',
          text: [
            'It is named after the follicles, the small sacs in the ovary that hold the eggs. In each cycle 3 to 30 of them start to grow. Usually a single one, the dominant follicle, reaches maturity and the others are reabsorbed.',
            'In medicine it starts on the first day of the period. Lunaria starts it at the end of bleeding, when the way she feels changes.',
            'It is the most variable phase: it can last a few days or several weeks, and it sets the length of the whole cycle.',
          ],
        },
        {
          title: 'Hormones',
          text: [
            'The growing follicles make more and more oestrogen. FSH falls and the other follicles stop growing.',
            'Progesterone stays low throughout. When oestrogen has been high for long enough, the pituitary responds with the LH surge that leads to ovulation.',
          ],
        },
        {
          title: 'In the body',
          text: [
            'Oestrogen rebuilds the endometrium, which thickens again. The cramps and bloating of her period go away.',
            'Mucus from the cervix increases, and towards the end of the phase it becomes clearer and stretchier.',
          ],
        },
        {
          title: 'Mood and energy',
          text: [
            'Once the pain and the premenstrual symptoms are over, many women report more energy and a steadier mood. Differences from person to person are wide.',
            'It is a good time for demanding plans and for conversations that were put off.',
          ],
        },
        {
          title: 'Desire',
          text: ['Low progesterone is linked to higher desire. For many women desire grows towards the end of this phase.'],
        },
      ],
    },
    ovulazione: {
      name: 'Ovulation',
      short: 'Ovulation',
      lead: 'The ovary releases the mature egg. It is a brief moment, and the fertile days fall around it.',
      sections: [
        {
          title: 'What it is',
          text: [
            'The dominant follicle breaks open and releases the egg, which enters the fallopian tube. The egg can be fertilised for 12 to 24 hours.',
            'It usually happens about two weeks before the next period. Lunaria marks two days before and two after the estimated date, because the exact day changes from one cycle to the next.',
          ],
        },
        {
          title: 'Hormones',
          text: [
            'Oestrogen reaches its highest point of the cycle and triggers a rapid rise in LH. The egg is released within a day or so of the start of that rise.',
            'Right after, oestrogen falls and progesterone starts to climb. The ovulation tests sold in pharmacies measure LH.',
          ],
        },
        {
          title: 'In the body',
          text: [
            'Cervical mucus is plentiful, clear and stretchy, similar to egg white.',
            'Some women feel a dull ache or a twinge on one side of the lower abdomen. It lasts from a few minutes to a day or two, and can switch sides from month to month.',
            'After ovulation, resting temperature rises by about half a degree Celsius and stays higher until the next period.',
          ],
        },
        {
          title: 'Fertility',
          text: [
            'Sperm survive 3 to 5 days in the female body. There are therefore about six fertile days: the five before ovulation and the day itself.',
            'The date can shift even in women with regular cycles. The app’s estimates are not enough to avoid a pregnancy.',
          ],
        },
        {
          title: 'Mood and desire',
          text: [
            'In several studies desire is higher in the middle of the cycle and falls as progesterone rises. This is an average trend: tiredness, stress and how well you two are getting on matter at least as much as hormones.',
            'Many women report more energy and more self-confidence in these days.',
          ],
        },
        {
          title: 'When to see a doctor',
          text: ['If mid-cycle pain is strong, keeps coming back or does not ease with a painkiller, or if she notices bleeding.'],
        },
      ],
    },
    luteale: {
      name: 'Luteal phase',
      short: 'Luteal',
      lead: 'It is the second half of the cycle, from ovulation to the next period. The body gets ready for a possible pregnancy.',
      sections: [
        {
          title: 'What it is',
          text: [
            'After releasing the egg, the follicle turns into the corpus luteum, a temporary yellow gland. The name of the phase comes from the Latin luteus, yellow.',
            'It lasts 12 to 14 days on average and is the most regular part of the cycle. Lunaria calls the first days luteal and treats the last six, the premenstrual ones, separately.',
          ],
        },
        {
          title: 'Hormones',
          text: [
            'The corpus luteum makes increasing amounts of progesterone, peaking 6 to 8 days after ovulation. Oestrogen stays high for much of the phase too.',
            'If the egg has been fertilised and implants, the embryo makes hCG, the hormone that pregnancy tests detect, which keeps the corpus luteum active. Otherwise the corpus luteum shuts down after about two weeks, hormones fall and her period arrives.',
          ],
        },
        {
          title: 'In the body',
          text: [
            'Progesterone makes the endometrium thick and rich in nutrients. Cervical mucus becomes dense and slows down sperm.',
            'Resting temperature stays about half a degree Celsius higher. Oestrogen and progesterone widen the milk ducts, so the breasts can become swollen and tender.',
            'Appetite can increase. One review of studies estimates about 170 extra calories a day on average, with results that differ from study to study.',
          ],
        },
        {
          title: 'Mood and energy',
          text: [
            'The first days are often calm. As the week goes on, some women feel more tired or need more quiet.',
            'Premenstrual symptoms can start one or two weeks before bleeding.',
          ],
        },
        {
          title: 'Desire',
          text: [
            'Desire tends to fall as progesterone rises. In a study of 375 women, progesterone was the hormone linked to this drop. Closeness and attention are still welcome.',
          ],
        },
      ],
    },
    premestruale: {
      name: 'Premenstrual phase',
      short: 'Premenstrual',
      lead: 'These are the last days of the luteal phase. Hormones fall, and the symptoms that come before a period can appear.',
      sections: [
        {
          title: 'What it is',
          text: [
            'Lunaria uses this name for the last six days before the expected period. If her period is late, the phase continues until the first day of bleeding.',
            'More than nine women in ten notice at least one sign in this stretch. For most of them it is mild.',
          ],
        },
        {
          title: 'Hormones',
          text: [
            'The corpus luteum stops working, and progesterone and oestrogen drop quickly. The fall prepares the shedding of the endometrium, that is, her period.',
            'Hormone levels are similar in women who feel well and in women who feel unwell. What differs is how sensitive each one is to these changes.',
          ],
        },
        {
          title: 'In the body',
          text: [
            'The most common signs are bloating, sore breasts, headache, tiredness, poor sleep, constipation or diarrhoea, and food cravings.',
            'Cramps can start a day or two before bleeding.',
          ],
        },
        {
          title: 'Mood',
          text: [
            'Irritability, sadness, anxiety or mood swings can appear. They ease within a few days of the start of bleeding.',
            'Many women notice no change in mood. A review of 47 studies found no clear evidence of a premenstrual dip that applies to everyone. If she is angry, ask her why and leave her cycle out of the conversation.',
          ],
        },
        {
          title: 'Premenstrual syndrome and PMDD',
          text: [
            'Doctors speak of premenstrual syndrome, or PMS, when symptoms return in the days before bleeding for at least three cycles in a row and weigh on daily life.',
            'Premenstrual dysphoric disorder, or PMDD, is a severe form and affects fewer than 5% of women of childbearing age. It brings anxiety, despair or anger strong enough to harm work and relationships. It is treated with medicine and therapy.',
          ],
        },
        {
          title: 'What helps',
          text: [
            'Regular exercise, about eight hours of sleep, and small, frequent meals.',
            'Less caffeine, alcohol and salt in the two weeks before her period.',
            'A symptom diary for two or three cycles, which a doctor can use too. The signs you log in Lunaria can help her complete it.',
          ],
        },
        {
          title: 'When to see a doctor',
          text: [
            'If symptoms make it hard for her to work, sleep or be around others. If she talks about hurting herself or not wanting to live, stay with her and call the emergency services at once.',
          ],
        },
      ],
    },
  },
};
