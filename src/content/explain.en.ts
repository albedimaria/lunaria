import type { Explain } from './explain.it';

export const explainEn: Explain = {
  day: {
    title: 'Today, explained',
    sections: { body: 'In the body', feel: 'How she might feel', help: 'What helps', after: 'What comes next' },
    ovulation: (from, to) => `Ovulation is estimated in ${from} to ${to} days.`,
    period: (n, approximate) =>
      n === 0
        ? 'Her next period is expected today.'
        : n === 1
          ? 'Her next period is expected tomorrow.'
          : `Her next period is expected in ${approximate ? 'about ' : ''}${n} days.`,
    phase: (name) => `${name}: read the full guide`,
    signals: 'Today’s signs',
    moments: {
      primoGiorno: {
        title: 'First day of bleeding',
        lead: 'A new cycle begins.',
        body: [
          'Oestrogen and progesterone are low. Without their support the lining of the uterus breaks down and leaves with the blood.',
          'The uterus contracts to push it out, driven by substances called prostaglandins. These contractions cause the cramps.',
        ],
        feel: [
          'Pain is usually strongest about 24 hours after bleeding starts. Tiredness and headache can come with it.',
          'The tension of the past few days may start to lift.',
        ],
        help: ['A hot-water bottle wrapped in a cloth and an evening with no plans.', 'An over-the-counter painkiller such as ibuprofen, if she can take it.'],
        after: ['Bleeding is often heavier on the second day. Pain usually eases in two or three days.'],
      },
      secondoGiorno: {
        title: 'The heaviest bleeding',
        lead: 'On average the second day is the most intense.',
        body: [
          'The uterus keeps contracting and shedding its lining. Over the whole period the average loss is about two tablespoons of blood.',
          'FSH is slightly higher. With this signal the pituitary starts the growth of new follicles in the ovary.',
        ],
        feel: ['Cramps can reach her back and thighs. If pain broke her sleep, she may have little energy today.'],
        help: [
          'Heat, a short walk or a few yoga poses, whichever she prefers.',
          'Take care of the shopping and dinner. Check that there are pads or tampons and painkillers at home.',
        ],
        after: ['Bleeding and cramps usually ease over the next few days.'],
      },
      flussoCala: {
        title: 'Bleeding eases',
        lead: 'The hardest part is usually over.',
        body: [
          'Most of the lining of the uterus is gone and the contractions are easing.',
          'Several follicles are growing in the ovary, the small sacs that hold the eggs. Oestrogen is still low.',
        ],
        feel: [
          'Cramps generally stop by the third day. Her mood may be more relaxed than in the days before her period.',
          'Tiredness can last a little longer, especially after heavy bleeding.',
        ],
        help: ['Something light to do together, such as a walk.', 'Regular meals and a few extra hours of sleep.'],
        after: ['When bleeding ends, oestrogen starts to rise. Many women feel their energy come back.'],
      },
      ripresa: {
        title: 'Recovery',
        lead: 'Bleeding is over and the uterus is rebuilding.',
        body: [
          'The follicles make more and more oestrogen. The lining of the uterus, very thin after her period, thickens again.',
          'Progesterone stays low.',
        ],
        feel: ['Cramps and bloating are usually gone. Many women report more energy and a steady mood, with wide differences from person to person.'],
        help: ['Suggest the outing or activity you put off last week.', 'It is a good time to plan the coming weeks together.'],
        after: ['One follicle takes over from the others and gets ready to release the egg.'],
      },
      crescita: {
        title: 'Oestrogen on the rise',
        lead: 'One follicle is maturing more than the others.',
        body: [
          'The dominant follicle makes most of the oestrogen. FSH falls and the other follicles are reabsorbed.',
          'Mucus from the cervix increases and gradually becomes clearer and stretchier.',
        ],
        feel: ['Energy and good mood may be growing. For many women desire can grow too.'],
        help: ['An evening out, a dinner invitation, a little courtship.', 'If an important conversation is pending, these days can suit it.'],
        after: ['When oestrogen stays high for about two days, the pituitary responds with the LH surge that leads to ovulation.'],
      },
      vigilia: {
        title: 'Towards ovulation',
        lead: 'Oestrogen is close to its highest point of the cycle.',
        body: [
          'Oestrogen peaks about a day and a half before ovulation. Right after, LH rises, the hormone that releases the egg.',
          'Cervical mucus is plentiful and similar to egg white. These days are among the fertile ones.',
        ],
        feel: ['Many women feel more energetic and sure of themselves. In several studies desire is higher around this time.'],
        help: ['Give her an evening, with your phone out of reach.', 'Pay her a specific compliment and let her set the pace.'],
        after: ['The exact day of ovulation can shift even in women with regular cycles.'],
      },
      ovulazione: {
        title: 'Around ovulation',
        lead: 'The ovary releases the egg around these days.',
        body: [
          'The egg leaves about 10 to 12 hours after the LH peak and can be fertilised for 12 to 24 hours. Today’s date is an estimate.',
          'Oestrogen drops quickly and progesterone starts to rise.',
        ],
        feel: [
          'She may feel at her best and have more desire.',
          'Some women notice a dull ache or a sharp twinge on one side of the lower abdomen. It lasts from a few minutes to a day or two.',
        ],
        help: ['Time for the two of you, without a packed schedule.', 'If she feels the twinge, heat on the abdomen and an over-the-counter painkiller she can take.'],
        after: ['The empty follicle turns into the corpus luteum, which will make progesterone for about two weeks.'],
      },
      dopoOvulazione: {
        title: 'After ovulation',
        lead: 'The second half of the cycle begins.',
        body: [
          'The corpus luteum, formed from the follicle that released the egg, makes progesterone. Resting temperature rises by about half a degree Celsius.',
          'Cervical mucus gets thicker. Ovulation may have come late, so the fertile days may not be over.',
        ],
        feel: ['Energy is often still good. Desire tends to fall as progesterone goes up.'],
        help: ['A quiet plan, such as dinner at home or a film you choose together.', 'Attention and closeness, with no expectations.'],
        after: ['Progesterone keeps climbing and oestrogen rises a second time, less than the first.'],
      },
      luteale: {
        title: 'Progesterone on the rise',
        lead: 'The uterus prepares for a possible pregnancy.',
        body: [
          'Progesterone makes the lining of the uterus thick and rich in nutrients. Oestrogen is rising again too.',
          'Both hormones act on the breasts, which can become swollen and tender.',
        ],
        feel: ['These are often calm days. Some women feel a little slower or have more appetite.'],
        help: ['Cook something filling and suggest an evening in.', 'Regular exercise can reduce the symptoms that come before a period.'],
        after: ['Progesterone peaks 6 to 8 days after ovulation.'],
      },
      piccoLuteale: {
        title: 'Progesterone near its peak',
        lead: 'The second half of the cycle is in full swing.',
        body: [
          'The corpus luteum is at its most active and the lining of the uterus is ready to receive a fertilised egg.',
          'Without a pregnancy, the corpus luteum will start to shut down in a few days.',
        ],
        feel: ['She may need more quiet. In some women premenstrual symptoms start now, with breast tenderness, bloating or tiredness.'],
        help: ['About eight hours of sleep, less coffee and less salt.', 'Lighten the week and take over a task that weighs on her.'],
        after: ['Oestrogen and progesterone start to fall. The days before her period may bring some symptoms.'],
      },
      premestruale: {
        title: 'Hormones on the way down',
        lead: 'The corpus luteum is shutting down.',
        body: ['Without a pregnancy, oestrogen and progesterone fall together. Her body may respond with bloating, sore breasts or a headache.'],
        feel: [
          'Irritability, sadness or light sleep can appear. Many women notice no change in mood.',
          'If she is angry, ask her why and leave her cycle out of the discussion.',
        ],
        help: ['Small, frequent meals, less salt, less alcohol.', 'Listen to her before suggesting a solution.'],
        after: ['Hormones keep falling until bleeding starts. Cramps can begin a little earlier.'],
      },
      ultimiGiorni: {
        title: 'The last days before her period',
        lead: 'Oestrogen and progesterone are almost at their lowest.',
        body: ['The lining of the uterus loses its support and gets ready to break down. FSH starts to rise again ahead of the next cycle.'],
        feel: ['If she gets premenstrual symptoms, these can be the hardest days. Tiredness, bloating and broken sleep are common.'],
        help: [
          'Check the supplies: pads or tampons, painkillers, something she likes.',
          'If she usually has strong cramps, a doctor may advise taking the painkiller a day or two before bleeding starts.',
        ],
        after: ['Premenstrual symptoms usually pass within a few days of the start of bleeding.'],
      },
      attesa: {
        title: 'Her period is close',
        lead: 'Bleeding could start at any moment.',
        body: ['The fall in oestrogen and progesterone is almost complete, and the lining of the uterus is about to come away. The start can shift by a few days.'],
        feel: ['She may feel the first cramps or a heaviness in the lower abdomen. Bloating is often strongest on the first day of bleeding.'],
        help: ['Keep the hot-water bottle ready.', 'If you are going out, pack what she might need.'],
        after: ['The first day of bleeding starts a new cycle. Log it in Lunaria to update the forecast.'],
      },
      ritardo: {
        title: 'A few days late',
        lead: 'The cycle can vary from month to month.',
        body: [
          'A late period often comes from an ovulation that arrived later than expected. The second half of the cycle changes less than the first.',
          'Stress can shift the dates too.',
        ],
        feel: ['Premenstrual symptoms can last longer. The wait itself can cause worry, especially if a pregnancy is possible.'],
        help: ['Ask her how she is and let her choose whether to talk about it.', 'If a pregnancy is possible, most tests can be used from the first day of a missed period.'],
        after: ['Bleeding may still arrive over the next few days. When it starts, log it in Lunaria.'],
      },
      ritardoLungo: {
        title: 'More than a week late',
        lead: 'Lunaria’s estimate for this cycle is no longer reliable.',
        body: [
          'Ovulation may have come very late or not at all. Other causes include pregnancy, stress and a large change in weight.',
          'If her period started and you did not log it, you can add it from the calendar.',
        ],
        feel: ['She may be worried, or calm if late periods are usual for her.'],
        help: [
          'If a pregnancy is possible, it is time for a test. Stand by her, whatever the result.',
          'A doctor can help if her cycles become irregular or are often longer than 38 days.',
        ],
        after: ['After three months without a period she needs a check-up.'],
      },
      ormonale: {
        title: 'With hormonal contraception',
        lead: 'Hormones stay steadier through the month.',
        body: ['The pill, the ring and the patch usually stop ovulation. The phases of the natural cycle do not apply, so Lunaria does not estimate what happens day by day.'],
        feel: ['Mood and energy depend mostly on her days: sleep, work, stress. The moods you log in Lunaria help to spot any pattern.'],
        help: [
          'Ask her how she is without assuming that hormones are the reason.',
          'If she has noticed mood changes or headaches since starting the contraceptive, she can raise them with her doctor.',
        ],
        after: ['With many methods bleeding comes in the break week. With others it can be irregular or absent.'],
      },
      ormonaleFlusso: {
        title: 'The days of bleeding',
        lead: 'With hormonal contraception the bleed follows the break.',
        body: ['With the pill, the ring and the patch, bleeding comes on the hormone-free days. With other methods it can appear irregularly.'],
        feel: ['She may have cramps, although the pill eases period pain in some women. Headaches are among the most common side effects.'],
        help: ['Heat on the abdomen, rest and an over-the-counter painkiller she can take.', 'Take care of today’s chores.'],
        after: ['After the break she restarts the contraceptive. Pills missed at the start of a pack raise the chance of pregnancy considerably.'],
      },
      ormonaleRitardo: {
        title: 'The bleed has not come',
        lead: 'With hormonal contraception the bleed can be absent.',
        body: ['A missing bleed is common in the first months on the pill. With the implant and the injection it can last longer. Lunaria’s expected date is based only on the cycles you logged.'],
        feel: ['A missing bleed can worry her, even when she has used the contraceptive correctly.'],
        help: ['If she missed pills or had vomiting or diarrhoea, a pregnancy test settles the doubt.', 'A pharmacist or doctor can tell her how to continue.'],
        after: ['If it happens again and she was not expecting it, it is worth talking to a doctor.'],
      },
    },
  },

  hormones: {
    title: 'Hormones, day by day',
    typical: (length) => `Typical pattern in a ${length}-day cycle. Her own values may differ: the app does not measure them.`,
    scale: 'Each hormone has its own scale. The heights of two curves cannot be compared.',
    names: { fsh: 'FSH', estrogeni: 'Oestrogen', lh: 'LH', progesterone: 'Progesterone' },
    trend: { basso: 'low', sale: 'rising', massimo: 'at its peak', scende: 'falling', intermedio: 'medium' },
    today: (day) => `Today, day ${day}`,
    late: 'Today is past the last expected day of this cycle, so it is not on the curve.',
    hormonal: 'This is a natural cycle. With hormonal contraception her hormones follow a different pattern.',
    chart: (length) =>
      `Chart of a typical ${length}-day cycle. FSH is slightly higher at the start and peaks mid-cycle. Oestrogen peaks shortly before ovulation and partly rises again in the second half. LH has a single peak, right before ovulation. Progesterone rises after ovulation and falls before bleeding.`,
  },

  signals: {
    title: 'Signs, explained',
    intro: 'Causes, usual duration, remedies and reasons to see a doctor.',
    sections: { causes: 'What causes it', duration: 'How long it usually lasts', help: 'What helps', doctor: 'When to see a doctor' },
    others: 'The other signs',
    hormonal: 'With hormonal contraception, the causes and timing linked to the natural phases do not apply. The rest of this page is still useful.',
    texts: {
      dolori: {
        lead: 'Period cramps are very common and usually pass in a few days.',
        causes: [
          'During her period the uterus contracts to shed its lining. Prostaglandins drive the contractions. Some women make more of them, and their cramps hurt more.',
          'Sometimes the pain has another origin, such as endometriosis, adenomyosis, fibroids or a copper coil.',
          'A twinge on one side in mid-cycle can come from ovulation.',
        ],
        duration: [
          'Cramps start with bleeding or shortly before. They are strongest after about 24 hours and ease in two or three days.',
          'Ovulation pain lasts from a few minutes to a day or two.',
        ],
        help: [
          'Heat on the abdomen, a warm bath, a light massage on her belly or back.',
          'Gentle movement, such as walking or yoga.',
          'An over-the-counter painkiller, ibuprofen or paracetamol for example, if she can take it. If in doubt, a pharmacist can advise her.',
        ],
        doctor: [
          'If the pain gets worse over time, stops normal activities, or appears during sex or when she goes to the toilet.',
          'If bleeding becomes heavier or irregular, or there is bleeding between periods.',
          'The same day, if the pain is sudden and very strong, if painkillers do not help or if she has a fever.',
        ],
      },
      testa: {
        lead: 'Headaches can follow the cycle, especially in women who get migraines.',
        causes: [
          'Oestrogen drops quickly just before bleeding, and this can trigger an attack. More than half of migraines in women come before, during or after a period.',
          'Skipped meals, short sleep, stress, alcohol and too much caffeine also count.',
        ],
        duration: ['A migraine lasts from a few hours to a day or two. A common headache can last from half an hour to several days.'],
        help: [
          'A dark, quiet room, water, a cold cloth on her forehead.',
          'Paracetamol or ibuprofen at the first symptoms, if she can take them. Using them more than ten days a month can cause more headaches.',
          'A diary of the attacks. The days you log in Lunaria can help her complete it.',
        ],
        doctor: [
          'If attacks are frequent, last a long time or disrupt work and daily life.',
          'If she sees flashes or zigzag lines before an attack, or feels tingling. This is aura, and women who get it should tell a doctor before using the combined pill.',
          'Call the emergency services at once if the pain is sudden and extreme. Do the same if she has weakness, confusion, trouble speaking, loss of vision, or a high fever with a stiff neck.',
        ],
      },
      stanchezza: {
        lead: 'A drop in energy before and during bleeding is common.',
        causes: [
          'In the days before her period, tiredness is one of the most common premenstrual symptoms. During bleeding, pain and broken nights add to it.',
          'Very heavy bleeding can lead to a lack of iron over time. Short sleep, stress and other illnesses can cause the same symptom at any time of the month.',
        ],
        duration: ['Tiredness linked to the cycle appears in the last days before bleeding, sometimes one or two weeks before. It usually passes within a few days of its start.'],
        help: [
          'Regular sleep times, six to nine hours a night.',
          'Steady exercise and regular meals.',
          'Fewer commitments in those days. Take on a chore without waiting for her to ask.',
        ],
        doctor: [
          'If she has been tired for a few weeks with no clear reason, or if tiredness limits daily life.',
          'If she has heavy bleeding and is pale, short of breath or feels her heart racing. A blood test can show anaemia.',
          'If there is also weight loss or low mood, or if she snores and wakes up gasping.',
        ],
      },
      sonno: {
        lead: 'Sleep can become lighter before a period.',
        causes: [
          'Hormones change in the last part of the cycle and sleep can be less deep. Anxiety, cramps and breast tenderness can wake her.',
          'Caffeine, alcohol, noise and a room that is too warm play a part too.',
        ],
        duration: [
          'Sleep problems linked to the cycle usually appear in the week before bleeding and end shortly after it starts.',
          'If they last three months or more, doctors call it long-term insomnia.',
        ],
        help: [
          'The same wake-up time every day and a quiet hour before bed, without screens.',
          'No coffee, tea or alcohol in the six hours before bed.',
          'A cool, dark, quiet room. If you sleep together, adapt your hours too.',
        ],
        doctor: [
          'If new habits are not enough, if the problem has lasted for months or if she struggles to work and concentrate during the day.',
          'If strong sadness or anxiety comes with the broken sleep before her period. If she talks about hurting herself, stay with her and call the emergency services at once.',
        ],
      },
      gonfiore: {
        lead: 'A tight belly before and at the start of bleeding is common.',
        causes: [
          'The body can hold more fluid in these days. In a study of 62 women the feeling was strongest on the first day of bleeding and mildest in the week after the period.',
          'Outside these days the most frequent cause is gas in the gut, from food, constipation or an intolerance.',
        ],
        duration: ['It can start one or two weeks before bleeding. It usually passes within a few days of its start.'],
        help: [
          'Less salt, fewer fizzy drinks and less alcohol. Enough water.',
          'Small, frequent meals, eaten slowly.',
          'A walk after dinner and comfortable clothes. Avoid comments about her belly.',
        ],
        doctor: [
          'If bloating is frequent, about twelve days a month or more, or does not go away. The same applies if she feels full quickly, has pain in the lower abdomen or needs to pee more often. There are many possible causes and a check-up can tell them apart.',
          'If she loses weight without trying or notices blood in her stool.',
          'At once, if the pain is sudden and strong, if she vomits or if she cannot pee or empty her bowels.',
        ],
      },
      nausea: {
        lead: 'It can come with cramps in the first days of bleeding.',
        causes: [
          'The prostaglandins that make the womb contract also act on the stomach and bowel. That is why nausea, constipation or diarrhoea can arrive with cramps.',
          'Away from her period there are many causes: a virus, something she ate, a medicine, migraine, anxiety. Pregnancy too.',
        ],
        duration: [
          'When it comes from cramps it follows their timing: most likely on the first day, gone in two or three.',
        ],
        help: [
          'Fresh air, small sips of water, ginger or peppermint tea.',
          'Small, plain meals. Fried food and strong kitchen smells are best avoided.',
          'If she needs a painkiller, ask a pharmacist which one suits a sensitive stomach.',
        ],
        doctor: [
          'If it lasts more than a few days or keeps coming back.',
          'If her period is late: a pregnancy test settles the question.',
          'Right away, if she has severe tummy pain with a late period, vomits blood or cannot keep fluids down.',
        ],
      },
      schiena: {
        lead: 'Cramps can spread to the lower back and thighs.',
        causes: [
          'During bleeding, pain from the womb can be felt in the back as well.',
          'Endometriosis and fibroids can cause similar pain, sometimes far from her period.',
          'The reason can be simpler, such as strain, sitting for a long time or an uncomfortable mattress.',
        ],
        duration: [
          'Period-related pain follows the cramps and eases in two or three days.',
          'Ordinary back pain usually improves within a few weeks.',
        ],
        help: [
          'Heat on the sore area and a light massage, if she likes it.',
          'Gentle movement: walking helps more than staying in bed.',
          'Take care of the shopping and the heavy things these days.',
        ],
        doctor: [
          'If it does not improve in a few weeks, gets worse at night or comes with weight loss for no reason.',
          'If it returns every month and stops her normal activities.',
          'Right away, if her legs are weak or numb, she loses feeling around her genitals or struggles to control her bladder or bowel.',
        ],
      },
      seno: {
        lead: 'Before her period, breasts can become tense, heavy and sensitive.',
        causes: [
          'Hormone changes in the second half of the cycle cause it. The discomfort usually affects both sides and can reach the armpit.',
          'The same symptom can appear with the pill or in early pregnancy.',
        ],
        duration: [
          'It can start up to two weeks before bleeding and goes away when her period ends.',
        ],
        help: [
          'A bra that fits well, a soft one at night too if she prefers.',
          'An over-the-counter painkiller, if she can take it.',
          'A hug may hurt. Ask her what she prefers.',
        ],
        doctor: [
          'If she feels a lump, if the skin dimples or if a nipple changes shape or leaks fluid.',
          'If the pain is always in the same spot or does not follow her cycle.',
          'Right away, if the breast is swollen, hot and red and she has a fever.',
        ],
      },
      acne: {
        lead: 'Spots before a period are common after the teenage years too.',
        causes: [
          'Cycle hormones affect the oil in the skin. In a study of 400 women, 44% noticed their skin getting worse in the days before their period.',
          'Polycystic ovary syndrome can cause acne too, often with irregular cycles.',
          'Research has not shown that poor hygiene causes it.',
        ],
        duration: [
          'Cycle-related flare-ups usually start in the week before bleeding. Treatments take patience and are judged after about three months.',
        ],
        help: [
          'A gentle cleanser twice a day, without scrubbing.',
          'Benzoyl peroxide or salicylic acid, on a pharmacist’s advice.',
          'No comments on her skin, not even to suggest a remedy. If she brings it up, listen.',
        ],
        doctor: [
          'If the spots are deep, painful or leave scars.',
          'If over-the-counter products have not worked after three months.',
          'If her skin makes her unhappy or leads her to avoid people.',
        ],
      },
      voglie: {
        lead: 'In the days before her period, appetite can grow or change.',
        causes: [
          'Cravings are a known symptom of premenstrual syndrome. The exact cause is unclear.',
          'A review of 15 sets of data found that women eat about 168 more calories a day on average in the second half of the cycle. The authors warn that the studies measure in different ways.',
        ],
        duration: [
          'They usually appear in the week before bleeding and end soon after it starts.',
        ],
        help: [
          'Small, regular meals, with a snack if more than three hours go by.',
          'Have what she likes in the house, along with something filling.',
          'No jokes about how much or what she eats.',
        ],
        doctor: [
          'If she sometimes eats large amounts and feels unable to stop.',
          'If her relationship with food or her body makes her suffer, at any time of the month.',
        ],
      },
    },
  },

  revised: (date) => `Texts revised on ${date}. No doctor has reviewed them.`,
};
