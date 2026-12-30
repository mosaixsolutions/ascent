/* ==========================================================================
   MATH — THIRD BATCH (53 items)

   Algebra 21 · Advanced Math 20 · Problem-Solving and Data Analysis 6 ·
   Geometry and Trigonometry 6. Grid-ins are 13 of 53.

   Answers validated against plans/math-batch-3.json before the prose was
   written, and the written file re-checked against that same plan.
   ========================================================================== */

ITEMS.push(

/* ══ ALGEBRA — linear equations in one variable ═════════════════════════ */

{ id:'M-ALG-LE1-016', sec:'M', dom:'ALG', skill:'LE1', band:1, fmt:'MC',
  concepts:['C-BALANCE'], trapAns:1,
  stem:'If $9x - 4 = 5x + 16$, what is the value of $x$?',
  choices:['5','3','20','12'], ans:0, val:5,
  verify:'lin2(9,-4,5,16)',
  viz:{ kind:'balance', left:'9x − 4', right:'5x + 16',
        caption:'Taking 5x from each side leaves the two sides still equal' },
  steps:[
    { math:'9x − 4 = 5x + 16', note:'Start' },
    { math:'4x − 4 = 16',      note:'Subtract 5x from both sides', hi:'4x' },
    { math:'4x = 20',          note:'Add 4 to both sides', hi:'20' },
    { math:'x = 5',            note:'Divide by 4', hi:'5' }
  ],
  why:'Subtracting $5x$ leaves $4x - 4 = 16$. Adding 4 gives $4x = 20$, so $x = 5$.',
  trap:'Choosing 3 subtracts 4 from 16 instead of adding it when clearing the constant.' },

{ id:'M-ALG-LE1-017', sec:'M', dom:'ALG', skill:'LE1', band:2, fmt:'MC',
  concepts:['C-DISTRIB','C-BALANCE'], trapAns:1,
  stem:'If $2(4x - 1) = 6x + 10$, what is the value of $x$?',
  choices:['6','4','12','5'], ans:0, val:6,
  verify:'lin2(8,-2,6,10)',
  viz:{ kind:'areamodel', height:'2', widths:['4x','− 1'],
        caption:'2(4x − 1) gives 8x and −2' },
  steps:[
    { math:'2(4x − 1) = 6x + 10', note:'Start' },
    { math:'8x − 2 = 6x + 10',    note:'Distribute the 2 across both terms', hi:'8x − 2' },
    { math:'2x − 2 = 10',         note:'Subtract 6x from both sides', hi:'2x' },
    { math:'2x = 12',             note:'Add 2 to both sides' },
    { math:'x = 6',               note:'Divide by 2', hi:'6' }
  ],
  why:'Distributing gives $8x - 2 = 6x + 10$, so $2x = 12$ and $x = 6$.',
  trap:'Choosing 4 subtracts 2 from 10 rather than adding it to both sides.' },

{ id:'M-ALG-LE1-018', sec:'M', dom:'ALG', skill:'LE1', band:2, fmt:'SPR',
  concepts:['C-DISTRIB','C-BALANCE'],
  stem:'If $7x + 3 = 4(x + 6)$, what is the value of $x$?',
  ans:'7', val:7,
  verify:'lin2(7,3,4,24)',
  viz:{ kind:'areamodel', height:'4', widths:['x','+ 6'],
        caption:'4(x + 6) is one rectangle cut in two: 4x and 24' },
  steps:[
    { math:'7x + 3 = 4(x + 6)', note:'Start' },
    { math:'7x + 3 = 4x + 24',  note:'Distribute the 4 across both terms', hi:'4x + 24' },
    { math:'3x + 3 = 24',       note:'Subtract 4x from both sides', hi:'3x' },
    { math:'3x = 21',           note:'Subtract 3 from both sides' },
    { math:'x = 7',             note:'Divide by 3', hi:'7' }
  ],
  why:'Distributing gives $7x + 3 = 4x + 24$, so $3x = 21$ and $x = 7$.',
  trap:'Distributing the 4 onto only the $x$ leaves $4x + 6$ and gives a different value.' },

{ id:'M-ALG-LE1-019', sec:'M', dom:'ALG', skill:'LE1', band:3, fmt:'MC',
  concepts:['C-DISTRIB','C-BALANCE'], trapAns:1,
  stem:'If $\\frac{3x + 2}{4} = \\frac{x + 8}{2}$, what is the value of $x$?',
  choices:['14','6','28','−14'], ans:0, val:14,
  verify:'lin2(6,4,4,32)',
  viz:{ kind:'balance', left:'6x + 4', right:'4x + 32',
        caption:'Cross-multiplying turns two fractions into one linear equation' },
  steps:[
    { math:'$\\frac{3x + 2}{4}$ = $\\frac{x + 8}{2}$', note:'Start' },
    { math:'2(3x + 2) = 4(x + 8)', note:'Cross-multiply', hi:'2(3x + 2)' },
    { math:'6x + 4 = 4x + 32',     note:'Distribute on both sides' },
    { math:'2x = 28, so x = 14',   note:'Collect and divide', hi:'14' }
  ],
  why:'Cross-multiplying gives $2(3x + 2) = 4(x + 8)$, which expands to $6x + 4 = 4x + 32$, so $x = 14$.',
  trap:'Choosing 6 divides 28 by the wrong coefficient, using 4 rather than the 2 that remains.' },

{ id:'M-ALG-LE1-020', sec:'M', dom:'ALG', skill:'LE1', band:3, fmt:'SPR',
  concepts:['C-BALANCE'],
  stem:'If $0.25x - 1.5 = 0.1x + 0.9$, what is the value of $x$?',
  ans:'16', val:16,
  verify:'lin2(0.25,-1.5,0.1,0.9)',
  viz:{ kind:'balance', left:'0.25x − 1.5', right:'0.1x + 0.9',
        caption:'Decimals follow the same rules whole numbers do' },
  steps:[
    { math:'0.25x − 1.5 = 0.1x + 0.9', note:'Start' },
    { math:'0.15x − 1.5 = 0.9', note:'Subtract 0.1x from both sides', hi:'0.15x' },
    { math:'0.15x = 2.4',       note:'Add 1.5 to both sides' },
    { math:'x = 16',            note:'Divide by 0.15', hi:'16' }
  ],
  why:'Collecting terms gives $0.15x = 2.4$, so $x = 16$.',
  trap:'Dividing 2.4 by 1.5 instead of 0.15 gives 1.6, a factor of ten too small.' },

/* ══ ALGEBRA — linear equations in two variables ════════════════════════ */

{ id:'M-ALG-LE2-014', sec:'M', dom:'ALG', skill:'LE2', band:1, fmt:'MC',
  concepts:['C-SLOPE'], trapAns:1,
  stem:'A line passes through the points $(4, -3)$ and $(8, 5)$ in the xy-plane. What is the slope of the line?',
  choices:['2','0.5','−2','8'], ans:0, val:2,
  verify:'slope(4,-3,8,5)',
  viz:{ kind:'xy', line:{ m:2, b:-11 }, marks:[[4,-3],[8,5]],
        caption:'From (4, −3) to (8, 5) the rise is 8 and the run is 4' },
  steps:[
    { math:'m = $\\frac{5 - (-3)}{8 - 4}$', note:'Change in y over change in x' },
    { math:'m = $\\frac{8}{4}$', note:'Subtracting a negative adds', hi:'8' },
    { math:'m = 2', note:'Divide', hi:'2' }
  ],
  why:'The rise is $5 - (-3) = 8$ and the run is $8 - 4 = 4$, so the slope is 2.',
  trap:'Inverting the ratio gives 0.5 — run over rise instead of rise over run.' },

{ id:'M-ALG-LE2-015', sec:'M', dom:'ALG', skill:'LE2', band:2, fmt:'MC',
  concepts:['C-INTERCEPT'], trapAns:1,
  stem:'The equation $7x + 2y = 42$ is graphed in the xy-plane. What is the x-coordinate of the x-intercept of the graph?',
  choices:['6','21','42','−6'], ans:0, val:6,
  verify:'lin(7,-42)',
  viz:{ kind:'xy', line:{ m:-3.5, b:21 }, marks:[[6,0]],
        caption:'7x + 2y = 42 crosses the x-axis at (6, 0), where y = 0' },
  steps:[
    { math:'7x + 2(0) = 42', note:'At an x-intercept the y-coordinate is 0', hi:'0' },
    { math:'7x = 42',        note:'The y term drops out' },
    { math:'x = 6',          note:'Divide by 7', hi:'6' }
  ],
  why:'Setting $y = 0$ gives $7x = 42$, so $x = 6$.',
  trap:'Choosing 21 sets $x = 0$ instead and reports the y-intercept.' },

{ id:'M-ALG-LE2-016', sec:'M', dom:'ALG', skill:'LE2', band:2, fmt:'SPR',
  concepts:['C-SLOPE'],
  stem:'In the xy-plane, a line with slope 5 passes through the point $(2, 3)$. What is the y-coordinate of the point on the line whose x-coordinate is 6?',
  ans:'23', val:23,
  verify:'3 + 5*(6-2)',
  viz:{ kind:'xy', line:{ m:5, b:-7 }, marks:[[2,3],[6,23]],
        caption:'Four steps right from (2, 3) lifts the line 20, landing at (6, 23)' },
  steps:[
    { math:'run = 6 − 2 = 4', note:'How far to move right' },
    { math:'rise = 5 × 4 = 20', note:'Slope times run', hi:'20' },
    { math:'y = 3 + 20 = 23', note:'Add the change to the starting y', hi:'23' }
  ],
  why:'Moving 4 units right changes $y$ by $5 \\times 4 = 20$, so $y = 3 + 20 = 23$.',
  trap:'Using the x-value 6 as the run instead of the difference gives 33.' },

{ id:'M-ALG-LE2-017', sec:'M', dom:'ALG', skill:'LE2', band:3, fmt:'MC',
  concepts:['C-SAMELINE'], trapAns:1,
  stem:'The equation $3x - 4y = 24$ is graphed in the xy-plane. If the point $(12, k)$ lies on the graph, what is the value of $k$?',
  choices:['3','12','−3','9'], ans:0, val:3,
  verify:'lin(-4,12)',
  viz:{ kind:'xy', line:{ m:0.75, b:-6 }, marks:[[12,3]],
        caption:'The point (12, 3) sits on 3x − 4y = 24' },
  steps:[
    { math:'3(12) − 4k = 24', note:'A point on the graph satisfies the equation', hi:'4k' },
    { math:'36 − 4k = 24',    note:'Evaluate the x term' },
    { math:'−4k = −12',       note:'Subtract 36 from both sides' },
    { math:'k = 3',           note:'Divide by −4; two negatives give a positive', hi:'3' }
  ],
  why:'Substituting $x = 12$ gives $36 - 4k = 24$, so $-4k = -12$ and $k = 3$.',
  trap:'Choosing −3 drops one of the two negatives in the final division.' },

{ id:'M-ALG-LE2-018', sec:'M', dom:'ALG', skill:'LE2', band:3, fmt:'MC',
  concepts:['C-SLOPE','C-INTERCEPT'], trapAns:1,
  stem:'In the xy-plane, a line has an x-intercept of $(-4, 0)$ and a y-intercept of $(0, 6)$. What is the slope of the line?',
  choices:['1.5','−1.5','$\\frac{2}{3}$','−6'], ans:0, val:1.5,
  verify:'slope(-4,0,0,6)',
  viz:{ kind:'xy', line:{ m:1.5, b:6 }, marks:[[-4,0],[0,6]],
        caption:'From (−4, 0) up to (0, 6) is a rise of 6 over a run of 4' },
  steps:[
    { math:'m = $\\frac{6 - 0}{0 - (-4)}$', note:'Use the two intercepts as two points' },
    { math:'m = $\\frac{6}{4}$', note:'Subtracting a negative adds', hi:'4' },
    { math:'m = 1.5', note:'The line rises from left to right', hi:'1.5' }
  ],
  why:'Between $(-4, 0)$ and $(0, 6)$ the rise is 6 and the run is 4, so the slope is 1.5.',
  trap:'Choosing −1.5 assumes a negative x-intercept means a falling line, which these two points contradict.' },

/* ══ ALGEBRA — linear functions ═════════════════════════════════════════ */

{ id:'M-ALG-LFN-014', sec:'M', dom:'ALG', skill:'LFN', band:1, fmt:'MC',
  concepts:['C-FUNCNOTATION'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = 2x + 7$. What is the value of $f(-3)$?',
  choices:['1','13','−1','5'], ans:0, val:1,
  verify:'2*-3+7',
  viz:{ kind:'machine', rule:'2x + 7', input:-3, output:1,
        caption:'Put −3 in, apply the rule, read the output' },
  steps:[
    { math:'f(−3) = 2(−3) + 7', note:'Substitute −3 for every x', hi:'−3' },
    { math:'f(−3) = −6 + 7',    note:'Multiply first' },
    { math:'f(−3) = 1',         note:'Add', hi:'1' }
  ],
  why:'Substituting gives $2(-3) + 7 = -6 + 7 = 1$.',
  trap:'Choosing 13 adds 6 instead of subtracting it, dropping the negative input.' },

{ id:'M-ALG-LFN-015', sec:'M', dom:'ALG', skill:'LFN', band:2, fmt:'MC',
  concepts:['C-FUNCNOTATION'], trapAns:1,
  stem:'The function $g$ is defined by $g(x) = -4x + 13$. If $g(a) = 1$, what is the value of $a$?',
  choices:['3','−3','1','12'], ans:0, val:3,
  verify:'lin2(-4,13,0,1)',
  viz:{ kind:'machine', rule:'−4x + 13', input:3, output:1,
        caption:'Working backward: what input produces an output of 1?' },
  steps:[
    { math:'−4a + 13 = 1', note:'Set the rule equal to the known output' },
    { math:'−4a = −12',    note:'Subtract 13 from both sides', hi:'−12' },
    { math:'a = 3',        note:'Divide by −4; two negatives give a positive', hi:'3' }
  ],
  why:'Setting $-4a + 13 = 1$ gives $-4a = -12$, so $a = 3$.',
  trap:'Choosing −3 keeps one negative too many in the final division.' },

{ id:'M-ALG-LFN-016', sec:'M', dom:'ALG', skill:'LFN', band:2, fmt:'SPR',
  concepts:['C-INTERPRET','C-FUNCNOTATION'],
  stem:'A gym charges a one-time joining fee of $60 plus $25 for each month of membership, so the total cost in dollars after $m$ months is $C = 60 + 25m$. After how many months is the total cost $310?',
  ans:'10', val:10,
  verify:'lin2(25,60,0,310)',
  viz:{ kind:'xy', line:{ m:25, b:60 }, marks:[[10,310]],
        caption:'The line starts at 60 and climbs 25 per month, reaching 310 at m = 10' },
  steps:[
    { math:'60 + 25m = 310', note:'Set the cost expression equal to 310' },
    { math:'25m = 250',      note:'Subtract the joining fee of 60', hi:'250' },
    { math:'m = 10',         note:'Divide by the monthly rate', hi:'10' }
  ],
  why:'Setting $60 + 25m = 310$ gives $25m = 250$, so $m = 10$ months.',
  trap:'Dividing 310 by 25 without first removing the joining fee gives 12.4, which is not a whole month.' },

{ id:'M-ALG-LFN-017', sec:'M', dom:'ALG', skill:'LFN', band:3, fmt:'MC',
  concepts:['C-SLOPE','C-INTERCEPT'], trapAns:1,
  stem:'The function $f$ is linear. If $f(1) = 5$ and $f(4) = 17$, what is the value of $f(0)$?',
  choices:['1','4','5','−1'], ans:0, val:1,
  verify:'5 - slope(1,5,4,17)*1',
  viz:{ kind:'xy', line:{ m:4, b:1 }, marks:[[0,1],[1,5],[4,17]],
        caption:'Stepping back one unit from (1, 5) at a rate of 4 lands at (0, 1)' },
  steps:[
    { math:'rate = $\\frac{17 - 5}{4 - 1}$ = 4', note:'A linear function has one constant rate', hi:'4' },
    { math:'f(0) = 5 − 4', note:'Step back one unit from f(1)' },
    { math:'f(0) = 1', note:'Subtract', hi:'1' }
  ],
  why:'The rate is $12 \\div 3 = 4$ per unit, so stepping back from $f(1) = 5$ gives $f(0) = 1$.',
  trap:'Choosing 4 reports the rate rather than the value of the function at zero.' },

{ id:'M-ALG-LFN-018', sec:'M', dom:'ALG', skill:'LFN', band:3, fmt:'MC',
  concepts:['C-SLOPE','C-INTERCEPT'], trapAns:1,
  stem:'A line in the xy-plane is defined by $y = mx + b$, where $m$ and $b$ are constants. The line passes through the points $(-2, 1)$ and $(4, 13)$. What is the value of $b$?',
  choices:['5','2','1','−3'], ans:0, val:5,
  verify:'1 - slope(-2,1,4,13)*(-2)',
  viz:{ kind:'xy', line:{ m:2, b:5 }, marks:[[-2,1],[4,13],[0,5]],
        caption:'The line rises 2 per unit and meets the y-axis at 5' },
  steps:[
    { math:'m = $\\frac{13 - 1}{4 - (-2)}$ = 2', note:'The slope is m', hi:'2' },
    { math:'1 = 2(−2) + b', note:'Substitute the point (−2, 1)' },
    { math:'1 = −4 + b',    note:'Evaluate' },
    { math:'b = 5',         note:'Add 4 to both sides', hi:'5' }
  ],
  why:'The slope is $12 \\div 6 = 2$, and substituting $(-2, 1)$ gives $1 = -4 + b$, so $b = 5$.',
  trap:'Choosing 2 reports the slope instead of the y-intercept the question asks for.' },

/* ══ ALGEBRA — systems ══════════════════════════════════════════════════ */

{ id:'M-ALG-SYS-010', sec:'M', dom:'ALG', skill:'SYS', band:2, fmt:'MC',
  concepts:['C-SYSMEANING'], trapAns:1,
  stem:'If $4x - y = 11$ and $2x + y = 13$, what is the value of $x$?',
  choices:['4','5','24','2'], ans:0, val:4,
  verify:'sys(4,-1,11,2,1,13)[0]',
  viz:{ kind:'xy', lines:[{ m:4, b:-11 },{ m:-2, b:13 }], marks:[[4,5]],
        caption:'The one point on both lines is (4, 5)' },
  steps:[
    { math:'4x − y = 11', note:'First equation' },
    { math:'2x + y = 13', note:'The y terms are opposites' },
    { math:'6x = 24',     note:'Add the equations; y cancels', hi:'6x' },
    { math:'x = 4',       note:'Divide by 6', hi:'4' }
  ],
  why:'Adding the equations eliminates $y$: $6x = 24$, so $x = 4$.',
  trap:'Choosing 5 reports $y$, which the second equation yields once $x$ is known.' },

{ id:'M-ALG-SYS-011', sec:'M', dom:'ALG', skill:'SYS', band:3, fmt:'SPR',
  concepts:['C-SYSMEANING'],
  stem:'If $5x + 3y = 31$ and $5x - 2y = 6$, what is the value of $y$?',
  ans:'5', val:5,
  verify:'sys(5,3,31,5,-2,6)[1]',
  viz:{ kind:'xy', lines:[{ m:-5/3, b:31/3 },{ m:2.5, b:-3 }], marks:[[3.2,5]],
        caption:'The lines meet at (3.2, 5)' },
  steps:[
    { math:'5x + 3y = 31', note:'First equation' },
    { math:'5x − 2y = 6',  note:'The x terms match, so subtract' },
    { math:'5y = 25',      note:'Subtracting eliminates x', hi:'5y' },
    { math:'y = 5',        note:'Divide by 5', hi:'5' }
  ],
  why:'Subtracting the equations gives $5y = 25$, so $y = 5$.',
  trap:'Adding the equations instead of subtracting leaves both variables in place and eliminates nothing.' },

{ id:'M-ALG-SYS-012', sec:'M', dom:'ALG', skill:'SYS', band:3, fmt:'MC',
  concepts:['C-SAMELINE','C-SYSMEANING'], trapAns:1,
  stem:'In the system $8x + 12y = 20$ and $2x + 3y = c$, where $c$ is a constant, the system has infinitely many solutions. What is the value of $c$?',
  choices:['5','20','10','4'], ans:0, val:5,
  verify:'20/4',
  viz:{ kind:'xy', lines:[{ m:-2/3, b:5/3 }],
        caption:'With c = 5 the two equations describe this one line' },
  steps:[
    { math:'8x + 12y = 20', note:'First equation' },
    { math:'2x + 3y = 5',   note:'Divide every term by 4', hi:'5' },
    { math:'c = 5',         note:'Infinitely many solutions means the equations are the same line', hi:'5' }
  ],
  why:'Dividing the first equation by 4 gives $2x + 3y = 5$, so the two describe the same line only when $c = 5$.',
  trap:'Choosing 20 copies the constant without dividing it by 4 along with the rest.' },

/* ══ ALGEBRA — inequalities ═════════════════════════════════════════════ */

{ id:'M-ALG-LIQ-009', sec:'M', dom:'ALG', skill:'LIQ', band:2, fmt:'MC',
  concepts:['C-STRICTNESS'], trapAns:1,
  stem:'What is the greatest integer value of $x$ that satisfies $7x - 4 < 3x + 20$?',
  choices:['5','6','4','24'], ans:0, val:5,
  verify:'lin2(7,-4,3,20) - 1',
  viz:{ kind:'numberline', point:6, open:true, dir:'left',
        caption:'x < 6 — the circle is open, so 6 is excluded and 5 is the greatest integer' },
  steps:[
    { math:'7x − 4 < 3x + 20', note:'Start' },
    { math:'4x − 4 < 20',      note:'Subtract 3x from both sides', hi:'4x' },
    { math:'4x < 24',          note:'Add 4 to both sides' },
    { math:'x < 6',            note:'Divide by 4. The sign does not flip', hi:'6' },
    { math:'x = 5',            note:'The greatest integer strictly less than 6', hi:'5' }
  ],
  why:'Collecting terms gives $4x < 24$, so $x < 6$ and the greatest integer is 5.',
  trap:'Choosing 6 ignores that the inequality is strict, so 6 itself is not a solution.' },

{ id:'M-ALG-LIQ-010', sec:'M', dom:'ALG', skill:'LIQ', band:2, fmt:'MC',
  concepts:['C-SIGNFLIP','C-STRICTNESS'], trapAns:1,
  stem:'What is the least value of $x$ that satisfies $-2x + 5 \\le 17$?',
  choices:['−6','6','−11','11'], ans:0, val:-6,
  verify:'lin2(-2,5,0,17)',
  viz:{ kind:'numberline', point:-6, open:false, dir:'right',
        caption:'x ≥ −6 — the circle is closed, so −6 itself is included' },
  steps:[
    { math:'−2x + 5 ≤ 17', note:'Start' },
    { math:'−2x ≤ 12',     note:'Subtract 5 from both sides' },
    { math:'x ≥ −6',       note:'Divide by −2 and reverse the inequality', hi:'≥' },
    { math:'least = −6',   note:'The smallest value that satisfies it', hi:'−6' }
  ],
  why:'Subtracting 5 gives $-2x \\le 12$. Dividing by $-2$ reverses the sign to $x \\ge -6$.',
  trap:'Choosing 6 divides by 2 rather than −2 and loses both the sign and the reversal.' },

{ id:'M-ALG-LIQ-011', sec:'M', dom:'ALG', skill:'LIQ', band:3, fmt:'SPR',
  concepts:['C-STRICTNESS'],
  stem:'A club has sold 143 tickets and needs to sell at least 200 in total. Additional tickets are printed only in books of 12, and a book must be bought whole. What is the least number of books the club must buy?',
  ans:'5', val:5,
  verify:'Math.ceil((200-143)/12)',
  viz:{ kind:'bars', totalLabel:'200 tickets needed',
        parts:[{ label:'already sold', value:143 },{ label:'still needed', value:57 }],
        caption:'57 more tickets, bought only in books of 12' },
  steps:[
    { math:'200 − 143 = 57', note:'How many more tickets are needed', hi:'57' },
    { math:'57 ÷ 12 = 4.75', note:'Books of 12 each' },
    { math:'5 books',        note:'A book must be bought whole, so round up', hi:'5' }
  ],
  why:'The club needs 57 more tickets. Four books supply only 48, so five books are required.',
  trap:'Rounding 4.75 down to 4 leaves the club 9 tickets short of the target.' },

/* ══ ADVANCED MATH — equivalent expressions ═════════════════════════════ */

{ id:'M-ADV-EQX-023', sec:'M', dom:'ADV', skill:'EQX', band:1, fmt:'MC',
  concepts:['C-FACTORPAIR','C-DISTRIB'], trapAns:1,
  stem:'Which expression is equivalent to $(x + 7)(x - 3)$?',
  choices:['$x^{2} + 4x - 21$','$x^{2} - 4x - 21$','$x^{2} + 4x + 21$','$x^{2} - 21$'], ans:0,
  verify:'(2+7)*(2-3)', verifyKey:'2**2+4*2-21',
  viz:{ kind:'grid', rows:['x','+ 7'], cols:['x','− 3'],
        cells:[['x²','−3x'],['7x','−21']],
        caption:'Four products: −3x and 7x combine to +4x' },
  why:'The four products are $x^2$, $-3x$, $7x$, and $-21$. The middle terms combine to $+4x$.',
  trap:'Choosing $-4x$ takes the sign from the smaller number rather than combining $+7$ and $-3$.' },

{ id:'M-ADV-EQX-024', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'MC',
  concepts:['C-SQUARE','C-DISTRIB'], trapAns:2,
  stem:'Which expression is equivalent to $(4x - 1)^{2}$?',
  choices:['$16x^{2} - 8x + 1$','$16x^{2} - 4x + 1$','$16x^{2} - 1$','$16x^{2} + 8x + 1$'], ans:0,
  verify:'(4*2-1)**2', verifyKey:'16*2**2-8*2+1',
  viz:{ kind:'grid', rows:['4x','− 1'], cols:['4x','− 1'],
        cells:[['16x²','−4x'],['−4x','+1']],
        caption:'Two identical middle terms of −4x combine to −8x' },
  why:'Squaring means multiplying the binomial by itself: $16x^2 - 4x - 4x + 1 = 16x^2 - 8x + 1$.',
  trap:'Dropping the middle term gives $16x^2 - 1$, the pattern for a difference of squares rather than a square.' },

{ id:'M-ADV-EQX-025', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'SPR',
  concepts:['C-FACTORPAIR'],
  stem:'What is the sum of the solutions to $x^{2} - 11x + 28 = 0$?',
  ans:'11', val:11,
  verify:'quad(1,-11,28)[0]+quad(1,-11,28)[1]',
  viz:{ kind:'grid', rows:['x','− 4'], cols:['x','− 7'],
        cells:[['x²','−7x'],['−4x','+28']],
        caption:'Two numbers multiplying to 28 and adding to −11: −4 and −7' },
  steps:[
    { math:'x² − 11x + 28 = 0', note:'Start' },
    { math:'(x − 4)(x − 7) = 0', note:'Product 28, sum −11', hi:'−7' },
    { math:'x = 4 or x = 7', note:'Set each factor to zero' },
    { math:'4 + 7 = 11', note:'Add the two solutions', hi:'11' }
  ],
  why:'The expression factors as $(x - 4)(x - 7)$, so the solutions are 4 and 7 and their sum is 11.',
  trap:'Reporting 28 gives the product of the solutions rather than the sum.' },

{ id:'M-ADV-EQX-026', sec:'M', dom:'ADV', skill:'EQX', band:3, fmt:'MC',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'For $3x \\neq 2$, which expression is equivalent to $\\frac{9x^{2} - 4}{3x - 2}$?',
  choices:['$3x + 2$','$3x - 2$','$9x + 2$','$3x$'], ans:0,
  verify:'(9*2**2-4)/(3*2-2)', verifyKey:'3*2+2',
  viz:{ kind:'grid', rows:['3x','+ 2'], cols:['3x','− 2'],
        cells:[['9x²','−6x'],['6x','−4']],
        caption:'9x² − 4 is (3x + 2)(3x − 2); the middle terms cancel' },
  why:'The numerator is a difference of squares, $(3x + 2)(3x - 2)$. Cancelling $(3x - 2)$ leaves $3x + 2$.',
  trap:'Choosing $3x - 2$ keeps the factor that divides out instead of the one that remains.' },

{ id:'M-ADV-EQX-027', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'MC',
  concepts:['C-EXPONENTRULES'], trapAns:1,
  stem:'Which expression is equivalent to $(5x^{4})(2x^{3})$?',
  choices:['$10x^{7}$','$10x^{12}$','$7x^{7}$','$10x$'], ans:0,
  verify:'5*2**4 * 2*2**3', verifyKey:'10*2**7',
  viz:{ kind:'table', head:['step','coefficients','powers of x'],
        rows:[['given','5 and 2','x⁴ and x³'],['combine','5 × 2 = 10','4 + 3 = 7'],['result','10','x⁷']],
        caption:'Coefficients multiply; exponents add' },
  why:'Multiply the coefficients and add the exponents: $5 \\times 2 = 10$ and $x^{4 + 3} = x^{7}$.',
  trap:'Choosing $10x^{12}$ multiplies the exponents instead of adding them.' },

{ id:'M-ADV-EQX-028', sec:'M', dom:'ADV', skill:'EQX', band:3, fmt:'MC',
  concepts:['C-SQUARE','C-FACTORPAIR'], trapAns:1,
  stem:'In the expression $x^{2} - 14x + c$, $c$ is a constant. If the expression is the square of a binomial, what is the value of $c$?',
  choices:['49','196','7','14'], ans:0, val:49,
  verify:'(14/2)**2',
  viz:{ kind:'grid', rows:['x','− 7'], cols:['x','− 7'],
        cells:[['x²','−7x'],['−7x','+49']],
        caption:'(x − 7)² has two middle terms of −7x, which total the −14x given' },
  steps:[
    { math:'(x + a)² = x² + 2ax + a²', note:'The pattern for a squared binomial' },
    { math:'2a = −14, so a = −7', note:'Match the middle term', hi:'−7' },
    { math:'c = a² = 49', note:'The constant is a squared, and a square is positive', hi:'49' }
  ],
  why:'Matching $2a = -14$ gives $a = -7$, so $c = (-7)^{2} = 49$.',
  trap:'Choosing 196 squares the whole middle coefficient instead of half of it.' },

{ id:'M-ADV-EQX-029', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'MC',
  concepts:['C-DISTRIB','C-EXPONENTRULES'], trapAns:1,
  stem:'Which expression is equivalent to $3x(2x + 7)$?',
  choices:['$6x^{2} + 21x$','$6x^{2} + 7$','$6x + 21x$','$5x^{2} + 21x$'], ans:0,
  verify:'3*3*(2*3+7)', verifyKey:'6*3**2+21*3',
  viz:{ kind:'areamodel', height:'3x', widths:['2x','+ 7'],
        caption:'3x times each term inside: 6x² and 21x' },
  why:'Distributing gives $3x \\cdot 2x = 6x^{2}$ and $3x \\cdot 7 = 21x$.',
  trap:'Choosing $6x^{2} + 7$ multiplies only the first term inside the parentheses.' },

/* ══ ADVANCED MATH — nonlinear equations ════════════════════════════════ */

{ id:'M-ADV-NLE-022', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'MC',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'What is the positive solution to $x^{2} + 2x - 35 = 0$?',
  choices:['5','7','−7','35'], ans:0, val:5,
  verify:'quad(1,2,-35)[1]',
  viz:{ kind:'grid', rows:['x','+ 7'], cols:['x','− 5'],
        cells:[['x²','−5x'],['7x','−35']],
        caption:'Two numbers multiplying to −35 and adding to 2: +7 and −5' },
  steps:[
    { math:'x² + 2x − 35 = 0', note:'Start' },
    { math:'(x + 7)(x − 5) = 0', note:'Product −35, sum +2', hi:'−5' },
    { math:'x = −7 or x = 5', note:'Set each factor to zero' },
    { math:'x = 5', note:'The question asks for the positive solution', hi:'5' }
  ],
  why:'Factoring gives $(x + 7)(x - 5) = 0$, so the solutions are $-7$ and 5.',
  trap:'Choosing 7 reads the factor $(x + 7)$ without reversing its sign.' },

{ id:'M-ADV-NLE-023', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'What is the smaller solution to $2x^{2} - 5x - 3 = 0$?',
  choices:['−0.5','3','0.5','−3'], ans:0, val:-0.5,
  verify:'quad(2,-5,-3)[0]',
  viz:{ kind:'grid', rows:['2x','+ 1'], cols:['x','− 3'],
        cells:[['2x²','−6x'],['x','−3']],
        caption:'−6x and x combine to −5x, matching the middle term' },
  steps:[
    { math:'2x² − 5x − 3 = 0', note:'Start' },
    { math:'(2x + 1)(x − 3) = 0', note:'Check: −6x and +x give −5x', hi:'−5x' },
    { math:'x = −0.5 or x = 3', note:'Set each factor to zero' },
    { math:'x = −0.5', note:'The smaller of the two', hi:'−0.5' }
  ],
  why:'Factoring gives $(2x + 1)(x - 3) = 0$, so $x = -0.5$ or $x = 3$. The smaller is $-0.5$.',
  trap:'Choosing 3 reports the larger solution when the question asks for the smaller.' },

{ id:'M-ADV-NLE-024', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'SPR',
  concepts:['C-EXTRANEOUS'],
  stem:'If $\\sqrt{4x + 9} = 7$, what is the value of $x$?',
  ans:'10', val:10,
  verify:'(49-9)/4',
  viz:{ kind:'machine', rule:'4x + 9', input:10, output:49,
        caption:'The inside must equal 49, the number whose square root is 7' },
  steps:[
    { math:'$\\sqrt{4x + 9}$ = 7', note:'Start' },
    { math:'4x + 9 = 49', note:'Square both sides to undo the radical', hi:'49' },
    { math:'4x = 40',     note:'Subtract 9' },
    { math:'x = 10',      note:'Divide by 4', hi:'10' }
  ],
  why:'Squaring both sides gives $4x + 9 = 49$, so $4x = 40$ and $x = 10$. Checking, $\\sqrt{49} = 7$.',
  trap:'Squaring only the left side leaves $4x + 9 = 7$ and gives a value that fails the original equation.' },

{ id:'M-ADV-NLE-025', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-DISC'], trapAns:1,
  stem:'In the equation $x^{2} + kx + 9 = 0$, $k$ is a negative constant. If the equation has exactly one real solution, what is the value of $k$?',
  choices:['−6','−9','−3','−36'], ans:0, val:-6,
  verify:'-Math.sqrt(4*9)',
  viz:{ kind:'xy', curve:{ a:1, b:-6, c:9 }, marks:[[3,0]],
        caption:'With k = −6 the parabola touches the x-axis at exactly one point, (3, 0)' },
  steps:[
    { math:'b² − 4ac = 0', note:'Exactly one real solution means the discriminant is zero', hi:'0' },
    { math:'k² − 4(1)(9) = 0', note:'Substitute a = 1 and c = 9' },
    { math:'k² = 36', note:'Move the constant across' },
    { math:'k = −6', note:'The negative root, as the question specifies', hi:'−6' }
  ],
  why:'One real solution requires $k^{2} - 36 = 0$, so $k^{2} = 36$ and the negative value is $-6$.',
  trap:'Choosing −9 copies the constant term rather than working through the discriminant.' },

{ id:'M-ADV-NLE-026', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-SYSMEANING','C-FACTORPAIR'], trapAns:1,
  stem:'The graphs of $y = x^{2} - 1$ and $y = 3x + 3$ intersect at two points in the xy-plane. What is the larger of the two x-coordinates?',
  choices:['4','−1','15','3'], ans:0, val:4,
  verify:'quad(1,-3,-4)[1]',
  viz:{ kind:'xy', curve:{ a:1, b:0, c:-1 }, lines:[{ m:3, b:3 }], marks:[[-1,0],[4,15]],
        caption:'The parabola and the line cross at x = −1 and x = 4' },
  steps:[
    { math:'x² − 1 = 3x + 3', note:'The graphs meet where the y-values agree' },
    { math:'x² − 3x − 4 = 0', note:'Move everything to one side' },
    { math:'(x + 1)(x − 4) = 0', note:'Product −4, sum −3', hi:'−4' },
    { math:'x = −1 or x = 4', note:'The larger is 4', hi:'4' }
  ],
  why:'Setting the expressions equal gives $x^{2} - 3x - 4 = 0$, which factors to $(x + 1)(x - 4)$.',
  trap:'Choosing 15 reports the y-coordinate at that intersection rather than the x-coordinate.' },

{ id:'M-ADV-NLE-027', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'SPR',
  concepts:['C-FACTORPAIR'],
  stem:'If $x^{2} = 9x$ and $x \\neq 0$, what is the value of $x$?',
  ans:'9', val:9,
  verify:'quad(1,-9,0)[1]',
  viz:{ kind:'grid', rows:['x'], cols:['x','− 9'],
        cells:[['x²','−9x']],
        caption:'x² − 9x is x(x − 9), so the solutions are 0 and 9' },
  steps:[
    { math:'x² = 9x',    note:'Start' },
    { math:'x² − 9x = 0', note:'Move everything to one side. Do not divide by x', hi:'0' },
    { math:'x(x − 9) = 0', note:'Factor out the common x' },
    { math:'x = 9',      note:'x = 0 is excluded by the condition given', hi:'9' }
  ],
  why:'Rearranging gives $x(x - 9) = 0$, so $x = 0$ or $x = 9$. The condition rules out 0.',
  trap:'Dividing both sides by $x$ reaches 9 but silently discards $x = 0$, which is why the problem excludes it.' },

{ id:'M-ADV-NLE-028', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-SQUARE'], trapAns:1,
  stem:'What is the sum of the solutions to $(x + 2)^{2} = 36$?',
  choices:['−4','4','8','−8'], ans:0, val:-4,
  verify:'(-2+6)+(-2-6)',
  viz:{ kind:'numberline', point:-2, open:false, dir:'none',
        marks:[-8,-2,4],
        caption:'The two solutions sit 6 to each side of −2, at −8 and 4' },
  steps:[
    { math:'(x + 2)² = 36', note:'Start' },
    { math:'x + 2 = 6 or x + 2 = −6', note:'A square root has two signs', hi:'−6' },
    { math:'x = 4 or x = −8', note:'Subtract 2 from each' },
    { math:'4 + (−8) = −4', note:'Add the solutions', hi:'−4' }
  ],
  why:'Taking the square root gives $x + 2 = \\pm 6$, so $x = 4$ or $x = -8$, and the sum is $-4$.',
  trap:'Choosing 4 takes only the positive root and forgets that a square has two solutions.' },

/* ══ ADVANCED MATH — nonlinear functions ════════════════════════════════ */

{ id:'M-ADV-NLF-021', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-VERTEXFORM'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = x^{2} - 8x + 3$. What is the x-coordinate of the vertex of the graph of $f$?',
  choices:['4','−4','8','3'], ans:0, val:4,
  verify:'-(-8)/(2*1)',
  viz:{ kind:'xy', curve:{ a:1, b:-8, c:3 }, marks:[[4,-13]],
        caption:'The parabola turns at x = 4, halfway between its two x-intercepts' },
  steps:[
    { math:'x = $\\frac{-b}{2a}$', note:'The vertex sits on the axis of symmetry' },
    { math:'x = $\\frac{-(-8)}{2(1)}$', note:'Substitute a = 1 and b = −8', hi:'−(−8)' },
    { math:'x = 4', note:'Two negatives make a positive', hi:'4' }
  ],
  why:'The axis of symmetry is at $x = -b \\div 2a = 8 \\div 2 = 4$.',
  trap:'Choosing −4 keeps the sign of $b$ instead of negating it.' },

{ id:'M-ADV-NLF-022', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-VERTEXFORM'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = 3(x - 2)^{2} - 7$. What is the minimum value of $f(x)$?',
  choices:['−7','2','7','3'], ans:0, val:-7,
  verify:'3*(2-2)**2-7',
  viz:{ kind:'xy', curve:{ a:3, b:-12, c:5 }, marks:[[2,-7]],
        caption:'The lowest point is (2, −7); the squared term can never go below zero' },
  steps:[
    { math:'3(x − 2)² ≥ 0', note:'A square is never negative, and 3 times it is not either', hi:'≥ 0' },
    { math:'smallest when x = 2', note:'The squared term is zero only at x = 2' },
    { math:'f(2) = 0 − 7 = −7', note:'What is left is the constant', hi:'−7' }
  ],
  why:'The squared term is smallest at zero, which happens when $x = 2$. Then $f(2) = -7$.',
  trap:'Choosing 2 reports where the minimum occurs rather than what the minimum value is.' },

{ id:'M-ADV-NLF-023', sec:'M', dom:'ADV', skill:'NLF', band:1, fmt:'MC',
  concepts:['C-EXPRATE','C-FUNCNOTATION'], trapAns:1,
  stem:'The function $g$ is defined by $g(x) = 2 \\cdot 5^{x}$. What is the value of $g(3)$?',
  choices:['250','1,000','30','125'], ans:0, val:250,
  verify:'2*5**3',
  viz:{ kind:'table', head:['x','5ˣ','g(x)'],
        rows:[['0','1','2'],['1','5','10'],['2','25','50'],['3','125','250']],
        caption:'Each step multiplies the previous output by 5' },
  steps:[
    { math:'g(3) = 2 · 5³', note:'Substitute 3 for x' },
    { math:'5³ = 125',      note:'Evaluate the power first', hi:'125' },
    { math:'2 × 125 = 250', note:'Then multiply by the coefficient', hi:'250' }
  ],
  why:'Evaluate the power before multiplying: $5^{3} = 125$, and $2 \\times 125 = 250$.',
  trap:'Choosing 1,000 multiplies 2 by 5 first and then cubes, which reverses the order of operations.' },

{ id:'M-ADV-NLF-024', sec:'M', dom:'ADV', skill:'NLF', band:3, fmt:'SPR',
  concepts:['C-EXPRATE'],
  stem:'A culture starts with 300 bacteria and the population triples every 4 hours. How many bacteria are in the culture after 12 hours?',
  ans:'8100', val:8100,
  verify:'300*3**(12/4)',
  viz:{ kind:'table', head:['hours','triplings','population'],
        rows:[['0','0','300'],['4','1','900'],['8','2','2,700'],['12','3','8,100']],
        caption:'12 hours is three tripling periods, not twelve' },
  steps:[
    { math:'12 ÷ 4 = 3', note:'Count the tripling periods, not the hours', hi:'3' },
    { math:'300 × 3³',   note:'Each period multiplies the population by 3' },
    { math:'300 × 27 = 8,100', note:'Evaluate', hi:'8,100' }
  ],
  why:'Twelve hours is three tripling periods, so the population is $300 \\times 3^{3} = 8{,}100$.',
  trap:'Using the 12 hours as the exponent treats every hour as a tripling and gives an enormous overestimate.' },

{ id:'M-ADV-NLF-025', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-FACTORPAIR','C-INTERPRET'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = x^{2} - 49$. What is the sum of the x-coordinates of the x-intercepts of the graph of $f$?',
  choices:['0','14','49','−49'], ans:0, val:0,
  verify:'quad(1,0,-49)[0]+quad(1,0,-49)[1]',
  viz:{ kind:'xy', curve:{ a:1, b:0, c:-49 }, marks:[[-7,0],[7,0]],
        caption:'The two crossings sit at −7 and 7, symmetric about the y-axis' },
  steps:[
    { math:'x² − 49 = 0', note:'An x-intercept has f(x) = 0' },
    { math:'(x + 7)(x − 7) = 0', note:'A difference of squares' },
    { math:'x = −7 or x = 7', note:'Two crossings, equally far from zero' },
    { math:'−7 + 7 = 0', note:'Add them', hi:'0' }
  ],
  why:'The intercepts are at $x = -7$ and $x = 7$, and their sum is 0.',
  trap:'Choosing 14 adds the distances from the origin and ignores that one intercept is negative.' },

{ id:'M-ADV-NLF-026', sec:'M', dom:'ADV', skill:'NLF', band:3, fmt:'MC',
  concepts:['C-EXPRATE','C-PERCENTCHANGE'], trapAns:1,
  stem:'The population of a town after $t$ years is modeled by $P(t) = 1200(0.92)^{t}$. By what percentage does the population decrease each year?',
  choices:['8','92','12','0.92'], ans:0, val:8,
  verify:'(1-0.92)*100',
  viz:{ kind:'table', head:['t','population','change'],
        rows:[['0','1,200','—'],['1','1,104','−8%'],['2','1,016','−8%'],['3','934','−8%']],
        caption:'Each year keeps 92% of the previous population' },
  steps:[
    { math:'P(t) = 1200(0.92)ᵗ', note:'Start' },
    { math:'0.92 is what is kept', note:'The base of the exponential is the yearly multiplier', hi:'0.92' },
    { math:'1 − 0.92 = 0.08', note:'What is lost is the rest of the whole' },
    { math:'8%', note:'Convert to a percentage', hi:'8' }
  ],
  why:'The base 0.92 is the fraction retained each year, so the fraction lost is $1 - 0.92 = 0.08$, or 8%.',
  trap:'Choosing 92 reports the percentage that remains rather than the percentage lost.' },

/* ══ PROBLEM-SOLVING AND DATA ANALYSIS ══════════════════════════════════ */

{ id:'M-PSD-RRP-006', sec:'M', dom:'PSD', skill:'RRP', band:2, fmt:'MC',
  concepts:['C-PROPORTION','C-UNITRATE'], trapAns:1,
  stem:'A recipe that uses 3 cups of flour makes 24 muffins. At the same rate, how many cups of flour are needed to make 60 muffins?',
  choices:['7.5','8','20','480'], ans:0, val:7.5,
  verify:'3/24*60',
  viz:{ kind:'table', head:['muffins','cups of flour'],
        rows:[['24','3'],['1','0.125'],['60','7.5']],
        caption:'Reduce to one muffin, then scale up' },
  steps:[
    { math:'3 ÷ 24 = 0.125', note:'Cups of flour per muffin', hi:'0.125' },
    { math:'0.125 × 60',     note:'Scale up to 60 muffins' },
    { math:'7.5 cups',       note:'Evaluate', hi:'7.5' }
  ],
  why:'Each muffin needs $3 \\div 24 = 0.125$ cups, so 60 muffins need $0.125 \\times 60 = 7.5$ cups.',
  trap:'Choosing 20 inverts the ratio and divides 60 by 3 rather than scaling the flour.' },

{ id:'M-PSD-PCT-007', sec:'M', dom:'PSD', skill:'PCT', band:3, fmt:'MC',
  concepts:['C-PERCENTCHANGE','C-PARTWHOLE'], trapAns:1,
  stem:'After a discount of 30 percent, the price of a jacket is $84. What was the price of the jacket, in dollars, before the discount?',
  choices:['120','109.20','114','280'], ans:0, val:120,
  verify:'84/0.7',
  viz:{ kind:'bars', totalLabel:'original price $120',
        parts:[{ label:'paid (70%)', value:84 },{ label:'discount (30%)', value:36 }],
        caption:'The $84 is 70 percent of the original, not the whole' },
  steps:[
    { math:'paid = 70% of original', note:'A 30% discount leaves 70%', hi:'70%' },
    { math:'0.7 × original = 84', note:'Set up the relationship' },
    { math:'original = 84 ÷ 0.7', note:'Divide, do not multiply' },
    { math:'original = 120', note:'Evaluate', hi:'120' }
  ],
  why:'The sale price is 70 percent of the original, so the original is $84 \\div 0.7 = 120$ dollars.',
  trap:'Choosing 109.20 adds 30 percent to the sale price, which takes the percentage of the wrong whole.' },

{ id:'M-PSD-ODV-007', sec:'M', dom:'PSD', skill:'ODV', band:2, fmt:'SPR',
  concepts:['C-CENTERSPREAD'],
  stem:'For the data set 12, 15, 15, 18, 20, 22, what is the median?',
  ans:'16.5', val:16.5,
  verify:'median([12,15,15,18,20,22])',
  viz:{ kind:'numberline', point:16.5, open:false, dir:'none',
        marks:[12,15,15,18,20,22],
        caption:'With six values the median falls between the third and fourth' },
  steps:[
    { math:'12, 15, 15, 18, 20, 22', note:'The values are already in order' },
    { math:'middle two: 15 and 18', note:'An even count has no single middle value', hi:'15 and 18' },
    { math:'(15 + 18) ÷ 2 = 16.5', note:'Average the middle two', hi:'16.5' }
  ],
  why:'With six values the median is the average of the third and fourth: $(15 + 18) \\div 2 = 16.5$.',
  trap:'Picking 15 or 18 alone treats an even-sized list as though it had a single middle value.' },

{ id:'M-PSD-TDV-006', sec:'M', dom:'PSD', skill:'TDV', band:2, fmt:'MC',
  concepts:['C-LINEFIT','C-INTERPRET'], trapAns:1,
  stem:'A line of best fit for a scatterplot is given by $y = 0.8x + 12$. Based on this model, at what value of $x$ does the predicted value of $y$ equal 36?',
  choices:['30','45','24','28.8'], ans:0, val:30,
  verify:'lin2(0.8,12,0,36)',
  viz:{ kind:'xy', line:{ m:0.8, b:12 }, marks:[[30,36]],
        caption:'The line of best fit reaches y = 36 at x = 30' },
  steps:[
    { math:'0.8x + 12 = 36', note:'Set the model equal to the target value' },
    { math:'0.8x = 24',      note:'Subtract the intercept', hi:'24' },
    { math:'x = 30',         note:'Divide by the slope', hi:'30' }
  ],
  why:'Setting $0.8x + 12 = 36$ gives $0.8x = 24$, so $x = 30$.',
  trap:'Choosing 45 divides 36 by 0.8 without first removing the intercept.' },

{ id:'M-PSD-PRB-007', sec:'M', dom:'PSD', skill:'PRB', band:2, fmt:'MC',
  concepts:['C-PARTWHOLE'], trapAns:1,
  stem:'A spinner is divided into 8 sections of equal area, 3 of which are red. If the spinner is spun once, what is the probability that it does not land on red?',
  choices:['0.625','0.375','0.5','0.8'], ans:0, val:0.625,
  verify:'(8-3)/8',
  viz:{ kind:'bars', totalLabel:'8 equal sections',
        parts:[{ label:'red', value:3 },{ label:'not red', value:5 }],
        caption:'Three sections are red, so five are not' },
  steps:[
    { math:'8 − 3 = 5', note:'Sections that are not red', hi:'5' },
    { math:'5 ÷ 8',     note:'Favorable outcomes over all outcomes' },
    { math:'= 0.625',   note:'Evaluate', hi:'0.625' }
  ],
  why:'Five of the eight equal sections are not red, so the probability is $5 \\div 8 = 0.625$.',
  trap:'Choosing 0.375 gives the probability of landing on red, which is the complement of what was asked.' },

{ id:'M-PSD-ESC-004', sec:'M', dom:'PSD', skill:'ESC', band:3, fmt:'MC',
  concepts:['C-SAMPLING','C-CAUSATION'], trapAns:1, interp:true,
  stem:'A researcher recruited volunteers from a running club and randomly assigned each to one of two stretching routines, then measured flexibility after eight weeks. Which conclusion is best supported by this study design?',
  choices:[
    'Any difference in flexibility can be attributed to the routines, but only for people like these volunteers',
    'Any difference in flexibility can be attributed to the routines for all adults in the general population',
    'No conclusion about cause is possible, because the participants were volunteers rather than a random sample',
    'The routine with greater flexibility gains would produce the same result in a group that does not run'], ans:0,
  viz:{ kind:'table', head:['feature','this study','allows'],
        rows:[['assignment','random','a causal claim'],
              ['recruitment','volunteers','no wider claim']],
        caption:'Random assignment and random selection do different jobs' },
  why:'Random assignment supports a conclusion about cause within the group studied. Because the participants were not randomly selected from a wider population, the result does not generalize beyond people like them.',
  trap:'Generalizing to all adults confuses random assignment with random selection; only the second licenses generalizing.' },

/* ══ GEOMETRY AND TRIGONOMETRY ══════════════════════════════════════════ */

{ id:'M-GEO-ARV-011', sec:'M', dom:'GEO', skill:'ARV', band:2, fmt:'SPR',
  concepts:['C-PRISMVOLUME','C-CIRCLEPARTS'],
  stem:'A right circular cone has a radius of 3 centimeters and a height of 8 centimeters. The volume of the cone is $k\\pi$ cubic centimeters. What is the value of $k$?',
  ans:'24', val:24,
  verify:'(1/3)*3**2*8',
  viz:{ kind:'circle', r:3, rLabel:'3',
        caption:'The base is a circle of radius 3; the cone rises 8 above it' },
  steps:[
    { math:'V = $\\frac{1}{3}$πr²h', note:'Volume of a cone is one third of the cylinder around it' },
    { math:'V = $\\frac{1}{3}$π(9)(8)', note:'Square the radius first', hi:'9' },
    { math:'V = 24π, so k = 24', note:'Evaluate', hi:'24' }
  ],
  why:'Volume is $\\frac{1}{3}\\pi r^{2} h = \\frac{1}{3}\\pi (9)(8) = 24\\pi$, so $k = 24$.',
  trap:'Leaving out the one-third factor gives 72, the volume of the cylinder rather than the cone.' },

{ id:'M-GEO-LAT-008', sec:'M', dom:'GEO', skill:'LAT', band:2, fmt:'MC',
  concepts:['C-PARALLELCUT','C-ANGLESUM'], trapAns:1,
  stem:'Two parallel lines are cut by a transversal. One of the eight angles formed measures 65 degrees. What is the measure, in degrees, of an angle that is supplementary to it?',
  choices:['115','65','25','130'], ans:0, val:115,
  verify:'180-65',
  viz:{ kind:'bars', totalLabel:'180° on a straight line',
        parts:[{ label:'65°', value:65 },{ label:'115°', value:115 }],
        caption:'Two angles on a straight line total 180°' },
  steps:[
    { math:'supplementary ⇒ total 180°', note:'Angles on a straight line', hi:'180°' },
    { math:'180 − 65 = 115', note:'Subtract the known angle', hi:'115' }
  ],
  why:'Supplementary angles total 180 degrees, so the other measures $180 - 65 = 115$ degrees.',
  trap:'Choosing 25 uses 90 degrees instead of 180, which is the rule for complementary angles.' },

{ id:'M-GEO-LAT-009', sec:'M', dom:'GEO', skill:'LAT', band:3, fmt:'MC',
  concepts:['C-ANGLESUM'], trapAns:1,
  stem:'The measures of the three angles of a triangle are $(2x + 10)$ degrees, $3x$ degrees, and $(x - 10)$ degrees. What is the measure, in degrees, of the largest angle?',
  choices:['90','70','30','20'], ans:0, val:90,
  verify:'180/6*3',
  viz:{ kind:'triangle', mode:'angles', angles:['70°','20°','90°'],
        caption:'With x = 30 the angles are 70°, 90°, and 20° — a total of 180°' },
  steps:[
    { math:'(2x + 10) + 3x + (x − 10) = 180', note:'The three angles total 180°', hi:'180' },
    { math:'6x = 180', note:'The +10 and −10 cancel', hi:'6x' },
    { math:'x = 30',   note:'Divide by 6' },
    { math:'angles: 70, 90, 20', note:'The largest is 3x = 90', hi:'90' }
  ],
  why:'The angles total 180°, and the constants cancel, so $6x = 180$ and $x = 30$. The angles are 70, 90, and 20, so the largest is 90.',
  trap:'Choosing 70 evaluates $2x + 10$, which looks like the largest expression but is not the largest angle.' },

{ id:'M-GEO-RTT-010', sec:'M', dom:'GEO', skill:'RTT', band:3, fmt:'SPR',
  concepts:['C-PYTHAG'],
  stem:'In a right triangle, the two legs have lengths 8 and 15. What is the length of the hypotenuse?',
  ans:'17', val:17,
  verify:'hyp(8,15)',
  viz:{ kind:'triangle', legs:[15,8], labels:{ a:'15', b:'8', c:'?' },
        caption:'The hypotenuse lies opposite the right angle and is the longest side' },
  steps:[
    { math:'8² + 15² = c²', note:'The Pythagorean relation' },
    { math:'64 + 225 = c²', note:'Square each leg', hi:'289' },
    { math:'c² = 289',      note:'Add' },
    { math:'c = 17',        note:'Take the positive square root', hi:'17' }
  ],
  why:'$8^{2} + 15^{2} = 64 + 225 = 289$, and $\\sqrt{289} = 17$.',
  trap:'Adding the legs directly gives 23, which is longer than the triangle can be.' },

{ id:'M-GEO-CIR-009', sec:'M', dom:'GEO', skill:'CIR', band:2, fmt:'MC',
  concepts:['C-CIRCLEPARTS'], trapAns:1,
  stem:'A circle has a radius of 6 units. The area of the circle is $k\\pi$ square units. What is the value of $k$?',
  choices:['36','12','6','18'], ans:0, val:36,
  verify:'6**2',
  viz:{ kind:'circle', r:6, rLabel:'6',
        caption:'Area is πr²; circumference is 2πr' },
  steps:[
    { math:'A = πr²', note:'Area of a circle' },
    { math:'A = π(6²)', note:'Substitute the radius', hi:'6²' },
    { math:'A = 36π, so k = 36', note:'Square before multiplying', hi:'36' }
  ],
  why:'Area is $\\pi r^{2} = \\pi(36) = 36\\pi$, so $k = 36$.',
  trap:'Choosing 12 computes $2r$, which belongs to the circumference formula rather than the area.' },

{ id:'M-GEO-CIR-010', sec:'M', dom:'GEO', skill:'CIR', band:3, fmt:'MC',
  concepts:['C-CIRCLEPARTS','C-PROPORTION'], trapAns:1,
  stem:'In a circle with a radius of 10 units, a central angle measures 90 degrees. The length of the arc the angle intercepts is $k\\pi$ units. What is the value of $k$?',
  choices:['5','20','25','10'], ans:0, val:5,
  verify:'(90/360)*2*10',
  viz:{ kind:'circle', r:10, rLabel:'10',
        caption:'A 90-degree angle cuts one quarter of the way around the circle' },
  steps:[
    { math:'full circumference = 2π(10) = 20π', note:'All the way around' },
    { math:'$\\frac{90}{360}$ = $\\frac{1}{4}$', note:'The share of the circle the angle covers', hi:'$\\frac{1}{4}$' },
    { math:'$\\frac{1}{4}$ × 20π = 5π', note:'Take that share of the circumference' },
    { math:'k = 5', note:'Read off the coefficient', hi:'5' }
  ],
  why:'The full circumference is $20\\pi$, and a 90-degree angle covers one quarter of it, giving $5\\pi$.',
  trap:'Choosing 20 reports the whole circumference rather than the quarter the angle intercepts.' }

);
