/* ==========================================================================
   MATH — FIFTH BATCH (52 items)

   Algebra 21 · Advanced Math 19 · Problem-Solving and Data Analysis 6 ·
   Geometry and Trigonometry 6. Grid-ins are 14 of 52, bringing the section
   share back to 25%.

   Every item whose stem is an equation declares that equation as eq, so the
   gate can substitute the key and require the two sides to balance.
   ========================================================================== */

ITEMS.push(

/* ══ ALGEBRA — linear equations in one variable ═════════════════════════ */

{ id:'M-ALG-LE1-026', sec:'M', dom:'ALG', skill:'LE1', band:1, fmt:'MC',
  eq:'8*x + 3 = 3*x + 28',
  concepts:['C-BALANCE'], trapAns:1,
  stem:'If $8x + 3 = 3x + 28$, what is the value of $x$?',
  choices:['5','25','31','6'], ans:0, val:5,
  verify:'lin2(8,3,3,28)',
  viz:{ kind:'balance', left:'8x + 3', right:'3x + 28',
        caption:'Taking 3x from each side keeps the two sides equal' },
  steps:[
    { math:'8x + 3 = 3x + 28', note:'Start' },
    { math:'5x + 3 = 28',      note:'Subtract 3x from both sides', hi:'5x' },
    { math:'5x = 25',          note:'Subtract 3 from both sides', hi:'25' },
    { math:'x = 5',            note:'Divide by 5', hi:'5' }
  ],
  why:'Subtracting $3x$ leaves $5x + 3 = 28$. Subtracting 3 gives $5x = 25$, so $x = 5$.',
  trap:'Choosing 25 stops at $5x = 25$ without dividing by 5.' },

{ id:'M-ALG-LE1-027', sec:'M', dom:'ALG', skill:'LE1', band:2, fmt:'MC',
  eq:'4*(x - 5) = 2*x + 6',
  concepts:['C-DISTRIB','C-BALANCE'], trapAns:1,
  stem:'If $4(x - 5) = 2x + 6$, what is the value of $x$?',
  choices:['13','7','26','11'], ans:0, val:13,
  verify:'lin2(4,-20,2,6)',
  viz:{ kind:'areamodel', height:'4', widths:['x','− 5'],
        caption:'4(x − 5) gives 4x and −20' },
  steps:[
    { math:'4(x − 5) = 2x + 6', note:'Start' },
    { math:'4x − 20 = 2x + 6',  note:'Distribute the 4 across both terms', hi:'4x − 20' },
    { math:'2x − 20 = 6',       note:'Subtract 2x from both sides', hi:'2x' },
    { math:'2x = 26',           note:'Add 20 to both sides' },
    { math:'x = 13',            note:'Divide by 2', hi:'13' }
  ],
  why:'Distributing gives $4x - 20 = 2x + 6$, so $2x = 26$ and $x = 13$.',
  trap:'Choosing 7 subtracts 20 rather than adding it when clearing the constant.' },

{ id:'M-ALG-LE1-028', sec:'M', dom:'ALG', skill:'LE1', band:2, fmt:'SPR',
  eq:'5*(x + 2) = 3*x + 20',
  concepts:['C-DISTRIB','C-BALANCE'],
  stem:'If $5(x + 2) = 3x + 20$, what is the value of $x$?',
  ans:'5', val:5,
  verify:'lin2(5,10,3,20)',
  viz:{ kind:'areamodel', height:'5', widths:['x','+ 2'],
        caption:'5(x + 2) is one rectangle cut in two: 5x and 10' },
  steps:[
    { math:'5(x + 2) = 3x + 20', note:'Start' },
    { math:'5x + 10 = 3x + 20',  note:'Distribute the 5 across both terms', hi:'5x + 10' },
    { math:'2x + 10 = 20',       note:'Subtract 3x from both sides', hi:'2x' },
    { math:'2x = 10',            note:'Subtract 10 from both sides' },
    { math:'x = 5',              note:'Divide by 2', hi:'5' }
  ],
  why:'Distributing gives $5x + 10 = 3x + 20$, so $2x = 10$ and $x = 5$.',
  trap:'Distributing the 5 onto only the $x$ leaves $5x + 2$ and gives a different value.' },

{ id:'M-ALG-LE1-029', sec:'M', dom:'ALG', skill:'LE1', band:3, fmt:'MC',
  eq:'(x - 3)/2 + (x + 1)/4 = 4',
  concepts:['C-DISTRIB','C-BALANCE'], trapAns:1,
  stem:'If $\\frac{x - 3}{2} + \\frac{x + 1}{4} = 4$, what is the value of $x$?',
  choices:['7','5','21','9'], ans:0, val:7,
  verify:'lin2(3,-5,0,16)',
  viz:{ kind:'areamodel', height:'2', widths:['x','− 3'],
        caption:'Multiplying by 4 turns the halves into 2(x − 3)' },
  steps:[
    { math:'$\\frac{x - 3}{2}$ + $\\frac{x + 1}{4}$ = 4', note:'Start' },
    { math:'2(x − 3) + (x + 1) = 16', note:'Multiply every term by 4 to clear both denominators', hi:'16' },
    { math:'2x − 6 + x + 1 = 16', note:'Distribute the 2' },
    { math:'3x − 5 = 16', note:'Combine like terms', hi:'3x' },
    { math:'x = 7', note:'Add 5, then divide by 3', hi:'7' }
  ],
  why:'Multiplying through by 4 gives $2(x - 3) + (x + 1) = 16$, which collects to $3x - 5 = 16$, so $x = 7$.',
  trap:'Choosing 5 multiplies only the first fraction by 4 and leaves the second untouched.' },

{ id:'M-ALG-LE1-030', sec:'M', dom:'ALG', skill:'LE1', band:3, fmt:'SPR',
  eq:'0.5*x - 3 = 0.2*x + 3',
  concepts:['C-BALANCE'],
  stem:'If $0.5x - 3 = 0.2x + 3$, what is the value of $x$?',
  ans:'20', val:20,
  verify:'lin2(0.5,-3,0.2,3)',
  viz:{ kind:'balance', left:'0.5x − 3', right:'0.2x + 3',
        caption:'Decimals follow the same rules whole numbers do' },
  steps:[
    { math:'0.5x − 3 = 0.2x + 3', note:'Start' },
    { math:'0.3x − 3 = 3', note:'Subtract 0.2x from both sides', hi:'0.3x' },
    { math:'0.3x = 6',     note:'Add 3 to both sides' },
    { math:'x = 20',       note:'Divide by 0.3', hi:'20' }
  ],
  why:'Collecting terms gives $0.3x = 6$, so $x = 20$.',
  trap:'Dividing 6 by 3 instead of 0.3 gives 2, a factor of ten too small.' },

/* ══ ALGEBRA — linear equations in two variables ════════════════════════ */

{ id:'M-ALG-LE2-024', sec:'M', dom:'ALG', skill:'LE2', band:1, fmt:'MC',
  concepts:['C-SLOPE'], trapAns:1,
  stem:'A line passes through the points $(-2, 7)$ and $(2, -1)$ in the xy-plane. What is the slope of the line?',
  choices:['−2','2','−0.5','−8'], ans:0, val:-2,
  verify:'slope(-2,7,2,-1)',
  viz:{ kind:'xy', line:{ m:-2, b:3 }, marks:[[-2,7],[2,-1]],
        caption:'From (−2, 7) to (2, −1) the line falls 8 over a run of 4' },
  steps:[
    { math:'m = $\\frac{-1 - 7}{2 - (-2)}$', note:'Change in y over change in x' },
    { math:'m = $\\frac{-8}{4}$', note:'Subtracting a negative adds in the denominator', hi:'−8' },
    { math:'m = −2', note:'Divide', hi:'−2' }
  ],
  why:'The rise is $-1 - 7 = -8$ and the run is $2 - (-2) = 4$, so the slope is $-2$.',
  trap:'Choosing 2 loses the sign by subtracting the coordinates in inconsistent orders.' },

{ id:'M-ALG-LE2-025', sec:'M', dom:'ALG', skill:'LE2', band:2, fmt:'MC',
  concepts:['C-INTERCEPT'], trapAns:1,
  stem:'The equation $9x + 5y = 45$ is graphed in the xy-plane. What is the x-coordinate of the x-intercept of the graph?',
  choices:['5','9','45','−5'], ans:0, val:5,
  verify:'lin(9,-45)',
  viz:{ kind:'xy', line:{ m:-1.8, b:9 }, marks:[[5,0]],
        caption:'9x + 5y = 45 crosses the x-axis at (5, 0), where y = 0' },
  steps:[
    { math:'9x + 5(0) = 45', note:'At an x-intercept the y-coordinate is 0', hi:'0' },
    { math:'9x = 45',        note:'The y term drops out' },
    { math:'x = 5',          note:'Divide by 9', hi:'5' }
  ],
  why:'Setting $y = 0$ gives $9x = 45$, so $x = 5$.',
  trap:'Choosing 9 sets $x = 0$ instead and reports the y-intercept.' },

{ id:'M-ALG-LE2-026', sec:'M', dom:'ALG', skill:'LE2', band:2, fmt:'SPR',
  concepts:['C-SLOPE'],
  stem:'In the xy-plane, a line with slope 6 passes through the point $(1, -2)$. What is the y-coordinate of the point on the line whose x-coordinate is 4?',
  ans:'16', val:16,
  verify:'-2 + 6*(4-1)',
  viz:{ kind:'xy', line:{ m:6, b:-8 }, marks:[[1,-2],[4,16]],
        caption:'Three steps right from (1, −2) lifts the line 18, landing at (4, 16)' },
  steps:[
    { math:'run = 4 − 1 = 3', note:'How far to move right' },
    { math:'rise = 6 × 3 = 18', note:'Slope times run', hi:'18' },
    { math:'y = −2 + 18 = 16', note:'Add the change to the starting y', hi:'16' }
  ],
  why:'Moving 3 units right changes $y$ by $6 \\times 3 = 18$, so $y = -2 + 18 = 16$.',
  trap:'Using the x-value 4 as the run instead of the difference gives 22.' },

{ id:'M-ALG-LE2-027', sec:'M', dom:'ALG', skill:'LE2', band:3, fmt:'MC',
  concepts:['C-SAMELINE'], trapAns:1,
  stem:'The equation $5x + 2y = 40$ is graphed in the xy-plane. If the point $(4, k)$ lies on the graph, what is the value of $k$?',
  choices:['10','20','4','8'], ans:0, val:10,
  verify:'lin(2,-20)',
  viz:{ kind:'xy', line:{ m:-2.5, b:20 }, marks:[[4,10]],
        caption:'The point (4, 10) sits on 5x + 2y = 40' },
  steps:[
    { math:'5(4) + 2k = 40', note:'A point on the graph satisfies the equation', hi:'2k' },
    { math:'20 + 2k = 40',   note:'Evaluate the x term' },
    { math:'2k = 20',        note:'Subtract 20' },
    { math:'k = 10',         note:'Divide by 2', hi:'10' }
  ],
  why:'Substituting $x = 4$ gives $20 + 2k = 40$, so $2k = 20$ and $k = 10$.',
  trap:'Choosing 20 stops at $2k = 20$ without dividing by 2.' },

{ id:'M-ALG-LE2-028', sec:'M', dom:'ALG', skill:'LE2', band:3, fmt:'MC',
  concepts:['C-SLOPE','C-INTERCEPT'], trapAns:1,
  stem:'In the xy-plane, a line has an x-intercept of $(-3, 0)$ and a y-intercept of $(0, -9)$. What is the slope of the line?',
  choices:['−3','3','$-\\frac{1}{3}$','9'], ans:0, val:-3,
  verify:'slope(-3,0,0,-9)',
  viz:{ kind:'xy', line:{ m:-3, b:-9 }, marks:[[-3,0],[0,-9]],
        caption:'From (−3, 0) down to (0, −9) is a fall of 9 over a run of 3' },
  steps:[
    { math:'m = $\\frac{-9 - 0}{0 - (-3)}$', note:'Use the two intercepts as two points' },
    { math:'m = $\\frac{-9}{3}$', note:'Subtracting a negative adds in the denominator', hi:'3' },
    { math:'m = −3', note:'The line falls as it moves right', hi:'−3' }
  ],
  why:'Between $(-3, 0)$ and $(0, -9)$ the change in $y$ is $-9$ over a run of 3, so the slope is $-3$.',
  trap:'Choosing 3 assumes two negative intercepts must give a rising line, which these points contradict.' },

/* ══ ALGEBRA — linear functions ═════════════════════════════════════════ */

{ id:'M-ALG-LFN-024', sec:'M', dom:'ALG', skill:'LFN', band:1, fmt:'MC',
  concepts:['C-FUNCNOTATION'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = 7x - 12$. What is the value of $f(3)$?',
  choices:['9','33','21','−9'], ans:0, val:9,
  verify:'7*3-12',
  viz:{ kind:'machine', rule:'7x − 12', input:3, output:9,
        caption:'Put 3 in, apply the rule, read the output' },
  steps:[
    { math:'f(3) = 7(3) − 12', note:'Substitute 3 for every x', hi:'3' },
    { math:'f(3) = 21 − 12',   note:'Multiply first' },
    { math:'f(3) = 9',         note:'Subtract', hi:'9' }
  ],
  why:'Substituting gives $7(3) - 12 = 21 - 12 = 9$.',
  trap:'Choosing 33 adds 12 instead of subtracting it.' },

{ id:'M-ALG-LFN-025', sec:'M', dom:'ALG', skill:'LFN', band:2, fmt:'MC',
  eq:'-2*x + 17 = 5',
  concepts:['C-FUNCNOTATION'], trapAns:1,
  stem:'The function $g$ is defined by $g(x) = -2x + 17$. If $g(a) = 5$, what is the value of $a$?',
  choices:['6','−6','11','12'], ans:0, val:6,
  verify:'lin2(-2,17,0,5)',
  viz:{ kind:'machine', rule:'−2x + 17', input:6, output:5,
        caption:'Working backward: what input produces an output of 5?' },
  steps:[
    { math:'−2a + 17 = 5', note:'Set the rule equal to the known output' },
    { math:'−2a = −12',    note:'Subtract 17 from both sides', hi:'−12' },
    { math:'a = 6',        note:'Divide by −2; two negatives give a positive', hi:'6' }
  ],
  why:'Setting $-2a + 17 = 5$ gives $-2a = -12$, so $a = 6$.',
  trap:'Choosing −6 keeps one negative too many in the final division.' },

{ id:'M-ALG-LFN-026', sec:'M', dom:'ALG', skill:'LFN', band:2, fmt:'SPR',
  eq:'8*x + 20 = 116',
  concepts:['C-INTERPRET','C-FUNCNOTATION'],
  stem:'A studio charges a $20 registration fee plus $8 for each class attended, so the total cost in dollars after $n$ classes is $C = 20 + 8n$. After how many classes is the total cost $116?',
  ans:'12', val:12,
  verify:'lin2(8,20,0,116)',
  viz:{ kind:'xy', line:{ m:8, b:20 }, marks:[[12,116]],
        caption:'The line starts at 20 and climbs 8 per class, reaching 116 at n = 12' },
  steps:[
    { math:'20 + 8n = 116', note:'Set the cost expression equal to 116' },
    { math:'8n = 96',       note:'Subtract the registration fee of 20', hi:'96' },
    { math:'n = 12',        note:'Divide by the per-class rate', hi:'12' }
  ],
  why:'Setting $20 + 8n = 116$ gives $8n = 96$, so $n = 12$ classes.',
  trap:'Dividing 116 by 8 without first removing the registration fee gives 14.5, which is not a whole class.' },

{ id:'M-ALG-LFN-027', sec:'M', dom:'ALG', skill:'LFN', band:3, fmt:'MC',
  concepts:['C-SLOPE','C-FUNCNOTATION'], trapAns:1,
  stem:'The function $f$ is linear. If $f(2) = -1$ and $f(6) = 11$, what is the value of $f(10)$?',
  choices:['23','15','20','35'], ans:0, val:23,
  verify:'-1 + slope(2,-1,6,11)*8',
  viz:{ kind:'xy', line:{ m:3, b:-7 }, marks:[[2,-1],[6,11],[10,23]],
        caption:'One steady rate of 3 per unit carries the line from −1 to 23' },
  steps:[
    { math:'rate = $\\frac{11 - (-1)}{6 - 2}$ = 3', note:'A linear function has one constant rate', hi:'3' },
    { math:'from x = 2 to x = 10 is 8 units', note:'Count the distance' },
    { math:'f(10) = −1 + 3(8) = 23', note:'Add eight steps of 3', hi:'23' }
  ],
  why:'The rate is $12 \\div 4 = 3$ per unit, and $x$ moves 8 units, so $f(10) = -1 + 24 = 23$.',
  trap:'Choosing 15 adds only four steps, counting the move from 6 to 10 as four units of one rather than four steps of 3.' },

{ id:'M-ALG-LFN-028', sec:'M', dom:'ALG', skill:'LFN', band:3, fmt:'MC',
  concepts:['C-SLOPE','C-INTERCEPT'], trapAns:1,
  stem:'A line in the xy-plane is given by $y = mx + b$, where $m$ and $b$ are constants. The line passes through $(0, -6)$ and $(4, 6)$. What is the value of $m + b$?',
  choices:['−3','3','−6','9'], ans:0, val:-3,
  verify:'slope(0,-6,4,6) + (-6)',
  viz:{ kind:'xy', line:{ m:3, b:-6 }, marks:[[0,-6],[4,6]],
        caption:'The line rises 3 per unit and meets the y-axis at −6' },
  steps:[
    { math:'m = $\\frac{6 - (-6)}{4 - 0}$ = 3', note:'The slope is m', hi:'3' },
    { math:'b = h(0) = −6', note:'The value at x = 0 is the y-intercept', hi:'−6' },
    { math:'m + b = 3 + (−6) = −3', note:'Add the two constants', hi:'−3' }
  ],
  why:'The slope is $12 \\div 4 = 3$ and $b = h(0) = -6$, so $m + b = -3$.',
  trap:'Choosing 3 reports the slope alone and never adds the intercept.' },

/* ══ ALGEBRA — systems ══════════════════════════════════════════════════ */

{ id:'M-ALG-SYS-016', sec:'M', dom:'ALG', skill:'SYS', band:2, fmt:'MC',
  concepts:['C-SYSMEANING'], trapAns:1,
  stem:'If $5x + y = 22$ and $3x - y = 10$, what is the value of $x$?',
  choices:['4','2','32','8'], ans:0, val:4,
  verify:'sys(5,1,22,3,-1,10)[0]',
  viz:{ kind:'xy', lines:[{ m:-5, b:22 },{ m:3, b:-10 }], marks:[[4,2]],
        caption:'The one point on both lines is (4, 2)' },
  steps:[
    { math:'5x + y = 22', note:'First equation' },
    { math:'3x − y = 10', note:'The y terms are opposites' },
    { math:'8x = 32',     note:'Add the equations; y cancels', hi:'8x' },
    { math:'x = 4',       note:'Divide by 8', hi:'4' }
  ],
  why:'Adding the equations eliminates $y$: $8x = 32$, so $x = 4$.',
  trap:'Choosing 2 reports $y$, which follows once $x$ is known.' },

{ id:'M-ALG-SYS-017', sec:'M', dom:'ALG', skill:'SYS', band:3, fmt:'SPR',
  concepts:['C-SYSMEANING'],
  stem:'If $4x + 3y = 27$ and $4x - y = 3$, what is the value of $y$?',
  ans:'6', val:6,
  verify:'sys(4,3,27,4,-1,3)[1]',
  viz:{ kind:'xy', lines:[{ m:-4/3, b:9 },{ m:4, b:-3 }], marks:[[2.25,6]],
        caption:'The lines meet where y = 6' },
  steps:[
    { math:'4x + 3y = 27', note:'First equation' },
    { math:'4x − y = 3',   note:'The x terms match, so subtract' },
    { math:'4y = 24',      note:'Subtracting eliminates x', hi:'4y' },
    { math:'y = 6',        note:'Divide by 4', hi:'6' }
  ],
  why:'Subtracting the equations gives $4y = 24$, so $y = 6$.',
  trap:'Adding the equations instead of subtracting leaves both variables in place.' },

{ id:'M-ALG-SYS-018', sec:'M', dom:'ALG', skill:'SYS', band:3, fmt:'MC',
  concepts:['C-SAMELINE','C-SYSMEANING'], trapAns:1,
  stem:'In the system $6x + 9y = 24$ and $2x + 3y = c$, where $c$ is a constant, the system has infinitely many solutions. What is the value of $c$?',
  choices:['8','24','12','3'], ans:0, val:8,
  verify:'24/3',
  viz:{ kind:'xy', lines:[{ m:-2/3, b:8/3 }],
        caption:'With c = 8 the two equations describe this one line' },
  steps:[
    { math:'6x + 9y = 24', note:'First equation' },
    { math:'2x + 3y = 8',  note:'Divide every term by 3', hi:'8' },
    { math:'c = 8',        note:'Infinitely many solutions means the equations are the same line', hi:'8' }
  ],
  why:'Dividing the first equation by 3 gives $2x + 3y = 8$, so the two describe the same line only when $c = 8$.',
  trap:'Choosing 24 copies the constant without dividing it by 3 along with the rest.' },

/* ══ ALGEBRA — inequalities ═════════════════════════════════════════════ */

{ id:'M-ALG-LIQ-014', sec:'M', dom:'ALG', skill:'LIQ', band:2, fmt:'MC',
  concepts:['C-STRICTNESS'], trapAns:1,
  stem:'What is the least integer value of $x$ that satisfies $6x + 7 > 2x + 27$?',
  choices:['6','5','20','4'], ans:0, val:6,
  verify:'lin2(6,7,2,27) + 1',
  viz:{ kind:'numberline', point:5, open:true, dir:'right',
        caption:'x > 5 — the circle is open, so 5 is excluded and 6 is the least integer' },
  steps:[
    { math:'6x + 7 > 2x + 27', note:'Start' },
    { math:'4x + 7 > 27',      note:'Subtract 2x from both sides', hi:'4x' },
    { math:'4x > 20',          note:'Subtract 7 from both sides' },
    { math:'x > 5',            note:'Divide by 4. The sign does not flip', hi:'5' },
    { math:'x = 6',            note:'The least integer strictly greater than 5', hi:'6' }
  ],
  why:'Collecting terms gives $4x > 20$, so $x > 5$ and the least integer is 6.',
  trap:'Choosing 5 ignores that the inequality is strict, so 5 itself is not a solution.' },

{ id:'M-ALG-LIQ-015', sec:'M', dom:'ALG', skill:'LIQ', band:2, fmt:'MC',
  concepts:['C-SIGNFLIP','C-STRICTNESS'], trapAns:1,
  stem:'What is the greatest value of $x$ that satisfies $-4x + 9 \\ge 25$?',
  choices:['−4','4','−16','16'], ans:0, val:-4,
  verify:'lin2(-4,9,0,25)',
  viz:{ kind:'numberline', point:-4, open:false, dir:'left',
        caption:'x ≤ −4 — the circle is closed, so −4 itself is included' },
  steps:[
    { math:'−4x + 9 ≥ 25', note:'Start' },
    { math:'−4x ≥ 16',     note:'Subtract 9 from both sides' },
    { math:'x ≤ −4',       note:'Divide by −4 and reverse the inequality', hi:'≤' },
    { math:'greatest = −4', note:'The largest value that satisfies it', hi:'−4' }
  ],
  why:'Subtracting 9 gives $-4x \\ge 16$. Dividing by $-4$ reverses the sign to $x \\le -4$.',
  trap:'Choosing 4 divides by 4 rather than −4 and loses both the sign and the reversal.' },

{ id:'M-ALG-LIQ-016', sec:'M', dom:'ALG', skill:'LIQ', band:3, fmt:'SPR',
  concepts:['C-STRICTNESS'],
  stem:'A school is transporting 112 students in vans that each seat 9 passengers. Every van used must be counted whole. What is the least number of vans needed to seat all the students?',
  ans:'13', val:13,
  verify:'Math.ceil(112/9)',
  viz:{ kind:'bars', totalLabel:'112 students',
        parts:[{ label:'12 full vans (108)', value:108 },{ label:'4 left over', value:4 }],
        caption:'Twelve vans seat 108, leaving four students without a seat' },
  steps:[
    { math:'112 ÷ 9 = 12.4', note:'How many vanloads the students fill' },
    { math:'12 vans seat 108', note:'Four students would be left behind', hi:'108' },
    { math:'13 vans',        note:'A van must be counted whole, so round up', hi:'13' }
  ],
  why:'Twelve vans seat only 108 students, so a thirteenth is needed for the remaining four.',
  trap:'Rounding 12.4 down to 12 leaves four students without a seat.' },

/* ══ ADVANCED MATH — equivalent expressions ═════════════════════════════ */

{ id:'M-ADV-EQX-037', sec:'M', dom:'ADV', skill:'EQX', band:1, fmt:'MC',
  concepts:['C-FACTORPAIR','C-DISTRIB'], trapAns:1,
  stem:'Which expression is equivalent to $(x - 9)(x + 3)$?',
  choices:['$x^{2} - 6x - 27$','$x^{2} + 6x - 27$','$x^{2} - 6x + 27$','$x^{2} - 27$'], ans:0,
  verify:'(2-9)*(2+3)', verifyKey:'2**2-6*2-27',
  viz:{ kind:'grid', rows:['x','− 9'], cols:['x','+ 3'],
        cells:[['x²','3x'],['−9x','−27']],
        caption:'Four products: 3x and −9x combine to −6x' },
  why:'The four products are $x^2$, $3x$, $-9x$, and $-27$. The middle terms combine to $-6x$.',
  trap:'Choosing $+6x$ takes the sign from the smaller number rather than combining $-9$ and $+3$.' },

{ id:'M-ADV-EQX-038', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'MC',
  concepts:['C-SQUARE','C-DISTRIB'], trapAns:2,
  stem:'Which expression is equivalent to $(2x + 5)^{2}$?',
  choices:['$4x^{2} + 20x + 25$','$4x^{2} + 10x + 25$','$4x^{2} + 25$','$2x^{2} + 20x + 25$'], ans:0,
  verify:'(2*3+5)**2', verifyKey:'4*3**2+20*3+25',
  viz:{ kind:'grid', rows:['2x','+ 5'], cols:['2x','+ 5'],
        cells:[['4x²','10x'],['10x','+25']],
        caption:'Two identical middle terms of 10x combine to 20x' },
  why:'Squaring means multiplying the binomial by itself: $4x^2 + 10x + 10x + 25 = 4x^2 + 20x + 25$.',
  trap:'Dropping the middle term gives $4x^2 + 25$, which is what squaring each term separately would produce.' },

{ id:'M-ADV-EQX-039', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'SPR',
  concepts:['C-FACTORPAIR'],
  stem:'What is the product of the solutions to $x^{2} - 10x + 21 = 0$?',
  ans:'21', val:21,
  verify:'quad(1,-10,21)[0]*quad(1,-10,21)[1]',
  viz:{ kind:'grid', rows:['x','− 3'], cols:['x','− 7'],
        cells:[['x²','−7x'],['−3x','+21']],
        caption:'Two numbers multiplying to 21 and adding to −10: −3 and −7' },
  steps:[
    { math:'x² − 10x + 21 = 0', note:'Start' },
    { math:'(x − 3)(x − 7) = 0', note:'Product 21, sum −10', hi:'−7' },
    { math:'x = 3 or x = 7', note:'Set each factor to zero' },
    { math:'3 × 7 = 21', note:'Multiply the two solutions', hi:'21' }
  ],
  why:'The expression factors as $(x - 3)(x - 7)$, so the solutions are 3 and 7 and their product is 21.',
  trap:'Reporting 10 gives the sum of the solutions rather than the product.' },

{ id:'M-ADV-EQX-040', sec:'M', dom:'ADV', skill:'EQX', band:3, fmt:'MC',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'For $5x \\neq 4$, which expression is equivalent to $\\frac{25x^{2} - 16}{5x - 4}$?',
  choices:['$5x + 4$','$5x - 4$','$25x + 4$','$5x$'], ans:0,
  verify:'(25*2**2-16)/(5*2-4)', verifyKey:'5*2+4',
  viz:{ kind:'grid', rows:['5x','+ 4'], cols:['5x','− 4'],
        cells:[['25x²','−20x'],['20x','−16']],
        caption:'25x² − 16 is (5x + 4)(5x − 4); the middle terms cancel' },
  why:'The numerator is a difference of squares, $(5x + 4)(5x - 4)$. Cancelling $(5x - 4)$ leaves $5x + 4$.',
  trap:'Choosing $5x - 4$ keeps the factor that divides out instead of the one that remains.' },

{ id:'M-ADV-EQX-041', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'MC',
  concepts:['C-EXPONENTRULES'], trapAns:1,
  stem:'Which expression is equivalent to $(7x^{3})(4x^{6})$?',
  choices:['$28x^{9}$','$28x^{18}$','$11x^{9}$','$28x^{2}$'], ans:0,
  verify:'7*2**3 * 4*2**6', verifyKey:'28*2**9',
  viz:{ kind:'table', head:['step','coefficients','powers of x'],
        rows:[['given','7 and 4','x³ and x⁶'],['combine','7 × 4 = 28','3 + 6 = 9'],['result','28','x⁹']],
        caption:'Coefficients multiply; exponents add' },
  why:'Multiply the coefficients and add the exponents: $7 \\times 4 = 28$ and $x^{3 + 6} = x^{9}$.',
  trap:'Choosing $28x^{18}$ multiplies the exponents instead of adding them.' },

{ id:'M-ADV-EQX-042', sec:'M', dom:'ADV', skill:'EQX', band:3, fmt:'MC',
  concepts:['C-SQUARE','C-FACTORPAIR'], trapAns:1,
  stem:'In the expression $x^{2} - 18x + c$, $c$ is a constant. If the expression is the square of a binomial, what is the value of $c$?',
  choices:['81','324','9','18'], ans:0, val:81,
  verify:'(18/2)**2',
  viz:{ kind:'grid', rows:['x','− 9'], cols:['x','− 9'],
        cells:[['x²','−9x'],['−9x','+81']],
        caption:'(x − 9)² has two middle terms of −9x, which total the −18x given' },
  steps:[
    { math:'(x + a)² = x² + 2ax + a²', note:'The pattern for a squared binomial' },
    { math:'2a = −18, so a = −9', note:'Match the middle term', hi:'−9' },
    { math:'c = a² = 81', note:'The constant is a squared, and a square is positive', hi:'81' }
  ],
  why:'Matching $2a = -18$ gives $a = -9$, so $c = 81$.',
  trap:'Choosing 324 squares the whole middle coefficient instead of half of it.' },

/* ══ ADVANCED MATH — nonlinear equations ════════════════════════════════ */

{ id:'M-ADV-NLE-035', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'MC',
  eq:'x**2 + 4*x - 45 = 0',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'What is the positive solution to $x^{2} + 4x - 45 = 0$?',
  choices:['5','9','−9','45'], ans:0, val:5,
  verify:'quad(1,4,-45)[1]',
  viz:{ kind:'grid', rows:['x','+ 9'], cols:['x','− 5'],
        cells:[['x²','−5x'],['9x','−45']],
        caption:'Two numbers multiplying to −45 and adding to 4: +9 and −5' },
  steps:[
    { math:'x² + 4x − 45 = 0', note:'Start' },
    { math:'(x + 9)(x − 5) = 0', note:'Product −45, sum +4', hi:'−5' },
    { math:'x = −9 or x = 5', note:'Set each factor to zero' },
    { math:'x = 5', note:'The question asks for the positive solution', hi:'5' }
  ],
  why:'Factoring gives $(x + 9)(x - 5) = 0$, so the solutions are $-9$ and 5.',
  trap:'Choosing 9 reads the factor $(x + 9)$ without reversing its sign.' },

{ id:'M-ADV-NLE-036', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  eq:'3*x**2 + 11*x - 4 = 0',
  concepts:['C-FACTORPAIR'], trapAns:1,
  stem:'What is the smaller solution to $3x^{2} + 11x - 4 = 0$?',
  choices:['−4','4','$\\frac{1}{3}$','$-\\frac{1}{3}$'], ans:0, val:-4,
  verify:'quad(3,11,-4)[0]',
  viz:{ kind:'grid', rows:['3x','− 1'], cols:['x','+ 4'],
        cells:[['3x²','12x'],['−x','−4']],
        caption:'12x and −x combine to 11x, matching the middle term' },
  steps:[
    { math:'3x² + 11x − 4 = 0', note:'Start' },
    { math:'(3x − 1)(x + 4) = 0', note:'Check: 12x and −x give 11x', hi:'11x' },
    { math:'x = $\\frac{1}{3}$ or x = −4', note:'Set each factor to zero' },
    { math:'x = −4', note:'The smaller of the two', hi:'−4' }
  ],
  why:'Factoring gives $(3x - 1)(x + 4) = 0$, so $x = \\frac{1}{3}$ or $x = -4$. The smaller is $-4$.',
  trap:'Choosing 4 drops the sign; the factor $(x + 4)$ gives the solution $-4$.' },

{ id:'M-ADV-NLE-037', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'SPR',
  eq:'Math.sqrt(5*x - 1) = 7',
  concepts:['C-EXTRANEOUS'],
  stem:'If $\\sqrt{5x - 1} = 7$, what is the value of $x$?',
  ans:'10', val:10,
  verify:'(49+1)/5',
  viz:{ kind:'machine', rule:'5x − 1', input:10, output:49,
        caption:'The inside must equal 49, the number whose square root is 7' },
  steps:[
    { math:'$\\sqrt{5x - 1}$ = 7', note:'Start' },
    { math:'5x − 1 = 49', note:'Square both sides to undo the radical', hi:'49' },
    { math:'5x = 50',     note:'Add 1' },
    { math:'x = 10',      note:'Divide by 5', hi:'10' }
  ],
  why:'Squaring both sides gives $5x - 1 = 49$, so $5x = 50$ and $x = 10$. Checking, $\\sqrt{49} = 7$.',
  trap:'Doubling instead of squaring gives $5x - 1 = 14$ and a value that fails the original equation.' },

{ id:'M-ADV-NLE-038', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-DISC'], trapAns:1,
  stem:'In the equation $x^{2} + kx + 36 = 0$, $k$ is a negative constant. If the equation has exactly one real solution, what is the value of $k$?',
  choices:['−12','−36','−6','−144'], ans:0, val:-12,
  verify:'-Math.sqrt(4*36)',
  viz:{ kind:'xy', curve:{ a:1, b:-12, c:36 }, marks:[[6,0]],
        caption:'With k = −12 the parabola touches the x-axis at exactly one point, (6, 0)' },
  steps:[
    { math:'b² − 4ac = 0', note:'Exactly one real solution means the discriminant is zero', hi:'0' },
    { math:'k² − 4(1)(36) = 0', note:'Substitute a = 1 and c = 36' },
    { math:'k² = 144', note:'Move the constant across' },
    { math:'k = −12',  note:'The negative root, as the question specifies', hi:'−12' }
  ],
  why:'One real solution requires $k^{2} - 144 = 0$, so $k^{2} = 144$ and the negative value is $-12$.',
  trap:'Choosing −36 copies the constant term rather than working through the discriminant.' },

{ id:'M-ADV-NLE-039', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  eq:'x**2 + 3 = 4*x',
  concepts:['C-SYSMEANING','C-FACTORPAIR'], trapAns:1,
  stem:'The graphs of $y = x^{2} + 3$ and $y = 4x$ intersect at two points in the xy-plane. What is the larger of the two x-coordinates?',
  choices:['3','1','12','4'], ans:0, val:3,
  verify:'quad(1,-4,3)[1]',
  viz:{ kind:'xy', curve:{ a:1, b:0, c:3 }, lines:[{ m:4, b:0 }], marks:[[1,4],[3,12]],
        caption:'The parabola and the line cross at x = 1 and x = 3' },
  steps:[
    { math:'x² + 3 = 4x', note:'The graphs meet where the y-values agree' },
    { math:'x² − 4x + 3 = 0', note:'Move everything to one side' },
    { math:'(x − 1)(x − 3) = 0', note:'Product 3, sum −4', hi:'−3' },
    { math:'x = 1 or x = 3', note:'The larger is 3', hi:'3' }
  ],
  why:'Setting the expressions equal gives $x^{2} - 4x + 3 = 0$, which factors to $(x - 1)(x - 3)$.',
  trap:'Choosing 12 reports the y-coordinate at that intersection rather than the x-coordinate.' },

{ id:'M-ADV-NLE-040', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'SPR',
  eq:'x**2 = 6*x',
  concepts:['C-FACTORPAIR'],
  stem:'If $x^{2} = 6x$ and $x \\neq 0$, what is the value of $x$?',
  ans:'6', val:6,
  verify:'quad(1,-6,0)[1]',
  viz:{ kind:'grid', rows:['x'], cols:['x','− 6'],
        cells:[['x²','−6x']],
        caption:'x² − 6x is x(x − 6), so the solutions are 0 and 6' },
  steps:[
    { math:'x² = 6x',     note:'Start' },
    { math:'x² − 6x = 0', note:'Move everything to one side. Do not divide by x', hi:'0' },
    { math:'x(x − 6) = 0', note:'Factor out the common x' },
    { math:'x = 6',       note:'x = 0 is excluded by the condition given', hi:'6' }
  ],
  why:'Rearranging gives $x(x - 6) = 0$, so $x = 0$ or $x = 6$. The condition rules out 0.',
  trap:'Dividing both sides by $x$ reaches 6 but silently discards $x = 0$, which is why the problem excludes it.' },

{ id:'M-ADV-NLE-041', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-SQUARE'], trapAns:1,
  stem:'What is the sum of the solutions to $(x - 5)^{2} = 81$?',
  choices:['10','14','18','−4'], ans:0, val:10,
  verify:'(5+9)+(5-9)',
  viz:{ kind:'numberline', point:5, open:false, dir:'none',
        marks:[-4,5,14],
        caption:'The two solutions sit 9 to each side of 5, at −4 and 14' },
  steps:[
    { math:'(x − 5)² = 81', note:'Start' },
    { math:'x − 5 = 9 or x − 5 = −9', note:'A square root has two signs', hi:'−9' },
    { math:'x = 14 or x = −4', note:'Add 5 to each' },
    { math:'14 + (−4) = 10', note:'Add the solutions', hi:'10' }
  ],
  why:'Taking the square root gives $x - 5 = \\pm 9$, so $x = 14$ or $x = -4$, and the sum is 10.',
  trap:'Choosing 14 takes only the positive root and forgets that a square has two solutions.' },

/* ══ ADVANCED MATH — nonlinear functions ════════════════════════════════ */

{ id:'M-ADV-NLF-033', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-VERTEXFORM'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = x^{2} + 12x + 5$. What is the x-coordinate of the vertex of the graph of $f$?',
  choices:['−6','6','12','−12'], ans:0, val:-6,
  verify:'-12/(2*1)',
  viz:{ kind:'xy', curve:{ a:1, b:12, c:5 }, marks:[[-6,-31]],
        caption:'The parabola turns at x = −6, halfway between its two x-intercepts' },
  steps:[
    { math:'x = $\\frac{-b}{2a}$', note:'The vertex sits on the axis of symmetry' },
    { math:'x = $\\frac{-12}{2(1)}$', note:'Substitute a = 1 and b = 12', hi:'−12' },
    { math:'x = −6', note:'Divide', hi:'−6' }
  ],
  why:'The axis of symmetry is at $x = -b \\div 2a = -12 \\div 2 = -6$.',
  trap:'Choosing 6 keeps the sign of $b$ instead of negating it.' },

{ id:'M-ADV-NLF-034', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-VERTEXFORM'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = -3(x - 4)^{2} + 10$. What is the maximum value of $f(x)$?',
  choices:['10','4','−4','−3'], ans:0, val:10,
  verify:'-3*(4-4)**2+10',
  viz:{ kind:'xy', curve:{ a:-3, b:24, c:-38 }, marks:[[4,10]],
        caption:'The highest point is (4, 10); the negative coefficient turns the parabola downward' },
  steps:[
    { math:'−3(x − 4)² ≤ 0', note:'A square is never negative, so −3 times it is never positive', hi:'≤ 0' },
    { math:'largest when x = 4', note:'The squared term is zero only at x = 4' },
    { math:'f(4) = 0 + 10 = 10', note:'What is left is the constant', hi:'10' }
  ],
  why:'The squared term is largest at zero, which happens when $x = 4$. Then $f(4) = 10$.',
  trap:'Choosing 4 reports where the maximum occurs rather than what the maximum value is.' },

{ id:'M-ADV-NLF-035', sec:'M', dom:'ADV', skill:'NLF', band:1, fmt:'MC',
  concepts:['C-EXPRATE','C-FUNCNOTATION'], trapAns:1,
  stem:'The function $g$ is defined by $g(x) = 6 \\cdot 2^{x}$. What is the value of $g(3)$?',
  choices:['48','1,728','36','24'], ans:0, val:48,
  verify:'6*2**3',
  viz:{ kind:'table', head:['x','2ˣ','g(x)'],
        rows:[['0','1','6'],['1','2','12'],['2','4','24'],['3','8','48']],
        caption:'Each step doubles the previous output' },
  steps:[
    { math:'g(3) = 6 · 2³', note:'Substitute 3 for x' },
    { math:'2³ = 8',        note:'Evaluate the power first', hi:'8' },
    { math:'6 × 8 = 48',    note:'Then multiply by the coefficient', hi:'48' }
  ],
  why:'Evaluate the power before multiplying: $2^{3} = 8$, and $6 \\times 8 = 48$.',
  trap:'Choosing 1,728 multiplies 6 by 2 first and then cubes, reversing the order of operations.' },

{ id:'M-ADV-NLF-036', sec:'M', dom:'ADV', skill:'NLF', band:3, fmt:'SPR',
  concepts:['C-EXPRATE'],
  stem:'A sample contains 2,400 milligrams of a substance, and half of what remains decays every 8 years. How many milligrams remain after 24 years?',
  ans:'300', val:300,
  verify:'2400*(1/2)**(24/8)',
  viz:{ kind:'table', head:['years','halvings','milligrams'],
        rows:[['0','0','2,400'],['8','1','1,200'],['16','2','600'],['24','3','300']],
        caption:'24 years is three halving periods, not twenty-four' },
  steps:[
    { math:'24 ÷ 8 = 3', note:'Count the halving periods, not the years', hi:'3' },
    { math:'2,400 ÷ 2³', note:'Each period halves what is left' },
    { math:'2,400 ÷ 8 = 300', note:'Evaluate', hi:'300' }
  ],
  why:'Twenty-four years is three halving periods, so the amount remaining is $2400 \\div 2^{3} = 300$ milligrams.',
  trap:'Halving once for each year treats 24 years as twenty-four periods and gives a value near zero.' },

{ id:'M-ADV-NLF-037', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-FACTORPAIR','C-INTERPRET'], trapAns:1,
  stem:'The function $f$ is defined by $f(x) = x^{2} - 100$. What is the sum of the x-coordinates of the x-intercepts of the graph of $f$?',
  choices:['0','20','100','−100'], ans:0, val:0,
  verify:'quad(1,0,-100)[0]+quad(1,0,-100)[1]',
  viz:{ kind:'xy', curve:{ a:1, b:0, c:-100 }, marks:[[-10,0],[10,0]],
        caption:'The two crossings sit at −10 and 10, symmetric about the y-axis' },
  steps:[
    { math:'x² − 100 = 0', note:'An x-intercept has f(x) = 0' },
    { math:'(x + 10)(x − 10) = 0', note:'A difference of squares' },
    { math:'x = −10 or x = 10', note:'Two crossings, equally far from zero' },
    { math:'−10 + 10 = 0', note:'Add them', hi:'0' }
  ],
  why:'The intercepts are at $x = -10$ and $x = 10$, and their sum is 0.',
  trap:'Choosing 20 adds the distances from the origin and ignores that one intercept is negative.' },

{ id:'M-ADV-NLF-038', sec:'M', dom:'ADV', skill:'NLF', band:3, fmt:'MC',
  concepts:['C-EXPRATE','C-PERCENTCHANGE'], trapAns:1,
  stem:'The amount in an account after $t$ years is modeled by $A(t) = 800(1.03)^{t}$. By what percentage does the amount increase each year?',
  choices:['3','103','800','1.03'], ans:0, val:3,
  verify:'(1.03-1)*100',
  viz:{ kind:'table', head:['t','amount','change'],
        rows:[['0','$800.00','—'],['1','$824.00','+3%'],['2','$848.72','+3%'],['3','$874.18','+3%']],
        caption:'Each year the amount is multiplied by 1.03' },
  steps:[
    { math:'A(t) = 800(1.03)ᵗ', note:'Start' },
    { math:'1.03 is the multiplier', note:'The base of the exponential is the yearly factor', hi:'1.03' },
    { math:'1.03 − 1 = 0.03', note:'The whole is 1; the growth is what exceeds it' },
    { math:'3%', note:'Convert to a percentage', hi:'3' }
  ],
  why:'The base 1.03 multiplies the amount each year, and the increase is $1.03 - 1 = 0.03$, or 3%.',
  trap:'Choosing 103 reports the whole multiplier as a percentage rather than the growth above 100%.' },

/* ══ PROBLEM-SOLVING AND DATA ANALYSIS ══════════════════════════════════ */

{ id:'M-PSD-RRP-008', sec:'M', dom:'PSD', skill:'RRP', band:3, fmt:'MC',
  concepts:['C-PROPORTION','C-UNITRATE'], trapAns:1,
  stem:'Six workers, all working at the same rate, build a wall in 10 days. Working at that same rate, how many days would 4 workers take to build an identical wall?',
  choices:['15','6.7','60','8'], ans:0, val:15,
  verify:'6*10/4',
  viz:{ kind:'table', head:['workers','days','worker-days'],
        rows:[['6','10','60'],['4','15','60']],
        caption:'The wall takes 60 worker-days however the workers are arranged' },
  steps:[
    { math:'6 × 10 = 60 worker-days', note:'The total work the wall requires', hi:'60' },
    { math:'60 ÷ 4',                  note:'Spread over 4 workers instead of 6' },
    { math:'15 days',                 note:'Fewer workers means more days', hi:'15' }
  ],
  why:'The wall takes 60 worker-days. With 4 workers that is $60 \\div 4 = 15$ days.',
  trap:'Choosing 6.7 scales the days down with the workers, but fewer workers take longer, not less time.' },

{ id:'M-PSD-PCT-009', sec:'M', dom:'PSD', skill:'PCT', band:2, fmt:'SPR',
  concepts:['C-PARTWHOLE'],
  stem:'The number 18 is what percent of 72?',
  ans:'25', val:25,
  verify:'pct(18,72)',
  viz:{ kind:'bars', totalLabel:'72',
        parts:[{ label:'18', value:18 },{ label:'the rest', value:54 }],
        caption:'18 out of 72 is one quarter of the whole' },
  steps:[
    { math:'$\\frac{18}{72}$', note:'The part goes over the whole', hi:'72' },
    { math:'= 0.25',           note:'Divide' },
    { math:'= 25%',            note:'Multiply by 100', hi:'25' }
  ],
  why:'$18 \\div 72 = 0.25$, which is 25 percent.',
  trap:'Dividing 72 by 18 puts the whole over the part and gives 400 percent.' },

{ id:'M-PSD-ODV-010', sec:'M', dom:'PSD', skill:'ODV', band:2, fmt:'SPR',
  concepts:['C-CENTERSPREAD'],
  stem:'For the data set 5, 9, 9, 13, 14, what is the mean?',
  ans:'10', val:10,
  verify:'mean([5,9,9,13,14])',
  viz:{ kind:'numberline', point:10, open:false, dir:'none',
        marks:[5,9,9,13,14],
        caption:'The mean is the balance point of the five values' },
  steps:[
    { math:'sum = 5 + 9 + 9 + 13 + 14 = 50', note:'Add every value', hi:'50' },
    { math:'count = 5', note:'How many values there are' },
    { math:'mean = 50 ÷ 5 = 10', note:'Divide', hi:'10' }
  ],
  why:'The values total 50 and there are 5 of them, so the mean is $50 \\div 5 = 10$.',
  trap:'Reporting 9 gives the median, which is a different measure of center.' },

{ id:'M-PSD-TDV-008', sec:'M', dom:'PSD', skill:'TDV', band:3, fmt:'MC',
  concepts:['C-LINEFIT','C-INTERPRET'], trapAns:1,
  stem:'A line of best fit for a scatterplot is given by $y = -0.6x + 50$. Based on this model, at what value of $x$ does the predicted value of $y$ equal 20?',
  choices:['50','30','12','83.3'], ans:0, val:50,
  verify:'lin2(-0.6,50,0,20)',
  viz:{ kind:'xy', line:{ m:-0.6, b:50 }, marks:[[50,20]],
        caption:'The line of best fit falls to y = 20 at x = 50' },
  steps:[
    { math:'−0.6x + 50 = 20', note:'Set the model equal to the target value' },
    { math:'−0.6x = −30',     note:'Subtract the intercept', hi:'−30' },
    { math:'x = 50',          note:'Divide by the slope; two negatives give a positive', hi:'50' }
  ],
  why:'Setting $-0.6x + 50 = 20$ gives $-0.6x = -30$, so $x = 50$.',
  trap:'Choosing 30 stops at the intermediate value $-0.6x = -30$ without dividing by the slope.' },

{ id:'M-PSD-PRB-009', sec:'M', dom:'PSD', skill:'PRB', band:3, fmt:'MC',
  concepts:['C-CONDPROB','C-PARTWHOLE'], trapAns:1, stimulus:true,
  stem:'A survey of 240 people recorded which of two options each preferred and whether each was under 30 years old. If a person who chose Option A is selected at random, what is the probability that the person is under 30?',
  choices:['0.6','0.225','0.375','0.4'], ans:0, val:0.6,
  verify:'54/90',
  viz:{ kind:'table', head:['','Under 30','30 or older','Total'],
        rows:[['Option A','54','36','90'],['Option B','66','84','150'],['Total','120','120','240']],
        highlightRow:0,
        caption:'Survey of 240 people' },
  steps:[
    { math:'whole = 90', note:'The selection is restricted to Option A', hi:'90' },
    { math:'part = 54',  note:'Option A respondents who are under 30' },
    { math:'54 ÷ 90 = 0.6', note:'Divide the part by the restricted whole', hi:'0.6' }
  ],
  why:'The selection is limited to the 90 people who chose Option A, and 54 of them are under 30, so the probability is $54 \\div 90 = 0.6$.',
  trap:'Choosing 0.225 divides 54 by all 240 people and ignores the restriction to Option A.' },

{ id:'M-PSD-INS-006', sec:'M', dom:'PSD', skill:'INS', band:2, fmt:'MC',
  concepts:['C-MARGINERROR'], trapAns:1,
  stem:'In a random sample of voters, the proportion favoring a measure was 0.42, with an associated margin of error of 0.05. Which value is the lower bound of the plausible range for the proportion favoring the measure among all voters?',
  choices:['0.37','0.47','0.42','0.32'], ans:0, val:0.37,
  verify:'0.42-0.05',
  viz:{ kind:'numberline', point:0.42, open:false, dir:'none',
        marks:[0.37,0.42,0.47],
        caption:'The plausible range runs 0.05 to each side of the sample proportion' },
  steps:[
    { math:'sample proportion = 0.42', note:'What this sample measured' },
    { math:'margin of error = 0.05', note:'How far the true proportion may plausibly sit from it' },
    { math:'0.42 − 0.05 = 0.37', note:'The lower end of the range', hi:'0.37' }
  ],
  why:'The plausible range runs from $0.42 - 0.05 = 0.37$ to $0.42 + 0.05 = 0.47$, so the lower bound is 0.37.',
  trap:'Choosing 0.32 subtracts twice the margin, using the full width of the range instead of half of it.' },

/* ══ GEOMETRY AND TRIGONOMETRY ══════════════════════════════════════════ */

{ id:'M-GEO-ARV-014', sec:'M', dom:'GEO', skill:'ARV', band:2, fmt:'SPR',
  concepts:['C-PRISMVOLUME','C-CIRCLEPARTS'],
  stem:'A right circular cylinder has a radius of 5 centimeters and a height of 12 centimeters. The volume of the cylinder is $k\\pi$ cubic centimeters. What is the value of $k$?',
  ans:'300', val:300,
  verify:'5**2*12',
  viz:{ kind:'circle', r:5, rLabel:'5',
        caption:'The base is a circle of radius 5; the cylinder is that base stacked 12 high' },
  steps:[
    { math:'V = πr²h', note:'Volume of a cylinder' },
    { math:'V = π(5²)(12)', note:'Substitute the radius and height', hi:'5²' },
    { math:'V = π(25)(12)', note:'Square the radius first' },
    { math:'V = 300π, so k = 300', note:'Multiply', hi:'300' }
  ],
  why:'Volume is $\\pi r^{2} h = \\pi (25)(12) = 300\\pi$, so $k = 300$.',
  trap:'Doubling the radius instead of squaring it gives 120 and understates the volume.' },

{ id:'M-GEO-ARV-015', sec:'M', dom:'GEO', skill:'ARV', band:3, fmt:'MC',
  concepts:['C-SQUARE','C-PRISMVOLUME'], trapAns:1,
  stem:'The surface area of a cube is 294 square centimeters. What is the volume of the cube, in cubic centimeters?',
  choices:['343','49','294','216'], ans:0, val:343,
  verify:'(Math.sqrt(294/6))**3',
  viz:{ kind:'table', head:['step','work','result'],
        rows:[['faces','294 ÷ 6','49 cm² per face'],['edge','√49','7 cm'],['volume','7³','343 cm³']],
        caption:'A cube has six identical square faces' },
  steps:[
    { math:'294 ÷ 6 = 49', note:'A cube has six identical faces', hi:'6' },
    { math:'edge = √49 = 7', note:'Each face is a square of area 49', hi:'7' },
    { math:'volume = 7³ = 343', note:'Cube the edge length', hi:'343' }
  ],
  why:'Each of the six faces has area $294 \\div 6 = 49$, so the edge is 7 and the volume is $7^{3} = 343$.',
  trap:'Choosing 49 stops at the area of one face and never converts it to an edge length.' },

{ id:'M-GEO-LAT-011', sec:'M', dom:'GEO', skill:'LAT', band:3, fmt:'MC',
  concepts:['C-ANGLESUM'], trapAns:1,
  stem:'What is the measure, in degrees, of each exterior angle of a regular hexagon?',
  choices:['60','120','720','30'], ans:0, val:60,
  verify:'360/6',
  viz:{ kind:'bars', totalLabel:'360° of exterior angles',
        parts:[{ label:'each of 6 angles', value:60 },{ label:'the other five', value:300 }],
        caption:'The exterior angles of any polygon total 360°' },
  steps:[
    { math:'exterior angles total 360°', note:'True for every convex polygon', hi:'360°' },
    { math:'360 ÷ 6 = 60', note:'A regular hexagon has six equal exterior angles', hi:'60' }
  ],
  why:'The exterior angles of any convex polygon total 360 degrees, so each of the six is $360 \\div 6 = 60$ degrees.',
  trap:'Choosing 120 reports the interior angle, which is the supplement of the exterior angle.' },

{ id:'M-GEO-RTT-013', sec:'M', dom:'GEO', skill:'RTT', band:2, fmt:'MC',
  concepts:['C-PYTHAG'], trapAns:1,
  stem:'In a right triangle, the two legs have lengths 7 and 24. What is the length of the hypotenuse?',
  choices:['25','31','17','23'], ans:0, val:25,
  verify:'hyp(7,24)',
  viz:{ kind:'triangle', legs:[24,7], labels:{ a:'24', b:'7', c:'?' },
        caption:'The hypotenuse lies opposite the right angle and is the longest side' },
  steps:[
    { math:'7² + 24² = c²', note:'The Pythagorean relation' },
    { math:'49 + 576 = c²', note:'Square each leg', hi:'625' },
    { math:'c² = 625',      note:'Add' },
    { math:'c = 25',        note:'Take the positive square root', hi:'25' }
  ],
  why:'$7^{2} + 24^{2} = 49 + 576 = 625$, and $\\sqrt{625} = 25$.',
  trap:'Choosing 31 adds the legs directly, which would make the hypotenuse longer than the triangle allows.' },

{ id:'M-GEO-RTT-014', sec:'M', dom:'GEO', skill:'RTT', band:3, fmt:'SPR',
  concepts:['C-PYTHAG'],
  stem:'In a right triangle, the hypotenuse has length 26 and one leg has length 10. What is the length of the other leg?',
  ans:'24', val:24,
  verify:'leg(26,10)',
  viz:{ kind:'triangle', legs:[24,10], labels:{ a:'?', b:'10', c:'26' },
        caption:'The hypotenuse is the longest side, so the missing leg is shorter than 26' },
  steps:[
    { math:'10² + b² = 26²', note:'The hypotenuse goes alone on one side' },
    { math:'100 + b² = 676', note:'Square the known lengths', hi:'676' },
    { math:'b² = 576',       note:'Subtract 100' },
    { math:'b = 24',         note:'Take the positive square root', hi:'24' }
  ],
  why:'$26^{2} - 10^{2} = 676 - 100 = 576$, and $\\sqrt{576} = 24$.',
  trap:'Subtracting the lengths directly gives 16, which does not satisfy the Pythagorean relation.' },

{ id:'M-GEO-CIR-013', sec:'M', dom:'GEO', skill:'CIR', band:2, fmt:'MC',
  concepts:['C-CIRCLEPARTS'], trapAns:1,
  stem:'A circle has a radius of 11 units. The circumference of the circle is $k\\pi$ units. What is the value of $k$?',
  choices:['22','121','11','44'], ans:0, val:22,
  verify:'2*11',
  viz:{ kind:'circle', r:11, rLabel:'11',
        caption:'Circumference is 2πr; area is πr²' },
  steps:[
    { math:'C = 2πr', note:'Circumference of a circle' },
    { math:'C = 2π(11)', note:'Substitute the radius', hi:'11' },
    { math:'C = 22π, so k = 22', note:'Multiply', hi:'22' }
  ],
  why:'Circumference is $2\\pi r = 2\\pi(11) = 22\\pi$, so $k = 22$.',
  trap:'Choosing 121 squares the radius, which belongs to the area formula rather than the circumference.' }

);
