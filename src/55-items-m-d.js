/* ==========================================================================
   MATH — FOURTH BATCH (53 items)

   Algebra 20 · Advanced Math 19 · Problem-Solving and Data Analysis 7 ·
   Geometry and Trigonometry 7. Grid-ins are 13 of 53.

   Answers validated against plans/math-batch-4.json before the prose was
   written. That pass caught twelve wrong expected values in the plan itself,
   which is the point of writing the numbers down before the questions.
   ========================================================================== */

ITEMS.push(

/* ══ ALGEBRA — linear equations in one variable ═════════════════════════ */

{ id:'M-ALG-LE1-021', eq:'11*x - 6 = 7*x + 10', sec:'M', dom:'ALG', skill:'LE1', band:1, fmt:'MC',
  concepts:['C-BALANCE'], trapAns:1,
  stem:'If $11x - 6 = 7x + 10$, what is the value of $x$?',
  choices:['4','16','1','40'], ans:0, val:4,
  verify:'lin2(11,-6,7,10)',
  viz:{ kind:'balance', left:'11x − 6', right:'7x + 10',
        caption:'Taking 7x from each side keeps the two sides equal' },
  steps:[
    { math:'11x − 6 = 7x + 10', note:'Start' },
    { math:'4x − 6 = 10',       note:'Subtract 7x from both sides', hi:'4x' },
    { math:'4x = 16',           note:'Add 6 to both sides', hi:'16' },
    { math:'x = 4',             note:'Divide by 4', hi:'4' }
  ],
  why:'Subtracting $7x$ leaves $4x - 6 = 10$. Adding 6 gives $4x = 16$, so $x = 4$.',
  trap:'Choosing 16 stops at $4x = 16$ without dividing by 4.' },

{ id:'M-ALG-LE1-022', eq:'5*x - 8 = 2*x + 19', sec:'M', dom:'ALG', skill:'LE1', band:2, fmt:'MC',
  concepts:['C-BALANCE'], trapAns:1,
  stem:'If $5x - 8 = 2x + 19$, what is the value of $x$?',
  choices:['9','27','3','11'], ans:0, val:9,
  verify:'lin2(5,-8,2,19)',
  viz:{ kind:'balance', left:'5x − 8', right:'2x + 19',
        caption:'Three x on one side balance 27 on the other' },
  steps:[
    { math:'5x − 8 = 2x + 19', note:'Start' },
    { math:'3x − 8 = 19',      note:'Subtract 2x from both sides', hi:'3x' },
    { math:'3x = 27',          note:'Add 8 to both sides', hi:'27' },
    { math:'x = 9',            note:'Divide by 3', hi:'9' }
  ],
  why:'Subtracting $2x$ leaves $3x - 8 = 19$. Adding 8 gives $3x = 27$, so $x = 9$.',
  trap:'Choosing 27 stops one step early, at $3x = 27$.' },

{ id:'M-ALG-LE1-023', eq:'3*(2*x + 7) = 3*x + 57', sec:'M', dom:'ALG', skill:'LE1', band:2, fmt:'SPR',
  concepts:['C-DISTRIB','C-BALANCE'],
  stem:'If $3(2x + 7) = 3x + 57$, what is the value of $x$?',
  ans:'12', val:12,
  verify:'lin2(6,21,3,57)',
  viz:{ kind:'areamodel', height:'3', widths:['2x','+ 7'],
        caption:'3(2x + 7) gives 6x and 21' },
  steps:[
    { math:'3(2x + 7) = 3x + 57', note:'Start' },
    { math:'6x + 21 = 3x + 57',   note:'Distribute the 3 across both terms', hi:'6x + 21' },
    { math:'3x + 21 = 57',        note:'Subtract 3x from both sides', hi:'3x' },
    { math:'3x = 36',             note:'Subtract 21 from both sides', hi:'36' },
    { math:'x = 12',              note:'Divide by 3', hi:'12' }
  ],
  why:'Distributing gives $6x + 21 = 3x + 57$, so $3x = 36$ and $x = 12$.',
  trap:'Distributing the 3 onto only the $2x$ leaves $6x + 7$ and produces a different value.' },

{ id:'M-ALG-LE1-024', eq:'4*x + 10 = -2*x + 40', sec:'M', dom:'ALG', skill:'LE1', band:3, fmt:'MC',
  concepts:['C-BALANCE'], trapAns:1,
  stem:'If $4x + 10 = -2x + 40$, what is the value of $x$?',
  choices:['5','25','30','−5'], ans:0, val:5,
  verify:'lin2(4,10,-2,40)',
  viz:{ kind:'balance', left:'4x + 10', right:'−2x + 40',
        caption:'Adding 2x to both sides gathers every x on the left' },
  steps:[
    { math:'4x + 10 = −2x + 40', note:'Start' },
    { math:'6x + 10 = 40',       note:'Add 2x to both sides', hi:'6x' },
    { math:'6x = 30',            note:'Subtract 10 from both sides', hi:'30' },
    { math:'x = 5',              note:'Divide by 6', hi:'5' }
  ],
  why:'Adding $2x$ to both sides gives $6x + 10 = 40$, so $6x = 30$ and $x = 5$.',
  trap:'Choosing 25 subtracts $2x$ instead of adding it, leaving $2x = 30$ on the wrong side.' },

{ id:'M-ALG-LE1-025', eq:'0.6*x + 2 = 0.2*x + 10', sec:'M', dom:'ALG', skill:'LE1', band:3, fmt:'SPR',
  concepts:['C-BALANCE'],
  stem:'If $0.6x + 2 = 0.2x + 10$, what is the value of $x$?',
  ans:'20', val:20,
  verify:'lin2(0.6,2,0.2,10)',
  viz:{ kind:'balance', left:'0.6x + 2', right:'0.2x + 10',
        caption:'Decimals follow the same rules whole numbers do' },
  steps:[
    { math:'0.6x + 2 = 0.2x + 10', note:'Start' },
    { math:'0.4x + 2 = 10', note:'Subtract 0.2x from both sides', hi:'0.4x' },
    { math:'0.4x = 8',      note:'Subtract 2 from both sides' },
    { math:'x = 20',        note:'Divide by 0.4', hi:'20' }
  ],
  why:'Collecting terms gives $0.4x = 8$, so $x = 20$.',
  trap:'Dividing 8 by 4 instead of 0.4 gives 2, a factor of ten too small.' },

/* ══ ALGEBRA — linear equations in two variables ════════════════════════ */

{ id:'M-ALG-LE2-019', sec:'M', dom:'ALG', skill:'LE2', band:1, fmt:'MC',
  concepts:['C-SLOPE'], trapAns:1,
  stem:'A line passes through the points $(1, 9)$ and $(5, 1)$ in the xy-plane. What is the slope of the line?',
  choices:['−2','2','−0.5','−8'], ans:0, val:-2,
  verify:'slope(1,9,5,1)',
  viz:{ kind:'xy', line:{ m:-2, b:11 }, marks:[[1,9],[5,1]],
        caption:'From (1, 9) to (5, 1) the line falls 8 over a run of 4' },
  steps:[
    { math:'m = $\\frac{1 - 9}{5 - 1}$', note:'Change in y over change in x' },
    { math:'m = $\\frac{-8}{4}$', note:'The y-value drops, so the numerator is negative', hi:'−8' },
    { math:'m = −2', note:'Divide', hi:'−2' }
  ],
  why:'The rise is $1 - 9 = -8$ and the run is $5 - 1 = 4$, so the slope is $-2$.',
  trap:'Choosing 2 subtracts the y-values in one order and the x-values in the other, losing the sign.' },

{ id:'M-ALG-LE2-020', sec:'M', dom:'ALG', skill:'LE2', band:2, fmt:'MC',
  concepts:['C-INTERCEPT'], trapAns:1,
  stem:'The equation $4x + 9y = 36$ is graphed in the xy-plane. What is the x-coordinate of the x-intercept of the graph?',
  choices:['9','4','36','−9'], ans:0, val:9,
  verify:'lin(4,-36)',
  viz:{ kind:'xy', line:{ m:-4/9, b:4 }, marks:[[9,0]],
        caption:'4x + 9y = 36 crosses the x-axis at (9, 0), where y = 0' },
  steps:[
    { math:'4x + 9(0) = 36', note:'At an x-intercept the y-coordinate is 0', hi:'0' },
    { math:'4x = 36',        note:'The y term drops out' },
    { math:'x = 9',          note:'Divide by 4', hi:'9' }
  ],
  why:'Setting $y = 0$ gives $4x = 36$, so $x = 9$.',
  trap:'Choosing 4 sets $x = 0$ instead and reports the y-intercept.' },

{ id:'M-ALG-LE2-021', sec:'M', dom:'ALG', skill:'LE2', band:2, fmt:'SPR',
  concepts:['C-SLOPE'],
  stem:'In the xy-plane, a line with slope $-4$ passes through the point $(0, 11)$. What is the y-coordinate of the point on the line whose x-coordinate is 3?',
  ans:'-1', val:-1,
  verify:'11 + -4*3',
  viz:{ kind:'xy', line:{ m:-4, b:11 }, marks:[[0,11],[3,-1]],
        caption:'Three steps right from (0, 11) drops the line 12, landing at (3, −1)' },
  steps:[
    { math:'run = 3 − 0 = 3', note:'How far to move right' },
    { math:'rise = −4 × 3 = −12', note:'Slope times run', hi:'−12' },
    { math:'y = 11 − 12 = −1', note:'Add the change to the starting y', hi:'−1' }
  ],
  why:'Moving 3 units right changes $y$ by $-4 \\times 3 = -12$, so $y = 11 - 12 = -1$.',
  trap:'Adding 12 rather than subtracting treats the slope as positive and gives 23.' },

{ id:'M-ALG-LE2-022', sec:'M', dom:'ALG', skill:'LE2', band:3, fmt:'MC',
  concepts:['C-SAMELINE'], trapAns:1,
  stem:'The equation $6x - 5y = 30$ is graphed in the xy-plane. If the point $(k, 0)$ lies on the graph, what is the value of $k$?',
  choices:['5','−6','6','30'], ans:0, val:5,
  verify:'lin(6,-30)',
  viz:{ kind:'xy', line:{ m:1.2, b:-6 }, marks:[[5,0]],
        caption:'A point with y = 0 is the x-intercept, at (5, 0)' },
  steps:[
    { math:'6k − 5(0) = 30', note:'The point has y = 0', hi:'0' },
    { math:'6k = 30',        note:'The y term drops out' },
    { math:'k = 5',          note:'Divide by 6', hi:'5' }
  ],
  why:'A point of the form $(k, 0)$ has $y = 0$, so $6k = 30$ and $k = 5$.',
  trap:'Choosing −6 reports the y-intercept, which is what setting $x = 0$ would give.' },

{ id:'M-ALG-LE2-023', sec:'M', dom:'ALG', skill:'LE2', band:3, fmt:'MC',
  concepts:['C-SLOPE','C-INTERCEPT'], trapAns:1,
  stem:'In the xy-plane, a line has an x-intercept of $(2, 0)$ and a y-intercept of $(0, 5)$. What is the slope of the line?',
  choices:['−2.5','2.5','−0.4','0.4'], ans:0, val:-2.5,
  verify:'slope(2,0,0,5)',
  viz:{ kind:'xy', line:{ m:-2.5, b:5 }, marks:[[2,0],[0,5]],
        caption:'From (0, 5) down to (2, 0) is a fall of 5 over a run of 2' },
  steps:[
    { math:'m = $\\frac{5 - 0}{0 - 2}$', note:'Use the two intercepts as two points' },
    { math:'m = $\\frac{5}{-2}$', note:'The run is negative moving from x = 2 to x = 0', hi:'−2' },
    { math:'m = −2.5', note:'Both intercepts positive means the line falls', hi:'−2.5' }
  ],
  why:'Between $(2, 0)$ and $(0, 5)$ the change in $y$ is 5 while the change in $x$ is $-2$, so the slope is $-2.5$.',
  trap:'Choosing 2.5 drops the sign; a line with both intercepts positive slopes downward.' },

/* ══ ALGEBRA — linear functions ═════════════════════════════════════════ */

{ id:'M-ALG-LFN-019', sec:'M', dom:'ALG', skill:'LFN', band:1, fmt:'MC',
  concepts:['C-FUNCNOTATION'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = -5x + 6$. What is the value of $f(4)$?',
  choices:['−14','26','−20','14'], ans:0, val:-14,
  verify:'-5*4+6',
  viz:{ kind:'machine', rule:'−5x + 6', input:4, output:-14,
        caption:'Put 4 in, apply the rule, read the output' },
  steps:[
    { math:'f(4) = −5(4) + 6', note:'Substitute 4 for every x', hi:'4' },
    { math:'f(4) = −20 + 6',   note:'Multiply first' },
    { math:'f(4) = −14',       note:'Add', hi:'−14' }
  ],
  why:'Substituting gives $-5(4) + 6 = -20 + 6 = -14$.',
  trap:'Choosing 26 adds 20 instead of subtracting it, dropping the negative coefficient.' },

{ id:'M-ALG-LFN-020', eq:'6*x - 3 = 45', sec:'M', dom:'ALG', skill:'LFN', band:2, fmt:'MC',
  concepts:['C-FUNCNOTATION'], trapAns:1,
  stem:'The function $g$ is defined by $g(x) = 6x - 3$. If $g(a) = 45$, what is the value of $a$?',
  choices:['8','7','45','48'], ans:0, val:8,
  verify:'lin2(6,-3,0,45)',
  viz:{ kind:'machine', rule:'6x − 3', input:8, output:45,
        caption:'Working backward: what input produces an output of 45?' },
  steps:[
    { math:'6a − 3 = 45', note:'Set the rule equal to the known output' },
    { math:'6a = 48',     note:'Add 3 to both sides', hi:'48' },
    { math:'a = 8',       note:'Divide by 6', hi:'8' }
  ],
  why:'Setting $6a - 3 = 45$ gives $6a = 48$, so $a = 8$.',
  trap:'Choosing 7 subtracts 3 rather than adding it before dividing.' },

{ id:'M-ALG-LFN-021', sec:'M', dom:'ALG', skill:'LFN', band:2, fmt:'SPR',
  concepts:['C-INTERPRET','C-FUNCNOTATION'],
  stem:'A landscaping service charges a fixed call-out fee of $90 plus $35 for each hour of work, so the total charge in dollars for a job lasting $h$ hours is $C = 90 + 35h$. For how many hours does a job costing $580 last?',
  ans:'14', val:14,
  verify:'lin2(35,90,0,580)',
  viz:{ kind:'xy', line:{ m:35, b:90 }, marks:[[14,580]],
        caption:'The line starts at 90 and climbs 35 per hour, reaching 580 at h = 14' },
  steps:[
    { math:'90 + 35h = 580', note:'Set the charge expression equal to 580' },
    { math:'35h = 490',      note:'Subtract the call-out fee of 90', hi:'490' },
    { math:'h = 14',         note:'Divide by the hourly rate', hi:'14' }
  ],
  why:'Setting $90 + 35h = 580$ gives $35h = 490$, so $h = 14$ hours.',
  trap:'Dividing 580 by 35 without first removing the call-out fee overstates the hours worked.' },

{ id:'M-ALG-LFN-022', sec:'M', dom:'ALG', skill:'LFN', band:3, fmt:'MC',
  concepts:['C-SLOPE','C-FUNCNOTATION'], trapAns:1,
  stem:'The function $f$ is linear. If $f(1) = 3$ and $f(5) = 15$, what is the value of $f(9)$?',
  choices:['27','19','24','30'], ans:0, val:27,
  verify:'3 + slope(1,3,5,15)*(9-1)',
  viz:{ kind:'xy', line:{ m:3, b:0 }, marks:[[1,3],[5,15],[9,27]],
        caption:'One steady rate of 3 per unit carries the line from 3 to 27' },
  steps:[
    { math:'rate = $\\frac{15 - 3}{5 - 1}$ = 3', note:'A linear function has one constant rate', hi:'3' },
    { math:'from x = 1 to x = 9 is 8 units', note:'Count the distance' },
    { math:'f(9) = 3 + 3(8) = 27', note:'Add eight steps of 3', hi:'27' }
  ],
  why:'The rate is $12 \\div 4 = 3$ per unit, and $x$ moves 8 units from 1 to 9, so $f(9) = 3 + 24 = 27$.',
  trap:'Choosing 19 adds four more steps to $f(5) = 15$ but counts the distance from 5 as 4 units rather than 4 steps of 3.' },

{ id:'M-ALG-LFN-023', sec:'M', dom:'ALG', skill:'LFN', band:3, fmt:'MC',
  concepts:['C-SLOPE','C-FUNCNOTATION'], trapAns:1,
  stem:'The function $f$ is linear. If $f(3) = 5$ and $f(7) = 9$, what is the value of $f(-9)$?',
  choices:['−7','−9','17','7'], ans:0, val:-7,
  verify:'5 - slope(3,5,7,9)*12',
  viz:{ kind:'xy', line:{ m:1, b:2 }, marks:[[-9,-7],[3,5],[7,9]],
        caption:'The line rises 1 per unit, so moving 12 left from (3, 5) drops it 12' },
  steps:[
    { math:'rate = $\\frac{9 - 5}{7 - 3}$ = 1', note:'One unit of y for each unit of x', hi:'1' },
    { math:'from x = 3 to x = −9 is 12 units left', note:'Count the distance', hi:'12' },
    { math:'f(−9) = 5 − 12 = −7', note:'Moving left subtracts', hi:'−7' }
  ],
  why:'The rate is 1 per unit. Moving 12 units left from $f(3) = 5$ gives $5 - 12 = -7$.',
  trap:'Choosing 17 moves 12 units in the wrong direction, adding where it should subtract.' },

/* ══ ALGEBRA — systems ══════════════════════════════════════════════════ */

{ id:'M-ALG-SYS-013', sec:'M', dom:'ALG', skill:'SYS', band:2, fmt:'MC',
  concepts:['C-SYSMEANING'], trapAns:1,
  stem:'If $3x + 2y = 13$ and $x - 2y = -1$, what is the value of $x$?',
  choices:['3','2','12','4'], ans:0, val:3,
  verify:'sys(3,2,13,1,-2,-1)[0]',
  viz:{ kind:'xy', lines:[{ m:-1.5, b:6.5 },{ m:0.5, b:0.5 }], marks:[[3,2]],
        caption:'The one point on both lines is (3, 2)' },
  steps:[
    { math:'3x + 2y = 13', note:'First equation' },
    { math:'x − 2y = −1',  note:'The y terms are opposites' },
    { math:'4x = 12',      note:'Add the equations; y cancels', hi:'4x' },
    { math:'x = 3',        note:'Divide by 4', hi:'3' }
  ],
  why:'Adding the equations eliminates $y$: $4x = 12$, so $x = 3$.',
  trap:'Choosing 2 reports $y$, which the second equation yields once $x$ is known.' },

{ id:'M-ALG-SYS-014', sec:'M', dom:'ALG', skill:'SYS', band:3, fmt:'SPR',
  concepts:['C-SYSMEANING'],
  stem:'If $7x + 4y = 45$ and $7x - 2y = 15$, what is the value of $y$?',
  ans:'5', val:5,
  verify:'sys(7,4,45,7,-2,15)[1]',
  viz:{ kind:'xy', lines:[{ m:-1.75, b:11.25 },{ m:3.5, b:-7.5 }], marks:[[3.571,5]],
        caption:'The lines meet where y = 5' },
  steps:[
    { math:'7x + 4y = 45', note:'First equation' },
    { math:'7x − 2y = 15', note:'The x terms match, so subtract' },
    { math:'6y = 30',      note:'Subtracting eliminates x', hi:'6y' },
    { math:'y = 5',        note:'Divide by 6', hi:'5' }
  ],
  why:'Subtracting the equations gives $6y = 30$, so $y = 5$.',
  trap:'Adding the equations instead of subtracting leaves both variables in place and eliminates nothing.' },

{ id:'M-ALG-SYS-015', sec:'M', dom:'ALG', skill:'SYS', band:3, fmt:'MC',
  concepts:['C-SAMELINE','C-SYSMEANING'], trapAns:1,
  stem:'In the system $5x + 3y = 7$ and $15x + ky = 20$, where $k$ is a constant, the system has no solution. What is the value of $k$?',
  choices:['9','3','5','45'], ans:0, val:9,
  verify:'(15/5)*3',
  viz:{ kind:'xy', lines:[{ m:-5/3, b:7/3 },{ m:-5/3, b:20/9 }],
        caption:'No solution means the lines are parallel: same slope, different intercepts' },
  steps:[
    { math:'no solution ⇒ parallel', note:'Two lines that never meet have the same slope', hi:'parallel' },
    { math:'15 ÷ 5 = 3', note:'The second equation scales the first by 3', hi:'3' },
    { math:'k = 3 × 3 = 9', note:'The y coefficient must scale by the same factor', hi:'9' }
  ],
  why:'Parallel lines have proportional coefficients. The $x$ terms scale by $15 \\div 5 = 3$, so $k = 3 \\times 3 = 9$. The constants do not follow that ratio, so the lines stay distinct.',
  trap:'Choosing 3 reports the scale factor rather than applying it to the coefficient of $y$.' },

/* ══ ALGEBRA — inequalities ═════════════════════════════════════════════ */

{ id:'M-ALG-LIQ-012', sec:'M', dom:'ALG', skill:'LIQ', band:2, fmt:'MC',
  concepts:['C-STRICTNESS'], trapAns:1,
  stem:'What is the least value of $x$ that satisfies $9x - 5 \\ge 4x + 30$?',
  choices:['7','35','5','25'], ans:0, val:7,
  verify:'lin2(9,-5,4,30)',
  viz:{ kind:'numberline', point:7, open:false, dir:'right',
        caption:'x ≥ 7 — the circle is closed, so 7 itself is included' },
  steps:[
    { math:'9x − 5 ≥ 4x + 30', note:'Start' },
    { math:'5x − 5 ≥ 30',      note:'Subtract 4x from both sides', hi:'5x' },
    { math:'5x ≥ 35',          note:'Add 5 to both sides' },
    { math:'x ≥ 7',            note:'Divide by 5. The sign does not flip', hi:'7' }
  ],
  why:'Collecting terms gives $5x \\ge 35$, so $x \\ge 7$ and the least value is 7.',
  trap:'Choosing 35 stops at $5x \\ge 35$ without dividing by 5.' },

{ id:'M-ALG-LIQ-013', sec:'M', dom:'ALG', skill:'LIQ', band:3, fmt:'MC',
  concepts:['C-SIGNFLIP','C-STRICTNESS'], trapAns:1,
  stem:'What is the least value of $x$ that satisfies $-5x + 3 \\le 23$?',
  choices:['−4','4','−20','20'], ans:0, val:-4,
  verify:'lin2(-5,3,0,23)',
  viz:{ kind:'numberline', point:-4, open:false, dir:'right',
        caption:'x ≥ −4 — the circle is closed, so −4 itself is included' },
  steps:[
    { math:'−5x + 3 ≤ 23', note:'Start' },
    { math:'−5x ≤ 20',     note:'Subtract 3 from both sides' },
    { math:'x ≥ −4',       note:'Divide by −5 and reverse the inequality', hi:'≥' },
    { math:'least = −4',   note:'The smallest value that satisfies it', hi:'−4' }
  ],
  why:'Subtracting 3 gives $-5x \\le 20$. Dividing by $-5$ reverses the sign to $x \\ge -4$.',
  trap:'Choosing 4 divides by 5 rather than −5 and loses both the sign and the reversal.' },

/* ══ ADVANCED MATH — equivalent expressions ═════════════════════════════ */

{ id:'M-ADV-EQX-030', sec:'M', dom:'ADV', skill:'EQX', band:1, fmt:'MC',
  concepts:['C-FACTORPAIR','C-DISTRIB'], trapAns:1,
  stem:'Which expression is equivalent to $(x + 8)(x - 4)$?',
  choices:['$x^{2} + 4x - 32$','$x^{2} - 4x - 32$','$x^{2} + 4x + 32$','$x^{2} - 32$'], ans:0,
  verify:'(1+8)*(1-4)', verifyKey:'1**2+4*1-32',
  viz:{ kind:'grid', rows:['x','+ 8'], cols:['x','− 4'],
        cells:[['x²','−4x'],['8x','−32']],
        caption:'Four products: −4x and 8x combine to +4x' },
  why:'The four products are $x^2$, $-4x$, $8x$, and $-32$. The middle terms combine to $+4x$.',
  trap:'Choosing $-4x$ takes the sign from the smaller number rather than combining $+8$ and $-4$.' },

{ id:'M-ADV-EQX-031', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'MC',
  concepts:['C-SQUARE','C-DISTRIB'], trapAns:2,
  stem:'Which expression is equivalent to $(5x - 3)^{2}$?',
  choices:['$25x^{2} - 30x + 9$','$25x^{2} - 15x + 9$','$25x^{2} - 9$','$25x^{2} + 30x + 9$'], ans:0,
  verify:'(5*2-3)**2', verifyKey:'25*2**2-30*2+9',
  viz:{ kind:'grid', rows:['5x','− 3'], cols:['5x','− 3'],
        cells:[['25x²','−15x'],['−15x','+9']],
        caption:'Two identical middle terms of −15x combine to −30x' },
  why:'Squaring means multiplying the binomial by itself: $25x^2 - 15x - 15x + 9 = 25x^2 - 30x + 9$.',
  trap:'Dropping the middle term gives $25x^2 - 9$, the difference-of-squares pattern rather than a square.' },

{ id:'M-ADV-EQX-032', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'SPR',
  concepts:['C-FACTORPAIR'],
  stem:'What is the sum of the solutions to $x^{2} - 13x + 40 = 0$?',
  ans:'13', val:13,
  verify:'quad(1,-13,40)[0]+quad(1,-13,40)[1]',
  viz:{ kind:'grid', rows:['x','− 5'], cols:['x','− 8'],
        cells:[['x²','−8x'],['−5x','+40']],
        caption:'Two numbers multiplying to 40 and adding to −13: −5 and −8' },
  steps:[
    { math:'x² − 13x + 40 = 0', note:'Start' },
    { math:'(x − 5)(x − 8) = 0', note:'Product 40, sum −13', hi:'−8' },
    { math:'x = 5 or x = 8', note:'Set each factor to zero' },
    { math:'5 + 8 = 13', note:'Add the two solutions', hi:'13' }
  ],
  why:'The expression factors as $(x - 5)(x - 8)$, so the solutions are 5 and 8 and their sum is 13.',
  trap:'Reporting 40 gives the product of the solutions rather than the sum.' },

{ id:'M-ADV-EQX-033', sec:'M', dom:'ADV', skill:'EQX', band:3, fmt:'MC',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'For $2x \\neq 3$, which expression is equivalent to $\\frac{4x^{2} - 9}{2x - 3}$?',
  choices:['$2x + 3$','$2x - 3$','$4x + 3$','$2x$'], ans:0,
  verify:'(4*3**2-9)/(2*3-3)', verifyKey:'2*3+3',
  viz:{ kind:'grid', rows:['2x','+ 3'], cols:['2x','− 3'],
        cells:[['4x²','−6x'],['6x','−9']],
        caption:'4x² − 9 is (2x + 3)(2x − 3); the middle terms cancel' },
  why:'The numerator is a difference of squares, $(2x + 3)(2x - 3)$. Cancelling $(2x - 3)$ leaves $2x + 3$.',
  trap:'Choosing $2x - 3$ keeps the factor that divides out instead of the one that remains.' },

{ id:'M-ADV-EQX-034', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'MC',
  concepts:['C-EXPONENTRULES'], trapAns:1,
  stem:'Which expression is equivalent to $(6x^{5})(3x^{2})$?',
  choices:['$18x^{7}$','$18x^{10}$','$9x^{7}$','$18x^{3}$'], ans:0,
  verify:'6*2**5 * 3*2**2', verifyKey:'18*2**7',
  viz:{ kind:'table', head:['step','coefficients','powers of x'],
        rows:[['given','6 and 3','x⁵ and x²'],['combine','6 × 3 = 18','5 + 2 = 7'],['result','18','x⁷']],
        caption:'Coefficients multiply; exponents add' },
  why:'Multiply the coefficients and add the exponents: $6 \\times 3 = 18$ and $x^{5 + 2} = x^{7}$.',
  trap:'Choosing $18x^{10}$ multiplies the exponents instead of adding them.' },

{ id:'M-ADV-EQX-035', sec:'M', dom:'ADV', skill:'EQX', band:3, fmt:'MC',
  concepts:['C-SQUARE','C-FACTORPAIR'], trapAns:1,
  stem:'In the expression $x^{2} + 16x + c$, $c$ is a constant. If the expression is the square of a binomial, what is the value of $c$?',
  choices:['64','256','8','16'], ans:0, val:64,
  verify:'(16/2)**2',
  viz:{ kind:'grid', rows:['x','+ 8'], cols:['x','+ 8'],
        cells:[['x²','8x'],['8x','+64']],
        caption:'(x + 8)² has two middle terms of 8x, which total the 16x given' },
  steps:[
    { math:'(x + a)² = x² + 2ax + a²', note:'The pattern for a squared binomial' },
    { math:'2a = 16, so a = 8', note:'Match the middle term', hi:'8' },
    { math:'c = a² = 64', note:'The constant is a squared', hi:'64' }
  ],
  why:'Matching $2a = 16$ gives $a = 8$, so $c = 64$.',
  trap:'Choosing 256 squares the whole middle coefficient instead of half of it.' },

{ id:'M-ADV-EQX-036', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'MC',
  concepts:['C-DISTRIB','C-EXPONENTRULES'], trapAns:1,
  stem:'Which expression is equivalent to $5x(2x + 3)$?',
  choices:['$10x^{2} + 15x$','$10x^{2} + 3$','$10x + 15x$','$7x^{2} + 15x$'], ans:0,
  verify:'5*2*(2*2+3)', verifyKey:'10*2**2+15*2',
  viz:{ kind:'areamodel', height:'5x', widths:['2x','+ 3'],
        caption:'5x times each term inside: 10x² and 15x' },
  why:'Distributing gives $5x \\cdot 2x = 10x^{2}$ and $5x \\cdot 3 = 15x$.',
  trap:'Choosing $10x^{2} + 3$ multiplies only the first term inside the parentheses.' },

/* ══ ADVANCED MATH — nonlinear equations ════════════════════════════════ */

{ id:'M-ADV-NLE-029', eq:'x**2 - x - 30 = 0', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'MC',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'What is the positive solution to $x^{2} - x - 30 = 0$?',
  choices:['6','5','−5','30'], ans:0, val:6,
  verify:'quad(1,-1,-30)[1]',
  viz:{ kind:'grid', rows:['x','− 6'], cols:['x','+ 5'],
        cells:[['x²','5x'],['−6x','−30']],
        caption:'Two numbers multiplying to −30 and adding to −1: −6 and +5' },
  steps:[
    { math:'x² − x − 30 = 0', note:'Start' },
    { math:'(x − 6)(x + 5) = 0', note:'Product −30, sum −1', hi:'−6' },
    { math:'x = 6 or x = −5', note:'Set each factor to zero' },
    { math:'x = 6', note:'The question asks for the positive solution', hi:'6' }
  ],
  why:'Factoring gives $(x - 6)(x + 5) = 0$, so the solutions are 6 and $-5$.',
  trap:'Choosing 5 reads the factor $(x + 5)$ without reversing its sign.' },

{ id:'M-ADV-NLE-030', eq:'2*x**2 + x - 3 = 0', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'What is the smaller solution to $2x^{2} + x - 3 = 0$?',
  choices:['−1.5','1','1.5','−1'], ans:0, val:-1.5,
  verify:'quad(2,1,-3)[0]',
  viz:{ kind:'grid', rows:['2x','+ 3'], cols:['x','− 1'],
        cells:[['2x²','−2x'],['3x','−3']],
        caption:'−2x and 3x combine to x, matching the middle term' },
  steps:[
    { math:'2x² + x − 3 = 0', note:'Start' },
    { math:'(2x + 3)(x − 1) = 0', note:'Check: −2x and 3x give +x', hi:'+x' },
    { math:'x = −1.5 or x = 1', note:'Set each factor to zero' },
    { math:'x = −1.5', note:'The smaller of the two', hi:'−1.5' }
  ],
  why:'Factoring gives $(2x + 3)(x - 1) = 0$, so $x = -1.5$ or $x = 1$. The smaller is $-1.5$.',
  trap:'Choosing 1 reports the larger solution when the question asks for the smaller.' },

{ id:'M-ADV-NLE-031', eq:'Math.sqrt(4*x + 12) = 6', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'SPR',
  concepts:['C-EXTRANEOUS'],
  stem:'If $\\sqrt{4x + 12} = 6$, what is the value of $x$?',
  ans:'6', val:6,
  verify:'(36-12)/4',
  viz:{ kind:'machine', rule:'4x + 12', input:6, output:36,
        caption:'The inside must equal 36, the number whose square root is 6' },
  steps:[
    { math:'$\\sqrt{4x + 12}$ = 6', note:'Start' },
    { math:'4x + 12 = 36', note:'Square both sides to undo the radical', hi:'36' },
    { math:'4x = 24',      note:'Subtract 12' },
    { math:'x = 6',        note:'Divide by 4', hi:'6' }
  ],
  why:'Squaring both sides gives $4x + 12 = 36$, so $4x = 24$ and $x = 6$. Checking, $\\sqrt{36} = 6$.',
  trap:'Doubling instead of squaring gives $4x + 12 = 12$ and a value that fails the original equation.' },

{ id:'M-ADV-NLE-032', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-DISC'], trapAns:1,
  stem:'In the equation $x^{2} + kx + 25 = 0$, $k$ is a positive constant. If the equation has exactly one real solution, what is the value of $k$?',
  choices:['10','25','5','100'], ans:0, val:10,
  verify:'Math.sqrt(4*25)',
  viz:{ kind:'xy', curve:{ a:1, b:10, c:25 }, marks:[[-5,0]],
        caption:'With k = 10 the parabola touches the x-axis at exactly one point, (−5, 0)' },
  steps:[
    { math:'b² − 4ac = 0', note:'Exactly one real solution means the discriminant is zero', hi:'0' },
    { math:'k² − 4(1)(25) = 0', note:'Substitute a = 1 and c = 25' },
    { math:'k² = 100', note:'Move the constant across' },
    { math:'k = 10',   note:'The positive root, as the question specifies', hi:'10' }
  ],
  why:'One real solution requires $k^{2} - 100 = 0$, so $k^{2} = 100$ and the positive value is 10.',
  trap:'Choosing 25 copies the constant term rather than working through the discriminant.' },

{ id:'M-ADV-NLE-033', eq:'x**2 + 5 = 6*x', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-SYSMEANING','C-FACTORPAIR'], trapAns:1,
  stem:'The graphs of $y = x^{2} + 5$ and $y = 6x$ intersect at two points in the xy-plane. What is the larger of the two x-coordinates?',
  choices:['5','1','30','6'], ans:0, val:5,
  verify:'quad(1,-6,5)[1]',
  viz:{ kind:'xy', curve:{ a:1, b:0, c:5 }, lines:[{ m:6, b:0 }], marks:[[1,6],[5,30]],
        caption:'The parabola and the line cross at x = 1 and x = 5' },
  steps:[
    { math:'x² + 5 = 6x', note:'The graphs meet where the y-values agree' },
    { math:'x² − 6x + 5 = 0', note:'Move everything to one side' },
    { math:'(x − 1)(x − 5) = 0', note:'Product 5, sum −6', hi:'−5' },
    { math:'x = 1 or x = 5', note:'The larger is 5', hi:'5' }
  ],
  why:'Setting the expressions equal gives $x^{2} - 6x + 5 = 0$, which factors to $(x - 1)(x - 5)$.',
  trap:'Choosing 30 reports the y-coordinate at that intersection rather than the x-coordinate.' },

{ id:'M-ADV-NLE-034', eq:'x**2 = 15*x', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'SPR',
  concepts:['C-FACTORPAIR'],
  stem:'If $x^{2} = 15x$ and $x \\neq 0$, what is the value of $x$?',
  ans:'15', val:15,
  verify:'quad(1,-15,0)[1]',
  viz:{ kind:'grid', rows:['x'], cols:['x','− 15'],
        cells:[['x²','−15x']],
        caption:'x² − 15x is x(x − 15), so the solutions are 0 and 15' },
  steps:[
    { math:'x² = 15x',     note:'Start' },
    { math:'x² − 15x = 0', note:'Move everything to one side. Do not divide by x', hi:'0' },
    { math:'x(x − 15) = 0', note:'Factor out the common x' },
    { math:'x = 15',       note:'x = 0 is excluded by the condition given', hi:'15' }
  ],
  why:'Rearranging gives $x(x - 15) = 0$, so $x = 0$ or $x = 15$. The condition rules out 0.',
  trap:'Dividing both sides by $x$ reaches 15 but silently discards $x = 0$, which is why the problem excludes it.' },

/* ══ ADVANCED MATH — nonlinear functions ════════════════════════════════ */

{ id:'M-ADV-NLF-027', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-VERTEXFORM'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = x^{2} - 10x + 7$. What is the x-coordinate of the vertex of the graph of $f$?',
  choices:['5','−5','10','7'], ans:0, val:5,
  verify:'-(-10)/(2*1)',
  viz:{ kind:'xy', curve:{ a:1, b:-10, c:7 }, marks:[[5,-18]],
        caption:'The parabola turns at x = 5, halfway between its two x-intercepts' },
  steps:[
    { math:'x = $\\frac{-b}{2a}$', note:'The vertex sits on the axis of symmetry' },
    { math:'x = $\\frac{-(-10)}{2(1)}$', note:'Substitute a = 1 and b = −10', hi:'−(−10)' },
    { math:'x = 5', note:'Two negatives make a positive', hi:'5' }
  ],
  why:'The axis of symmetry is at $x = -b \\div 2a = 10 \\div 2 = 5$.',
  trap:'Choosing −5 keeps the sign of $b$ instead of negating it.' },

{ id:'M-ADV-NLF-028', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-VERTEXFORM'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = 4(x - 3)^{2} + 11$. What is the minimum value of $f(x)$?',
  choices:['11','3','−3','4'], ans:0, val:11,
  verify:'4*(3-3)**2+11',
  viz:{ kind:'xy', curve:{ a:4, b:-24, c:47 }, marks:[[3,11]],
        caption:'The lowest point is (3, 11); the squared term can never go below zero' },
  steps:[
    { math:'4(x − 3)² ≥ 0', note:'A square is never negative, and 4 times it is not either', hi:'≥ 0' },
    { math:'smallest when x = 3', note:'The squared term is zero only at x = 3' },
    { math:'f(3) = 0 + 11 = 11', note:'What is left is the constant', hi:'11' }
  ],
  why:'The squared term is smallest at zero, which happens when $x = 3$. Then $f(3) = 11$.',
  trap:'Choosing 3 reports where the minimum occurs rather than what the minimum value is.' },

{ id:'M-ADV-NLF-029', sec:'M', dom:'ADV', skill:'NLF', band:1, fmt:'MC',
  concepts:['C-EXPRATE','C-FUNCNOTATION'], trapAns:1,
  stem:'The function $g$ is defined by $g(x) = 4 \\cdot 3^{x}$. What is the value of $g(4)$?',
  choices:['324','20,736','48','81'], ans:0, val:324,
  verify:'4*3**4',
  viz:{ kind:'table', head:['x','3ˣ','g(x)'],
        rows:[['1','3','12'],['2','9','36'],['3','27','108'],['4','81','324']],
        caption:'Each step multiplies the previous output by 3' },
  steps:[
    { math:'g(4) = 4 · 3⁴', note:'Substitute 4 for x' },
    { math:'3⁴ = 81',       note:'Evaluate the power first', hi:'81' },
    { math:'4 × 81 = 324',  note:'Then multiply by the coefficient', hi:'324' }
  ],
  why:'Evaluate the power before multiplying: $3^{4} = 81$, and $4 \\times 81 = 324$.',
  trap:'Choosing 20,736 multiplies 4 by 3 first and then raises to the fourth power.' },

{ id:'M-ADV-NLF-030', sec:'M', dom:'ADV', skill:'NLF', band:3, fmt:'SPR',
  concepts:['C-EXPRATE'],
  stem:'A sample contains 1,000 milligrams of a substance, and half of what remains decays every 10 years. How many milligrams remain after 30 years?',
  ans:'125', val:125,
  verify:'1000*(1/2)**(30/10)',
  viz:{ kind:'table', head:['years','halvings','milligrams'],
        rows:[['0','0','1,000'],['10','1','500'],['20','2','250'],['30','3','125']],
        caption:'30 years is three halving periods, not thirty' },
  steps:[
    { math:'30 ÷ 10 = 3', note:'Count the halving periods, not the years', hi:'3' },
    { math:'1,000 ÷ 2³',  note:'Each period halves what is left' },
    { math:'1,000 ÷ 8 = 125', note:'Evaluate', hi:'125' }
  ],
  why:'Thirty years is three halving periods, so the amount remaining is $1000 \\div 2^{3} = 125$ milligrams.',
  trap:'Halving once for each year treats 30 years as thirty periods and gives a value near zero.' },

{ id:'M-ADV-NLF-031', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-FACTORPAIR','C-INTERPRET'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = x^{2} - 64$. What is the sum of the x-coordinates of the x-intercepts of the graph of $f$?',
  choices:['0','16','64','−64'], ans:0, val:0,
  verify:'quad(1,0,-64)[0]+quad(1,0,-64)[1]',
  viz:{ kind:'xy', curve:{ a:1, b:0, c:-64 }, marks:[[-8,0],[8,0]],
        caption:'The two crossings sit at −8 and 8, symmetric about the y-axis' },
  steps:[
    { math:'x² − 64 = 0', note:'An x-intercept has f(x) = 0' },
    { math:'(x + 8)(x − 8) = 0', note:'A difference of squares' },
    { math:'x = −8 or x = 8', note:'Two crossings, equally far from zero' },
    { math:'−8 + 8 = 0', note:'Add them', hi:'0' }
  ],
  why:'The intercepts are at $x = -8$ and $x = 8$, and their sum is 0.',
  trap:'Choosing 16 adds the distances from the origin and ignores that one intercept is negative.' },

{ id:'M-ADV-NLF-032', sec:'M', dom:'ADV', skill:'NLF', band:3, fmt:'MC',
  concepts:['C-EXPRATE','C-PERCENTCHANGE'], trapAns:1,
  stem:'The number of subscribers to a service after $t$ years is modeled by $S(t) = 5000(1.04)^{t}$. By what percentage does the number of subscribers increase each year?',
  choices:['4','104','5,000','1.04'], ans:0, val:4,
  verify:'(1.04-1)*100',
  viz:{ kind:'table', head:['t','subscribers','change'],
        rows:[['0','5,000','—'],['1','5,200','+4%'],['2','5,408','+4%'],['3','5,624','+4%']],
        caption:'Each year the count is multiplied by 1.04' },
  steps:[
    { math:'S(t) = 5000(1.04)ᵗ', note:'Start' },
    { math:'1.04 is the multiplier', note:'The base of the exponential is the yearly factor', hi:'1.04' },
    { math:'1.04 − 1 = 0.04', note:'The whole is 1; the growth is what exceeds it' },
    { math:'4%', note:'Convert to a percentage', hi:'4' }
  ],
  why:'The base 1.04 multiplies the count each year, and the increase is $1.04 - 1 = 0.04$, or 4%.',
  trap:'Choosing 104 reports the whole multiplier as a percentage rather than the growth above 100%.' },

/* ══ PROBLEM-SOLVING AND DATA ANALYSIS ══════════════════════════════════ */

{ id:'M-PSD-RRP-007', sec:'M', dom:'PSD', skill:'RRP', band:2, fmt:'MC',
  concepts:['C-PROPORTION','C-UNITRATE'], trapAns:1,
  stem:'A printer produces 40 pages using 5 milliliters of ink. At the same rate, how many milliliters of ink are needed to produce 72 pages?',
  choices:['9','8','14.4','576'], ans:0, val:9,
  verify:'5/40*72',
  viz:{ kind:'table', head:['pages','milliliters'],
        rows:[['40','5'],['8','1'],['72','9']],
        caption:'Reduce to one milliliter, then scale up' },
  steps:[
    { math:'40 ÷ 5 = 8 pages per mL', note:'Find the rate', hi:'8' },
    { math:'72 ÷ 8',                  note:'How many millilitres 72 pages need' },
    { math:'9 mL',                    note:'Evaluate', hi:'9' }
  ],
  why:'The printer produces 8 pages per millilitre, so 72 pages need $72 \\div 8 = 9$ millilitres.',
  trap:'Choosing 14.4 inverts the rate and multiplies where it should divide.' },

{ id:'M-PSD-PCT-008', sec:'M', dom:'PSD', skill:'PCT', band:3, fmt:'MC',
  concepts:['C-PERCENTCHANGE','C-PARTWHOLE'], trapAns:1,
  stem:'After a discount of 30 percent, the price of a bicycle is $175. What was the price of the bicycle, in dollars, before the discount?',
  choices:['250','227.50','205','583.33'], ans:0, val:250,
  verify:'175/0.7',
  viz:{ kind:'bars', totalLabel:'original price $250',
        parts:[{ label:'paid (70%)', value:175 },{ label:'discount (30%)', value:75 }],
        caption:'The $175 is 70 percent of the original, not the whole' },
  steps:[
    { math:'paid = 70% of original', note:'A 30% discount leaves 70%', hi:'70%' },
    { math:'0.7 × original = 175', note:'Set up the relationship' },
    { math:'original = 175 ÷ 0.7', note:'Divide, do not multiply' },
    { math:'original = 250', note:'Evaluate', hi:'250' }
  ],
  why:'The sale price is 70 percent of the original, so the original is $175 \\div 0.7 = 250$ dollars.',
  trap:'Choosing 227.50 adds 30 percent to the sale price, taking the percentage of the wrong whole.' },

{ id:'M-PSD-ODV-008', sec:'M', dom:'PSD', skill:'ODV', band:3, fmt:'SPR',
  concepts:['C-CENTERSPREAD'],
  stem:'For the data set 6, 8, 10, 12, 24, what is the value of the mean minus the median?',
  ans:'2', val:2,
  verify:'mean([6,8,10,12,24]) - median([6,8,10,12,24])',
  viz:{ kind:'numberline', point:12, open:false, dir:'none',
        marks:[6,8,10,12,24],
        caption:'The median is the middle value, 10; the mean sits at 12, pulled right by the 24' },
  steps:[
    { math:'sum = 6 + 8 + 10 + 12 + 24 = 60', note:'Add every value' },
    { math:'mean = 60 ÷ 5 = 12', note:'Divide by how many values there are', hi:'12' },
    { math:'median = 10', note:'The middle value once the list is in order', hi:'10' },
    { math:'12 − 10 = 2', note:'Subtract in the order the question gives', hi:'2' }
  ],
  why:'The mean is $60 \\div 5 = 12$ and the median is 10, so the difference is 2.',
  trap:'A single large value pulls the mean but not the median, which is why the two differ here.' },

{ id:'M-PSD-ODV-009', sec:'M', dom:'PSD', skill:'ODV', band:2, fmt:'MC',
  concepts:['C-CENTERSPREAD'], trapAns:1,
  stem:'For the data set 7, 11, 14, 19, 23, what is the range?',
  choices:['16','14','23','7'], ans:0, val:16,
  verify:'23-7',
  viz:{ kind:'numberline', point:15, open:false, dir:'none',
        marks:[7,11,14,19,23],
        caption:'The range spans from the least value, 7, to the greatest, 23' },
  steps:[
    { math:'greatest = 23', note:'The largest value in the set', hi:'23' },
    { math:'least = 7',     note:'The smallest value in the set' },
    { math:'23 − 7 = 16',   note:'The range is the difference', hi:'16' }
  ],
  why:'The range is the greatest value minus the least: $23 - 7 = 16$.',
  trap:'Choosing 14 reports the median, which measures center rather than spread.' },

{ id:'M-PSD-TDV-007', sec:'M', dom:'PSD', skill:'TDV', band:2, fmt:'MC',
  concepts:['C-LINEFIT','C-INTERPRET'], trapAns:1,
  stem:'A line of best fit for a scatterplot is given by $y = 2.5x + 24$. Based on this model, what is the predicted value of $y$ when $x = 16$?',
  choices:['64','40','24','26.5'], ans:0, val:64,
  verify:'2.5*16+24',
  viz:{ kind:'xy', line:{ m:2.5, b:24 }, marks:[[16,64]],
        caption:'At x = 16 the line of best fit has climbed to y = 64' },
  steps:[
    { math:'y = 2.5(16) + 24', note:'Substitute 16 for x' },
    { math:'y = 40 + 24',      note:'Multiply before adding', hi:'40' },
    { math:'y = 64',           note:'Add the starting value', hi:'64' }
  ],
  why:'Substituting gives $2.5(16) + 24 = 40 + 24 = 64$.',
  trap:'Choosing 40 stops after the multiplication and never adds the y-intercept.' },

{ id:'M-PSD-PRB-008', sec:'M', dom:'PSD', skill:'PRB', band:2, fmt:'MC',
  concepts:['C-PARTWHOLE'], trapAns:1,
  stem:'A bag contains 12 marbles, 3 of which are blue. If one marble is selected at random, what is the probability that it is not blue?',
  choices:['0.75','0.25','0.3','0.9'], ans:0, val:0.75,
  verify:'(12-3)/12',
  viz:{ kind:'bars', totalLabel:'12 marbles',
        parts:[{ label:'blue', value:3 },{ label:'not blue', value:9 }],
        caption:'Three marbles are blue, so nine are not' },
  steps:[
    { math:'12 − 3 = 9', note:'Marbles that are not blue', hi:'9' },
    { math:'9 ÷ 12',     note:'Favorable outcomes over all outcomes' },
    { math:'= 0.75',     note:'Evaluate', hi:'0.75' }
  ],
  why:'Nine of the twelve marbles are not blue, so the probability is $9 \\div 12 = 0.75$.',
  trap:'Choosing 0.25 gives the probability of selecting a blue marble, the complement of what was asked.' },

{ id:'M-PSD-INS-005', sec:'M', dom:'PSD', skill:'INS', band:2, fmt:'MC',
  concepts:['C-MARGINERROR'], trapAns:1,
  stem:'A random sample of students reported a mean study time of 14 hours per week, with an associated margin of error of 3 hours. What is the full width of the plausible range for the mean study time of all students in the population?',
  choices:['6','3','14','17'], ans:0, val:6,
  verify:'2*3',
  viz:{ kind:'numberline', point:14, open:false, dir:'none',
        marks:[11,14,17],
        caption:'The range runs 3 below and 3 above the sample mean of 14' },
  steps:[
    { math:'lower = 14 − 3 = 11', note:'The margin extends below the mean' },
    { math:'upper = 14 + 3 = 17', note:'And the same distance above' },
    { math:'width = 17 − 11 = 6', note:'The margin is counted twice', hi:'6' }
  ],
  why:'The range runs from 11 to 17, so its full width is $2 \\times 3 = 6$ hours.',
  trap:'Choosing 3 reports the margin of error itself, which is half the width of the range.' },

/* ══ GEOMETRY AND TRIGONOMETRY ══════════════════════════════════════════ */

{ id:'M-GEO-ARV-012', sec:'M', dom:'GEO', skill:'ARV', band:1, fmt:'SPR',
  concepts:['C-PRISMVOLUME'],
  stem:'A rectangular prism has a length of 9 centimeters, a width of 10 centimeters, and a height of 3 centimeters. What is the volume of the prism, in cubic centimeters?',
  ans:'270', val:270,
  verify:'9*10*3',
  viz:{ kind:'table', head:['dimension','measure'],
        rows:[['length','9 cm'],['width','10 cm'],['height','3 cm'],['volume','9 × 10 × 3 = 270 cm³']],
        caption:'Volume of a prism is the area of the base times the height' },
  steps:[
    { math:'base area = 9 × 10 = 90', note:'The rectangle the prism stands on', hi:'90' },
    { math:'volume = 90 × 3', note:'Stack that base through the height' },
    { math:'volume = 270', note:'Cubic centimeters', hi:'270' }
  ],
  why:'Volume is length times width times height: $9 \\times 10 \\times 3 = 270$ cubic centimeters.',
  trap:'Adding the three dimensions instead of multiplying gives 22 and describes no measurement of the solid.' },

{ id:'M-GEO-ARV-013', sec:'M', dom:'GEO', skill:'ARV', band:2, fmt:'MC',
  concepts:['C-SQUARE'], trapAns:1,
  stem:'A square has an area of 10,000 square centimeters. What is the perimeter of the square, in centimeters?',
  choices:['400','100','40,000','200'], ans:0, val:400,
  verify:'4*Math.sqrt(10000)',
  viz:{ kind:'table', head:['step','work','result'],
        rows:[['side','√10,000','100 cm'],['perimeter','4 × 100','400 cm']],
        caption:'A square has four equal sides' },
  steps:[
    { math:'side² = 10,000', note:'Area of a square is the side squared' },
    { math:'side = 100',     note:'Take the square root', hi:'100' },
    { math:'perimeter = 4 × 100 = 400', note:'Four equal sides', hi:'400' }
  ],
  why:'The side is $\\sqrt{10{,}000} = 100$, so the perimeter is $4 \\times 100 = 400$ centimeters.',
  trap:'Choosing 100 stops at the side length without multiplying by four.' },

{ id:'M-GEO-LAT-010', sec:'M', dom:'GEO', skill:'LAT', band:2, fmt:'MC',
  concepts:['C-ANGLESUM'], trapAns:1,
  stem:'In an isosceles triangle, the angle between the two congruent sides measures 70 degrees. What is the measure, in degrees, of each of the other two angles?',
  choices:['55','110','35','70'], ans:0, val:55,
  verify:'(180-70)/2',
  viz:{ kind:'triangle', mode:'angles', angles:['70°','55°','55°'],
        caption:'The two angles opposite the congruent sides are equal' },
  steps:[
    { math:'70 + x + x = 180', note:'The three angles total 180°', hi:'180' },
    { math:'2x = 110',         note:'Subtract 70 from both sides', hi:'110' },
    { math:'x = 55',           note:'The two base angles are equal', hi:'55' }
  ],
  why:'The remaining 110 degrees split equally between the two base angles, giving 55 each.',
  trap:'Choosing 110 reports the two angles combined rather than each one.' },

{ id:'M-GEO-RTT-011', sec:'M', dom:'GEO', skill:'RTT', band:2, fmt:'MC',
  concepts:['C-PYTHAG'], trapAns:1,
  stem:'In a right triangle, the two legs have lengths 15 and 20. What is the length of the hypotenuse?',
  choices:['25','35','5','30'], ans:0, val:25,
  verify:'hyp(15,20)',
  viz:{ kind:'triangle', legs:[20,15], labels:{ a:'20', b:'15', c:'?' },
        caption:'The hypotenuse lies opposite the right angle and is the longest side' },
  steps:[
    { math:'15² + 20² = c²', note:'The Pythagorean relation' },
    { math:'225 + 400 = c²', note:'Square each leg', hi:'625' },
    { math:'c² = 625',       note:'Add' },
    { math:'c = 25',         note:'Take the positive square root', hi:'25' }
  ],
  why:'$15^{2} + 20^{2} = 225 + 400 = 625$, and $\\sqrt{625} = 25$.',
  trap:'Choosing 35 adds the legs directly, which would make the hypotenuse longer than the triangle allows.' },

{ id:'M-GEO-RTT-012', sec:'M', dom:'GEO', skill:'RTT', band:3, fmt:'SPR',
  concepts:['C-SOHCAHTOA','C-SPECIALTRI'],
  stem:'In a right triangle, one acute angle measures 60 degrees and the hypotenuse has length 14. What is the length of the side adjacent to the 60-degree angle?',
  ans:'7', val:7, tol:0.001,
  verify:'14*cos(60)',
  viz:{ kind:'triangle', legs:[12.12,7], labels:{ a:'?', b:'7', c:'14' },
        caption:'Cosine pairs an angle with the leg beside it and the hypotenuse' },
  steps:[
    { math:'cos(60°) = $\\frac{adjacent}{hypotenuse}$', note:'Cosine pairs the adjacent side with the hypotenuse' },
    { math:'0.5 = $\\frac{adjacent}{14}$', note:'cos(60°) is exactly one half', hi:'0.5' },
    { math:'adjacent = 7', note:'Multiply both sides by 14', hi:'7' }
  ],
  why:'$\\cos(60°) = 0.5$, so the adjacent side is $0.5 \\times 14 = 7$.',
  trap:'Reaching for sine gives about 12.1, the side opposite the 60-degree angle rather than the one beside it.' },

{ id:'M-GEO-CIR-011', sec:'M', dom:'GEO', skill:'CIR', band:2, fmt:'MC',
  concepts:['C-CIRCLEPARTS'], trapAns:1,
  stem:'A circle has a radius of 8 units. The area of the circle is $k\\pi$ square units. What is the value of $k$?',
  choices:['64','16','8','32'], ans:0, val:64,
  verify:'8**2',
  viz:{ kind:'circle', r:8, rLabel:'8',
        caption:'Area is πr²; circumference is 2πr' },
  steps:[
    { math:'A = πr²',   note:'Area of a circle' },
    { math:'A = π(8²)', note:'Substitute the radius', hi:'8²' },
    { math:'A = 64π, so k = 64', note:'Square before multiplying', hi:'64' }
  ],
  why:'Area is $\\pi r^{2} = \\pi(64) = 64\\pi$, so $k = 64$.',
  trap:'Choosing 16 computes $2r$, which belongs to the circumference formula rather than the area.' },

{ id:'M-GEO-CIR-012', sec:'M', dom:'GEO', skill:'CIR', band:3, fmt:'MC',
  concepts:['C-CIRCLEPARTS','C-PROPORTION'], trapAns:1,
  stem:'In a circle with a radius of 18 units, a central angle measures 120 degrees. The length of the arc the angle intercepts is $k\\pi$ units. What is the value of $k$?',
  choices:['12','36','6','24'], ans:0, val:12,
  verify:'(120/360)*2*18',
  viz:{ kind:'circle', r:18, rLabel:'18',
        caption:'A 120-degree angle cuts one third of the way around the circle' },
  steps:[
    { math:'full circumference = 2π(18) = 36π', note:'All the way around' },
    { math:'$\\frac{120}{360}$ = $\\frac{1}{3}$', note:'The share of the circle the angle covers', hi:'$\\frac{1}{3}$' },
    { math:'$\\frac{1}{3}$ × 36π = 12π', note:'Take that share of the circumference' },
    { math:'k = 12', note:'Read off the coefficient', hi:'12' }
  ],
  why:'The full circumference is $36\\pi$, and a 120-degree angle covers one third of it, giving $12\\pi$.',
  trap:'Choosing 36 reports the whole circumference rather than the third the angle intercepts.' }

);
