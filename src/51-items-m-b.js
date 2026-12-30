/* ==========================================================================
   MATH — SECOND BATCH (52 items)

   Algebra 20 · Advanced Math 20 · Problem-Solving and Data Analysis 6 ·
   Geometry and Trigonometry 6. Grid-ins are 13 of 52.

   Every answer was computed and checked against its verify expression before
   the prose was written.
   ========================================================================== */

ITEMS.push(

/* ══ ALGEBRA — linear equations in one variable ═════════════════════════ */

{ id:'M-ALG-LE1-011', sec:'M', dom:'ALG', skill:'LE1', band:1, fmt:'MC',
  concepts:['C-BALANCE'], trapAns:1,
  stem:'If $6x + 5 = 2x + 29$, what is the value of $x$?',
  choices:['6','8','24','4'], ans:0, val:6,
  verify:'lin2(6,5,2,29)',
  viz:{ kind:'balance', left:'6x + 5', right:'2x + 29',
        caption:'Removing 2x from each side keeps the two sides equal' },
  steps:[
    { math:'6x + 5 = 2x + 29', note:'Start' },
    { math:'4x + 5 = 29',      note:'Subtract 2x from both sides', hi:'4x' },
    { math:'4x = 24',          note:'Subtract 5 from both sides',  hi:'24' },
    { math:'x = 6',            note:'Divide by 4', hi:'6' }
  ],
  why:'Subtracting $2x$ leaves $4x + 5 = 29$. Subtracting 5 gives $4x = 24$, so $x = 6$.',
  trap:'Choosing 8 divides 24 by 3 instead of 4, using the coefficient from the wrong side.' },

{ id:'M-ALG-LE1-012', sec:'M', dom:'ALG', skill:'LE1', band:2, fmt:'MC',
  concepts:['C-DISTRIB','C-BALANCE'], trapAns:1,
  stem:'If $3(x + 4) = 2x + 19$, what is the value of $x$?',
  choices:['7','31','5','12'], ans:0, val:7,
  verify:'lin2(3,12,2,19)',
  viz:{ kind:'areamodel', height:'3', widths:['x','+ 4'],
        caption:'3(x + 4) is one rectangle cut in two: 3x and 12' },
  steps:[
    { math:'3(x + 4) = 2x + 19', note:'Start' },
    { math:'3x + 12 = 2x + 19',  note:'Distribute the 3 across both terms', hi:'3x + 12' },
    { math:'x + 12 = 19',        note:'Subtract 2x from both sides', hi:'x' },
    { math:'x = 7',              note:'Subtract 12', hi:'7' }
  ],
  why:'Distributing gives $3x + 12 = 2x + 19$. Subtracting $2x$ and 12 leaves $x = 7$.',
  trap:'Choosing 31 adds 12 rather than subtracting it at the final step.' },

{ id:'M-ALG-LE1-013', sec:'M', dom:'ALG', skill:'LE1', band:2, fmt:'SPR',
  concepts:['C-DISTRIB','C-BALANCE'],
  stem:'If $5(2x - 3) = 8x + 1$, what is the value of $x$?',
  ans:'8', val:8,
  verify:'lin2(10,-15,8,1)',
  viz:{ kind:'areamodel', height:'5', widths:['2x','− 3'],
        caption:'5(2x − 3) gives 10x and −15' },
  steps:[
    { math:'5(2x − 3) = 8x + 1', note:'Start' },
    { math:'10x − 15 = 8x + 1',  note:'Distribute the 5 across both terms', hi:'10x − 15' },
    { math:'2x − 15 = 1',        note:'Subtract 8x from both sides', hi:'2x' },
    { math:'2x = 16',            note:'Add 15 to both sides' },
    { math:'x = 8',              note:'Divide by 2', hi:'8' }
  ],
  why:'Distributing gives $10x - 15 = 8x + 1$, so $2x = 16$ and $x = 8$.',
  trap:'Distributing the 5 onto only the $2x$ leaves $10x - 3$ and produces a different value.' },

{ id:'M-ALG-LE1-014', sec:'M', dom:'ALG', skill:'LE1', band:3, fmt:'MC',
  concepts:['C-DISTRIB','C-BALANCE'], trapAns:1,
  stem:'If $\\frac{2x - 1}{5} = \\frac{x + 4}{3}$, what is the value of $x$?',
  choices:['23','17','−23','7'], ans:0, val:23,
  verify:'lin2(6,-3,5,20)',
  viz:{ kind:'balance', left:'6x − 3', right:'5x + 20',
        caption:'Cross-multiplying turns two fractions into one linear equation' },
  steps:[
    { math:'$\\frac{2x - 1}{5}$ = $\\frac{x + 4}{3}$', note:'Start' },
    { math:'3(2x − 1) = 5(x + 4)', note:'Cross-multiply', hi:'3(2x − 1)' },
    { math:'6x − 3 = 5x + 20',     note:'Distribute on both sides' },
    { math:'x = 23',               note:'Subtract 5x, then add 3', hi:'23' }
  ],
  why:'Cross-multiplying gives $3(2x - 1) = 5(x + 4)$, which expands to $6x - 3 = 5x + 20$, so $x = 23$.',
  trap:'Choosing 17 subtracts 3 instead of adding it when moving the constant across.' },

{ id:'M-ALG-LE1-015', sec:'M', dom:'ALG', skill:'LE1', band:3, fmt:'SPR',
  concepts:['C-BALANCE'],
  stem:'If $0.4x + 1.2 = 0.1x + 3.6$, what is the value of $x$?',
  ans:'8', val:8,
  verify:'lin2(0.4,1.2,0.1,3.6)',
  viz:{ kind:'balance', left:'0.4x + 1.2', right:'0.1x + 3.6',
        caption:'Decimals follow the same rules whole numbers do' },
  steps:[
    { math:'0.4x + 1.2 = 0.1x + 3.6', note:'Start' },
    { math:'0.3x + 1.2 = 3.6', note:'Subtract 0.1x from both sides', hi:'0.3x' },
    { math:'0.3x = 2.4',       note:'Subtract 1.2 from both sides' },
    { math:'x = 8',            note:'Divide by 0.3', hi:'8' }
  ],
  why:'Collecting terms gives $0.3x = 2.4$, so $x = 8$.',
  trap:'Dividing 2.4 by 3 instead of 0.3 gives 0.8, a factor of ten too small.' },

/* ══ ALGEBRA — linear equations in two variables ════════════════════════ */

{ id:'M-ALG-LE2-009', sec:'M', dom:'ALG', skill:'LE2', band:1, fmt:'MC',
  concepts:['C-SLOPE'], trapAns:1,
  stem:'A line passes through the points $(-1, 4)$ and $(3, 16)$ in the xy-plane. What is the slope of the line?',
  choices:['3','−3','12','4'], ans:0, val:3,
  verify:'slope(-1,4,3,16)',
  viz:{ kind:'xy', line:{ m:3, b:7 }, marks:[[-1,4],[3,16]],
        caption:'From (−1, 4) to (3, 16) the rise is 12 and the run is 4' },
  steps:[
    { math:'m = $\\frac{16 - 4}{3 - (-1)}$', note:'Change in y over change in x' },
    { math:'m = $\\frac{12}{4}$', note:'Subtracting a negative adds', hi:'4' },
    { math:'m = 3', note:'Divide', hi:'3' }
  ],
  why:'The rise is $16 - 4 = 12$ and the run is $3 - (-1) = 4$, so the slope is 3.',
  trap:'Choosing −3 mishandles the double negative in the run and reverses the sign.' },

{ id:'M-ALG-LE2-010', sec:'M', dom:'ALG', skill:'LE2', band:2, fmt:'MC',
  concepts:['C-INTERCEPT'], trapAns:1,
  stem:'The equation $5x - 2y = 30$ is graphed in the xy-plane. What is the x-coordinate of the x-intercept of the graph?',
  choices:['6','−15','15','−6'], ans:0, val:6,
  verify:'lin(5,-30)',
  viz:{ kind:'xy', line:{ m:2.5, b:-15 }, marks:[[6,0]],
        caption:'5x − 2y = 30 crosses the x-axis at (6, 0), where y = 0' },
  steps:[
    { math:'5x − 2(0) = 30', note:'At an x-intercept the y-coordinate is 0', hi:'0' },
    { math:'5x = 30',        note:'The y term drops out' },
    { math:'x = 6',          note:'Divide by 5', hi:'6' }
  ],
  why:'Setting $y = 0$ gives $5x = 30$, so $x = 6$.',
  trap:'Choosing −15 sets $x = 0$ instead and reports the y-intercept.' },

{ id:'M-ALG-LE2-011', sec:'M', dom:'ALG', skill:'LE2', band:2, fmt:'SPR',
  concepts:['C-SLOPE','C-INTERCEPT'],
  stem:'In the xy-plane, a line with slope $-3$ passes through the point $(0, 7)$. What is the y-coordinate of the point on the line whose x-coordinate is 4?',
  ans:'-5', val:-5,
  verify:'7 + -3*4',
  viz:{ kind:'xy', line:{ m:-3, b:7 }, marks:[[0,7],[4,-5]],
        caption:'Four steps right from (0, 7) drops the line 12, landing at (4, −5)' },
  steps:[
    { math:'run = 4 − 0 = 4', note:'How far to move right' },
    { math:'rise = −3 × 4 = −12', note:'Slope times run', hi:'−12' },
    { math:'y = 7 − 12 = −5', note:'Add the change to the starting y', hi:'−5' }
  ],
  why:'Moving 4 units right changes $y$ by $-3 \\times 4 = -12$, so $y = 7 - 12 = -5$.',
  trap:'Adding 12 rather than subtracting it treats the slope as positive and gives 19.' },

{ id:'M-ALG-LE2-012', sec:'M', dom:'ALG', skill:'LE2', band:3, fmt:'MC',
  concepts:['C-SAMELINE'], trapAns:1,
  stem:'The equation $4x + 3y = 24$ is graphed in the xy-plane. If the point $(3, k)$ lies on the graph, what is the value of $k$?',
  choices:['4','12','8','−4'], ans:0, val:4,
  verify:'lin(3,-12)',
  viz:{ kind:'xy', line:{ m:-4/3, b:8 }, marks:[[3,4]],
        caption:'The point (3, 4) sits on 4x + 3y = 24' },
  steps:[
    { math:'4(3) + 3k = 24', note:'A point on the graph satisfies the equation', hi:'3k' },
    { math:'12 + 3k = 24',   note:'Evaluate the x term' },
    { math:'3k = 12',        note:'Subtract 12' },
    { math:'k = 4',          note:'Divide by 3', hi:'4' }
  ],
  why:'Substituting $x = 3$ gives $12 + 3k = 24$, so $3k = 12$ and $k = 4$.',
  trap:'Choosing 12 stops at $3k = 12$ without dividing by 3.' },

{ id:'M-ALG-LE2-013', sec:'M', dom:'ALG', skill:'LE2', band:3, fmt:'MC',
  concepts:['C-SLOPE','C-INTERCEPT'], trapAns:1,
  stem:'In the xy-plane, a line has an x-intercept of $(5, 0)$ and a y-intercept of $(0, -2)$. What is the slope of the line?',
  choices:['0.4','−0.4','2.5','−2.5'], ans:0, val:0.4,
  verify:'slope(5,0,0,-2)',
  viz:{ kind:'xy', line:{ m:0.4, b:-2 }, marks:[[5,0],[0,-2]],
        caption:'From (0, −2) up to (5, 0) is a rise of 2 over a run of 5' },
  steps:[
    { math:'m = $\\frac{0 - (-2)}{5 - 0}$', note:'Use the two intercepts as two points' },
    { math:'m = $\\frac{2}{5}$', note:'Subtracting a negative adds', hi:'2' },
    { math:'m = 0.4', note:'Both intercepts are negative-to-positive, so the slope rises', hi:'0.4' }
  ],
  why:'Between $(0, -2)$ and $(5, 0)$ the rise is 2 and the run is 5, so the slope is $0.4$.',
  trap:'Choosing −0.4 assumes a line with a negative y-intercept must fall, which is not what the two points show.' },

/* ══ ALGEBRA — linear functions ═════════════════════════════════════════ */

{ id:'M-ALG-LFN-009', sec:'M', dom:'ALG', skill:'LFN', band:1, fmt:'MC',
  concepts:['C-FUNCNOTATION'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = -3x + 11$. What is the value of $f(4)$?',
  choices:['−1','23','8','−12'], ans:0, val:-1,
  verify:'-3*4+11',
  viz:{ kind:'machine', rule:'−3x + 11', input:4, output:-1,
        caption:'Put 4 in, apply the rule, read the output' },
  steps:[
    { math:'f(4) = −3(4) + 11', note:'Substitute 4 for every x', hi:'4' },
    { math:'f(4) = −12 + 11',   note:'Multiply first' },
    { math:'f(4) = −1',         note:'Add', hi:'−1' }
  ],
  why:'Substituting gives $-3(4) + 11 = -12 + 11 = -1$.',
  trap:'Choosing 23 adds 12 instead of subtracting it, dropping the negative coefficient.' },

{ id:'M-ALG-LFN-010', sec:'M', dom:'ALG', skill:'LFN', band:2, fmt:'MC',
  concepts:['C-FUNCNOTATION'], trapAns:1,
  stem:'The function $g$ is defined by $g(x) = 7x - 2$. If $g(a) = 33$, what is the value of $a$?',
  choices:['5','33','7','31'], ans:0, val:5,
  verify:'lin2(7,-2,0,33)',
  viz:{ kind:'machine', rule:'7x − 2', input:5, output:33,
        caption:'Working backward: what input produces an output of 33?' },
  steps:[
    { math:'7a − 2 = 33', note:'Set the rule equal to the known output' },
    { math:'7a = 35',     note:'Add 2 to both sides', hi:'35' },
    { math:'a = 5',       note:'Divide by 7', hi:'5' }
  ],
  why:'Setting $7a - 2 = 33$ gives $7a = 35$, so $a = 5$.',
  trap:'Choosing 33 returns the output rather than the input the question asks for.' },

{ id:'M-ALG-LFN-011', sec:'M', dom:'ALG', skill:'LFN', band:2, fmt:'SPR',
  concepts:['C-INTERPRET','C-INTERCEPT'],
  stem:'A tank holds 480 liters and drains at a constant rate, so the volume remaining after $t$ minutes is $V = 480 - 15t$. After how many minutes is the tank empty?',
  ans:'32', val:32,
  verify:'lin(-15,480)',
  viz:{ kind:'xy', line:{ m:-15, b:480 }, marks:[[32,0]],
        caption:'The line falls from 480 and reaches zero at t = 32' },
  steps:[
    { math:'480 − 15t = 0', note:'Empty means the volume remaining is zero', hi:'0' },
    { math:'480 = 15t',     note:'Move the drained amount across' },
    { math:'t = 32',        note:'Divide by the drain rate', hi:'32' }
  ],
  why:'The tank is empty when $V = 0$, so $15t = 480$ and $t = 32$ minutes.',
  trap:'Dividing 480 by 480 or by 32 answers a different question; the rate is what divides the volume.' },

{ id:'M-ALG-LFN-012', sec:'M', dom:'ALG', skill:'LFN', band:3, fmt:'MC',
  concepts:['C-SLOPE','C-FUNCNOTATION'], trapAns:1,
  stem:'The function $f$ is linear. If $f(0) = -4$ and $f(3) = 8$, what is the value of $f(7)$?',
  choices:['24','12','28','20'], ans:0, val:24,
  verify:'-4 + slope(0,-4,3,8)*7',
  viz:{ kind:'xy', line:{ m:4, b:-4 }, marks:[[0,-4],[3,8],[7,24]],
        caption:'One steady rate of 4 per unit carries the line from −4 to 24' },
  steps:[
    { math:'rate = $\\frac{8 - (-4)}{3 - 0}$ = 4', note:'A linear function has one constant rate', hi:'4' },
    { math:'f(7) = −4 + 4(7)', note:'f(0) = −4 is the starting value' },
    { math:'f(7) = 24', note:'Evaluate', hi:'24' }
  ],
  why:'The rate is $(8 + 4) \\div 3 = 4$ per unit, so $f(7) = -4 + 4(7) = 24$.',
  trap:'Choosing 12 adds four more steps to $f(3) = 8$ but uses a step of 1 instead of 4.' },

{ id:'M-ALG-LFN-013', sec:'M', dom:'ALG', skill:'LFN', band:3, fmt:'MC',
  concepts:['C-SLOPE','C-INTERCEPT'], trapAns:1,
  stem:'The function $h$ is defined by $h(x) = mx + b$, where $m$ and $b$ are constants. If $h(2) = 9$ and $h(5) = 21$, what is the value of $m + b$?',
  choices:['5','4','9','13'], ans:0, val:5,
  verify:'slope(2,9,5,21) + (9 - slope(2,9,5,21)*2)',
  viz:{ kind:'xy', line:{ m:4, b:1 }, marks:[[2,9],[5,21],[0,1]],
        caption:'The line rises 4 per unit and meets the y-axis at 1' },
  steps:[
    { math:'m = $\\frac{21 - 9}{5 - 2}$ = 4', note:'The slope is m', hi:'4' },
    { math:'9 = 4(2) + b', note:'Substitute the point (2, 9)' },
    { math:'b = 1',        note:'Subtract 8', hi:'1' },
    { math:'m + b = 5',    note:'Add the two constants', hi:'5' }
  ],
  why:'The slope is $12 \\div 3 = 4$, and substituting $(2, 9)$ gives $b = 1$, so $m + b = 5$.',
  trap:'Choosing 4 reports the slope alone and never finds $b$.' },

/* ══ ALGEBRA — systems ══════════════════════════════════════════════════ */

{ id:'M-ALG-SYS-007', sec:'M', dom:'ALG', skill:'SYS', band:2, fmt:'MC',
  concepts:['C-SYSMEANING'], trapAns:1,
  stem:'If $3x + y = 14$ and $x + y = 6$, what is the value of $y$?',
  choices:['2','4','8','6'], ans:0, val:2,
  verify:'sys(3,1,14,1,1,6)[1]',
  viz:{ kind:'xy', lines:[{ m:-3, b:14 },{ m:-1, b:6 }], marks:[[4,2]],
        caption:'The one point on both lines is (4, 2)' },
  steps:[
    { math:'3x + y = 14', note:'First equation' },
    { math:'x + y = 6',   note:'Second equation' },
    { math:'2x = 8',      note:'Subtract the second from the first; y cancels', hi:'2x' },
    { math:'x = 4, so y = 2', note:'Substitute back into x + y = 6', hi:'2' }
  ],
  why:'Subtracting the equations eliminates $y$: $2x = 8$, so $x = 4$ and $y = 6 - 4 = 2$.',
  trap:'Choosing 4 reports $x$, which is found first but is not what the question asks for.' },

{ id:'M-ALG-SYS-008', sec:'M', dom:'ALG', skill:'SYS', band:3, fmt:'SPR',
  concepts:['C-SYSMEANING'],
  stem:'If $2x + 5y = 27$ and $2x - y = 3$, what is the value of $x$?',
  ans:'3.5', val:3.5,
  verify:'sys(2,5,27,2,-1,3)[0]',
  viz:{ kind:'xy', lines:[{ m:-0.4, b:5.4 },{ m:2, b:-3 }], marks:[[3.5,4]],
        caption:'The lines meet at (3.5, 4)' },
  steps:[
    { math:'2x + 5y = 27', note:'First equation' },
    { math:'2x − y = 3',   note:'The x terms match, so subtract' },
    { math:'6y = 24',      note:'Subtracting eliminates x', hi:'6y' },
    { math:'y = 4',        note:'Divide by 6' },
    { math:'2x − 4 = 3, so x = 3.5', note:'Substitute back', hi:'3.5' }
  ],
  why:'Subtracting the equations gives $6y = 24$, so $y = 4$. Then $2x = 7$ and $x = 3.5$.',
  trap:'Stopping at $y = 4$ answers the wrong variable.' },

{ id:'M-ALG-SYS-009', sec:'M', dom:'ALG', skill:'SYS', band:3, fmt:'MC',
  concepts:['C-SAMELINE','C-SYSMEANING'], trapAns:1,
  stem:'In the system $kx + 6y = 10$ and $2x + 3y = 7$, where $k$ is a constant, the system has no solution. What is the value of $k$?',
  choices:['4','2','6','12'], ans:0, val:4,
  verify:'2*6/3',
  viz:{ kind:'xy', lines:[{ m:-2/3, b:10/6 },{ m:-2/3, b:7/3 }],
        caption:'No solution means the lines are parallel: same slope, different intercepts' },
  steps:[
    { math:'no solution ⇒ parallel', note:'Two lines that never meet have the same slope', hi:'parallel' },
    { math:'$\\frac{k}{2}$ = $\\frac{6}{3}$', note:'Match the coefficients in the same ratio' },
    { math:'k = 4', note:'Solve the proportion', hi:'4' }
  ],
  why:'No solution means the lines are parallel, so the coefficients are proportional: $k \\div 2 = 6 \\div 3 = 2$, giving $k = 4$. The constants are not in that ratio, so the lines stay distinct.',
  trap:'Choosing 2 matches $k$ to the coefficient of $x$ in the other equation instead of scaling by the same factor as the $y$ terms.' },

/* ══ ALGEBRA — inequalities ═════════════════════════════════════════════ */

{ id:'M-ALG-LIQ-007', sec:'M', dom:'ALG', skill:'LIQ', band:2, fmt:'MC',
  concepts:['C-STRICTNESS'], trapAns:1,
  stem:'What is the least value of $x$ that satisfies $4x + 9 \\ge 2x + 21$?',
  choices:['6','12','5','15'], ans:0, val:6,
  verify:'lin2(4,9,2,21)',
  viz:{ kind:'numberline', point:6, open:false, dir:'right',
        caption:'x ≥ 6 — the circle is closed, so 6 itself is included' },
  steps:[
    { math:'4x + 9 ≥ 2x + 21', note:'Start' },
    { math:'2x + 9 ≥ 21',      note:'Subtract 2x from both sides', hi:'2x' },
    { math:'2x ≥ 12',          note:'Subtract 9 from both sides' },
    { math:'x ≥ 6',            note:'Divide by 2. The sign does not flip', hi:'6' }
  ],
  why:'Collecting terms gives $2x \\ge 12$, so $x \\ge 6$ and the least value is 6.',
  trap:'Choosing 12 stops at $2x \\ge 12$ without dividing by 2.' },

{ id:'M-ALG-LIQ-008', sec:'M', dom:'ALG', skill:'LIQ', band:3, fmt:'SPR',
  concepts:['C-STRICTNESS','C-CENTERSPREAD'],
  stem:'A student has scores of 88, 92, and 85 on the first three tests of a course. Each test is worth the same amount. What is the least score the student can earn on a fourth test to have an average of at least 90 for the four tests?',
  ans:'95', val:95,
  verify:'4*90-(88+92+85)',
  viz:{ kind:'bars', totalLabel:'360 points needed for a 90 average',
        parts:[{ label:'earned so far', value:265 },{ label:'still needed', value:95 }],
        caption:'Four tests at an average of 90 require 360 points in total' },
  steps:[
    { math:'4 × 90 = 360', note:'An average of 90 over four tests needs 360 points', hi:'360' },
    { math:'88 + 92 + 85 = 265', note:'Points already earned' },
    { math:'360 − 265 = 95', note:'What the fourth test must supply', hi:'95' }
  ],
  why:'Four tests averaging 90 require 360 points. The first three supply 265, so the fourth must supply at least 95.',
  trap:'Averaging the three known scores and comparing to 90 misses that the fourth score has to make up the whole shortfall, not part of it.' },

/* ══ ADVANCED MATH — equivalent expressions ═════════════════════════════ */

{ id:'M-ADV-EQX-016', sec:'M', dom:'ADV', skill:'EQX', band:1, fmt:'MC',
  concepts:['C-FACTORPAIR','C-DISTRIB'], trapAns:1,
  stem:'Which expression is equivalent to $(x - 6)(x + 2)$?',
  choices:['$x^{2} - 4x - 12$','$x^{2} + 4x - 12$','$x^{2} - 4x + 12$','$x^{2} - 12$'], ans:0,
  verify:'(3-6)*(3+2)', verifyKey:'3**2-4*3-12',
  viz:{ kind:'grid', rows:['x','− 6'], cols:['x','+ 2'],
        cells:[['x²','2x'],['−6x','−12']],
        caption:'Four products: 2x and −6x combine to −4x' },
  why:'The four products are $x^2$, $2x$, $-6x$, and $-12$. The middle terms combine to $-4x$.',
  trap:'Choosing $+4x$ takes the sign from the larger number rather than combining $+2$ and $-6$.' },

{ id:'M-ADV-EQX-017', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'MC',
  concepts:['C-SQUARE','C-DISTRIB'], trapAns:2,
  stem:'Which expression is equivalent to $(3x + 2)^{2}$?',
  choices:['$9x^{2} + 12x + 4$','$9x^{2} + 6x + 4$','$9x^{2} + 4$','$3x^{2} + 12x + 4$'], ans:0,
  verify:'(3*2+2)**2', verifyKey:'9*2**2+12*2+4',
  viz:{ kind:'grid', rows:['3x','+ 2'], cols:['3x','+ 2'],
        cells:[['9x²','6x'],['6x','+4']],
        caption:'Two identical middle terms of 6x combine to 12x' },
  why:'Squaring means multiplying the binomial by itself: $9x^2 + 6x + 6x + 4 = 9x^2 + 12x + 4$.',
  trap:'Dropping the middle term gives $9x^2 + 4$, which is what squaring each term separately would produce.' },

{ id:'M-ADV-EQX-018', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'SPR',
  concepts:['C-FACTORPAIR'],
  stem:'What is the product of the solutions to $x^{2} - 7x + 12 = 0$?',
  ans:'12', val:12,
  verify:'quad(1,-7,12)[0]*quad(1,-7,12)[1]',
  viz:{ kind:'grid', rows:['x','− 3'], cols:['x','− 4'],
        cells:[['x²','−4x'],['−3x','+12']],
        caption:'Two numbers multiplying to 12 and adding to −7: −3 and −4' },
  steps:[
    { math:'x² − 7x + 12 = 0', note:'Start' },
    { math:'(x − 3)(x − 4) = 0', note:'Product 12, sum −7', hi:'−3' },
    { math:'x = 3 or x = 4', note:'Set each factor to zero' },
    { math:'3 × 4 = 12', note:'Multiply the two solutions', hi:'12' }
  ],
  why:'The expression factors as $(x - 3)(x - 4)$, so the solutions are 3 and 4 and their product is 12.',
  trap:'Reporting 7 gives the sum of the solutions rather than the product.' },

{ id:'M-ADV-EQX-019', sec:'M', dom:'ADV', skill:'EQX', band:3, fmt:'MC',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'For $x \\neq -5$, which expression is equivalent to $\\frac{x^{2} - 25}{x + 5}$?',
  choices:['$x - 5$','$x + 5$','$x^{2} - 5$','$x$'], ans:0,
  verify:'(7**2-25)/(7+5)', verifyKey:'7-5',
  viz:{ kind:'grid', rows:['x','+ 5'], cols:['x','− 5'],
        cells:[['x²','−5x'],['5x','−25']],
        caption:'x² − 25 is (x + 5)(x − 5); the middle terms cancel' },
  why:'The numerator is a difference of squares, $(x + 5)(x - 5)$. Cancelling $(x + 5)$ leaves $x - 5$.',
  trap:'Choosing $x + 5$ keeps the factor that divides out instead of the one that remains.' },

{ id:'M-ADV-EQX-020', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'MC',
  concepts:['C-EXPONENTRULES'], trapAns:1,
  stem:'Which expression is equivalent to $(4x^{3})(3x^{5})$?',
  choices:['$12x^{8}$','$12x^{15}$','$7x^{8}$','$12x^{2}$'], ans:0,
  verify:'4*2**3 * 3*2**5', verifyKey:'12*2**8',
  viz:{ kind:'table', head:['step','coefficients','powers of x'],
        rows:[['given','4 and 3','x³ and x⁵'],['combine','4 × 3 = 12','3 + 5 = 8'],['result','12','x⁸']],
        caption:'Coefficients multiply; exponents add' },
  why:'Multiply the coefficients and add the exponents: $4 \\times 3 = 12$ and $x^{3 + 5} = x^{8}$.',
  trap:'Choosing $12x^{15}$ multiplies the exponents instead of adding them.' },

{ id:'M-ADV-EQX-021', sec:'M', dom:'ADV', skill:'EQX', band:3, fmt:'MC',
  concepts:['C-SQUARE','C-FACTORPAIR'], trapAns:1,
  stem:'In the expression $x^{2} + 10x + c$, $c$ is a constant. If the expression is the square of a binomial, what is the value of $c$?',
  choices:['25','100','5','10'], ans:0, val:25,
  verify:'(10/2)**2',
  viz:{ kind:'grid', rows:['x','+ 5'], cols:['x','+ 5'],
        cells:[['x²','5x'],['5x','+25']],
        caption:'(x + 5)² has two middle terms of 5x, which total the 10x given' },
  steps:[
    { math:'(x + a)² = x² + 2ax + a²', note:'The pattern for a squared binomial' },
    { math:'2a = 10, so a = 5', note:'Match the middle term', hi:'5' },
    { math:'c = a² = 25', note:'The constant is a squared', hi:'25' }
  ],
  why:'A squared binomial has the form $x^2 + 2ax + a^2$. Matching $2a = 10$ gives $a = 5$, so $c = 25$.',
  trap:'Choosing 100 squares the whole middle coefficient instead of half of it.' },

{ id:'M-ADV-EQX-022', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'MC',
  concepts:['C-DISTRIB','C-EXPONENTRULES'], trapAns:1,
  stem:'Which expression is equivalent to $2x(3x - 5)$?',
  choices:['$6x^{2} - 10x$','$6x^{2} - 5$','$6x - 10x$','$5x^{2} - 10x$'], ans:0,
  verify:'2*4*(3*4-5)', verifyKey:'6*4**2-10*4',
  viz:{ kind:'areamodel', height:'2x', widths:['3x','− 5'],
        caption:'2x times each term inside: 6x² and −10x' },
  why:'Distributing gives $2x \\cdot 3x = 6x^{2}$ and $2x \\cdot (-5) = -10x$.',
  trap:'Choosing $6x^{2} - 5$ multiplies only the first term inside the parentheses.' },

/* ══ ADVANCED MATH — nonlinear equations ════════════════════════════════ */

{ id:'M-ADV-NLE-015', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'MC',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'What is the positive solution to $x^{2} - 3x - 40 = 0$?',
  choices:['8','5','−5','40'], ans:0, val:8,
  verify:'quad(1,-3,-40)[1]',
  viz:{ kind:'grid', rows:['x','− 8'], cols:['x','+ 5'],
        cells:[['x²','5x'],['−8x','−40']],
        caption:'Two numbers multiplying to −40 and adding to −3: −8 and +5' },
  steps:[
    { math:'x² − 3x − 40 = 0', note:'Start' },
    { math:'(x − 8)(x + 5) = 0', note:'Product −40, sum −3', hi:'−8' },
    { math:'x = 8 or x = −5', note:'Set each factor to zero' },
    { math:'x = 8', note:'The question asks for the positive solution', hi:'8' }
  ],
  why:'Factoring gives $(x - 8)(x + 5) = 0$, so the solutions are 8 and $-5$.',
  trap:'Choosing 5 reads the factor $(x + 5)$ without reversing its sign.' },

{ id:'M-ADV-NLE-016', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'What is the smaller solution to $3x^{2} + 5x - 2 = 0$?',
  choices:['−2','2','$\\frac{1}{3}$','$-\\frac{1}{3}$'], ans:0, val:-2,
  verify:'quad(3,5,-2)[0]',
  viz:{ kind:'grid', rows:['3x','− 1'], cols:['x','+ 2'],
        cells:[['3x²','6x'],['−x','−2']],
        caption:'6x and −x combine to 5x, matching the middle term' },
  steps:[
    { math:'3x² + 5x − 2 = 0', note:'Start' },
    { math:'(3x − 1)(x + 2) = 0', note:'Check: 6x and −x give 5x', hi:'5x' },
    { math:'x = $\\frac{1}{3}$ or x = −2', note:'Set each factor to zero' },
    { math:'x = −2', note:'The smaller of the two', hi:'−2' }
  ],
  why:'Factoring gives $(3x - 1)(x + 2) = 0$, so $x = \\frac{1}{3}$ or $x = -2$. The smaller is $-2$.',
  trap:'Choosing 2 drops the sign; the factor $(x + 2)$ gives the solution $-2$.' },

{ id:'M-ADV-NLE-017', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'SPR',
  concepts:['C-EXTRANEOUS'],
  stem:'If $\\sqrt{3x - 5} = 4$, what is the value of $x$?',
  ans:'7', val:7,
  verify:'(16+5)/3',
  viz:{ kind:'machine', rule:'3x − 5', input:7, output:16,
        caption:'The inside must equal 16, the number whose square root is 4' },
  steps:[
    { math:'$\\sqrt{3x - 5}$ = 4', note:'Start' },
    { math:'3x − 5 = 16', note:'Square both sides to undo the radical', hi:'16' },
    { math:'3x = 21',     note:'Add 5' },
    { math:'x = 7',       note:'Divide by 3', hi:'7' }
  ],
  why:'Squaring both sides gives $3x - 5 = 16$, so $3x = 21$ and $x = 7$. Checking, $\\sqrt{16} = 4$.',
  trap:'Doubling instead of squaring gives $3x - 5 = 8$ and a value that fails the original equation.' },

{ id:'M-ADV-NLE-018', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-DISC'], trapAns:1,
  stem:'In the equation $x^{2} + kx + 16 = 0$, $k$ is a positive constant. If the equation has exactly one real solution, what is the value of $k$?',
  choices:['8','16','4','64'], ans:0, val:8,
  verify:'Math.sqrt(4*16)',
  viz:{ kind:'xy', curve:{ a:1, b:8, c:16 }, marks:[[-4,0]],
        caption:'With k = 8 the parabola touches the x-axis at exactly one point, (−4, 0)' },
  steps:[
    { math:'b² − 4ac = 0', note:'Exactly one real solution means the discriminant is zero', hi:'0' },
    { math:'k² − 4(1)(16) = 0', note:'Substitute a = 1 and c = 16' },
    { math:'k² = 64', note:'Move the constant across' },
    { math:'k = 8',   note:'The positive root, as the question specifies', hi:'8' }
  ],
  why:'One real solution requires $k^{2} - 64 = 0$, so $k^{2} = 64$ and the positive value is 8.',
  trap:'Choosing 16 copies the constant term rather than working through the discriminant.' },

{ id:'M-ADV-NLE-019', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-SYSMEANING','C-FACTORPAIR'], trapAns:1,
  stem:'The graphs of $y = x^{2} + 2$ and $y = 5x - 2$ intersect at two points in the xy-plane. What is the larger of the two x-coordinates?',
  choices:['4','1','18','5'], ans:0, val:4,
  verify:'quad(1,-5,4)[1]',
  viz:{ kind:'xy', curve:{ a:1, b:0, c:2 }, lines:[{ m:5, b:-2 }], marks:[[1,3],[4,18]],
        caption:'The parabola and the line cross at x = 1 and x = 4' },
  steps:[
    { math:'x² + 2 = 5x − 2', note:'The graphs meet where the y-values agree' },
    { math:'x² − 5x + 4 = 0', note:'Move everything to one side' },
    { math:'(x − 1)(x − 4) = 0', note:'Product 4, sum −5', hi:'−4' },
    { math:'x = 1 or x = 4', note:'The larger is 4', hi:'4' }
  ],
  why:'Setting the expressions equal gives $x^{2} - 5x + 4 = 0$, which factors to $(x - 1)(x - 4)$.',
  trap:'Choosing 18 reports the y-coordinate at that intersection rather than the x-coordinate.' },

{ id:'M-ADV-NLE-020', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'SPR',
  concepts:['C-FACTORPAIR'],
  stem:'If $x^{2} = 12x$ and $x \\neq 0$, what is the value of $x$?',
  ans:'12', val:12,
  verify:'quad(1,-12,0)[1]',
  viz:{ kind:'grid', rows:['x'], cols:['x','− 12'],
        cells:[['x²','−12x']],
        caption:'x² − 12x is x(x − 12), so the solutions are 0 and 12' },
  steps:[
    { math:'x² = 12x',    note:'Start' },
    { math:'x² − 12x = 0', note:'Move everything to one side. Do not divide by x', hi:'0' },
    { math:'x(x − 12) = 0', note:'Factor out the common x' },
    { math:'x = 12',      note:'x = 0 is excluded by the condition given', hi:'12' }
  ],
  why:'Rearranging gives $x(x - 12) = 0$, so $x = 0$ or $x = 12$. The condition rules out 0.',
  trap:'Dividing both sides by $x$ reaches 12 but silently discards $x = 0$, which is why the problem excludes it explicitly.' },

{ id:'M-ADV-NLE-021', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-SQUARE'], trapAns:1,
  stem:'What is the sum of the solutions to $(x - 3)^{2} = 49$?',
  choices:['6','10','14','−4'], ans:0, val:6,
  verify:'(3+7)+(3-7)',
  viz:{ kind:'numberline', point:3, open:false, dir:'none',
        marks:[-4,3,10],
        caption:'The two solutions sit 7 to each side of 3, at −4 and 10' },
  steps:[
    { math:'(x − 3)² = 49', note:'Start' },
    { math:'x − 3 = 7 or x − 3 = −7', note:'A square root has two signs', hi:'−7' },
    { math:'x = 10 or x = −4', note:'Add 3 to each' },
    { math:'10 + (−4) = 6', note:'Add the solutions', hi:'6' }
  ],
  why:'Taking the square root gives $x - 3 = \\pm 7$, so $x = 10$ or $x = -4$, and the sum is 6.',
  trap:'Choosing 10 takes only the positive root and forgets that a square has two solutions.' },

/* ══ ADVANCED MATH — nonlinear functions ════════════════════════════════ */

{ id:'M-ADV-NLF-015', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-VERTEXFORM'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = x^{2} + 6x + 5$. What is the x-coordinate of the vertex of the graph of $f$?',
  choices:['−3','3','6','−6'], ans:0, val:-3,
  verify:'-6/(2*1)',
  viz:{ kind:'xy', curve:{ a:1, b:6, c:5 }, marks:[[-3,-4]],
        caption:'The parabola turns at x = −3, halfway between its two x-intercepts' },
  steps:[
    { math:'x = $\\frac{-b}{2a}$', note:'The vertex sits on the axis of symmetry' },
    { math:'x = $\\frac{-6}{2(1)}$', note:'Substitute a = 1 and b = 6', hi:'−6' },
    { math:'x = −3', note:'Divide', hi:'−3' }
  ],
  why:'The axis of symmetry is at $x = -b \\div 2a = -6 \\div 2 = -3$.',
  trap:'Choosing 3 keeps the sign of $b$ instead of negating it.' },

{ id:'M-ADV-NLF-016', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-VERTEXFORM'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = -2(x + 1)^{2} + 8$. What is the maximum value of $f(x)$?',
  choices:['8','−1','1','−2'], ans:0, val:8,
  verify:'-2*(-1+1)**2 + 8',
  viz:{ kind:'xy', curve:{ a:-2, b:-4, c:6 }, marks:[[-1,8]],
        caption:'The highest point is (−1, 8); the negative coefficient turns the parabola downward' },
  steps:[
    { math:'−2(x + 1)² ≤ 0', note:'A square is never negative, so −2 times it is never positive', hi:'≤ 0' },
    { math:'largest when x = −1', note:'The squared term is zero only at x = −1' },
    { math:'f(−1) = 0 + 8 = 8', note:'What is left is the constant', hi:'8' }
  ],
  why:'The squared term is largest at zero, which happens when $x = -1$. Then $f(-1) = 8$.',
  trap:'Choosing −1 reports where the maximum occurs rather than what the maximum value is.' },

{ id:'M-ADV-NLF-017', sec:'M', dom:'ADV', skill:'NLF', band:1, fmt:'MC',
  concepts:['C-EXPRATE','C-FUNCNOTATION'], trapAns:1,
  stem:'The function $g$ is defined by $g(x) = 5 \\cdot 3^{x}$. What is the value of $g(2)$?',
  choices:['45','225','30','15'], ans:0, val:45,
  verify:'5*3**2',
  viz:{ kind:'table', head:['x','3ˣ','g(x)'],
        rows:[['0','1','5'],['1','3','15'],['2','9','45'],['3','27','135']],
        caption:'Each step multiplies the previous output by 3' },
  steps:[
    { math:'g(2) = 5 · 3²', note:'Substitute 2 for x' },
    { math:'3² = 9',        note:'Evaluate the power first', hi:'9' },
    { math:'5 × 9 = 45',    note:'Then multiply by the coefficient', hi:'45' }
  ],
  why:'Evaluate the power before multiplying: $3^{2} = 9$, and $5 \\times 9 = 45$.',
  trap:'Choosing 225 multiplies 5 by 3 first and then squares, which reverses the order of operations.' },

{ id:'M-ADV-NLF-018', sec:'M', dom:'ADV', skill:'NLF', band:3, fmt:'SPR',
  concepts:['C-EXPRATE'],
  stem:'A sample contains 800 milligrams of a substance, and half of what remains decays every 5 years. How many milligrams remain after 20 years?',
  ans:'50', val:50,
  verify:'800*(1/2)**(20/5)',
  viz:{ kind:'table', head:['years','halvings','milligrams'],
        rows:[['0','0','800'],['5','1','400'],['10','2','200'],['15','3','100'],['20','4','50']],
        caption:'20 years is four halving periods, not twenty' },
  steps:[
    { math:'20 ÷ 5 = 4', note:'Count the halving periods, not the years', hi:'4' },
    { math:'800 ÷ 2⁴',   note:'Each period halves what is left' },
    { math:'800 ÷ 16 = 50', note:'Evaluate', hi:'50' }
  ],
  why:'Twenty years is four halving periods, so the amount remaining is $800 \\div 2^{4} = 50$ milligrams.',
  trap:'Halving once for each year treats 20 years as twenty periods and gives a value near zero.' },

{ id:'M-ADV-NLF-019', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-FACTORPAIR','C-INTERPRET'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = x^{2} - 16$. What is the sum of the x-coordinates of the x-intercepts of the graph of $f$?',
  choices:['0','8','16','−16'], ans:0, val:0,
  verify:'quad(1,0,-16)[0]+quad(1,0,-16)[1]',
  viz:{ kind:'xy', curve:{ a:1, b:0, c:-16 }, marks:[[-4,0],[4,0]],
        caption:'The two crossings sit at −4 and 4, symmetric about the y-axis' },
  steps:[
    { math:'x² − 16 = 0', note:'An x-intercept has f(x) = 0' },
    { math:'(x + 4)(x − 4) = 0', note:'A difference of squares' },
    { math:'x = −4 or x = 4', note:'Two crossings, equally far from zero' },
    { math:'−4 + 4 = 0', note:'Add them', hi:'0' }
  ],
  why:'The intercepts are at $x = -4$ and $x = 4$, and their sum is 0.',
  trap:'Choosing 8 adds the distances from the origin and ignores that one intercept is negative.' },

{ id:'M-ADV-NLF-020', sec:'M', dom:'ADV', skill:'NLF', band:3, fmt:'MC',
  concepts:['C-EXPRATE','C-PERCENTCHANGE'], trapAns:1,
  stem:'The value of an investment in dollars after $t$ years is given by $V(t) = 250(1.06)^{t}$. By what percentage does the value increase each year?',
  choices:['6','106','250','1.06'], ans:0, val:6,
  verify:'(1.06-1)*100',
  viz:{ kind:'table', head:['t','value','change'],
        rows:[['0','$250.00','—'],['1','$265.00','+6%'],['2','$280.90','+6%'],['3','$297.75','+6%']],
        caption:'Each year the value is multiplied by 1.06' },
  steps:[
    { math:'V(t) = 250(1.06)ᵗ', note:'Start' },
    { math:'1.06 is the multiplier', note:'The base of the exponential is the yearly factor', hi:'1.06' },
    { math:'1.06 − 1 = 0.06', note:'The whole is 1; the growth is what exceeds it' },
    { math:'6%', note:'Convert to a percentage', hi:'6' }
  ],
  why:'The base 1.06 multiplies the value each year, and the increase is $1.06 - 1 = 0.06$, or 6%.',
  trap:'Choosing 106 reports the whole multiplier as a percentage rather than the growth above 100%.' },

/* ══ PROBLEM-SOLVING AND DATA ANALYSIS ══════════════════════════════════ */

{ id:'M-PSD-RRP-005', sec:'M', dom:'PSD', skill:'RRP', band:2, fmt:'MC',
  concepts:['C-PROPORTION','C-SCALEFACTOR'], trapAns:1,
  stem:'On a map, a distance of 1 centimeter represents an actual distance of 25 kilometers. Two cities are 7.4 centimeters apart on the map. What is the actual distance between the cities, in kilometers?',
  choices:['185','32.4','3.4','740'], ans:0, val:185,
  verify:'7.4*25',
  viz:{ kind:'table', head:['map','actual'],
        rows:[['1 cm','25 km'],['2 cm','50 km'],['7.4 cm','185 km']],
        caption:'Every centimeter on the map stands for the same 25 kilometers' },
  steps:[
    { math:'1 cm → 25 km', note:'The scale is a fixed rate' },
    { math:'7.4 × 25',     note:'Multiply the map distance by the rate' },
    { math:'185 km',       note:'Evaluate', hi:'185' }
  ],
  why:'Each centimeter stands for 25 kilometers, so $7.4 \\times 25 = 185$ kilometers.',
  trap:'Choosing 32.4 adds 25 and 7.4 instead of multiplying, which mixes two different units.' },

{ id:'M-PSD-PCT-006', sec:'M', dom:'PSD', skill:'PCT', band:2, fmt:'MC',
  concepts:['C-PARTWHOLE'], trapAns:1,
  stem:'The number 45 is what percent of 180?',
  choices:['25','40','400','135'], ans:0, val:25,
  verify:'pct(45,180)',
  viz:{ kind:'bars', totalLabel:'180',
        parts:[{ label:'45', value:45 },{ label:'the rest', value:135 }],
        caption:'45 out of 180 is one quarter of the whole' },
  steps:[
    { math:'$\\frac{45}{180}$', note:'The part goes over the whole', hi:'180' },
    { math:'= 0.25',            note:'Divide' },
    { math:'= 25%',             note:'Multiply by 100', hi:'25' }
  ],
  why:'$45 \\div 180 = 0.25$, which is 25 percent.',
  trap:'Choosing 400 divides 180 by 45, putting the whole over the part.' },

{ id:'M-PSD-ODV-006', sec:'M', dom:'PSD', skill:'ODV', band:3, fmt:'SPR',
  concepts:['C-CENTERSPREAD'],
  stem:'For the data set 3, 5, 5, 8, 14, what is the value of the mean minus the median?',
  ans:'2', val:2,
  verify:'mean([3,5,5,8,14]) - median([3,5,5,8,14])',
  viz:{ kind:'numberline', point:7, open:false, dir:'none',
        marks:[3,5,5,8,14],
        caption:'The median is the middle value, 5; the mean sits at 7, pulled right by the 14' },
  steps:[
    { math:'sum = 3 + 5 + 5 + 8 + 14 = 35', note:'Add every value' },
    { math:'mean = 35 ÷ 5 = 7', note:'Divide by how many values there are', hi:'7' },
    { math:'median = 5', note:'The middle value once the list is in order', hi:'5' },
    { math:'7 − 5 = 2', note:'Subtract in the order the question gives', hi:'2' }
  ],
  why:'The mean is $35 \\div 5 = 7$ and the median is 5, so the difference is 2.',
  trap:'A single large value pulls the mean but not the median, which is why they differ here.' },

{ id:'M-PSD-TDV-005', sec:'M', dom:'PSD', skill:'TDV', band:3, fmt:'MC',
  concepts:['C-LINEFIT','C-INTERPRET'], trapAns:1,
  stem:'A line of best fit for a scatterplot is given by $y = -1.5x + 40$. Based on this model, what is the predicted value of $y$ when $x = 12$?',
  choices:['22','58','40','18'], ans:0, val:22,
  verify:'-1.5*12+40',
  viz:{ kind:'xy', line:{ m:-1.5, b:40 }, marks:[[12,22]],
        caption:'At x = 12 the line of best fit has fallen to y = 22' },
  steps:[
    { math:'y = −1.5(12) + 40', note:'Substitute 12 for x' },
    { math:'y = −18 + 40',      note:'Multiply before adding', hi:'−18' },
    { math:'y = 22',            note:'Add', hi:'22' }
  ],
  why:'Substituting gives $-1.5(12) + 40 = -18 + 40 = 22$.',
  trap:'Choosing 58 adds 18 rather than subtracting it, treating the negative slope as positive.' },

{ id:'M-PSD-PRB-006', sec:'M', dom:'PSD', skill:'PRB', band:3, fmt:'MC',
  concepts:['C-CONDPROB','C-PARTWHOLE'], trapAns:1, stimulus:true,
  stem:'A survey of 150 residents recorded whether each owns a bicycle and whether each owns a car. If a resident who owns a bicycle is selected at random, what is the probability that the resident also owns a car?',
  choices:['0.4','0.16','0.6','0.24'], ans:0, val:0.4,
  verify:'24/60',
  viz:{ kind:'table', head:['','Owns a car','No car','Total'],
        rows:[['Owns a bicycle','24','36','60'],['No bicycle','66','24','90'],['Total','90','60','150']],
        highlightRow:0,
        caption:'Survey of 150 residents' },
  steps:[
    { math:'whole = 60', note:'The selection is restricted to bicycle owners', hi:'60' },
    { math:'part = 24',  note:'Bicycle owners who also own a car' },
    { math:'24 ÷ 60 = 0.4', note:'Divide the part by the restricted whole', hi:'0.4' }
  ],
  why:'The selection is limited to the 60 bicycle owners, and 24 of them own a car, so the probability is $24 \\div 60 = 0.4$.',
  trap:'Choosing 0.16 divides 24 by all 150 residents and ignores the restriction to bicycle owners.' },

{ id:'M-PSD-INS-004', sec:'M', dom:'PSD', skill:'INS', band:3, fmt:'MC',
  concepts:['C-MARGINERROR'], trapAns:1,
  stem:'A random sample of households in a county reported a mean weekly grocery expense of $42, with an associated margin of error of $3. Which value is the upper bound of the plausible range for the mean weekly grocery expense of all households in the county?',
  choices:['45','42','39','48'], ans:0, val:45,
  verify:'42+3',
  viz:{ kind:'numberline', point:42, open:false, dir:'none',
        marks:[39,42,45],
        caption:'The plausible range runs 3 to each side of the sample mean of 42' },
  steps:[
    { math:'sample mean = 42', note:'What this sample measured' },
    { math:'margin of error = 3', note:'How far the true mean may plausibly sit from it' },
    { math:'42 + 3 = 45', note:'The upper end of the range', hi:'45' }
  ],
  why:'The plausible range runs from $42 - 3 = 39$ to $42 + 3 = 45$, so the upper bound is 45.',
  trap:'Choosing 48 adds twice the margin, using the full width of the range instead of half of it.' },

/* ══ GEOMETRY AND TRIGONOMETRY ══════════════════════════════════════════ */

{ id:'M-GEO-ARV-009', sec:'M', dom:'GEO', skill:'ARV', band:2, fmt:'SPR',
  concepts:['C-PRISMVOLUME','C-CIRCLEPARTS'],
  stem:'A right circular cylinder has a radius of 4 centimeters and a height of 9 centimeters. The volume of the cylinder is $k\\pi$ cubic centimeters. What is the value of $k$?',
  ans:'144', val:144,
  verify:'4**2*9',
  viz:{ kind:'circle', r:4, rLabel:'4',
        caption:'The base is a circle of radius 4; the cylinder is that base stacked 9 high' },
  steps:[
    { math:'V = πr²h', note:'Volume of a cylinder' },
    { math:'V = π(4²)(9)', note:'Substitute the radius and height', hi:'4²' },
    { math:'V = π(16)(9)', note:'Square the radius first' },
    { math:'V = 144π, so k = 144', note:'Multiply', hi:'144' }
  ],
  why:'Volume is $\\pi r^{2} h = \\pi (16)(9) = 144\\pi$, so $k = 144$.',
  trap:'Doubling the radius instead of squaring it gives 72 and halves the true volume.' },

{ id:'M-GEO-ARV-010', sec:'M', dom:'GEO', skill:'ARV', band:3, fmt:'MC',
  concepts:['C-SQUARE','C-PRISMVOLUME'], trapAns:1,
  stem:'The volume of a cube is 512 cubic centimeters. What is the surface area of the cube, in square centimeters?',
  choices:['384','64','512','256'], ans:0, val:384,
  verify:'6*Math.cbrt(512)**2',
  viz:{ kind:'table', head:['step','work','result'],
        rows:[['edge','∛512','8 cm'],['one face','8²','64 cm²'],['six faces','6 × 64','384 cm²']],
        caption:'A cube has six identical square faces' },
  steps:[
    { math:'edge³ = 512', note:'Volume of a cube is the edge cubed' },
    { math:'edge = 8',    note:'Take the cube root', hi:'8' },
    { math:'one face = 8² = 64', note:'Each face is a square' },
    { math:'6 × 64 = 384', note:'Six faces in all', hi:'384' }
  ],
  why:'The edge is $\\sqrt[3]{512} = 8$, each face has area 64, and six faces give 384 square centimeters.',
  trap:'Choosing 64 stops at the area of one face without multiplying by six.' },

{ id:'M-GEO-LAT-007', sec:'M', dom:'GEO', skill:'LAT', band:2, fmt:'MC',
  concepts:['C-ANGLESUM'], trapAns:1,
  stem:'Two angles are supplementary. The measure of one angle is 4 times the measure of the other. What is the measure, in degrees, of the smaller angle?',
  choices:['36','144','45','30'], ans:0, val:36,
  verify:'180/5',
  viz:{ kind:'bars', totalLabel:'180° total',
        parts:[{ label:'smaller angle', value:36 },{ label:'4 times as large', value:144 }],
        caption:'Supplementary angles total 180°, split here in a 1-to-4 ratio' },
  steps:[
    { math:'x + 4x = 180', note:'Supplementary angles total 180°', hi:'180' },
    { math:'5x = 180',     note:'Combine like terms' },
    { math:'x = 36',       note:'Divide by 5', hi:'36' }
  ],
  why:'The two angles are $x$ and $4x$, and they total 180°, so $5x = 180$ and $x = 36$.',
  trap:'Choosing 144 reports the larger angle when the question asks for the smaller.' },

{ id:'M-GEO-RTT-008', sec:'M', dom:'GEO', skill:'RTT', band:2, fmt:'MC',
  concepts:['C-PYTHAG'], trapAns:1,
  stem:'In a right triangle, the hypotenuse has length 13 and one leg has length 5. What is the length of the other leg?',
  choices:['12','8','18','14'], ans:0, val:12,
  verify:'leg(13,5)',
  viz:{ kind:'triangle', legs:[12,5], labels:{ a:'?', b:'5', c:'13' },
        caption:'The hypotenuse is the longest side, so the missing leg is shorter than 13' },
  steps:[
    { math:'5² + b² = 13²', note:'The hypotenuse goes alone on one side' },
    { math:'25 + b² = 169', note:'Square the known lengths', hi:'169' },
    { math:'b² = 144',      note:'Subtract 25' },
    { math:'b = 12',        note:'Take the positive square root', hi:'12' }
  ],
  why:'$13^{2} - 5^{2} = 169 - 25 = 144$, and $\\sqrt{144} = 12$.',
  trap:'Choosing 8 subtracts the lengths directly instead of subtracting their squares.' },

{ id:'M-GEO-RTT-009', sec:'M', dom:'GEO', skill:'RTT', band:3, fmt:'SPR',
  concepts:['C-SOHCAHTOA','C-SPECIALTRI'],
  stem:'In a right triangle, one acute angle measures 30 degrees and the hypotenuse has length 20. What is the length of the side opposite the 30-degree angle?',
  ans:'10', val:10, tol:0.001,
  verify:'20*sin(30)',
  viz:{ kind:'triangle', legs:[17.32,10], labels:{ a:'?', b:'10', c:'20' },
        caption:'In a 30-60-90 triangle the side opposite 30° is half the hypotenuse' },
  steps:[
    { math:'sin(30°) = $\\frac{opposite}{hypotenuse}$', note:'Sine pairs the opposite side with the hypotenuse' },
    { math:'0.5 = $\\frac{opposite}{20}$', note:'sin(30°) is exactly one half', hi:'0.5' },
    { math:'opposite = 10', note:'Multiply both sides by 20', hi:'10' }
  ],
  why:'$\\sin(30°) = 0.5$, so the opposite side is $0.5 \\times 20 = 10$.',
  trap:'Using the side adjacent to the 30-degree angle instead gives about 17.3, which is the longer leg.' },

{ id:'M-GEO-CIR-008', sec:'M', dom:'GEO', skill:'CIR', band:3, fmt:'MC',
  concepts:['C-CIRCLEEQ','C-SQUARE'], trapAns:1,
  stem:'In the xy-plane, a circle has the equation $x^{2} + y^{2} - 6x + 8y = 0$. What is the radius of the circle?',
  choices:['5','25','3','10'], ans:0, val:5,
  verify:'Math.sqrt(9+16)',
  viz:{ kind:'circle', r:5, rLabel:'5',
        caption:'Completing the square rewrites the equation as (x − 3)² + (y + 4)² = 25' },
  steps:[
    { math:'x² − 6x + y² + 8y = 0', note:'Group the x terms and the y terms' },
    { math:'(x − 3)² − 9 + (y + 4)² − 16 = 0', note:'Complete the square in each variable', hi:'−9' },
    { math:'(x − 3)² + (y + 4)² = 25', note:'Move the constants across' },
    { math:'r = 5', note:'The right-hand side is r²', hi:'5' }
  ],
  why:'Completing the square gives $(x - 3)^{2} + (y + 4)^{2} = 25$, so $r^{2} = 25$ and $r = 5$.',
  trap:'Choosing 25 reports $r^{2}$ rather than $r$.' }

);
