/* ==========================================================================
   CONCEPTS — Problem-Solving and Data Analysis (≈15% of the Math section)
   Skills: RRP ratios and rates · PCT percentages · ODV one-variable data
           · TDV two-variable data · PRB probability · INS inference
           · ESC evaluating statistical claims
   ========================================================================== */

CONCEPTS.push(

{ id:'C-UNITRATE', skills:['PSD.RRP'], name:'Converting units is multiplying by one',
  idea:'Multiply by a fraction whose top and bottom are equal quantities in different units, arranged so the unwanted unit cancels.',
  deep:'Because 1,000 meters and 1 kilometer are the same distance, the fraction $\\frac{1 \\text{ km}}{1000 \\text{ m}}$ equals one — and multiplying by one never changes a quantity, only how it is written. That is the whole method, and it removes the guesswork about whether to multiply or divide: write the conversion so the unit being replaced appears on the opposite side of the fraction bar from where it currently sits, and it cancels. Converting 12 meters per second to kilometers per hour means cancelling seconds using 3,600 seconds per hour, then cancelling meters using 1,000 meters per kilometer, which is why the arithmetic is one multiplication and one division rather than a remembered factor.',
  misread:'Deciding between multiplying and dividing by feel. Writing the units into the fraction decides it mechanically, every time.',
  viz:{ kind:'grid', rows:['12 m/s','× 3600 s/h','÷ 1000 m/km'], cols:['step','result'],
        cells:[['start','12 m/s'],['seconds cancel','43,200 m/h'],['meters cancel','43.2 km/h']],
        caption:'Each factor equals one, so only the units change' } },

{ id:'C-PROPORTION', skills:['PSD.RRP'], name:'Proportional means one constant multiplier throughout',
  idea:'If y is proportional to x, then $y = kx$ for a single constant k, and the graph passes through the origin.',
  deep:'Proportionality is stronger than "goes up together." It says the ratio $\\frac{y}{x}$ is the same for every pair, which is exactly what the constant k is. So the reliable method is to find k once from the pair you are given, then use it everywhere — rather than setting up a cross-multiplication and hoping the sides were paired correctly. It also explains the origin: at $x = 0$ the product $kx$ is zero, so a relationship with a starting value, like a flat fee, is linear but not proportional. That distinction is what separates these items from the linear-model items in Algebra.',
  misread:'Pairing the quantities the wrong way round in a proportion, which inverts k and makes a larger input produce a smaller output.',
  viz:{ kind:'xy', line:{ m:6.5, b:0 }, marks:[[14,91],[22,143]], win:[0,26,0,170],
        xlabel:'length (cm)', ylabel:'mass (g)',
        caption:'One constant ratio, and the line passes through the origin' } },

{ id:'C-PERCENTCHANGE', skills:['PSD.PCT'], name:'A percent is always a percent of something specific',
  idea:'To change a quantity by p percent, multiply by $1 + \\frac{p}{100}$. Percent change is measured against the original.',
  deep:'Treating a percent change as a multiplier rather than an addition explains the results that surprise people. A 20% rise followed by a 20% fall multiplies by 1.2 and then by 0.8, giving 0.96 — a net loss of 4%, because the second percentage is taken from the larger, post-increase amount rather than from the original. It also makes reverse problems mechanical: if a 15% increase produced $69, then $1.15 \\times \\text{original} = 69$, so the original is a division rather than a matter of subtracting 15%. Subtracting 15% from 69 gives the wrong answer precisely because that takes 15% of the wrong number.',
  misread:'Undoing a percent increase by subtracting the same percent. The increase was computed from the original; the subtraction would be computed from the larger result.',
  viz:{ kind:'grid', rows:['start','after +20%','after −20%'], cols:['multiplier','value'],
        cells:[['—','100'],['× 1.2','120'],['× 0.8','96']],
        caption:'The second percent acts on 120, not on 100' } },

{ id:'C-CENTERSPREAD', skills:['PSD.ODV'], name:'The mean chases outliers and the median ignores them',
  idea:'The mean uses every value\'s size; the median uses only position. Standard deviation measures spread, not center.',
  deep:'The mean is the balance point of the data, so moving any single value further out drags it. The median is the middle by count, so replacing the largest value with one ten times larger does not move it at all — the ordering is unchanged. That is why a data set with a long tail has a mean pulled away from its median, and why the median is the honest summary of a skewed distribution. Standard deviation answers a different question entirely: not where the data sits but how far it typically spreads from the mean, so two sets can share a mean and look nothing alike.',
  misread:'Treating range or standard deviation as a measure of center. They describe width, and a question asking about a typical value is asking about center.',
  viz:{ kind:'grid', rows:['add an outlier','remove an outlier'], cols:['mean','median'],
        cells:[['moves a lot','barely moves'],['moves a lot','barely moves']],
        caption:'Only the mean is sensitive to how extreme a value is' } },

{ id:'C-LINEFIT', skills:['PSD.TDV'], name:'A line of best fit is a prediction rule, and its slope is a rate',
  idea:'In a fitted line, the slope is the predicted change in y per one-unit increase in x, and the intercept is the predicted y when x is zero.',
  deep:'The fitted line does not claim to pass through the data; it claims to be the best single rule for predicting one variable from the other. So every interpretation question reduces to the same two substitutions used for any linear model — set x to zero for the intercept, raise x by one for the slope. The vertical gap between a real data point and the line is the residual, positive when the actual value sits above the prediction, and it measures how much that one point defies the rule. Predictions inside the range of the data are interpolation and are reasonably safe; predictions far outside it assume the pattern continues, which the data cannot support.',
  misread:'Reading the slope as a total rather than a rate. It is the change per single unit of x, not the amount predicted overall.',
  viz:{ kind:'xy', scatter:[[1,6],[2,7],[3,12],[4,13],[5,17],[6,25]], line:{ m:3, b:2 },
        marks:[[6,25,'actual 25']], win:[0,8,0,30],
        caption:'At x = 6 the line predicts 20 but the point is at 25 — a residual of 5' } },

{ id:'C-CONDPROB', skills:['PSD.PRB'], name:'A conditional probability shrinks the denominator',
  idea:'"Given that…" restricts attention to one row or column, and that group becomes the new whole.',
  deep:'An ordinary probability divides by the grand total of the table. A conditional probability divides by the total of whichever group the condition names, because everything outside that group has been ruled out. So the practical move in a two-way table is to find the row or column the condition describes, cover the rest of the table, and work entirely inside what remains. That is also why the answer changes when the condition is reversed: "passed, given Group B" and "in Group B, given passed" restrict to different groups, so they divide by different totals and are generally different numbers.',
  misread:'Dividing by the grand total after a "given that" clause. The condition has already eliminated part of the table, so that part cannot be in the denominator.',
  viz:{ kind:'table', head:['','Passed','Failed','Total'],
        rows:[['Group A','36','14','50'],['Group B','27','23','50'],['Total','63','37','100']],
        highlightRow:0,
        caption:'Given Group A, only that row counts — the denominator is 50, not 100' } },

{ id:'C-MARGINERROR', skills:['PSD.INS'], name:'A margin of error describes a range, not a mistake',
  idea:'A result of 62% with a 4% margin of error means the true value is plausibly between 58% and 66%.',
  deep:'A sample is a partial view, so any figure it produces is an estimate. The margin of error quantifies how far that estimate could reasonably sit from the truth, giving an interval rather than a point. Two consequences follow. First, no conclusion that names an exact population value is supported — the interval is the finding. Second, the margin narrows as the sample grows, because a larger sample pins the estimate down more tightly, which is why "survey more people" is the standard way to reduce it. Raising the confidence level does the opposite: demanding more certainty forces a wider interval.',
  misread:'Reading the reported figure as the true population value with the margin as a footnote. The interval is the result; the single number is only its centre.',
  viz:{ kind:'numberline', range:[58,66],
        caption:'62% with a margin of 4% supports the interval from 58% to 66%' } },

{ id:'C-SAMPLING', skills:['PSD.INS'], name:'Results generalize only to the group actually sampled from',
  idea:'A random sample supports conclusions about the population it was drawn from, and no wider.',
  deep:'Random selection is what makes a sample representative, but only of the list it was drawn from. Surveying a random sample of one gym\'s members supports claims about that gym\'s members; it says nothing reliable about the city, because city residents who do not belong to that gym had no chance of being selected. The size of the sample does not repair this — a large sample from a narrow group is still a narrow group. So every generalization question is answered by identifying the frame the sample was actually drawn from, then refusing to step outside it.',
  misread:'Assuming a large sample can be generalized broadly. Size controls precision; the sampling frame controls reach.',
  viz:{ kind:'grid', rows:['sampled from','can conclude about'], cols:['gym members','city residents'],
        cells:[['yes','no'],['yes','no']],
        caption:'The frame the sample came from is the limit of the claim' } },

{ id:'C-CAUSATION', skills:['PSD.ESC'], name:'Only random assignment supports a claim about cause',
  idea:'Observational studies show association. Randomized controlled experiments support causation.',
  deep:'When people choose their own groups, the groups differ in countless ways besides the one being studied, so any difference in outcome has many possible explanations. Randomly assigning subjects to groups makes those other differences average out, leaving the treatment as the only systematic distinction — which is what licenses a causal claim. Random selection and random assignment are separate levers doing separate jobs: selection decides who the conclusion covers, assignment decides whether the conclusion can be causal. A study can have one, both, or neither, and the appropriate conclusion follows directly from which it has.',
  misread:'Treating a strong or surprising association as evidence of cause. Strength of association says nothing about direction or about lurking variables.',
  viz:{ kind:'grid', rows:['random selection only','random assignment only','both'],
        cols:['generalize?','claim cause?'],
        cells:[['yes','no'],['no','yes'],['yes','yes']],
        caption:'Two separate levers, each licensing a different kind of conclusion' } },

{ id:'C-PARTWHOLE', skills:['PSD.PCT','PSD.PRB'], name:'Probability and percent are both part over whole',
  idea:'Identify the whole the question names, then count how much of it satisfies the condition.',
  deep:'A percentage and a simple probability are the same computation wearing different names: a part divided by a whole. Nearly every mistake on these items is a mis-identified whole rather than bad arithmetic. "What percent of the students who passed" makes the passers the whole; "the probability that a marble is not blue" makes every marble the whole and the non-blue ones the part. Writing down which group is the denominator before computing anything converts a wordy question into a one-line division, and it is the same habit that makes conditional probability straightforward.',
  misread:'Taking the total of the table as the whole whenever a total is offered. The wording names the whole, and it is often a subgroup.',
  viz:{ kind:'bars', totalLabel:'20 marbles',
        parts:[{ label:'not blue', value:12 },{ label:'blue', value:8 }],
        caption:'The part is 12 and the whole is 20, so the probability is 0.6' } }

);
