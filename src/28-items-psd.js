/* ==========================================================================
   PROBLEM-SOLVING AND DATA ANALYSIS — Framework Table 16, ≈15% of the Math
   section, 5–7 questions. The widest domain in the taxonomy: seven skills.

   Skills: RRP ratios and rates · PCT percentages · ODV one-variable data
           · TDV two-variable data · PRB probability · INS inference
           · ESC evaluating statistical claims

   This domain carries more interpretation items than any other, and those
   cannot be machine-checked. Each is flagged `interp` so the verifier keeps
   it on the human-review list every run.
   ========================================================================== */

ITEMS.push(

/* ── RRP — ratios, rates, proportional relationships, and units ──────── */

{ id:'M-PSD-RRP-001', sec:'M', dom:'PSD', skill:'RRP', band:1, fmt:'MC',
  concepts:['C-PROPORTION'],
  trapAns:1,
  stem:'A printer produces pages at a constant rate of 18 pages per minute. At this rate, how many pages does the printer produce in 25 minutes?',
  choices:['450','360','43','225'], ans:0, val:450,
  verify:'18*25',
  viz:{ kind:'xy', line:{ m:18, b:0 }, marks:[[25,450]], win:[0,30,0,560],
        xlabel:'minutes', ylabel:'pages',
        caption:'A constant rate is a straight line through the origin' },
  why:'At a constant rate, pages equal rate times time: $18 \\times 25 = 450$ pages.',
  trap:'Choosing 360 uses 20 minutes rather than 25, a slip that comes from rounding the time before multiplying.' },

{ id:'M-PSD-RRP-002', sec:'M', dom:'PSD', skill:'RRP', band:2, fmt:'MC',
  concepts:['C-UNITRATE'],
  trapAns:1,
  stem:'A cyclist travels at a constant speed of 12 meters per second. What is this speed, in kilometers per hour?',
  choices:['43.2','0.72','720','3.33'], ans:0, val:43.2,
  verify:'12*3600/1000',
  steps:[
    { math:'12 m/s × 3600 s/h', note:'Seconds cancel, leaving meters per hour', hi:'3600 s/h' },
    { math:'43,200 m/h', note:'That is the same speed in different units' },
    { math:'43,200 ÷ 1000', note:'Meters cancel, leaving kilometers', hi:'÷ 1000' },
    { math:'43.2 km/h', note:'Both factors equalled one, so only the units changed', hi:'43.2' }
  ],
  why:'Multiply by 3,600 seconds per hour and divide by 1,000 meters per kilometer: $12 \\times 3600 \\div 1000 = 43.2$ kilometers per hour.',
  trap:'Choosing 0.72 converts seconds to minutes rather than to hours.' },

{ id:'M-PSD-RRP-003', sec:'M', dom:'PSD', skill:'RRP', band:3, fmt:'SPR',
  concepts:['C-PROPORTION'],
  trapAns:'6.5',
  stem:'The mass of a metal rod is proportional to its length. A rod 14 centimeters long has a mass of 91 grams. What is the mass, in grams, of a rod 22 centimeters long?',
  ans:'143',
  verify:'22*(91/14)',
  viz:{ kind:'xy', line:{ m:6.5, b:0 }, marks:[[14,91],[22,143]], win:[0,26,0,170],
        xlabel:'length (cm)', ylabel:'mass (g)',
        caption:'One constant of proportionality, 6.5 grams per centimeter' },
  why:'The constant of proportionality is $91 \\div 14 = 6.5$ grams per centimeter. A 22-centimeter rod therefore has mass $22 \\times 6.5 = 143$ grams.',
  trap:'Answering 6.5 reports the constant itself rather than using it. The constant is a step, not the destination.' },

/* ── PCT — percentages ───────────────────────────────────────────────── */

{ id:'M-PSD-PCT-001', sec:'M', dom:'PSD', skill:'PCT', band:2, fmt:'MC',
  concepts:['C-PERCENTCHANGE'],
  trapAns:1,
  stem:'A jacket originally priced at $80 is discounted by 35 percent. What is the sale price, in dollars?',
  choices:['52','28','45','108'], ans:0, val:52,
  verify:'grow(80,-35)',
  viz:{ kind:'bars', totalLabel:'$80 original',
        parts:[{ label:'paid (65%)', value:52 },{ label:'discount (35%)', value:28 }],
        caption:'A 35% discount means paying the other 65%' },
  why:'A 35 percent discount leaves 65 percent of the price: $80 \\times 0.65 = 52$ dollars.',
  trap:'Choosing 28 reports the discount amount rather than what is actually paid.' },

{ id:'M-PSD-PCT-002', sec:'M', dom:'PSD', skill:'PCT', band:3, fmt:'MC',
  concepts:['C-PERCENTCHANGE'],
  trapAns:1,
  stem:'A town\'s population increases by 20 percent in one year and then decreases by 20 percent the following year. The population at the end is what percent of the original population?',
  choices:['96%','100%','104%','98%'], ans:0, val:96,
  verify:'100*1.2*0.8',
  viz:{ kind:'grid', rows:['start','after +20%','after −20%'], cols:['multiplier','population'],
        cells:[['—','100'],['× 1.2','120'],['× 0.8','96']],
        caption:'The 20% decrease is taken from 120, not from 100' },
  why:'The two changes multiply: $1.2 \\times 0.8 = 0.96$, so the population ends at 96 percent of where it started.',
  trap:'Choosing 100% assumes the two changes cancel. The decrease is computed from the larger, post-increase population, so it removes more than the increase added.' },

{ id:'M-PSD-PCT-003', sec:'M', dom:'PSD', skill:'PCT', band:3, fmt:'SPR',
  concepts:['C-PERCENTCHANGE'],
  trapAns:'58.65',
  stem:'After a 15 percent increase, the price of a tool is $69. What was the price, in dollars, before the increase?',
  ans:'60',
  verify:'69/1.15',
  steps:[
    { math:'1.15 × original = 69', note:'A 15% increase multiplies by 1.15' },
    { math:'original = 69 ÷ 1.15', note:'Undo a multiplication with a division', hi:'÷ 1.15' },
    { math:'original = 60', note:'Check: 60 × 1.15 = 69', hi:'60' }
  ],
  why:'An increase of 15 percent multiplies by 1.15, so reversing it divides: $69 \\div 1.15 = 60$ dollars.',
  trap:'Answering 58.65 subtracts 15 percent of 69. That takes the percentage from the wrong number — the increase was 15 percent of the original, not of the final price.' },

/* ── ODV — one-variable data ─────────────────────────────────────────── */

{ id:'M-PSD-ODV-001', sec:'M', dom:'PSD', skill:'ODV', band:2, fmt:'MC',
  concepts:['C-CENTERSPREAD'],
  trapAns:2,
  stem:'A data set consists of the values 4, 7, 7, 9, 12, 15, 15, and 15. What is the median of the data set?',
  choices:['10.5','11','15','9'], ans:0, val:10.5,
  verify:'median([4,7,7,9,12,15,15,15])',
  viz:{ kind:'table', head:['position','1','2','3','4','5','6','7','8'],
        rows:[['value','4','7','7','9','12','15','15','15']],
        caption:'With eight values the median is the average of the fourth and fifth' },
  why:'There are eight values, so the median is the mean of the fourth and fifth: $(9 + 12) \\div 2 = 10.5$.',
  trap:'Choosing 15 reports the mode, the most frequent value, rather than the middle one.' },

{ id:'M-PSD-ODV-002', sec:'M', dom:'PSD', skill:'ODV', band:3, fmt:'MC', interp:true,
  concepts:['C-CENTERSPREAD'],
  trapAns:1,
  stem:'A single unusually large value is added to a data set. Which measure of center is most affected by this addition?',
  choices:['The mean','The median','The mode','The interquartile range'], ans:0,
  viz:{ kind:'grid', rows:['mean','median'], cols:['uses','effect of an outlier'],
        cells:[['every value\'s size','moves toward it'],['position only','barely moves']],
        caption:'Only the mean depends on how extreme a value is' },
  why:'The mean is the balance point and uses the size of every value, so an extreme value pulls it. The median depends only on position, so it barely moves.',
  trap:'Choosing the interquartile range confuses spread with center. The question asks about center.' },

{ id:'M-PSD-ODV-003', sec:'M', dom:'PSD', skill:'ODV', band:3, fmt:'SPR',
  concepts:['C-CENTERSPREAD'],
  trapAns:'33.5',
  stem:'The mean of six values is 23. A seventh value of 44 is then added to the data set. What is the mean of the seven values?',
  ans:'26',
  verify:'(23*6+44)/7',
  steps:[
    { math:'total = 23 × 6 = 138', note:'A mean times a count recovers the total', hi:'138' },
    { math:'new total = 138 + 44 = 182', note:'Add the seventh value' },
    { math:'new mean = 182 ÷ 7 = 26', note:'Divide by the new count, seven', hi:'26' }
  ],
  why:'The six values total $23 \\times 6 = 138$. Adding 44 gives 182, and dividing by seven gives a mean of 26.',
  trap:'Answering 33.5 averages 23 and 44 as though they carried equal weight. The 23 represents six values, not one.' },

/* ── TDV — two-variable data ─────────────────────────────────────────── */

{ id:'M-PSD-TDV-001', sec:'M', dom:'PSD', skill:'TDV', band:2, fmt:'MC', interp:true,
  concepts:['C-LINEFIT'],
  trapAns:1,
  stem:'For a scatterplot relating x and y, the line of best fit has the equation $y = 2.4x + 15$. Which of the following is the best interpretation of 2.4 in this context?',
  choices:[
    'The predicted increase in y for each increase of 1 in x',
    'The predicted value of y when x is 0',
    'The number of data points in the scatterplot',
    'The predicted value of x when y is 0'],
  ans:0,
  viz:{ kind:'xy', scatter:[[1,18],[2,20],[3,22],[4,25],[5,26],[6,30]], line:{ m:2.4, b:15 },
        win:[0,8,0,36],
        caption:'Each step of 1 to the right raises the predicted value by 2.4' },
  why:'In a fitted line the coefficient of x is the slope, which is the predicted change in y for a one-unit increase in x.',
  trap:'Choosing the value of y at x = 0 describes 15, the intercept, not 2.4.' },

{ id:'M-PSD-TDV-002', sec:'M', dom:'PSD', skill:'TDV', band:2, fmt:'MC',
  concepts:['C-LINEFIT'],
  trapAns:1,
  stem:'A model predicts the height h, in centimeters, of a seedling after d days as $h = 1.8d + 4$. What height does the model predict after 15 days?',
  choices:['31','27','22.5','4'], ans:0, val:31,
  verify:'1.8*15+4',
  viz:{ kind:'xy', line:{ m:1.8, b:4 }, marks:[[15,31]], win:[0,20,0,40],
        xlabel:'days', ylabel:'height (cm)',
        caption:'The seedling starts at 4 cm and gains 1.8 cm per day' },
  why:'Substituting $d = 15$ gives $1.8(15) + 4 = 27 + 4 = 31$ centimeters.',
  trap:'Choosing 27 forgets the starting height of 4 centimeters, using only the growth.' },

{ id:'M-PSD-TDV-003', sec:'M', dom:'PSD', skill:'TDV', band:3, fmt:'MC',
  concepts:['C-LINEFIT'],
  trapAns:1,
  stem:'A line of best fit is given by $y = 3x + 2$. For a data point with an x-value of 6, the actual y-value is 25. What is the residual for this data point?',
  choices:['5','−5','20','25'], ans:0, val:5,
  verify:'25-(3*6+2)',
  viz:{ kind:'xy', scatter:[[1,6],[2,7],[3,12],[4,13],[5,17]], line:{ m:3, b:2 },
        marks:[[6,25,'actual']], win:[0,8,0,30],
        caption:'The line predicts 20 at x = 6; the point sits 5 above it' },
  why:'The prediction at $x = 6$ is $3(6) + 2 = 20$. The residual is actual minus predicted: $25 - 20 = 5$.',
  trap:'Choosing −5 subtracts in the wrong order. A point above the line has a positive residual.' },

/* ── PRB — probability and conditional probability ───────────────────── */

{ id:'M-PSD-PRB-001', sec:'M', dom:'PSD', skill:'PRB', band:2, fmt:'MC',
  concepts:['C-PARTWHOLE','C-CONDPROB'],
  trapAns:1,
  stem:'Of 100 students, 50 were in Group A and 50 in Group B. In Group A, 36 passed; in Group B, 27 passed. If a student is selected at random from Group A, what is the probability that the student passed?',
  choices:['0.72','0.36','0.63','0.57'], ans:0, val:0.72,
  verify:'36/50',
  viz:{ kind:'table', head:['','Passed','Failed','Total'],
        rows:[['Group A','36','14','50'],['Group B','27','23','50'],['Total','63','37','100']],
        highlightRow:0,
        caption:'Selecting from Group A makes 50 the whole, not 100' },
  why:'The selection is restricted to Group A, so the whole is 50 students and the part is the 36 who passed: $36 \\div 50 = 0.72$.',
  trap:'Choosing 0.36 divides by the grand total of 100. The question already limited the pool to Group A.' },

{ id:'M-PSD-PRB-002', sec:'M', dom:'PSD', skill:'PRB', band:3, fmt:'MC',
  concepts:['C-CONDPROB'],
  trapAns:1,
  stem:'Of 100 students, 36 of the 50 in Group A passed and 27 of the 50 in Group B passed. Given that a randomly selected student passed, what is the probability that the student was in Group B?',
  choices:['3/7','27/50','23/37','9/20'], ans:0,
  verify:'27/(36+27)', verifyKey:'3/7',
  viz:{ kind:'table', head:['','Passed','Failed','Total'],
        rows:[['Group A','36','14','50'],['Group B','27','23','50'],['Total','63','37','100']],
        highlightCol:1,
        caption:'Given that the student passed, only the Passed column counts — 63 in all' },
  why:'The condition restricts to students who passed, a group of $36 + 27 = 63$. Of those, 27 were in Group B, so the probability is $\\frac{27}{63} = \\frac{3}{7}$.',
  trap:'Choosing $\\frac{27}{50}$ answers the reversed question — the probability of passing given Group B. Reversing a condition changes the denominator.' },

{ id:'M-PSD-PRB-003', sec:'M', dom:'PSD', skill:'PRB', band:2, fmt:'SPR',
  concepts:['C-PARTWHOLE'],
  trapAns:'0.4',
  stem:'A bag contains 5 red marbles, 8 blue marbles, and 7 green marbles. If one marble is selected at random, what is the probability that it is not blue?',
  ans:'0.6', alt:['3/5'],
  verify:'(5+7)/(5+8+7)',
  viz:{ kind:'bars', totalLabel:'20 marbles',
        parts:[{ label:'not blue', value:12 },{ label:'blue', value:8 }],
        caption:'12 of the 20 marbles are not blue' },
  why:'There are 20 marbles in all, and $5 + 7 = 12$ are not blue, so the probability is $\\frac{12}{20} = 0.6$.',
  trap:'Answering 0.4 gives the probability that the marble IS blue. The question asks for the complement.' },

/* ── INS — inference from sample statistics ──────────────────────────── */

{ id:'M-PSD-INS-001', sec:'M', dom:'PSD', skill:'INS', band:2, fmt:'MC', interp:true,
  concepts:['C-MARGINERROR'],
  trapAns:1,
  stem:'A survey of 400 randomly selected residents of a city found that 62 percent support a proposed measure, with an associated margin of error of 4 percent. Which conclusion is best supported by these results?',
  choices:[
    'The true percentage of supporters in the city is likely between 58 percent and 66 percent',
    'Exactly 62 percent of all residents of the city support the measure',
    'The true percentage of supporters in the city is exactly 58 percent',
    'Every resident surveyed supports the measure'],
  ans:0,
  viz:{ kind:'numberline', range:[58,66],
        caption:'62% plus or minus 4% is the interval from 58% to 66%' },
  why:'A sample gives an estimate, and the margin of error turns that estimate into a plausible interval: 62 percent plus or minus 4 percent.',
  trap:'Choosing the exact-value conclusion treats the sample figure as the population figure. The interval is the finding, not the single number.' },

{ id:'M-PSD-INS-002', sec:'M', dom:'PSD', skill:'INS', band:3, fmt:'MC', interp:true,
  concepts:['C-MARGINERROR'],
  trapAns:3,
  stem:'A researcher wants to reduce the margin of error associated with a survey estimate. Which change is most likely to accomplish this?',
  choices:[
    'Increasing the number of people surveyed',
    'Decreasing the number of people surveyed',
    'Surveying only people already known to agree',
    'Reporting the result at a higher confidence level'],
  ans:0,
  viz:{ kind:'grid', rows:['larger sample','higher confidence'], cols:['effect on margin'],
        cells:[['narrower'],['wider']],
        caption:'Sample size narrows the interval; demanding more certainty widens it' },
  why:'A larger sample pins the estimate down more tightly, which narrows the margin of error.',
  trap:'Choosing a higher confidence level moves the margin the wrong way. Demanding more certainty requires a wider interval, not a narrower one.' },

{ id:'M-PSD-INS-003', sec:'M', dom:'PSD', skill:'INS', band:2, fmt:'MC', interp:true,
  concepts:['C-SAMPLING'],
  trapAns:1,
  stem:'A random sample of members of one city gym was surveyed about weekly exercise habits. To which group can the results of the survey be generalized?',
  choices:[
    'Members of that gym',
    'All residents of the city',
    'All gym members nationwide',
    'All adults who exercise'],
  ans:0,
  viz:{ kind:'grid', rows:['sampled from','conclusion covers'], cols:['that gym','the city'],
        cells:[['yes','no'],['yes','no']],
        caption:'Only people who could have been selected are covered' },
  why:'Random selection makes a sample representative of the list it was drawn from. Only that gym\'s members had a chance of being selected.',
  trap:'Choosing all city residents extends the claim past the sampling frame. Residents who do not belong to the gym could never have been chosen.' },

/* ── ESC — evaluating statistical claims ─────────────────────────────── */

{ id:'M-PSD-ESC-001', sec:'M', dom:'PSD', skill:'ESC', band:3, fmt:'MC', interp:true,
  concepts:['C-CAUSATION'],
  trapAns:1,
  stem:'An observational study found that adults who drink more coffee report better sleep quality than adults who drink less. Which conclusion is most appropriate?',
  choices:[
    'There is an association between coffee consumption and reported sleep quality',
    'Drinking more coffee causes better sleep quality',
    'Better sleep quality causes people to drink more coffee',
    'Coffee consumption and sleep quality are unrelated'],
  ans:0,
  viz:{ kind:'grid', rows:['observational','randomized experiment'], cols:['supports'],
        cells:[['association only'],['cause']],
        caption:'Without random assignment, association is as far as the evidence reaches' },
  why:'Participants chose their own coffee consumption, so the two groups differ in many ways. That supports an association and nothing stronger.',
  trap:'Choosing the causal conclusion treats an observational finding as an experiment. No group was randomly assigned, so lurking variables remain.' },

{ id:'M-PSD-ESC-002', sec:'M', dom:'PSD', skill:'ESC', band:3, fmt:'MC', interp:true,
  concepts:['C-CAUSATION'],
  trapAns:1,
  stem:'Which study design would best support a claim that a new fertilizer causes an increase in crop yield?',
  choices:[
    'Randomly assigning plots of land to receive the fertilizer or not, then comparing yields',
    'Comparing farms that already use the fertilizer with farms that do not',
    'Surveying farmers about the yields they remember',
    'Measuring yield only on farms that use the fertilizer'],
  ans:0,
  viz:{ kind:'grid', rows:['random assignment','self-selected groups'], cols:['other differences'],
        cells:[['average out'],['remain'],],
        caption:'Random assignment is what removes the alternative explanations' },
  why:'Randomly assigning plots makes the groups comparable in every respect except the fertilizer, which is what licenses a causal claim.',
  trap:'Choosing the comparison of existing farms is observational. Farms that already use the fertilizer may differ in soil, climate, or management.' },

{ id:'M-PSD-ESC-003', sec:'M', dom:'PSD', skill:'ESC', band:3, fmt:'MC', interp:true,
  concepts:['C-CAUSATION','C-SAMPLING'],
  trapAns:2,
  stem:'In a study, participants were randomly selected from a population but were not randomly assigned to treatment groups. What do these conditions support?',
  choices:[
    'Generalizing to the population, but not concluding cause',
    'Concluding cause, but not generalizing to the population',
    'Both generalizing to the population and concluding cause',
    'Neither generalizing to the population nor concluding cause'],
  ans:0,
  viz:{ kind:'grid', rows:['random selection','random assignment'], cols:['what it licenses'],
        cells:[['generalizing'],['claiming cause']],
        caption:'Two separate levers — this study pulled only the first' },
  why:'Random selection is what permits generalizing to the population. Random assignment is what permits a causal claim, and this study did not use it.',
  trap:'Choosing both conflates the two forms of randomization. They are separate design choices licensing separate conclusions.' }

);
