/* ==========================================================================
   MATH — SIXTH BATCH (52 items)

   Completes the Math target of 400 and the bank's target of 800.

   Algebra 20 · Advanced Math 19 · Problem-Solving and Data Analysis 6 ·
   Geometry and Trigonometry 7. Grid-ins are 13 of 52.
   ========================================================================== */

ITEMS.push(

/* ══ ALGEBRA — linear equations in one variable ═════════════════════════ */

{ id:'M-ALG-LE1-031', sec:'M', dom:'ALG', skill:'LE1', band:1, fmt:'MC',
  eq:'10*x - 9 = 4*x + 27',
  concepts:['C-BALANCE'], trapAns:1,
  stem:'If $10x - 9 = 4x + 27$, what is the value of $x$?',
  choices:['6','36','3','18'], ans:0, val:6,
  verify:'lin2(10,-9,4,27)',
  viz:{ kind:'balance', left:'10x − 9', right:'4x + 27',
        caption:'Taking 4x from each side keeps the two sides equal' },
  steps:[
    { math:'10x − 9 = 4x + 27', note:'Start' },
    { math:'6x − 9 = 27',       note:'Subtract 4x from both sides', hi:'6x' },
    { math:'6x = 36',           note:'Add 9 to both sides', hi:'36' },
    { math:'x = 6',             note:'Divide by 6', hi:'6' }
  ],
  why:'Subtracting $4x$ leaves $6x - 9 = 27$. Adding 9 gives $6x = 36$, so $x = 6$.',
  trap:'Choosing 36 stops at $6x = 36$ without dividing by 6.' },

{ id:'M-ALG-LE1-032', sec:'M', dom:'ALG', skill:'LE1', band:2, fmt:'MC',
  eq:'2*(3*x - 7) = 3*x + 10',
  concepts:['C-DISTRIB','C-BALANCE'], trapAns:1,
  stem:'If $2(3x - 7) = 3x + 10$, what is the value of $x$?',
  choices:['8','24','4','6'], ans:0, val:8,
  verify:'lin2(6,-14,3,10)',
  viz:{ kind:'areamodel', height:'2', widths:['3x','− 7'],
        caption:'2(3x − 7) gives 6x and −14' },
  steps:[
    { math:'2(3x − 7) = 3x + 10', note:'Start' },
    { math:'6x − 14 = 3x + 10',   note:'Distribute the 2 across both terms', hi:'6x − 14' },
    { math:'3x − 14 = 10',        note:'Subtract 3x from both sides', hi:'3x' },
    { math:'3x = 24',             note:'Add 14 to both sides' },
    { math:'x = 8',               note:'Divide by 3', hi:'8' }
  ],
  why:'Distributing gives $6x - 14 = 3x + 10$, so $3x = 24$ and $x = 8$.',
  trap:'Choosing 24 stops at $3x = 24$ without dividing by 3.' },

{ id:'M-ALG-LE1-033', sec:'M', dom:'ALG', skill:'LE1', band:2, fmt:'SPR',
  eq:'2*x + 18 = -x + 45',
  concepts:['C-BALANCE'],
  stem:'If $2x + 18 = -x + 45$, what is the value of $x$?',
  ans:'9', val:9,
  verify:'lin2(2,18,-1,45)',
  viz:{ kind:'balance', left:'2x + 18', right:'−x + 45',
        caption:'Adding x to both sides gathers every x on the left' },
  steps:[
    { math:'2x + 18 = −x + 45', note:'Start' },
    { math:'3x + 18 = 45',      note:'Add x to both sides', hi:'3x' },
    { math:'3x = 27',           note:'Subtract 18 from both sides', hi:'27' },
    { math:'x = 9',             note:'Divide by 3', hi:'9' }
  ],
  why:'Adding $x$ to both sides gives $3x + 18 = 45$, so $3x = 27$ and $x = 9$.',
  trap:'Subtracting $x$ instead of adding it leaves the variable on both sides and stalls the solution.' },

{ id:'M-ALG-LE1-034', sec:'M', dom:'ALG', skill:'LE1', band:3, fmt:'MC',
  eq:'7*x + 5 = 3*x + 21',
  concepts:['C-BALANCE'], trapAns:1,
  stem:'If $7x + 5 = 3x + 21$, what is the value of $x$?',
  choices:['4','16','6.5','26'], ans:0, val:4,
  verify:'lin2(7,5,3,21)',
  viz:{ kind:'balance', left:'7x + 5', right:'3x + 21',
        caption:'Four x on one side balance 16 on the other' },
  steps:[
    { math:'7x + 5 = 3x + 21', note:'Start' },
    { math:'4x + 5 = 21',      note:'Subtract 3x from both sides', hi:'4x' },
    { math:'4x = 16',          note:'Subtract 5 from both sides', hi:'16' },
    { math:'x = 4',            note:'Divide by 4', hi:'4' }
  ],
  why:'Subtracting $3x$ leaves $4x + 5 = 21$, so $4x = 16$ and $x = 4$.',
  trap:'Choosing 16 stops at $4x = 16$ without dividing by 4.' },

{ id:'M-ALG-LE1-035', sec:'M', dom:'ALG', skill:'LE1', band:3, fmt:'SPR',
  eq:'0.8*x - 4 = 0.4*x + 6',
  concepts:['C-BALANCE'],
  stem:'If $0.8x - 4 = 0.4x + 6$, what is the value of $x$?',
  ans:'25', val:25,
  verify:'lin2(0.8,-4,0.4,6)',
  viz:{ kind:'balance', left:'0.8x − 4', right:'0.4x + 6',
        caption:'Decimals follow the same rules whole numbers do' },
  steps:[
    { math:'0.8x − 4 = 0.4x + 6', note:'Start' },
    { math:'0.4x − 4 = 6', note:'Subtract 0.4x from both sides', hi:'0.4x' },
    { math:'0.4x = 10',    note:'Add 4 to both sides' },
    { math:'x = 25',       note:'Divide by 0.4', hi:'25' }
  ],
  why:'Collecting terms gives $0.4x = 10$, so $x = 25$.',
  trap:'Dividing 10 by 4 instead of 0.4 gives 2.5, a factor of ten too small.' },

/* ══ ALGEBRA — linear equations in two variables ════════════════════════ */

{ id:'M-ALG-LE2-029', sec:'M', dom:'ALG', skill:'LE2', band:1, fmt:'MC',
  concepts:['C-SLOPE'], trapAns:1,
  stem:'A line passes through the points $(-3, -5)$ and $(0, 7)$ in the xy-plane. What is the slope of the line?',
  choices:['4','−4','0.25','12'], ans:0, val:4,
  verify:'slope(-3,-5,0,7)',
  viz:{ kind:'xy', line:{ m:4, b:7 }, marks:[[-3,-5],[0,7]],
        caption:'From (−3, −5) to (0, 7) the rise is 12 and the run is 3' },
  steps:[
    { math:'m = $\\frac{7 - (-5)}{0 - (-3)}$', note:'Change in y over change in x' },
    { math:'m = $\\frac{12}{3}$', note:'Subtracting a negative adds in both places', hi:'12' },
    { math:'m = 4', note:'Divide', hi:'4' }
  ],
  why:'The rise is $7 - (-5) = 12$ and the run is $0 - (-3) = 3$, so the slope is 4.',
  trap:'Choosing −4 mishandles the double negatives and reverses the sign.' },

{ id:'M-ALG-LE2-030', sec:'M', dom:'ALG', skill:'LE2', band:2, fmt:'MC',
  concepts:['C-INTERCEPT'], trapAns:1,
  stem:'The equation $8x + 7y = 56$ is graphed in the xy-plane. What is the x-coordinate of the x-intercept of the graph?',
  choices:['7','8','56','−7'], ans:0, val:7,
  verify:'lin(8,-56)',
  viz:{ kind:'xy', line:{ m:-8/7, b:8 }, marks:[[7,0]],
        caption:'8x + 7y = 56 crosses the x-axis at (7, 0), where y = 0' },
  steps:[
    { math:'8x + 7(0) = 56', note:'At an x-intercept the y-coordinate is 0', hi:'0' },
    { math:'8x = 56',        note:'The y term drops out' },
    { math:'x = 7',          note:'Divide by 8', hi:'7' }
  ],
  why:'Setting $y = 0$ gives $8x = 56$, so $x = 7$.',
  trap:'Choosing 8 sets $x = 0$ instead and reports the y-intercept.' },

{ id:'M-ALG-LE2-031', sec:'M', dom:'ALG', skill:'LE2', band:2, fmt:'SPR',
  concepts:['C-SLOPE'],
  stem:'In the xy-plane, a line with slope 9 passes through the point $(1, 4)$. What is the y-coordinate of the point on the line whose x-coordinate is 3?',
  ans:'22', val:22,
  verify:'4 + 9*(3-1)',
  viz:{ kind:'xy', line:{ m:9, b:-5 }, marks:[[1,4],[3,22]],
        caption:'Two steps right from (1, 4) lifts the line 18, landing at (3, 22)' },
  steps:[
    { math:'run = 3 − 1 = 2', note:'How far to move right' },
    { math:'rise = 9 × 2 = 18', note:'Slope times run', hi:'18' },
    { math:'y = 4 + 18 = 22', note:'Add the change to the starting y', hi:'22' }
  ],
  why:'Moving 2 units right changes $y$ by $9 \\times 2 = 18$, so $y = 4 + 18 = 22$.',
  trap:'Using the x-value 3 as the run instead of the difference gives 31.' },

{ id:'M-ALG-LE2-032', sec:'M', dom:'ALG', skill:'LE2', band:3, fmt:'MC',
  concepts:['C-SAMELINE'], trapAns:1,
  stem:'The equation $5x - 4y = 30$ is graphed in the xy-plane. If the point $(k, 0)$ lies on the graph, what is the value of $k$?',
  choices:['6','−7.5','5','30'], ans:0, val:6,
  verify:'lin(5,-30)',
  viz:{ kind:'xy', line:{ m:1.25, b:-7.5 }, marks:[[6,0]],
        caption:'A point with y = 0 is the x-intercept, at (6, 0)' },
  steps:[
    { math:'5k − 4(0) = 30', note:'The point has y = 0', hi:'0' },
    { math:'5k = 30',        note:'The y term drops out' },
    { math:'k = 6',          note:'Divide by 5', hi:'6' }
  ],
  why:'A point of the form $(k, 0)$ has $y = 0$, so $5k = 30$ and $k = 6$.',
  trap:'Choosing −7.5 reports the y-intercept, which is what setting $x = 0$ would give.' },

{ id:'M-ALG-LE2-033', sec:'M', dom:'ALG', skill:'LE2', band:3, fmt:'MC',
  concepts:['C-SLOPE','C-INTERCEPT'], trapAns:1,
  stem:'In the xy-plane, a line has an x-intercept of $(-8, 0)$ and a y-intercept of $(0, 6)$. What is the slope of the line?',
  choices:['0.75','−0.75','$\\frac{4}{3}$','6'], ans:0, val:0.75,
  verify:'slope(-8,0,0,6)',
  viz:{ kind:'xy', line:{ m:0.75, b:6 }, marks:[[-8,0],[0,6]],
        caption:'From (−8, 0) up to (0, 6) is a rise of 6 over a run of 8' },
  steps:[
    { math:'m = $\\frac{6 - 0}{0 - (-8)}$', note:'Use the two intercepts as two points' },
    { math:'m = $\\frac{6}{8}$', note:'Subtracting a negative adds', hi:'8' },
    { math:'m = 0.75', note:'The line rises from left to right', hi:'0.75' }
  ],
  why:'Between $(-8, 0)$ and $(0, 6)$ the rise is 6 and the run is 8, so the slope is $0.75$.',
  trap:'Choosing $\\frac{4}{3}$ inverts the ratio, putting the run over the rise.' },

/* ══ ALGEBRA — linear functions ═════════════════════════════════════════ */

{ id:'M-ALG-LFN-029', sec:'M', dom:'ALG', skill:'LFN', band:1, fmt:'MC',
  concepts:['C-FUNCNOTATION'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = 9x - 4$. What is the value of $f(3)$?',
  choices:['23','31','27','15'], ans:0, val:23,
  verify:'9*3-4',
  viz:{ kind:'machine', rule:'9x − 4', input:3, output:23,
        caption:'Put 3 in, apply the rule, read the output' },
  steps:[
    { math:'f(3) = 9(3) − 4', note:'Substitute 3 for every x', hi:'3' },
    { math:'f(3) = 27 − 4',   note:'Multiply first' },
    { math:'f(3) = 23',       note:'Subtract', hi:'23' }
  ],
  why:'Substituting gives $9(3) - 4 = 27 - 4 = 23$.',
  trap:'Choosing 31 adds 4 instead of subtracting it.' },

{ id:'M-ALG-LFN-030', sec:'M', dom:'ALG', skill:'LFN', band:2, fmt:'MC',
  eq:'-3*x + 26 = 5',
  concepts:['C-FUNCNOTATION'], trapAns:1,
  stem:'The function $g$ is defined by $g(x) = -3x + 26$. If $g(a) = 5$, what is the value of $a$?',
  choices:['7','−7','21','31'], ans:0, val:7,
  verify:'lin2(-3,26,0,5)',
  viz:{ kind:'machine', rule:'−3x + 26', input:7, output:5,
        caption:'Working backward: what input produces an output of 5?' },
  steps:[
    { math:'−3a + 26 = 5', note:'Set the rule equal to the known output' },
    { math:'−3a = −21',    note:'Subtract 26 from both sides', hi:'−21' },
    { math:'a = 7',        note:'Divide by −3; two negatives give a positive', hi:'7' }
  ],
  why:'Setting $-3a + 26 = 5$ gives $-3a = -21$, so $a = 7$.',
  trap:'Choosing −7 keeps one negative too many in the final division.' },

{ id:'M-ALG-LFN-031', sec:'M', dom:'ALG', skill:'LFN', band:2, fmt:'SPR',
  eq:'45*x + 120 = 840',
  concepts:['C-INTERPRET','C-FUNCNOTATION'],
  stem:'A workshop charges a $120 setup fee plus $45 for each participant, so the total charge in dollars for $p$ participants is $C = 120 + 45p$. For how many participants is the total charge $840?',
  ans:'16', val:16,
  verify:'lin2(45,120,0,840)',
  viz:{ kind:'xy', line:{ m:45, b:120 }, marks:[[16,840]],
        caption:'The line starts at 120 and climbs 45 per participant, reaching 840 at p = 16' },
  steps:[
    { math:'120 + 45p = 840', note:'Set the charge expression equal to 840' },
    { math:'45p = 720',       note:'Subtract the setup fee of 120', hi:'720' },
    { math:'p = 16',          note:'Divide by the per-participant rate', hi:'16' }
  ],
  why:'Setting $120 + 45p = 840$ gives $45p = 720$, so $p = 16$ participants.',
  trap:'Dividing 840 by 45 without first removing the setup fee overstates the count.' },

{ id:'M-ALG-LFN-032', sec:'M', dom:'ALG', skill:'LFN', band:3, fmt:'MC',
  concepts:['C-SLOPE','C-FUNCNOTATION'], trapAns:1,
  stem:'The function $f$ is linear. If $f(1) = 7$ and $f(4) = 13$, what is the value of $f(13)$?',
  choices:['31','19','25','39'], ans:0, val:31,
  verify:'7 + slope(1,7,4,13)*12',
  viz:{ kind:'xy', line:{ m:2, b:5 }, marks:[[1,7],[4,13],[13,31]],
        caption:'One steady rate of 2 per unit carries the line from 7 to 31' },
  steps:[
    { math:'rate = $\\frac{13 - 7}{4 - 1}$ = 2', note:'A linear function has one constant rate', hi:'2' },
    { math:'from x = 1 to x = 13 is 12 units', note:'Count the distance', hi:'12' },
    { math:'f(13) = 7 + 2(12) = 31', note:'Add twelve steps of 2', hi:'31' }
  ],
  why:'The rate is $6 \\div 3 = 2$ per unit, and $x$ moves 12 units, so $f(13) = 7 + 24 = 31$.',
  trap:'Choosing 19 counts only from x = 4 onward and forgets the distance already covered.' },

{ id:'M-ALG-LFN-033', sec:'M', dom:'ALG', skill:'LFN', band:3, fmt:'MC',
  concepts:['C-SLOPE','C-INTERCEPT'], trapAns:1,
  stem:'In the xy-plane, the graph of $y = mx + b$ contains the points $(-1, -4)$ and $(3, 8)$, where $m$ and $b$ are constants. What is the value of $m + b$?',
  choices:['2','3','−1','5'], ans:0, val:2,
  verify:'slope(-1,-4,3,8) + (-1)',
  viz:{ kind:'xy', line:{ m:3, b:-1 }, marks:[[-1,-4],[3,8],[0,-1]],
        caption:'The line rises 3 per unit and meets the y-axis at −1' },
  steps:[
    { math:'m = $\\frac{8 - (-4)}{3 - (-1)}$ = 3', note:'The slope is m', hi:'3' },
    { math:'−4 = 3(−1) + b', note:'Substitute the point (−1, −4)' },
    { math:'b = −1',         note:'Add 3 to both sides', hi:'−1' },
    { math:'m + b = 3 + (−1) = 2', note:'Add the two constants', hi:'2' }
  ],
  why:'The slope is $12 \\div 4 = 3$, and substituting $(-1, -4)$ gives $b = -1$, so $m + b = 2$.',
  trap:'Choosing 3 reports the slope alone and never adds the intercept.' },

/* ══ ALGEBRA — systems ══════════════════════════════════════════════════ */

{ id:'M-ALG-SYS-019', sec:'M', dom:'ALG', skill:'SYS', band:2, fmt:'MC',
  concepts:['C-SYSMEANING'], trapAns:1,
  stem:'If $2x + 3y = 19$ and $4x - 3y = 11$, what is the value of $x$?',
  choices:['5','3','30','6'], ans:0, val:5,
  verify:'sys(2,3,19,4,-3,11)[0]',
  viz:{ kind:'xy', lines:[{ m:-2/3, b:19/3 },{ m:4/3, b:-11/3 }], marks:[[5,3]],
        caption:'The one point on both lines is (5, 3)' },
  steps:[
    { math:'2x + 3y = 19', note:'First equation' },
    { math:'4x − 3y = 11', note:'The y terms are opposites' },
    { math:'6x = 30',      note:'Add the equations; y cancels', hi:'6x' },
    { math:'x = 5',        note:'Divide by 6', hi:'5' }
  ],
  why:'Adding the equations eliminates $y$: $6x = 30$, so $x = 5$.',
  trap:'Choosing 3 reports $y$, which follows once $x$ is known.' },

{ id:'M-ALG-SYS-020', sec:'M', dom:'ALG', skill:'SYS', band:3, fmt:'SPR',
  concepts:['C-SYSMEANING'],
  stem:'If $9x + 5y = 47$ and $9x - 2y = 19$, what is the value of $y$?',
  ans:'4', val:4,
  verify:'sys(9,5,47,9,-2,19)[1]',
  viz:{ kind:'xy', lines:[{ m:-1.8, b:9.4 },{ m:4.5, b:-9.5 }], marks:[[3,4]],
        caption:'The lines meet at (3, 4)' },
  steps:[
    { math:'9x + 5y = 47', note:'First equation' },
    { math:'9x − 2y = 19', note:'The x terms match, so subtract' },
    { math:'7y = 28',      note:'Subtracting eliminates x', hi:'7y' },
    { math:'y = 4',        note:'Divide by 7', hi:'4' }
  ],
  why:'Subtracting the equations gives $7y = 28$, so $y = 4$.',
  trap:'Adding the equations instead of subtracting leaves both variables in place.' },

{ id:'M-ALG-SYS-021', sec:'M', dom:'ALG', skill:'SYS', band:3, fmt:'MC',
  concepts:['C-SAMELINE','C-SYSMEANING'], trapAns:1,
  stem:'In the system $12x + 21y = 42$ and $4x + 7y = c$, where $c$ is a constant, the system has infinitely many solutions. What is the value of $c$?',
  choices:['14','42','3','21'], ans:0, val:14,
  verify:'42/3',
  viz:{ kind:'xy', lines:[{ m:-4/7, b:2 }],
        caption:'With c = 14 the two equations describe this one line' },
  steps:[
    { math:'12x + 21y = 42', note:'First equation' },
    { math:'4x + 7y = 14',   note:'Divide every term by 3', hi:'14' },
    { math:'c = 14',         note:'Infinitely many solutions means the equations are the same line', hi:'14' }
  ],
  why:'Dividing the first equation by 3 gives $4x + 7y = 14$, so the two describe the same line only when $c = 14$.',
  trap:'Choosing 42 copies the constant without dividing it by 3 along with the rest.' },

/* ══ ALGEBRA — inequalities ═════════════════════════════════════════════ */

{ id:'M-ALG-LIQ-017', sec:'M', dom:'ALG', skill:'LIQ', band:2, fmt:'MC',
  concepts:['C-STRICTNESS'], trapAns:1,
  stem:'What is the least value of $x$ that satisfies $8x - 11 \\ge 3x + 34$?',
  choices:['9','45','5','23'], ans:0, val:9,
  verify:'lin2(8,-11,3,34)',
  viz:{ kind:'numberline', point:9, open:false, dir:'right',
        caption:'x ≥ 9 — the circle is closed, so 9 itself is included' },
  steps:[
    { math:'8x − 11 ≥ 3x + 34', note:'Start' },
    { math:'5x − 11 ≥ 34',      note:'Subtract 3x from both sides', hi:'5x' },
    { math:'5x ≥ 45',           note:'Add 11 to both sides' },
    { math:'x ≥ 9',             note:'Divide by 5. The sign does not flip', hi:'9' }
  ],
  why:'Collecting terms gives $5x \\ge 45$, so $x \\ge 9$ and the least value is 9.',
  trap:'Choosing 45 stops at $5x \\ge 45$ without dividing by 5.' },

{ id:'M-ALG-LIQ-018', sec:'M', dom:'ALG', skill:'LIQ', band:3, fmt:'SPR',
  concepts:['C-STRICTNESS'],
  stem:'A caterer prepares trays that each hold 25 servings and needs at least 160 servings for an event. Every tray prepared must be counted whole. What is the least number of trays needed?',
  ans:'7', val:7,
  verify:'Math.ceil(160/25)',
  viz:{ kind:'bars', totalLabel:'160 servings needed',
        parts:[{ label:'6 trays (150)', value:150 },{ label:'10 short', value:10 }],
        caption:'Six trays supply 150 servings, ten short of the requirement' },
  steps:[
    { math:'160 ÷ 25 = 6.4', note:'How many trayloads the event requires' },
    { math:'6 trays hold 150', note:'Ten servings short', hi:'150' },
    { math:'7 trays',        note:'A tray must be counted whole, so round up', hi:'7' }
  ],
  why:'Six trays supply only 150 servings, so a seventh is needed for the remaining ten.',
  trap:'Rounding 6.4 down to 6 leaves the event ten servings short.' },

/* ══ ADVANCED MATH — equivalent expressions ═════════════════════════════ */

{ id:'M-ADV-EQX-043', sec:'M', dom:'ADV', skill:'EQX', band:1, fmt:'MC',
  concepts:['C-FACTORPAIR','C-DISTRIB'], trapAns:1,
  stem:'Which expression is equivalent to $(x - 11)(x + 4)$?',
  choices:['$x^{2} - 7x - 44$','$x^{2} + 7x - 44$','$x^{2} - 7x + 44$','$x^{2} - 44$'], ans:0,
  verify:'(3-11)*(3+4)', verifyKey:'3**2-7*3-44',
  viz:{ kind:'grid', rows:['x','− 11'], cols:['x','+ 4'],
        cells:[['x²','4x'],['−11x','−44']],
        caption:'Four products: 4x and −11x combine to −7x' },
  why:'The four products are $x^2$, $4x$, $-11x$, and $-44$. The middle terms combine to $-7x$.',
  trap:'Choosing $+7x$ takes the sign from the smaller number rather than combining $-11$ and $+4$.' },

{ id:'M-ADV-EQX-044', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'MC',
  concepts:['C-SQUARE','C-DISTRIB'], trapAns:2,
  stem:'Which expression is equivalent to $(3x + 1)^{2}$?',
  choices:['$9x^{2} + 6x + 1$','$9x^{2} + 3x + 1$','$9x^{2} + 1$','$3x^{2} + 6x + 1$'], ans:0,
  verify:'(3*4+1)**2', verifyKey:'9*4**2+6*4+1',
  viz:{ kind:'grid', rows:['3x','+ 1'], cols:['3x','+ 1'],
        cells:[['9x²','3x'],['3x','+1']],
        caption:'Two identical middle terms of 3x combine to 6x' },
  why:'Squaring means multiplying the binomial by itself: $9x^2 + 3x + 3x + 1 = 9x^2 + 6x + 1$.',
  trap:'Dropping the middle term gives $9x^2 + 1$, which is what squaring each term separately would produce.' },

{ id:'M-ADV-EQX-045', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'SPR',
  concepts:['C-FACTORPAIR'],
  stem:'What is the product of the solutions to $x^{2} - 11x + 24 = 0$?',
  ans:'24', val:24,
  verify:'quad(1,-11,24)[0]*quad(1,-11,24)[1]',
  viz:{ kind:'grid', rows:['x','− 3'], cols:['x','− 8'],
        cells:[['x²','−8x'],['−3x','+24']],
        caption:'Two numbers multiplying to 24 and adding to −11: −3 and −8' },
  steps:[
    { math:'x² − 11x + 24 = 0', note:'Start' },
    { math:'(x − 3)(x − 8) = 0', note:'Product 24, sum −11', hi:'−8' },
    { math:'x = 3 or x = 8', note:'Set each factor to zero' },
    { math:'3 × 8 = 24', note:'Multiply the two solutions', hi:'24' }
  ],
  why:'The expression factors as $(x - 3)(x - 8)$, so the solutions are 3 and 8 and their product is 24.',
  trap:'Reporting 11 gives the sum of the solutions rather than the product.' },

{ id:'M-ADV-EQX-046', sec:'M', dom:'ADV', skill:'EQX', band:3, fmt:'MC',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'For $7x \\neq 6$, which expression is equivalent to $\\frac{49x^{2} - 36}{7x - 6}$?',
  choices:['$7x + 6$','$7x - 6$','$49x + 6$','$7x$'], ans:0,
  verify:'(49*2**2-36)/(7*2-6)', verifyKey:'7*2+6',
  viz:{ kind:'grid', rows:['7x','+ 6'], cols:['7x','− 6'],
        cells:[['49x²','−42x'],['42x','−36']],
        caption:'49x² − 36 is (7x + 6)(7x − 6); the middle terms cancel' },
  why:'The numerator is a difference of squares, $(7x + 6)(7x - 6)$. Cancelling $(7x - 6)$ leaves $7x + 6$.',
  trap:'Choosing $7x - 6$ keeps the factor that divides out instead of the one that remains.' },

{ id:'M-ADV-EQX-047', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'MC',
  concepts:['C-EXPONENTRULES'], trapAns:1,
  stem:'Which expression is equivalent to $(9x^{2})(5x)$?',
  choices:['$45x^{3}$','$45x^{2}$','$14x^{3}$','$45x$'], ans:0,
  verify:'9*3**2 * 5*3', verifyKey:'45*3**3',
  viz:{ kind:'table', head:['step','coefficients','powers of x'],
        rows:[['given','9 and 5','x² and x¹'],['combine','9 × 5 = 45','2 + 1 = 3'],['result','45','x³']],
        caption:'Coefficients multiply; exponents add. A bare x carries an exponent of 1' },
  why:'Multiply the coefficients and add the exponents: $9 \\times 5 = 45$ and $x^{2 + 1} = x^{3}$.',
  trap:'Choosing $45x^{2}$ treats the bare $x$ as having no exponent rather than an exponent of 1.' },

{ id:'M-ADV-EQX-048', sec:'M', dom:'ADV', skill:'EQX', band:3, fmt:'MC',
  concepts:['C-SQUARE','C-FACTORPAIR'], trapAns:1,
  stem:'In the expression $x^{2} - 24x + c$, $c$ is a constant. If the expression is the square of a binomial, what is the value of $c$?',
  choices:['144','576','12','24'], ans:0, val:144,
  verify:'(24/2)**2',
  viz:{ kind:'grid', rows:['x','− 12'], cols:['x','− 12'],
        cells:[['x²','−12x'],['−12x','+144']],
        caption:'(x − 12)² has two middle terms of −12x, which total the −24x given' },
  steps:[
    { math:'(x + a)² = x² + 2ax + a²', note:'The pattern for a squared binomial' },
    { math:'2a = −24, so a = −12', note:'Match the middle term', hi:'−12' },
    { math:'c = a² = 144', note:'The constant is a squared, and a square is positive', hi:'144' }
  ],
  why:'Matching $2a = -24$ gives $a = -12$, so $c = 144$.',
  trap:'Choosing 576 squares the whole middle coefficient instead of half of it.' },

/* ══ ADVANCED MATH — nonlinear equations ════════════════════════════════ */

{ id:'M-ADV-NLE-042', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'MC',
  eq:'x**2 - 3*x - 28 = 0',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'What is the positive solution to $x^{2} - 3x - 28 = 0$?',
  choices:['7','4','−4','28'], ans:0, val:7,
  verify:'quad(1,-3,-28)[1]',
  viz:{ kind:'grid', rows:['x','− 7'], cols:['x','+ 4'],
        cells:[['x²','4x'],['−7x','−28']],
        caption:'Two numbers multiplying to −28 and adding to −3: −7 and +4' },
  steps:[
    { math:'x² − 3x − 28 = 0', note:'Start' },
    { math:'(x − 7)(x + 4) = 0', note:'Product −28, sum −3', hi:'−7' },
    { math:'x = 7 or x = −4', note:'Set each factor to zero' },
    { math:'x = 7', note:'The question asks for the positive solution', hi:'7' }
  ],
  why:'Factoring gives $(x - 7)(x + 4) = 0$, so the solutions are 7 and $-4$.',
  trap:'Choosing 4 reads the factor $(x + 4)$ without reversing its sign.' },

{ id:'M-ADV-NLE-043', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  eq:'2*x**2 + 9*x + 10 = 0',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'What is the smaller solution to $2x^{2} + 9x + 10 = 0$?',
  choices:['−2.5','−2','2','2.5'], ans:0, val:-2.5,
  verify:'quad(2,9,10)[0]',
  viz:{ kind:'grid', rows:['2x','+ 5'], cols:['x','+ 2'],
        cells:[['2x²','4x'],['5x','+10']],
        caption:'4x and 5x combine to 9x, matching the middle term' },
  steps:[
    { math:'2x² + 9x + 10 = 0', note:'Start' },
    { math:'(2x + 5)(x + 2) = 0', note:'Check: 4x and 5x give 9x', hi:'9x' },
    { math:'x = −2.5 or x = −2', note:'Set each factor to zero' },
    { math:'x = −2.5', note:'The smaller of the two negatives', hi:'−2.5' }
  ],
  why:'Factoring gives $(2x + 5)(x + 2) = 0$, so $x = -2.5$ or $x = -2$. The smaller is $-2.5$.',
  trap:'Choosing −2 treats the number closer to zero as smaller, but −2.5 lies further left.' },

{ id:'M-ADV-NLE-044', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'SPR',
  eq:'Math.sqrt(7*x + 8) = 8',
  concepts:['C-EXTRANEOUS'],
  stem:'If $\\sqrt{7x + 8} = 8$, what is the value of $x$?',
  ans:'8', val:8,
  verify:'(64-8)/7',
  viz:{ kind:'machine', rule:'7x + 8', input:8, output:64,
        caption:'The inside must equal 64, the number whose square root is 8' },
  steps:[
    { math:'$\\sqrt{7x + 8}$ = 8', note:'Start' },
    { math:'7x + 8 = 64', note:'Square both sides to undo the radical', hi:'64' },
    { math:'7x = 56',     note:'Subtract 8' },
    { math:'x = 8',       note:'Divide by 7', hi:'8' }
  ],
  why:'Squaring both sides gives $7x + 8 = 64$, so $7x = 56$ and $x = 8$. Checking, $\\sqrt{64} = 8$.',
  trap:'Doubling instead of squaring gives $7x + 8 = 16$ and a value that fails the original equation.' },

{ id:'M-ADV-NLE-045', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-DISC'], trapAns:1,
  stem:'In the equation $x^{2} + kx + 49 = 0$, $k$ is a positive constant. If the equation has exactly one real solution, what is the value of $k$?',
  choices:['14','49','7','196'], ans:0, val:14,
  verify:'Math.sqrt(4*49)',
  viz:{ kind:'xy', curve:{ a:1, b:14, c:49 }, marks:[[-7,0]],
        caption:'With k = 14 the parabola touches the x-axis at exactly one point, (−7, 0)' },
  steps:[
    { math:'b² − 4ac = 0', note:'Exactly one real solution means the discriminant is zero', hi:'0' },
    { math:'k² − 4(1)(49) = 0', note:'Substitute a = 1 and c = 49' },
    { math:'k² = 196', note:'Move the constant across' },
    { math:'k = 14',   note:'The positive root, as the question specifies', hi:'14' }
  ],
  why:'One real solution requires $k^{2} - 196 = 0$, so $k^{2} = 196$ and the positive value is 14.',
  trap:'Choosing 49 copies the constant term rather than working through the discriminant.' },

{ id:'M-ADV-NLE-046', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  eq:'x**2 + 12 = 8*x',
  concepts:['C-SYSMEANING','C-FACTORPAIR'], trapAns:1,
  stem:'The graphs of $y = x^{2} + 12$ and $y = 8x$ intersect at two points in the xy-plane. What is the larger of the two x-coordinates?',
  choices:['6','2','48','8'], ans:0, val:6,
  verify:'quad(1,-8,12)[1]',
  viz:{ kind:'xy', curve:{ a:1, b:0, c:12 }, lines:[{ m:8, b:0 }], marks:[[2,16],[6,48]],
        caption:'The parabola and the line cross at x = 2 and x = 6' },
  steps:[
    { math:'x² + 12 = 8x', note:'The graphs meet where the y-values agree' },
    { math:'x² − 8x + 12 = 0', note:'Move everything to one side' },
    { math:'(x − 2)(x − 6) = 0', note:'Product 12, sum −8', hi:'−6' },
    { math:'x = 2 or x = 6', note:'The larger is 6', hi:'6' }
  ],
  why:'Setting the expressions equal gives $x^{2} - 8x + 12 = 0$, which factors to $(x - 2)(x - 6)$.',
  trap:'Choosing 48 reports the y-coordinate at that intersection rather than the x-coordinate.' },

{ id:'M-ADV-NLE-047', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'SPR',
  eq:'x**2 = 11*x',
  concepts:['C-FACTORPAIR'],
  stem:'If $x^{2} = 11x$ and $x \\neq 0$, what is the value of $x$?',
  ans:'11', val:11,
  verify:'quad(1,-11,0)[1]',
  viz:{ kind:'grid', rows:['x'], cols:['x','− 11'],
        cells:[['x²','−11x']],
        caption:'x² − 11x is x(x − 11), so the solutions are 0 and 11' },
  steps:[
    { math:'x² = 11x',     note:'Start' },
    { math:'x² − 11x = 0', note:'Move everything to one side. Do not divide by x', hi:'0' },
    { math:'x(x − 11) = 0', note:'Factor out the common x' },
    { math:'x = 11',       note:'x = 0 is excluded by the condition given', hi:'11' }
  ],
  why:'Rearranging gives $x(x - 11) = 0$, so $x = 0$ or $x = 11$. The condition rules out 0.',
  trap:'Dividing both sides by $x$ reaches 11 but silently discards $x = 0$, which is why the problem excludes it.' },

{ id:'M-ADV-NLE-048', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-SQUARE'], trapAns:1,
  stem:'What is the sum of the solutions to $(x + 7)^{2} = 100$?',
  choices:['−14','3','−17','10'], ans:0, val:-14,
  verify:'(-7+10)+(-7-10)',
  viz:{ kind:'numberline', point:-7, open:false, dir:'none',
        marks:[-17,-7,3],
        caption:'The two solutions sit 10 to each side of −7, at −17 and 3' },
  steps:[
    { math:'(x + 7)² = 100', note:'Start' },
    { math:'x + 7 = 10 or x + 7 = −10', note:'A square root has two signs', hi:'−10' },
    { math:'x = 3 or x = −17', note:'Subtract 7 from each' },
    { math:'3 + (−17) = −14', note:'Add the solutions', hi:'−14' }
  ],
  why:'Taking the square root gives $x + 7 = \\pm 10$, so $x = 3$ or $x = -17$, and the sum is $-14$.',
  trap:'Choosing 3 takes only the positive root and forgets that a square has two solutions.' },

/* ══ ADVANCED MATH — nonlinear functions ════════════════════════════════ */

{ id:'M-ADV-NLF-039', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-VERTEXFORM'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = x^{2} + 8x + 9$. What is the x-coordinate of the vertex of the graph of $f$?',
  choices:['−4','4','8','−8'], ans:0, val:-4,
  verify:'-8/(2*1)',
  viz:{ kind:'xy', curve:{ a:1, b:8, c:9 }, marks:[[-4,-7]],
        caption:'The parabola turns at x = −4, halfway between its two x-intercepts' },
  steps:[
    { math:'x = $\\frac{-b}{2a}$', note:'The vertex sits on the axis of symmetry' },
    { math:'x = $\\frac{-8}{2(1)}$', note:'Substitute a = 1 and b = 8', hi:'−8' },
    { math:'x = −4', note:'Divide', hi:'−4' }
  ],
  why:'The axis of symmetry is at $x = -b \\div 2a = -8 \\div 2 = -4$.',
  trap:'Choosing 4 keeps the sign of $b$ instead of negating it.' },

{ id:'M-ADV-NLF-040', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-VERTEXFORM'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = 5(x - 6)^{2} - 9$. What is the minimum value of $f(x)$?',
  choices:['−9','6','9','5'], ans:0, val:-9,
  verify:'5*(6-6)**2-9',
  viz:{ kind:'xy', curve:{ a:5, b:-60, c:171 }, marks:[[6,-9]],
        caption:'The lowest point is (6, −9); the squared term can never go below zero' },
  steps:[
    { math:'5(x − 6)² ≥ 0', note:'A square is never negative, and 5 times it is not either', hi:'≥ 0' },
    { math:'smallest when x = 6', note:'The squared term is zero only at x = 6' },
    { math:'f(6) = 0 − 9 = −9', note:'What is left is the constant', hi:'−9' }
  ],
  why:'The squared term is smallest at zero, which happens when $x = 6$. Then $f(6) = -9$.',
  trap:'Choosing 6 reports where the minimum occurs rather than what the minimum value is.' },

{ id:'M-ADV-NLF-041', sec:'M', dom:'ADV', skill:'NLF', band:1, fmt:'MC',
  concepts:['C-EXPRATE','C-FUNCNOTATION'], trapAns:1,
  stem:'The function $g$ is defined by $g(x) = 7 \\cdot 3^{x}$. What is the value of $g(4)$?',
  choices:['567','194,481','84','81'], ans:0, val:567,
  verify:'7*3**4',
  viz:{ kind:'table', head:['x','3ˣ','g(x)'],
        rows:[['1','3','21'],['2','9','63'],['3','27','189'],['4','81','567']],
        caption:'Each step multiplies the previous output by 3' },
  steps:[
    { math:'g(4) = 7 · 3⁴', note:'Substitute 4 for x' },
    { math:'3⁴ = 81',       note:'Evaluate the power first', hi:'81' },
    { math:'7 × 81 = 567',  note:'Then multiply by the coefficient', hi:'567' }
  ],
  why:'Evaluate the power before multiplying: $3^{4} = 81$, and $7 \\times 81 = 567$.',
  trap:'Choosing 194,481 multiplies 7 by 3 first and then raises to the fourth power.' },

{ id:'M-ADV-NLF-042', sec:'M', dom:'ADV', skill:'NLF', band:3, fmt:'SPR',
  concepts:['C-EXPRATE'],
  stem:'A sample contains 720 milligrams of a substance, and half of what remains decays every 5 years. How many milligrams remain after 15 years?',
  ans:'90', val:90,
  verify:'720*(1/2)**(15/5)',
  viz:{ kind:'table', head:['years','halvings','milligrams'],
        rows:[['0','0','720'],['5','1','360'],['10','2','180'],['15','3','90']],
        caption:'15 years is three halving periods, not fifteen' },
  steps:[
    { math:'15 ÷ 5 = 3', note:'Count the halving periods, not the years', hi:'3' },
    { math:'720 ÷ 2³',   note:'Each period halves what is left' },
    { math:'720 ÷ 8 = 90', note:'Evaluate', hi:'90' }
  ],
  why:'Fifteen years is three halving periods, so the amount remaining is $720 \\div 2^{3} = 90$ milligrams.',
  trap:'Halving once for each year treats 15 years as fifteen periods and gives a value near zero.' },

{ id:'M-ADV-NLF-043', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-FACTORPAIR','C-INTERPRET'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = x^{2} - 121$. What is the sum of the x-coordinates of the x-intercepts of the graph of $f$?',
  choices:['0','22','121','−121'], ans:0, val:0,
  verify:'quad(1,0,-121)[0]+quad(1,0,-121)[1]',
  viz:{ kind:'xy', curve:{ a:1, b:0, c:-121 }, marks:[[-11,0],[11,0]],
        caption:'The two crossings sit at −11 and 11, symmetric about the y-axis' },
  steps:[
    { math:'x² − 121 = 0', note:'An x-intercept has f(x) = 0' },
    { math:'(x + 11)(x − 11) = 0', note:'A difference of squares' },
    { math:'x = −11 or x = 11', note:'Two crossings, equally far from zero' },
    { math:'−11 + 11 = 0', note:'Add them', hi:'0' }
  ],
  why:'The intercepts are at $x = -11$ and $x = 11$, and their sum is 0.',
  trap:'Choosing 22 adds the distances from the origin and ignores that one intercept is negative.' },

{ id:'M-ADV-NLF-044', sec:'M', dom:'ADV', skill:'NLF', band:3, fmt:'MC',
  concepts:['C-EXPRATE','C-PERCENTCHANGE'], trapAns:1,
  stem:'The mass of a sample in grams after $t$ hours is modeled by $M(t) = 640(0.93)^{t}$. By what percentage does the mass decrease each hour?',
  choices:['7','93','640','0.93'], ans:0, val:7,
  verify:'(1-0.93)*100',
  viz:{ kind:'table', head:['t','mass','change'],
        rows:[['0','640 g','—'],['1','595.2 g','−7%'],['2','553.5 g','−7%'],['3','514.7 g','−7%']],
        caption:'Each hour keeps 93% of the previous mass' },
  steps:[
    { math:'M(t) = 640(0.93)ᵗ', note:'Start' },
    { math:'0.93 is what is kept', note:'The base of the exponential is the hourly multiplier', hi:'0.93' },
    { math:'1 − 0.93 = 0.07', note:'What is lost is the rest of the whole' },
    { math:'7%', note:'Convert to a percentage', hi:'7' }
  ],
  why:'The base 0.93 is the fraction retained each hour, so the fraction lost is $1 - 0.93 = 0.07$, or 7%.',
  trap:'Choosing 93 reports the percentage that remains rather than the percentage lost.' },

/* ══ PROBLEM-SOLVING AND DATA ANALYSIS ══════════════════════════════════ */

{ id:'M-PSD-RRP-009', sec:'M', dom:'PSD', skill:'RRP', band:2, fmt:'MC',
  concepts:['C-PROPORTION','C-UNITRATE'], trapAns:1,
  stem:'A machine fills 30 bottles in 14 minutes. At the same rate, how many minutes does the machine take to fill 45 bottles?',
  choices:['21','29','9.3','630'], ans:0, val:21,
  verify:'14*45/30',
  viz:{ kind:'table', head:['bottles','minutes'],
        rows:[['30','14'],['15','7'],['45','21']],
        caption:'Half as many bottles takes half as long, so 45 takes one and a half times 14' },
  steps:[
    { math:'45 ÷ 30 = 1.5', note:'The new job is one and a half times the old one', hi:'1.5' },
    { math:'14 × 1.5',      note:'Scale the time by the same factor' },
    { math:'21 minutes',    note:'Evaluate', hi:'21' }
  ],
  why:'Filling 45 bottles is $45 \\div 30 = 1.5$ times the work, so it takes $14 \\times 1.5 = 21$ minutes.',
  trap:'Choosing 29 adds 15 minutes for the extra 15 bottles, treating one bottle as one minute.' },

{ id:'M-PSD-PCT-010', sec:'M', dom:'PSD', skill:'PCT', band:3, fmt:'MC',
  concepts:['C-PERCENTCHANGE','C-PARTWHOLE'], trapAns:1,
  stem:'After a discount of 30 percent, the price of a sofa is $336. What was the price of the sofa, in dollars, before the discount?',
  choices:['480','436.80','403.20','1,120'], ans:0, val:480,
  verify:'336/0.7',
  viz:{ kind:'bars', totalLabel:'original price $480',
        parts:[{ label:'paid (70%)', value:336 },{ label:'discount (30%)', value:144 }],
        caption:'The $336 is 70 percent of the original, not the whole' },
  steps:[
    { math:'paid = 70% of original', note:'A 30% discount leaves 70%', hi:'70%' },
    { math:'0.7 × original = 336', note:'Set up the relationship' },
    { math:'original = 336 ÷ 0.7', note:'Divide, do not multiply' },
    { math:'original = 480', note:'Evaluate', hi:'480' }
  ],
  why:'The sale price is 70 percent of the original, so the original is $336 \\div 0.7 = 480$ dollars.',
  trap:'Choosing 436.80 adds 30 percent to the sale price, taking the percentage of the wrong whole.' },

{ id:'M-PSD-ODV-011', sec:'M', dom:'PSD', skill:'ODV', band:2, fmt:'SPR',
  concepts:['C-CENTERSPREAD'],
  stem:'For the data set 4, 9, 11, 15, 19, 24, what is the median?',
  ans:'13', val:13,
  verify:'median([4,9,11,15,19,24])',
  viz:{ kind:'numberline', point:13, open:false, dir:'none',
        marks:[4,9,11,15,19,24],
        caption:'With six values the median falls between the third and fourth' },
  steps:[
    { math:'4, 9, 11, 15, 19, 24', note:'The values are already in order' },
    { math:'middle two: 11 and 15', note:'An even count has no single middle value', hi:'11 and 15' },
    { math:'(11 + 15) ÷ 2 = 13', note:'Average the middle two', hi:'13' }
  ],
  why:'With six values the median is the average of the third and fourth: $(11 + 15) \\div 2 = 13$.',
  trap:'Picking 11 or 15 alone treats an even-sized list as though it had a single middle value.' },

{ id:'M-PSD-TDV-009', sec:'M', dom:'PSD', skill:'TDV', band:2, fmt:'MC',
  concepts:['C-LINEFIT','C-INTERPRET'], trapAns:1,
  stem:'A line of best fit for a scatterplot passes through the origin and has a slope of 3.5. Based on this model, what is the predicted value of $y$ when $x = 24$?',
  choices:['84','27.5','6.9','3.5'], ans:0, val:84,
  verify:'3.5*24',
  viz:{ kind:'xy', line:{ m:3.5, b:0 }, marks:[[24,84]],
        caption:'A line through the origin has no constant to add' },
  steps:[
    { math:'y = 3.5x', note:'Through the origin means the y-intercept is 0', hi:'0' },
    { math:'y = 3.5(24)', note:'Substitute 24 for x' },
    { math:'y = 84', note:'Multiply', hi:'84' }
  ],
  why:'A line through the origin is $y = 3.5x$, so at $x = 24$ the prediction is 84.',
  trap:'Choosing 27.5 adds 24 and 3.5 rather than multiplying them.' },

{ id:'M-PSD-PRB-010', sec:'M', dom:'PSD', skill:'PRB', band:2, fmt:'MC',
  concepts:['C-PARTWHOLE'], trapAns:1,
  stem:'A box contains 25 cards numbered 1 through 25. If one card is selected at random, what is the probability that the number on it is greater than 5?',
  choices:['0.8','0.2','0.76','0.24'], ans:0, val:0.8,
  verify:'(25-5)/25',
  viz:{ kind:'bars', totalLabel:'25 cards',
        parts:[{ label:'1 through 5', value:5 },{ label:'6 through 25', value:20 }],
        caption:'Five cards are 5 or less, so twenty are greater than 5' },
  steps:[
    { math:'cards 1–5 are not greater than 5', note:'That is five cards', hi:'5' },
    { math:'25 − 5 = 20', note:'The remaining cards qualify' },
    { math:'20 ÷ 25 = 0.8', note:'Favorable outcomes over all outcomes', hi:'0.8' }
  ],
  why:'Twenty of the twenty-five cards are greater than 5, so the probability is $20 \\div 25 = 0.8$.',
  trap:'Choosing 0.24 counts 6 through 25 as 24 cards by subtracting one too few.' },

{ id:'M-PSD-ESC-005', sec:'M', dom:'PSD', skill:'ESC', band:3, fmt:'MC',
  concepts:['C-SAMPLING','C-CAUSATION'], trapAns:1, interp:true,
  stem:'A city surveyed a random sample of all its residents and found that those who reported walking to work also reported higher satisfaction with their commute. No treatment was assigned. Which conclusion is best supported by this study design?',
  choices:[
    'The two are associated across city residents, but the survey cannot show that one causes the other',
    'Walking to work causes higher satisfaction with the commute among residents of the city',
    'No conclusion of any kind is possible, because a survey of residents cannot describe the city as a whole',
    'Higher satisfaction with a commute causes residents to choose to walk to work instead'], ans:0,
  viz:{ kind:'table', head:['feature','this study','allows'],
        rows:[['selection','random sample','a wider claim'],
              ['assignment','none','association only']],
        caption:'Random selection and random assignment do different jobs' },
  why:'Random selection supports generalizing the association to all city residents. Without random assignment to walking or not walking, the study cannot establish which factor causes the other, or whether a third factor drives both.',
  trap:'Reading the association as causation is the standard error; an observational study cannot rule out a third factor behind both.' },

/* ══ GEOMETRY AND TRIGONOMETRY ══════════════════════════════════════════ */

{ id:'M-GEO-ARV-016', sec:'M', dom:'GEO', skill:'ARV', band:1, fmt:'SPR',
  concepts:['C-PRISMVOLUME','C-SQUARE'],
  stem:'A rectangular prism has a square base with sides of length 14 centimeters and a height of 2 centimeters. What is the volume of the prism, in cubic centimeters?',
  ans:'392', val:392,
  verify:'14*14*2',
  viz:{ kind:'table', head:['dimension','measure'],
        rows:[['base side','14 cm'],['base area','14 × 14 = 196 cm²'],['height','2 cm'],['volume','196 × 2 = 392 cm³']],
        caption:'Volume of a prism is the area of the base times the height' },
  steps:[
    { math:'base area = 14 × 14 = 196', note:'The square the prism stands on', hi:'196' },
    { math:'volume = 196 × 2', note:'Stack that base through the height' },
    { math:'volume = 392', note:'Cubic centimeters', hi:'392' }
  ],
  why:'The base has area $14^{2} = 196$, so the volume is $196 \\times 2 = 392$ cubic centimeters.',
  trap:'Using 14 as the base area rather than squaring it gives 28 and describes no volume.' },

{ id:'M-GEO-ARV-017', sec:'M', dom:'GEO', skill:'ARV', band:2, fmt:'MC',
  concepts:['C-SQUARE'], trapAns:1,
  stem:'A cube has edges of length 4 centimeters. What is the surface area of the cube, in square centimeters?',
  choices:['96','64','16','24'], ans:0, val:96,
  verify:'6*4**2',
  viz:{ kind:'table', head:['step','work','result'],
        rows:[['one face','4²','16 cm²'],['six faces','6 × 16','96 cm²']],
        caption:'A cube has six identical square faces' },
  steps:[
    { math:'one face = 4² = 16', note:'Each face is a square', hi:'16' },
    { math:'6 × 16 = 96', note:'Six faces in all', hi:'96' }
  ],
  why:'Each face has area $4^{2} = 16$, and six faces give $6 \\times 16 = 96$ square centimeters.',
  trap:'Choosing 64 computes the volume, $4^{3}$, rather than the surface area.' },

{ id:'M-GEO-LAT-012', sec:'M', dom:'GEO', skill:'LAT', band:2, fmt:'MC',
  concepts:['C-ANGLESUM'], trapAns:1,
  stem:'What is the measure, in degrees, of each exterior angle of a regular octagon?',
  choices:['45','135','1,080','60'], ans:0, val:45,
  verify:'360/8',
  viz:{ kind:'bars', totalLabel:'360° of exterior angles',
        parts:[{ label:'each of 8 angles', value:45 },{ label:'the other seven', value:315 }],
        caption:'The exterior angles of any convex polygon total 360°' },
  steps:[
    { math:'exterior angles total 360°', note:'True for every convex polygon', hi:'360°' },
    { math:'360 ÷ 8 = 45', note:'A regular octagon has eight equal exterior angles', hi:'45' }
  ],
  why:'The exterior angles total 360 degrees, so each of the eight is $360 \\div 8 = 45$ degrees.',
  trap:'Choosing 135 reports the interior angle, which is the supplement of the exterior angle.' },

{ id:'M-GEO-LAT-013', sec:'M', dom:'GEO', skill:'LAT', band:3, fmt:'MC',
  concepts:['C-ANGLESUM'], trapAns:1,
  stem:'What is the measure, in degrees, of each interior angle of a regular pentagon?',
  choices:['108','72','540','120'], ans:0, val:108,
  verify:'(180*(5-2))/5',
  viz:{ kind:'table', head:['step','work','result'],
        rows:[['interior total','180 × (5 − 2)','540°'],['each of five','540 ÷ 5','108°']],
        caption:'A pentagon splits into three triangles, so its angles total 540°' },
  steps:[
    { math:'total = 180(n − 2)', note:'A polygon with n sides splits into n − 2 triangles' },
    { math:'total = 180(3) = 540', note:'A pentagon has five sides', hi:'540' },
    { math:'540 ÷ 5 = 108', note:'A regular pentagon has five equal angles', hi:'108' }
  ],
  why:'The interior angles total $180(5 - 2) = 540$ degrees, so each of the five is $540 \\div 5 = 108$.',
  trap:'Choosing 72 reports the exterior angle, which is what remains of a straight line.' },

{ id:'M-GEO-RTT-015', sec:'M', dom:'GEO', skill:'RTT', band:2, fmt:'MC',
  concepts:['C-PYTHAG'], trapAns:1,
  stem:'In a right triangle, the two legs have lengths 10 and 24. What is the length of the hypotenuse?',
  choices:['26','34','14','22'], ans:0, val:26,
  verify:'hyp(10,24)',
  viz:{ kind:'triangle', legs:[24,10], labels:{ a:'24', b:'10', c:'?' },
        caption:'The hypotenuse lies opposite the right angle and is the longest side' },
  steps:[
    { math:'10² + 24² = c²', note:'The Pythagorean relation' },
    { math:'100 + 576 = c²', note:'Square each leg', hi:'676' },
    { math:'c² = 676',       note:'Add' },
    { math:'c = 26',         note:'Take the positive square root', hi:'26' }
  ],
  why:'$10^{2} + 24^{2} = 100 + 576 = 676$, and $\\sqrt{676} = 26$.',
  trap:'Choosing 34 adds the legs directly, which would make the hypotenuse longer than the triangle allows.' },

{ id:'M-GEO-CIR-014', sec:'M', dom:'GEO', skill:'CIR', band:2, fmt:'MC',
  concepts:['C-CIRCLEPARTS'], trapAns:1,
  stem:'A circle has a radius of 9 units. The area of the circle is $k\\pi$ square units. What is the value of $k$?',
  choices:['81','18','9','36'], ans:0, val:81,
  verify:'9**2',
  viz:{ kind:'circle', r:9, rLabel:'9',
        caption:'Area is πr²; circumference is 2πr' },
  steps:[
    { math:'A = πr²',   note:'Area of a circle' },
    { math:'A = π(9²)', note:'Substitute the radius', hi:'9²' },
    { math:'A = 81π, so k = 81', note:'Square before multiplying', hi:'81' }
  ],
  why:'Area is $\\pi r^{2} = \\pi(81) = 81\\pi$, so $k = 81$.',
  trap:'Choosing 18 computes $2r$, which belongs to the circumference formula rather than the area.' },

{ id:'M-GEO-CIR-015', sec:'M', dom:'GEO', skill:'CIR', band:3, fmt:'MC',
  concepts:['C-CIRCLEPARTS','C-PROPORTION'], trapAns:1,
  stem:'In a circle with a radius of 18 units, a central angle measures 150 degrees. The length of the arc the angle intercepts is $k\\pi$ units. What is the value of $k$?',
  choices:['15','36','30','5'], ans:0, val:15,
  verify:'(150/360)*2*18',
  viz:{ kind:'circle', r:18, rLabel:'18',
        caption:'A 150-degree angle cuts five twelfths of the way around the circle' },
  steps:[
    { math:'full circumference = 2π(18) = 36π', note:'All the way around' },
    { math:'$\\frac{150}{360}$ = $\\frac{5}{12}$', note:'The share of the circle the angle covers', hi:'$\\frac{5}{12}$' },
    { math:'$\\frac{5}{12}$ × 36π = 15π', note:'Take that share of the circumference' },
    { math:'k = 15', note:'Read off the coefficient', hi:'15' }
  ],
  why:'The full circumference is $36\\pi$, and a 150-degree angle covers five twelfths of it, giving $15\\pi$.',
  trap:'Choosing 36 reports the whole circumference rather than the share the angle intercepts.' }

);
