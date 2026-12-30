/* ==========================================================================
   MATH — FIRST BATCH (46 items)

   Reading and Writing reached 400; Math starts here at 92. This batch is
   weighted toward Algebra and Advanced Math, which together carry 70% of the
   section and are furthest from target.

   Every numeric key carries a `verify` expression that recomputes it from the
   numbers in the stem. Equivalence items key an expression rather than a
   number, so they carry `verify` (the stem at a probe value) and `verifyKey`
   (the keyed choice at the same probe). Every answer below was computed and
   checked before the prose was written.
   ========================================================================== */

ITEMS.push(

/* ══ ALGEBRA — linear equations in one variable ═════════════════════════ */

{ id:'M-ALG-LE1-007', sec:'M', dom:'ALG', skill:'LE1', band:1, fmt:'MC',
  concepts:['C-BALANCE'], trapAns:1,
  stem:'If $7x - 12 = 4x + 9$, what is the value of $x$?',
  choices:['7','−7','3','21'], ans:0, val:7,
  verify:'lin2(7,-12,4,9)',
  viz:{ kind:'balance', left:'7x − 12', right:'4x + 9',
        caption:'Both sides name the same number, so the same move on each keeps them equal' },
  steps:[
    { math:'7x − 12 = 4x + 9', note:'Start' },
    { math:'3x − 12 = 9',      note:'Subtract 4x from both sides', hi:'3x' },
    { math:'3x = 21',          note:'Add 12 to both sides',        hi:'21' },
    { math:'x = 7',            note:'Divide both sides by 3',      hi:'7' }
  ],
  why:'Subtracting $4x$ leaves $3x - 12 = 9$. Adding 12 gives $3x = 21$, so $x = 7$.',
  trap:'Choosing −7 means the sign was dropped when 21 was divided by 3.' },

{ id:'M-ALG-LE1-008', sec:'M', dom:'ALG', skill:'LE1', band:2, fmt:'SPR',
  concepts:['C-DISTRIB','C-BALANCE'],
  stem:'If $4(2x + 3) = 6x + 22$, what is the value of $x$?',
  ans:'5', val:5,
  verify:'lin2(8,12,6,22)',
  viz:{ kind:'areamodel', height:'4', widths:['2x','+ 3'],
        caption:'4(2x + 3) is one rectangle cut in two: 8x and 12' },
  steps:[
    { math:'4(2x + 3) = 6x + 22', note:'Start' },
    { math:'8x + 12 = 6x + 22',   note:'Distribute the 4 across both terms', hi:'8x + 12' },
    { math:'2x + 12 = 22',        note:'Subtract 6x from both sides',        hi:'2x' },
    { math:'2x = 10',             note:'Subtract 12 from both sides' },
    { math:'x = 5',               note:'Divide by 2', hi:'5' }
  ],
  why:'Distributing gives $8x + 12 = 6x + 22$. Then $2x = 10$, so $x = 5$.',
  trap:'Distributing the 4 onto only the $2x$ gives $8x + 3$ and leads to the wrong value.' },

{ id:'M-ALG-LE1-009', sec:'M', dom:'ALG', skill:'LE1', band:3, fmt:'MC',
  concepts:['C-DISTRIB','C-BALANCE'], trapAns:2,
  stem:'If $\\frac{x + 5}{3} - \\frac{x - 1}{4} = 2$, what is the value of $x$?',
  choices:['1','−1','7','23'], ans:0, val:1,
  verify:'lin2(1,23,0,24)',
  viz:{ kind:'areamodel', height:'−3', widths:['x','− 1'],
        caption:'−3(x − 1) gives −3x and +3 — negative times negative is positive' },
  steps:[
    { math:'$\\frac{x + 5}{3}$ − $\\frac{x - 1}{4}$ = 2', note:'Start' },
    { math:'4(x + 5) − 3(x − 1) = 24', note:'Multiply every term by 12 to clear both denominators', hi:'24' },
    { math:'4x + 20 − 3x + 3 = 24',    note:'Distribute. The −3 across −1 gives +3', hi:'+ 3' },
    { math:'x + 23 = 24',              note:'Combine like terms' },
    { math:'x = 1',                    note:'Subtract 23', hi:'1' }
  ],
  why:'Multiplying through by 12 gives $4(x + 5) - 3(x - 1) = 24$, which expands to $x + 23 = 24$, so $x = 1$.',
  trap:'Choosing 7 comes from distributing −3 over $(x - 1)$ as $-3x - 3$ instead of $-3x + 3$.' },

{ id:'M-ALG-LE1-010', sec:'M', dom:'ALG', skill:'LE1', band:2, fmt:'MC',
  concepts:['C-DISTRIB','C-BALANCE'], trapAns:1,
  stem:'If $2(3x - 7) = 5(x + 1)$, what is the value of $x$?',
  choices:['19','9','−19','5'], ans:0, val:19,
  verify:'lin2(6,-14,5,5)',
  viz:{ kind:'balance', left:'6x − 14', right:'5x + 5',
        caption:'After distributing, one x on the left outweighs the constants' },
  steps:[
    { math:'2(3x − 7) = 5(x + 1)', note:'Start' },
    { math:'6x − 14 = 5x + 5',     note:'Distribute on both sides', hi:'6x − 14' },
    { math:'x − 14 = 5',           note:'Subtract 5x from both sides', hi:'x' },
    { math:'x = 19',               note:'Add 14 to both sides', hi:'19' }
  ],
  why:'Distributing gives $6x - 14 = 5x + 5$. Subtracting $5x$ leaves $x - 14 = 5$, so $x = 19$.',
  trap:'Choosing 9 comes from subtracting 5 rather than adding 14 at the last step.' },

/* ══ ALGEBRA — linear equations in two variables ════════════════════════ */

{ id:'M-ALG-LE2-005', sec:'M', dom:'ALG', skill:'LE2', band:1, fmt:'MC',
  concepts:['C-SLOPE'], trapAns:1,
  stem:'A line passes through the points $(2, 5)$ and $(6, 17)$ in the xy-plane. What is the slope of the line?',
  choices:['3','$\\frac{1}{3}$','4','12'], ans:0, val:3,
  verify:'slope(2,5,6,17)',
  viz:{ kind:'xy', line:{ m:3, b:-1 }, marks:[[2,5],[6,17]],
        caption:'From (2, 5) to (6, 17) the rise is 12 and the run is 4' },
  steps:[
    { math:'m = $\\frac{17 - 5}{6 - 2}$', note:'Slope is the change in y over the change in x' },
    { math:'m = $\\frac{12}{4}$',          note:'Subtract in the same order on top and bottom', hi:'12' },
    { math:'m = 3',                        note:'Divide', hi:'3' }
  ],
  why:'The rise is $17 - 5 = 12$ and the run is $6 - 2 = 4$, so the slope is $12 \\div 4 = 3$.',
  trap:'Inverting the ratio gives one third — run over rise instead of rise over run.' },

{ id:'M-ALG-LE2-006', sec:'M', dom:'ALG', skill:'LE2', band:2, fmt:'SPR',
  concepts:['C-INTERCEPT'],
  stem:'The equation $3x + 4y = 24$ is graphed in the xy-plane. What is the x-coordinate of the x-intercept of the graph?',
  ans:'8', val:8,
  verify:'lin(3,-24)',
  viz:{ kind:'xy', line:{ m:-0.75, b:6 }, marks:[[8,0]],
        caption:'3x + 4y = 24 crosses the x-axis at (8, 0), where y = 0' },
  steps:[
    { math:'3x + 4(0) = 24', note:'At an x-intercept the y-coordinate is 0', hi:'0' },
    { math:'3x = 24',        note:'The y term drops out' },
    { math:'x = 8',          note:'Divide by 3', hi:'8' }
  ],
  why:'An x-intercept has $y = 0$. Substituting gives $3x = 24$, so $x = 8$.',
  trap:'Setting $x = 0$ instead finds the y-intercept, which is 6 rather than 8.' },

{ id:'M-ALG-LE2-007', sec:'M', dom:'ALG', skill:'LE2', band:3, fmt:'MC',
  concepts:['C-INTERCEPT'], trapAns:1,
  stem:'The equation $2x - 5y = 20$ is graphed in the xy-plane. What is the y-coordinate of the y-intercept of the graph?',
  choices:['−4','4','10','−10'], ans:0, val:-4,
  verify:'lin(-5,-20)',
  viz:{ kind:'xy', line:{ m:0.4, b:-4 }, marks:[[0,-4]],
        caption:'2x − 5y = 20 crosses the y-axis at (0, −4), where x = 0' },
  steps:[
    { math:'2(0) − 5y = 20', note:'At a y-intercept the x-coordinate is 0', hi:'0' },
    { math:'−5y = 20',       note:'The x term drops out' },
    { math:'y = −4',         note:'Divide by −5 and keep the sign', hi:'−4' }
  ],
  why:'A y-intercept has $x = 0$. Substituting gives $-5y = 20$, so $y = -4$.',
  trap:'Choosing 4 means the negative was lost when 20 was divided by −5.' },

{ id:'M-ALG-LE2-008', sec:'M', dom:'ALG', skill:'LE2', band:2, fmt:'MC',
  concepts:['C-SLOPE','C-SAMELINE'], trapAns:1,
  stem:'In the xy-plane, a line with slope $-2$ passes through the point $(3, 1)$. What is the y-coordinate of the point on the line whose x-coordinate is 7?',
  choices:['−7','9','−5','7'], ans:0, val:-7,
  verify:'1 + -2*(7-3)',
  viz:{ kind:'xy', line:{ m:-2, b:7 }, marks:[[3,1],[7,-7]],
        caption:'Moving 4 to the right from (3, 1) drops the line 8, landing at (7, −7)' },
  steps:[
    { math:'run = 7 − 3 = 4', note:'How far to move to the right' },
    { math:'rise = −2 × 4 = −8', note:'Slope times run gives the change in y', hi:'−8' },
    { math:'y = 1 + (−8) = −7', note:'Add the change to the starting y', hi:'−7' }
  ],
  why:'Moving 4 units right changes $y$ by $-2 \\times 4 = -8$, so $y = 1 - 8 = -7$.',
  trap:'Choosing 9 adds 8 instead of subtracting it, which treats the slope as positive.' },

/* ══ ALGEBRA — linear functions ═════════════════════════════════════════ */

{ id:'M-ALG-LFN-005', sec:'M', dom:'ALG', skill:'LFN', band:1, fmt:'MC',
  concepts:['C-FUNCNOTATION'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = 4x - 9$. What is the value of $f(6)$?',
  choices:['15','6','33','−9'], ans:0, val:15,
  verify:'4*6-9',
  viz:{ kind:'machine', rule:'4x − 9', input:6, output:15,
        caption:'f(6) means: put 6 in, apply the rule, read the output' },
  steps:[
    { math:'f(6) = 4(6) − 9', note:'Substitute 6 for every x', hi:'6' },
    { math:'f(6) = 24 − 9',   note:'Multiply first' },
    { math:'f(6) = 15',       note:'Subtract', hi:'15' }
  ],
  why:'Substituting 6 gives $4(6) - 9 = 24 - 9 = 15$.',
  trap:'Choosing 6 returns the input rather than the output, a slip in reading function notation.' },

{ id:'M-ALG-LFN-006', sec:'M', dom:'ALG', skill:'LFN', band:2, fmt:'MC',
  concepts:['C-FUNCNOTATION','C-INTERPRET'], trapAns:1,
  stem:'A repair shop charges a fixed fee plus an hourly rate, so the total cost in dollars for a job lasting $h$ hours is $C = 35 + 12h$. For how many hours does a job costing $155 last?',
  choices:['10','13','12','120'], ans:0, val:10,
  verify:'lin2(12,35,0,155)',
  viz:{ kind:'xy', line:{ m:12, b:35 }, marks:[[10,155]],
        caption:'The line starts at 35 and climbs 12 per hour, reaching 155 at h = 10' },
  steps:[
    { math:'35 + 12h = 155', note:'Set the cost expression equal to 155' },
    { math:'12h = 120',      note:'Subtract the fixed fee of 35', hi:'120' },
    { math:'h = 10',         note:'Divide by the hourly rate', hi:'10' }
  ],
  why:'Setting $35 + 12h = 155$ gives $12h = 120$, so $h = 10$ hours.',
  trap:'Choosing 13 divides 155 by 12 without first removing the fixed fee.' },

{ id:'M-ALG-LFN-007', sec:'M', dom:'ALG', skill:'LFN', band:3, fmt:'SPR',
  concepts:['C-SLOPE','C-FUNCNOTATION'],
  stem:'The function $f$ is linear. If $f(2) = 11$ and $f(6) = 27$, what is the value of $f(10)$?',
  ans:'43', val:43,
  verify:'slope(2,11,6,27)*10 + (11 - slope(2,11,6,27)*2)',
  viz:{ kind:'xy', line:{ m:4, b:3 }, marks:[[2,11],[6,27],[10,43]],
        caption:'A linear function climbs at one steady rate: 4 per unit, from (2, 11) onward' },
  steps:[
    { math:'rate = $\\frac{27 - 11}{6 - 2}$ = 4', note:'A linear function has one constant rate', hi:'4' },
    { math:'from x = 6 to x = 10 is 4 steps', note:'The same distance again' },
    { math:'f(10) = 27 + 4(4) = 43', note:'Add four more steps of 4', hi:'43' }
  ],
  why:'The rate is $(27 - 11) \\div (6 - 2) = 4$ per unit. From $f(6) = 27$, four more units add 16, giving 43.',
  trap:'Adding a single step of 4 to 27 gives 31 and forgets that x moves four units, not one.' },

{ id:'M-ALG-LFN-008', sec:'M', dom:'ALG', skill:'LFN', band:3, fmt:'MC',
  concepts:['C-SLOPE','C-INTERCEPT'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = ax + b$, where $a$ and $b$ are constants. If $f(1) = -2$ and $f(5) = 10$, what is the value of $b$?',
  choices:['−5','3','−2','5'], ans:0, val:-5,
  verify:'-2 - slope(1,-2,5,10)*1',
  viz:{ kind:'xy', line:{ m:3, b:-5 }, marks:[[1,-2],[5,10],[0,-5]],
        caption:'b is where the line meets the y-axis: one step of 3 back from (1, −2)' },
  steps:[
    { math:'a = $\\frac{10 - (-2)}{5 - 1}$ = 3', note:'The slope is the coefficient a', hi:'3' },
    { math:'−2 = 3(1) + b', note:'Substitute the known point (1, −2)' },
    { math:'b = −5',        note:'Subtract 3 from both sides', hi:'−5' }
  ],
  why:'The slope is $(10 + 2) \\div (5 - 1) = 3$. Substituting $(1, -2)$ gives $-2 = 3 + b$, so $b = -5$.',
  trap:'Choosing 3 reports the slope instead of the y-intercept the question asks for.' },

/* ══ ALGEBRA — systems ══════════════════════════════════════════════════ */

{ id:'M-ALG-SYS-004', sec:'M', dom:'ALG', skill:'SYS', band:2, fmt:'MC',
  concepts:['C-SYSMEANING'], trapAns:1,
  stem:'If $2x + y = 11$ and $x - y = 1$, what is the value of $x$?',
  choices:['4','3','7','5'], ans:0, val:4,
  verify:'sys(2,1,11,1,-1,1)[0]',
  viz:{ kind:'xy', lines:[{ m:-2, b:11 },{ m:1, b:-1 }], marks:[[4,3]],
        caption:'The one point on both lines is (4, 3), so x = 4' },
  steps:[
    { math:'2x + y = 11', note:'First equation' },
    { math:'x − y = 1',   note:'Second equation. The y terms are opposites' },
    { math:'3x = 12',     note:'Add the equations; y cancels', hi:'3x' },
    { math:'x = 4',       note:'Divide by 3', hi:'4' }
  ],
  why:'Adding the equations eliminates $y$: $3x = 12$, so $x = 4$.',
  trap:'Choosing 3 reports $y$, which is what the other equation yields after $x$ is found.' },

{ id:'M-ALG-SYS-005', sec:'M', dom:'ALG', skill:'SYS', band:3, fmt:'SPR',
  concepts:['C-SYSMEANING'],
  stem:'If $3x + 2y = 16$ and $5x - 2y = 8$, what is the value of $y$?',
  ans:'3.5', val:3.5,
  verify:'sys(3,2,16,5,-2,8)[1]',
  viz:{ kind:'xy', lines:[{ m:-1.5, b:8 },{ m:2.5, b:-4 }], marks:[[3,3.5]],
        caption:'The lines meet at (3, 3.5), so y = 3.5' },
  steps:[
    { math:'3x + 2y = 16', note:'First equation' },
    { math:'5x − 2y = 8',  note:'The y terms are already opposites' },
    { math:'8x = 24',      note:'Add the equations; y cancels', hi:'8x' },
    { math:'x = 3',        note:'Divide by 8' },
    { math:'3(3) + 2y = 16 → y = 3.5', note:'Substitute back for y', hi:'3.5' }
  ],
  why:'Adding gives $8x = 24$, so $x = 3$. Substituting into the first equation gives $2y = 7$, so $y = 3.5$.',
  trap:'Stopping at $x = 3$ answers the wrong variable; the question asks for $y$.' },

{ id:'M-ALG-SYS-006', sec:'M', dom:'ALG', skill:'SYS', band:3, fmt:'MC',
  concepts:['C-SAMELINE','C-SYSMEANING'], trapAns:1,
  stem:'In the system $4x + 6y = 10$ and $2x + 3y = k$, where $k$ is a constant, the system has infinitely many solutions. What is the value of $k$?',
  choices:['5','10','20','2'], ans:0, val:5,
  verify:'10/2',
  viz:{ kind:'xy', lines:[{ m:-2/3, b:5/3 }],
        caption:'With k = 5 the two equations describe this one line, so every point on it is a solution' },
  steps:[
    { math:'4x + 6y = 10', note:'First equation' },
    { math:'2x + 3y = 5',  note:'Divide every term by 2', hi:'5' },
    { math:'k = 5',        note:'Infinitely many solutions means the equations are the same line', hi:'5' }
  ],
  why:'Dividing the first equation by 2 gives $2x + 3y = 5$. The two equations describe the same line only when $k = 5$.',
  trap:'Choosing 10 copies the constant from the first equation without dividing it by 2 along with the rest.' },

/* ══ ALGEBRA — inequalities ═════════════════════════════════════════════ */

{ id:'M-ALG-LIQ-004', sec:'M', dom:'ALG', skill:'LIQ', band:1, fmt:'MC',
  concepts:['C-SIGNFLIP','C-STRICTNESS'], trapAns:1,
  stem:'What is the greatest integer value of $x$ that satisfies $-3x + 7 > 19$?',
  choices:['−5','−4','−3','5'], ans:0, val:-5,
  verify:'lin(-3,-12) - 1',
  viz:{ kind:'numberline', point:-4, open:true, dir:'left',
        caption:'x < −4 — the circle is open, so −4 is excluded and −5 is the greatest integer' },
  steps:[
    { math:'−3x + 7 > 19', note:'Start' },
    { math:'−3x > 12',     note:'Subtract 7 from both sides' },
    { math:'x < −4',       note:'Divide by −3 and reverse the inequality', hi:'<' },
    { math:'x = −5',       note:'The greatest integer strictly less than −4', hi:'−5' }
  ],
  why:'Subtracting 7 gives $-3x > 12$. Dividing by $-3$ reverses the sign to $x < -4$, so the greatest integer is $-5$.',
  trap:'Choosing −4 ignores that the inequality is strict, so −4 itself is not a solution.' },

{ id:'M-ALG-LIQ-005', sec:'M', dom:'ALG', skill:'LIQ', band:2, fmt:'MC',
  concepts:['C-STRICTNESS'], trapAns:1,
  stem:'What is the greatest value of $x$ that satisfies $5x - 3 \\le 2x + 12$?',
  choices:['5','15','3','−5'], ans:0, val:5,
  verify:'lin2(5,-3,2,12)',
  viz:{ kind:'numberline', point:5, open:false, dir:'left',
        caption:'x ≤ 5 — the circle is closed, so 5 itself is included' },
  steps:[
    { math:'5x − 3 ≤ 2x + 12', note:'Start' },
    { math:'3x − 3 ≤ 12',      note:'Subtract 2x from both sides', hi:'3x' },
    { math:'3x ≤ 15',          note:'Add 3 to both sides' },
    { math:'x ≤ 5',            note:'Divide by 3. The sign does not flip — 3 is positive', hi:'5' }
  ],
  why:'Collecting terms gives $3x \\le 15$, so $x \\le 5$ and the greatest value is 5.',
  trap:'Choosing 15 stops one step early, at $3x \\le 15$, without dividing by 3.' },

{ id:'M-ALG-LIQ-006', sec:'M', dom:'ALG', skill:'LIQ', band:3, fmt:'SPR',
  concepts:['C-STRICTNESS','C-UNITRATE'],
  stem:'A technician is paid $18 per hour and works a whole number of hours each week. What is the least number of hours the technician must work in a week to earn at least $540?',
  ans:'30', val:30,
  verify:'Math.ceil(540/18)',
  viz:{ kind:'numberline', point:30, open:false, dir:'right',
        caption:'18h ≥ 540 means h ≥ 30 — the circle is closed, so 30 hours is enough' },
  steps:[
    { math:'18h ≥ 540', note:'Earnings must reach at least 540' },
    { math:'h ≥ 30',    note:'Divide both sides by 18', hi:'30' },
    { math:'h = 30',    note:'The least whole number of hours that qualifies', hi:'30' }
  ],
  why:'The condition is $18h \\ge 540$, so $h \\ge 30$ and the least whole number of hours is 30.',
  trap:'Reading "at least" as "more than" would push the answer to 31 and overshoot by an hour.' },

/* ══ ADVANCED MATH — equivalent expressions ═════════════════════════════ */

{ id:'M-ADV-EQX-010', sec:'M', dom:'ADV', skill:'EQX', band:1, fmt:'MC',
  concepts:['C-FACTORPAIR','C-DISTRIB'], trapAns:1,
  stem:'Which expression is equivalent to $(x + 4)(x - 7)$?',
  choices:['$x^{2} - 3x - 28$','$x^{2} + 3x - 28$','$x^{2} - 3x + 28$','$x^{2} - 28$'], ans:0,
  verify:'(2+4)*(2-7)', verifyKey:'2**2 - 3*2 - 28',
  viz:{ kind:'grid', rows:['x','+ 4'], cols:['x','− 7'],
        cells:[['x²','−7x'],['4x','−28']],
        caption:'Four products: −7x and 4x combine to −3x' },
  why:'The four products are $x^2$, $-7x$, $4x$, and $-28$. The middle terms combine to $-3x$.',
  trap:'Choosing $+3x$ adds 7 and 4 instead of combining $-7$ and $+4$.' },

{ id:'M-ADV-EQX-011', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'MC',
  concepts:['C-SQUARE','C-DISTRIB'], trapAns:2,
  stem:'Which expression is equivalent to $(2x - 3)^{2}$?',
  choices:['$4x^{2} - 12x + 9$','$4x^{2} + 12x + 9$','$4x^{2} - 9$','$4x^{2} - 6x + 9$'], ans:0,
  verify:'(2*3-3)**2', verifyKey:'4*3**2 - 12*3 + 9',
  viz:{ kind:'grid', rows:['2x','− 3'], cols:['2x','− 3'],
        cells:[['4x²','−6x'],['−6x','+9']],
        caption:'Two identical middle terms of −6x combine to −12x' },
  why:'Squaring means multiplying the binomial by itself: $4x^2 - 6x - 6x + 9 = 4x^2 - 12x + 9$.',
  trap:'Dropping the middle term entirely gives $4x^2 - 9$, the pattern for a difference of squares rather than a square of a difference.' },

{ id:'M-ADV-EQX-012', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'SPR',
  concepts:['C-FACTORPAIR'],
  stem:'What is the sum of the solutions to $x^{2} - 9x + 20 = 0$?',
  ans:'9', val:9,
  verify:'quad(1,-9,20)[0] + quad(1,-9,20)[1]',
  viz:{ kind:'grid', rows:['x','− 4'], cols:['x','− 5'],
        cells:[['x²','−5x'],['−4x','+20']],
        caption:'Two numbers multiplying to 20 and adding to −9: −4 and −5' },
  steps:[
    { math:'x² − 9x + 20 = 0', note:'Start' },
    { math:'(x − 4)(x − 5) = 0', note:'Find two numbers with product 20 and sum −9', hi:'−4' },
    { math:'x = 4 or x = 5',     note:'A product is zero only when a factor is zero' },
    { math:'4 + 5 = 9',          note:'Add the two solutions', hi:'9' }
  ],
  why:'The expression factors as $(x - 4)(x - 5)$, so the solutions are 4 and 5 and their sum is 9.',
  trap:'Reporting 20 gives the product of the solutions rather than the sum.' },

{ id:'M-ADV-EQX-013', sec:'M', dom:'ADV', skill:'EQX', band:3, fmt:'MC',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'For $x \\neq 4$, which expression is equivalent to $\\frac{x^{2} - 16}{x - 4}$?',
  choices:['$x + 4$','$x - 4$','$x^{2} - 4$','$x$'], ans:0,
  verify:'(6**2-16)/(6-4)', verifyKey:'6+4',
  viz:{ kind:'grid', rows:['x','+ 4'], cols:['x','− 4'],
        cells:[['x²','−4x'],['4x','−16']],
        caption:'x² − 16 is (x + 4)(x − 4); the middle terms cancel' },
  why:'The numerator is a difference of squares, $(x + 4)(x - 4)$. Cancelling the common factor $(x - 4)$ leaves $x + 4$.',
  trap:'Choosing $x - 4$ cancels the wrong factor, keeping the one that divides out rather than the one that remains.' },

{ id:'M-ADV-EQX-014', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'MC',
  concepts:['C-EXPONENTRULES'], trapAns:1,
  stem:'Which expression is equivalent to $(3x^{2})(2x^{4})$?',
  choices:['$6x^{6}$','$6x^{8}$','$5x^{6}$','$6x^{2}$'], ans:0,
  verify:'3*2**2 * 2*2**4', verifyKey:'6*2**6',
  viz:{ kind:'table', head:['step','coefficients','powers of x'],
        rows:[['given','3 and 2','x² and x⁴'],['combine','3 × 2 = 6','2 + 4 = 6'],['result','6','x⁶']],
        caption:'Coefficients multiply; exponents add' },
  why:'Multiply the coefficients and add the exponents: $3 \\times 2 = 6$ and $x^{2 + 4} = x^{6}$.',
  trap:'Choosing $6x^{8}$ multiplies the exponents instead of adding them.' },

{ id:'M-ADV-EQX-015', sec:'M', dom:'ADV', skill:'EQX', band:1, fmt:'MC',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'Which expression is equivalent to $(x + 5)(x - 5)$?',
  choices:['$x^{2} - 25$','$x^{2} + 25$','$x^{2} - 10x - 25$','$x^{2} - 10x + 25$'], ans:0,
  verify:'(3+5)*(3-5)', verifyKey:'3**2-25',
  viz:{ kind:'grid', rows:['x','+ 5'], cols:['x','− 5'],
        cells:[['x²','−5x'],['5x','−25']],
        caption:'−5x and +5x cancel, leaving only x² and −25' },
  why:'The middle terms $-5x$ and $+5x$ cancel, leaving $x^{2} - 25$.',
  trap:'Choosing $x^{2} + 25$ multiplies $+5$ by $-5$ as though the signs matched.' },

/* ══ ADVANCED MATH — nonlinear equations ════════════════════════════════ */

{ id:'M-ADV-NLE-009', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'MC',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'What is the positive solution to $x^{2} + 5x - 24 = 0$?',
  choices:['3','8','−8','24'], ans:0, val:3,
  verify:'quad(1,5,-24)[1]',
  viz:{ kind:'grid', rows:['x','+ 8'], cols:['x','− 3'],
        cells:[['x²','−3x'],['8x','−24']],
        caption:'Two numbers multiplying to −24 and adding to 5: +8 and −3' },
  steps:[
    { math:'x² + 5x − 24 = 0', note:'Start' },
    { math:'(x + 8)(x − 3) = 0', note:'Product −24, sum +5', hi:'−3' },
    { math:'x = −8 or x = 3',    note:'Set each factor to zero' },
    { math:'x = 3',              note:'The question asks for the positive solution', hi:'3' }
  ],
  why:'Factoring gives $(x + 8)(x - 3) = 0$, so the solutions are $-8$ and 3. The positive one is 3.',
  trap:'Choosing 8 reads the factor $(x + 8)$ without reversing its sign to find the solution.' },

{ id:'M-ADV-NLE-010', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'What is the smaller solution to $2x^{2} - 7x + 3 = 0$?',
  choices:['0.5','3','−0.5','1.5'], ans:0, val:0.5,
  verify:'quad(2,-7,3)[0]',
  viz:{ kind:'grid', rows:['2x','− 1'], cols:['x','− 3'],
        cells:[['2x²','−6x'],['−x','+3']],
        caption:'−6x and −x combine to −7x, matching the middle term' },
  steps:[
    { math:'2x² − 7x + 3 = 0', note:'Start' },
    { math:'(2x − 1)(x − 3) = 0', note:'Check: −6x and −x give −7x', hi:'−7x' },
    { math:'x = 0.5 or x = 3',    note:'Set each factor to zero' },
    { math:'x = 0.5',             note:'The smaller of the two', hi:'0.5' }
  ],
  why:'Factoring gives $(2x - 1)(x - 3) = 0$, so $x = 0.5$ or $x = 3$. The smaller is 0.5.',
  trap:'Choosing 3 reports the larger solution when the question asks for the smaller.' },

{ id:'M-ADV-NLE-011', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'SPR',
  concepts:['C-EXTRANEOUS'],
  stem:'If $\\sqrt{2x + 7} = 5$, what is the value of $x$?',
  ans:'9', val:9,
  verify:'(25-7)/2',
  viz:{ kind:'machine', rule:'2x + 7', input:9, output:25,
        caption:'The inside must equal 25, because 25 is the number whose square root is 5' },
  steps:[
    { math:'$\\sqrt{2x + 7}$ = 5', note:'Start' },
    { math:'2x + 7 = 25', note:'Square both sides to undo the radical', hi:'25' },
    { math:'2x = 18',     note:'Subtract 7' },
    { math:'x = 9',       note:'Divide by 2', hi:'9' }
  ],
  why:'Squaring both sides gives $2x + 7 = 25$, so $2x = 18$ and $x = 9$. Checking, $\\sqrt{25} = 5$.',
  trap:'Squaring only the left side leaves $2x + 7 = 5$ and gives $-1$, which does not satisfy the original equation.' },

{ id:'M-ADV-NLE-012', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-DISC'], trapAns:1,
  stem:'In the equation $x^{2} - 6x + c = 0$, $c$ is a constant. If the equation has exactly one real solution, what is the value of $c$?',
  choices:['9','6','−9','3'], ans:0, val:9,
  verify:'(-6)**2/4',
  viz:{ kind:'xy', curve:{ a:1, b:-6, c:9 }, marks:[[3,0]],
        caption:'With c = 9 the parabola touches the x-axis at exactly one point, (3, 0)' },
  steps:[
    { math:'b² − 4ac = 0', note:'Exactly one real solution means the discriminant is zero', hi:'0' },
    { math:'(−6)² − 4(1)(c) = 0', note:'Substitute a = 1 and b = −6' },
    { math:'36 = 4c',      note:'Move the c term across' },
    { math:'c = 9',        note:'Divide by 4', hi:'9' }
  ],
  why:'One real solution requires $b^{2} - 4ac = 0$. With $a = 1$ and $b = -6$, that gives $36 = 4c$, so $c = 9$.',
  trap:'Choosing 6 copies the coefficient of $x$ rather than working through the discriminant.' },

{ id:'M-ADV-NLE-013', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-SYSMEANING','C-FACTORPAIR'], trapAns:1,
  stem:'The graphs of $y = x^{2}$ and $y = 4x - 3$ intersect at two points in the xy-plane. What is the larger of the two x-coordinates?',
  choices:['3','1','9','4'], ans:0, val:3,
  verify:'quad(1,-4,3)[1]',
  viz:{ kind:'xy', curve:{ a:1, b:0, c:0 }, lines:[{ m:4, b:-3 }], marks:[[1,1],[3,9]],
        caption:'The parabola and the line cross at x = 1 and x = 3' },
  steps:[
    { math:'x² = 4x − 3',   note:'The graphs meet where the y-values agree' },
    { math:'x² − 4x + 3 = 0', note:'Move everything to one side' },
    { math:'(x − 1)(x − 3) = 0', note:'Product 3, sum −4', hi:'−3' },
    { math:'x = 1 or x = 3', note:'The larger is 3', hi:'3' }
  ],
  why:'Setting the expressions equal gives $x^{2} - 4x + 3 = 0$, which factors to $(x - 1)(x - 3)$, so $x = 1$ or $x = 3$.',
  trap:'Choosing 9 reports the y-coordinate at that intersection instead of the x-coordinate.' },

{ id:'M-ADV-NLE-014', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'SPR',
  concepts:['C-FACTORPAIR'],
  stem:'If $x^{2} = 7x$ and $x \\neq 0$, what is the value of $x$?',
  ans:'7', val:7,
  verify:'quad(1,-7,0)[1]',
  viz:{ kind:'grid', rows:['x'], cols:['x','− 7'],
        cells:[['x²','−7x']],
        caption:'x² − 7x is x(x − 7), so the solutions are 0 and 7' },
  steps:[
    { math:'x² = 7x',   note:'Start' },
    { math:'x² − 7x = 0', note:'Move everything to one side. Do not divide by x', hi:'0' },
    { math:'x(x − 7) = 0', note:'Factor out the common x' },
    { math:'x = 7',     note:'x = 0 is excluded by the condition given', hi:'7' }
  ],
  why:'Rearranging gives $x^{2} - 7x = 0$, so $x(x - 7) = 0$ and $x = 0$ or $x = 7$. The condition rules out 0.',
  trap:'Dividing both sides by $x$ at the start reaches 7 but silently discards the solution $x = 0$, which is why the problem has to exclude it explicitly.' },

/* ══ ADVANCED MATH — nonlinear functions ════════════════════════════════ */

{ id:'M-ADV-NLF-009', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-VERTEXFORM'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = x^{2} - 4x + 1$. What is the x-coordinate of the vertex of the graph of $f$?',
  choices:['2','−2','4','1'], ans:0, val:2,
  verify:'-(-4)/(2*1)',
  viz:{ kind:'xy', curve:{ a:1, b:-4, c:1 }, marks:[[2,-3]],
        caption:'The parabola turns at x = 2, halfway between its two x-intercepts' },
  steps:[
    { math:'x = $\\frac{-b}{2a}$', note:'The vertex sits on the axis of symmetry' },
    { math:'x = $\\frac{-(-4)}{2(1)}$', note:'Substitute a = 1 and b = −4', hi:'−(−4)' },
    { math:'x = 2', note:'Two negatives make a positive', hi:'2' }
  ],
  why:'The axis of symmetry is at $x = -b \\div 2a = 4 \\div 2 = 2$.',
  trap:'Choosing −2 keeps the sign of $b$ instead of negating it.' },

{ id:'M-ADV-NLF-010', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-VERTEXFORM'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = 2(x - 3)^{2} + 5$. What is the minimum value of $f(x)$?',
  choices:['5','3','−3','2'], ans:0, val:5,
  verify:'2*(3-3)**2 + 5',
  viz:{ kind:'xy', curve:{ a:2, b:-12, c:23 }, marks:[[3,5]],
        caption:'The lowest point is (3, 5); the squared term can never go below zero' },
  steps:[
    { math:'2(x − 3)² ≥ 0', note:'A square is never negative, and 2 times it is not either', hi:'≥ 0' },
    { math:'smallest when x = 3', note:'The squared term is zero only at x = 3' },
    { math:'f(3) = 2(0) + 5 = 5', note:'What is left is the constant', hi:'5' }
  ],
  why:'The squared term is smallest at zero, which happens when $x = 3$. Then $f(3) = 5$.',
  trap:'Choosing 3 reports where the minimum occurs rather than what the minimum value is.' },

{ id:'M-ADV-NLF-011', sec:'M', dom:'ADV', skill:'NLF', band:1, fmt:'MC',
  concepts:['C-EXPRATE','C-FUNCNOTATION'], trapAns:1,
  stem:'The function $g$ is defined by $g(x) = 3 \\cdot 2^{x}$. What is the value of $g(4)$?',
  choices:['48','24','81','36'], ans:0, val:48,
  verify:'3*2**4',
  viz:{ kind:'table', head:['x','2ˣ','g(x)'],
        rows:[['1','2','6'],['2','4','12'],['3','8','24'],['4','16','48']],
        caption:'Each step doubles the previous output' },
  steps:[
    { math:'g(4) = 3 · 2⁴', note:'Substitute 4 for x' },
    { math:'2⁴ = 16',       note:'Evaluate the power first', hi:'16' },
    { math:'3 × 16 = 48',   note:'Then multiply by the coefficient', hi:'48' }
  ],
  why:'Evaluate the power before multiplying: $2^{4} = 16$, and $3 \\times 16 = 48$.',
  trap:'Choosing 24 multiplies 3 by 2 first and then raises to the fourth power in the wrong order.' },

{ id:'M-ADV-NLF-012', sec:'M', dom:'ADV', skill:'NLF', band:3, fmt:'SPR',
  concepts:['C-EXPRATE'],
  stem:'A colony of 500 bacteria doubles every 6 hours. How many bacteria are in the colony after 18 hours?',
  ans:'4000', val:4000,
  verify:'500*2**(18/6)',
  viz:{ kind:'table', head:['hours','doublings','population'],
        rows:[['0','0','500'],['6','1','1,000'],['12','2','2,000'],['18','3','4,000']],
        caption:'18 hours is three doubling periods, not eighteen' },
  steps:[
    { math:'18 ÷ 6 = 3', note:'Count the doubling periods, not the hours', hi:'3' },
    { math:'500 × 2³',   note:'Each period multiplies the population by 2' },
    { math:'500 × 8 = 4,000', note:'Evaluate', hi:'4,000' }
  ],
  why:'Eighteen hours is three doubling periods, so the population is $500 \\times 2^{3} = 4{,}000$.',
  trap:'Using the 18 hours as the exponent treats every hour as a doubling and gives an enormous overestimate.' },

{ id:'M-ADV-NLF-013', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-FACTORPAIR','C-INTERPRET'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = x^{2} - 9$. What is the sum of the x-coordinates of the x-intercepts of the graph of $f$?',
  choices:['0','6','−9','9'], ans:0, val:0,
  verify:'quad(1,0,-9)[0] + quad(1,0,-9)[1]',
  viz:{ kind:'xy', curve:{ a:1, b:0, c:-9 }, marks:[[-3,0],[3,0]],
        caption:'The two crossings sit at −3 and 3, symmetric about the y-axis' },
  steps:[
    { math:'x² − 9 = 0', note:'An x-intercept has f(x) = 0' },
    { math:'(x + 3)(x − 3) = 0', note:'A difference of squares' },
    { math:'x = −3 or x = 3', note:'Two crossings, equally far from zero' },
    { math:'−3 + 3 = 0', note:'Add them', hi:'0' }
  ],
  why:'The intercepts are at $x = -3$ and $x = 3$, and $-3 + 3 = 0$.',
  trap:'Choosing 6 adds the distances from the origin and ignores that one of the intercepts is negative.' },

{ id:'M-ADV-NLF-014', sec:'M', dom:'ADV', skill:'NLF', band:3, fmt:'MC',
  concepts:['C-EXPRATE','C-PERCENTCHANGE'], trapAns:1,
  stem:'The value of a machine in dollars after $t$ years is given by $V(t) = 400(0.85)^{t}$. By what percentage does the value of the machine decrease each year?',
  choices:['15','85','40','0.85'], ans:0, val:15,
  verify:'(1-0.85)*100',
  viz:{ kind:'table', head:['t','value','change'],
        rows:[['0','$400','—'],['1','$340','−15%'],['2','$289','−15%'],['3','$245.65','−15%']],
        caption:'Each year keeps 85% of the previous value, which is a 15% loss' },
  steps:[
    { math:'V(t) = 400(0.85)ᵗ', note:'Start' },
    { math:'0.85 is what is kept', note:'The base of the exponential is the multiplier per year', hi:'0.85' },
    { math:'1 − 0.85 = 0.15',  note:'What is lost is the rest of the whole' },
    { math:'15%',              note:'Convert to a percentage', hi:'15' }
  ],
  why:'The base 0.85 is the fraction retained each year, so the fraction lost is $1 - 0.85 = 0.15$, or 15%.',
  trap:'Choosing 85 reports the percentage that remains rather than the percentage lost.' },

/* ══ PROBLEM-SOLVING AND DATA ANALYSIS ══════════════════════════════════ */

{ id:'M-PSD-RRP-004', sec:'M', dom:'PSD', skill:'RRP', band:3, fmt:'MC',
  concepts:['C-UNITRATE','C-PROPORTION'], trapAns:1,
  stem:'Three identical machines working together produce 240 parts in 8 hours. At the same rate per machine, how many parts do 5 of these machines produce in 12 hours?',
  choices:['600','480','400','1,200'], ans:0, val:600,
  verify:'240/(3*8)*5*12',
  viz:{ kind:'table', head:['','machines × hours','parts'],
        rows:[['given','3 × 8 = 24','240'],['per machine-hour','1','10'],['asked','5 × 12 = 60','600']],
        caption:'Reduce to one machine for one hour, then scale back up' },
  steps:[
    { math:'3 × 8 = 24 machine-hours', note:'Combine the two factors into one unit' },
    { math:'240 ÷ 24 = 10 parts', note:'The rate for a single machine in a single hour', hi:'10' },
    { math:'5 × 12 = 60 machine-hours', note:'The new total' },
    { math:'60 × 10 = 600', note:'Scale up at the same rate', hi:'600' }
  ],
  why:'The rate is $240 \\div 24 = 10$ parts per machine-hour. Five machines for 12 hours is 60 machine-hours, so $60 \\times 10 = 600$ parts.',
  trap:'Choosing 400 scales for the extra machines but leaves the time at 8 hours.' },

{ id:'M-PSD-PCT-005', sec:'M', dom:'PSD', skill:'PCT', band:3, fmt:'MC',
  concepts:['C-PERCENTCHANGE'], trapAns:1,
  stem:'The price of an item is $80. The price is first increased by 25% and then decreased by 20% of its new value. What is the final price, in dollars?',
  choices:['80','84','76','85'], ans:0, val:80,
  verify:'grow(grow(80,25),-20)',
  viz:{ kind:'bars', totalLabel:'$80 → $100 → $80',
        parts:[{ label:'original $80', value:80 },{ label:'+25% = $20', value:20 }],
        caption:'The 25% is taken on 80, but the 20% is taken on 100 — different wholes' },
  steps:[
    { math:'80 × 1.25 = 100', note:'A 25% increase multiplies by 1.25', hi:'100' },
    { math:'100 × 0.80 = 80', note:'A 20% decrease multiplies by 0.80', hi:'80' },
    { math:'final price = $80', note:'Back where it started, by coincidence of these two rates' }
  ],
  why:'The increase gives $80 \\times 1.25 = 100$, and the decrease gives $100 \\times 0.80 = 80$.',
  trap:'Treating the two percentages as cancelling to a net 5% increase gives 84, because the 20% is applied to the larger amount, not the original.' },

{ id:'M-PSD-ODV-005', sec:'M', dom:'PSD', skill:'ODV', band:3, fmt:'SPR',
  concepts:['C-CENTERSPREAD'],
  stem:'For the data set 4, 7, 7, 9, 13, what is the value of the mean minus the median?',
  ans:'1', val:1,
  verify:'mean([4,7,7,9,13]) - median([4,7,7,9,13])',
  viz:{ kind:'numberline', point:8, open:false, dir:'none',
        marks:[4,7,7,9,13],
        caption:'The median is the middle value, 7; the mean sits at 8, pulled right by the 13' },
  steps:[
    { math:'sum = 4 + 7 + 7 + 9 + 13 = 40', note:'Add every value' },
    { math:'mean = 40 ÷ 5 = 8', note:'Divide by how many values there are', hi:'8' },
    { math:'median = 7', note:'The middle value once the list is in order', hi:'7' },
    { math:'8 − 7 = 1', note:'Subtract in the order the question gives', hi:'1' }
  ],
  why:'The mean is $40 \\div 5 = 8$ and the median is the middle value, 7, so the difference is 1.',
  trap:'Subtracting in the other order gives −1; the question names the mean first.' },

{ id:'M-PSD-TDV-004', sec:'M', dom:'PSD', skill:'TDV', band:2, fmt:'MC',
  concepts:['C-LINEFIT','C-INTERPRET'], trapAns:1,
  stem:'A line of best fit for a scatterplot is given by $y = 2.4x + 15$. Based on this model, what is the predicted value of $y$ when $x = 10$?',
  choices:['39','24','15','54'], ans:0, val:39,
  verify:'2.4*10+15',
  viz:{ kind:'xy', line:{ m:2.4, b:15 }, marks:[[10,39]],
        caption:'At x = 10 the line of best fit has climbed to y = 39' },
  steps:[
    { math:'y = 2.4(10) + 15', note:'Substitute 10 for x' },
    { math:'y = 24 + 15',      note:'Multiply before adding', hi:'24' },
    { math:'y = 39',           note:'Add the starting value', hi:'39' }
  ],
  why:'Substituting gives $2.4(10) + 15 = 24 + 15 = 39$.',
  trap:'Choosing 24 stops after the multiplication and never adds the y-intercept.' },

{ id:'M-PSD-PRB-005', sec:'M', dom:'PSD', skill:'PRB', band:2, fmt:'MC',
  concepts:['C-PARTWHOLE','C-CONDPROB'], trapAns:1, stimulus:true,
  stem:'A factory inspected 200 items, 80 of which came from Plant A. Of the items from Plant A, 12 were defective. If an item from Plant A is selected at random, what is the probability that it is defective?',
  choices:['0.15','0.06','0.4','0.25'], ans:0, val:0.15,
  verify:'12/80',
  viz:{ kind:'table', head:['','Defective','Not defective','Total'],
        rows:[['Plant A','12','68','80'],['Plant B','18','102','120'],['Total','30','170','200']],
        highlightRow:0,
        caption:'Inspection results by plant' },
  steps:[
    { math:'whole = 80', note:'The selection is restricted to Plant A', hi:'80' },
    { math:'part = 12',  note:'The defective items within Plant A' },
    { math:'12 ÷ 80 = 0.15', note:'Divide the part by the restricted whole', hi:'0.15' }
  ],
  why:'The selection is limited to Plant A, so the whole is 80 and the probability is $12 \\div 80 = 0.15$.',
  trap:'Choosing 0.06 divides 12 by all 200 items and ignores the restriction to Plant A.' },

/* ══ GEOMETRY AND TRIGONOMETRY ══════════════════════════════════════════ */

{ id:'M-GEO-ARV-007', sec:'M', dom:'GEO', skill:'ARV', band:1, fmt:'SPR',
  concepts:['C-PRISMVOLUME'],
  stem:'A rectangular prism has a length of 4 centimeters, a width of 5 centimeters, and a height of 9 centimeters. What is the volume of the prism, in cubic centimeters?',
  ans:'180', val:180,
  verify:'4*5*9',
  viz:{ kind:'table', head:['dimension','measure'],
        rows:[['length','4 cm'],['width','5 cm'],['height','9 cm'],['volume','4 × 5 × 9 = 180 cm³']],
        caption:'Volume of a prism is the area of the base times the height' },
  steps:[
    { math:'base area = 4 × 5 = 20', note:'The rectangle the prism stands on', hi:'20' },
    { math:'volume = 20 × 9', note:'Stack that base through the height' },
    { math:'volume = 180', note:'Cubic centimeters', hi:'180' }
  ],
  why:'Volume is length times width times height: $4 \\times 5 \\times 9 = 180$ cubic centimeters.',
  trap:'Adding the three dimensions instead of multiplying gives 18 and describes no measurement of the solid.' },

{ id:'M-GEO-ARV-008', sec:'M', dom:'GEO', skill:'ARV', band:3, fmt:'MC',
  concepts:['C-SQUARE','C-PRISMVOLUME'], trapAns:1,
  stem:'The surface area of a cube is 150 square centimeters. What is the volume of the cube, in cubic centimeters?',
  choices:['125','25','216','75'], ans:0, val:125,
  verify:'Math.sqrt(150/6)**3',
  viz:{ kind:'table', head:['step','work','result'],
        rows:[['faces','150 ÷ 6','25 cm² per face'],['edge','√25','5 cm'],['volume','5³','125 cm³']],
        caption:'A cube has six identical square faces' },
  steps:[
    { math:'150 ÷ 6 = 25', note:'A cube has six identical faces', hi:'6' },
    { math:'edge = √25 = 5', note:'Each face is a square of area 25', hi:'5' },
    { math:'volume = 5³ = 125', note:'Cube the edge length', hi:'125' }
  ],
  why:'Each of the six faces has area $150 \\div 6 = 25$, so the edge is 5 and the volume is $5^{3} = 125$.',
  trap:'Choosing 25 stops at the area of one face and never converts it to an edge length.' },

{ id:'M-GEO-LAT-006', sec:'M', dom:'GEO', skill:'LAT', band:2, fmt:'MC',
  concepts:['C-ANGLESUM'], trapAns:1,
  stem:'The measures of the three angles of a triangle are $3x$ degrees, $4x$ degrees, and $5x$ degrees. What is the measure, in degrees, of the largest angle?',
  choices:['75','15','60','45'], ans:0, val:75,
  verify:'180/12*5',
  viz:{ kind:'triangle', mode:'angles', angles:['45°','60°','75°'],
        caption:'3x, 4x, and 5x with x = 15 gives 45°, 60°, and 75° — a total of 180°' },
  steps:[
    { math:'3x + 4x + 5x = 180', note:'The three angles of a triangle total 180°', hi:'180' },
    { math:'12x = 180', note:'Combine like terms' },
    { math:'x = 15',    note:'Divide by 12', hi:'15' },
    { math:'largest = 5(15) = 75', note:'The largest angle is the 5x one', hi:'75' }
  ],
  why:'The angles sum to 180°, so $12x = 180$ and $x = 15$. The largest angle is $5x = 75$ degrees.',
  trap:'Choosing 15 reports $x$ rather than the angle measure the question asks for.' },

{ id:'M-GEO-RTT-007', sec:'M', dom:'GEO', skill:'RTT', band:1, fmt:'SPR',
  concepts:['C-PYTHAG'],
  stem:'In a right triangle, the two legs have lengths 9 and 12. What is the length of the hypotenuse?',
  ans:'15', val:15,
  verify:'hyp(9,12)',
  viz:{ kind:'triangle', legs:[12,9], labels:{ a:'12', b:'9', c:'?' },
        caption:'The hypotenuse is always opposite the right angle and is the longest side' },
  steps:[
    { math:'9² + 12² = c²', note:'The Pythagorean relation' },
    { math:'81 + 144 = c²', note:'Square each leg', hi:'225' },
    { math:'c² = 225',      note:'Add' },
    { math:'c = 15',        note:'Take the positive square root', hi:'15' }
  ],
  why:'$9^{2} + 12^{2} = 81 + 144 = 225$, and $\\sqrt{225} = 15$.',
  trap:'Adding the legs directly gives 21, which is longer than any side the triangle actually has.' },

{ id:'M-GEO-CIR-007', sec:'M', dom:'GEO', skill:'CIR', band:2, fmt:'MC',
  concepts:['C-CIRCLEEQ'], trapAns:1,
  stem:'In the xy-plane, a circle has the equation $(x - 3)^{2} + (y + 2)^{2} = 49$. What is the radius of the circle?',
  choices:['7','49','3','24.5'], ans:0, val:7,
  verify:'Math.sqrt(49)',
  viz:{ kind:'circle', r:7, rLabel:'7',
        caption:'The number on the right of the equation is r², so the radius is its square root' },
  steps:[
    { math:'(x − h)² + (y − k)² = r²', note:'The standard form of a circle' },
    { math:'r² = 49', note:'Match the right-hand side', hi:'49' },
    { math:'r = 7',   note:'Take the square root', hi:'7' }
  ],
  why:'In standard form the right-hand side is $r^{2}$, so $r^{2} = 49$ and the radius is 7.',
  trap:'Choosing 49 reports $r^{2}$ rather than $r$, the most common slip on circle equations.' }

);
