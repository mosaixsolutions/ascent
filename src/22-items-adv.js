/* ==========================================================================
   ADVANCED MATH — Framework Table 16, ≈35% of the Math section, 13–15 questions.
   Skills: EQX equivalent expressions · NLE nonlinear equations and systems
           · NLF nonlinear functions

   Equivalence items key an expression rather than a number, so they carry
   `verify` (the stem evaluated at a probe value) and `verifyKey` (the keyed
   choice evaluated at the same probe). If the two disagree, the key is wrong.
   ========================================================================== */

ITEMS.push(

/* ── EQX — equivalent expressions ────────────────────────────────────── */

{ id:'M-ADV-EQX-001', sec:'M', dom:'ADV', skill:'EQX', band:1, fmt:'MC',
  concepts:['C-FACTORPAIR','C-DISTRIB'],
  trapAns:1,
  stem:'Which expression is equivalent to $(x + 3)(x - 5)$?',
  choices:['$x^{2} - 2x - 15$','$x^{2} + 2x - 15$','$x^{2} - 2x + 15$','$x^{2} - 15$'], ans:0,
  verify:'(4+3)*(4-5)', verifyKey:'4**2 - 2*4 - 15',
  viz:{ kind:'grid', rows:['x','+ 3'], cols:['x','− 5'],
        cells:[['x²','−5x'],['3x','−15']],
        caption:'The middle cells give −5x + 3x = −2x; the corner gives −15' },
  why:'The two middle cells of the box are −5x and 3x, which combine to −2x. The corner is (3)(−5) = −15, giving $x^{2} - 2x - 15$.',
  trap:'Choosing $x^{2} + 2x - 15$ means you added 5x + 3x instead of −5x + 3x. The 5 is being subtracted.' },

{ id:'M-ADV-EQX-002', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'MC',
  concepts:['C-EXPONENTRULES'],
  trapAns:1,
  stem:'Which expression is equivalent to $\\frac{6x^{2} + 9x}{3x}$, where $x \\ne 0$?',
  choices:['$2x + 3$','$2x + 9$','$6x + 3$','$2x^{2} + 3$'], ans:0,
  verify:'(6*2**2 + 9*2)/(3*2)', verifyKey:'2*2 + 3',
  steps:[
    { math:'$\\frac{6x^{2} + 9x}{3x}$', note:'Start' },
    { math:'$\\frac{6x^{2}}{3x}$ + $\\frac{9x}{3x}$', note:'Every term on top is divided by 3x', hi:'$\\frac{9x}{3x}$' },
    { math:'2x + 3', note:'Cancel one x from each term', hi:'3' }
  ],
  why:'Both terms in the numerator are divided by 3x. That gives 2x from the first term and 3 from the second.',
  trap:'Choosing $2x + 9$ means you divided only the first term. The denominator applies to every term on top.' },

{ id:'M-ADV-EQX-003', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'SPR',
  concepts:['C-SQUARE'],
  trapAns:'5',
  stem:'The expression $x^{2} - 10x + c$ is the square of a binomial. What is the value of c?',
  ans:'25',
  verify:'(10/2)**2',
  viz:{ kind:'grid', rows:['x','− 5'], cols:['x','− 5'],
        cells:[['x²','−5x'],['−5x','25']],
        caption:'Two rectangles of −5x make −10x; the corner square is 25' },
  why:'A perfect square $(x - p)^{2}$ has middle term $-2px$, so $2p = 10$ and $p = 5$. The constant is then $p^{2} = 25$.',
  trap:'Answering 5 means you halved 10 and stopped. The corner of the square has side 5, so its area is 5², not 5.' },

{ id:'M-ADV-EQX-004', sec:'M', dom:'ADV', skill:'EQX', band:3, fmt:'MC',
  concepts:['C-FACTORPAIR'],
  trapAns:2,
  stem:'Which expression is equivalent to $\\frac{x^{2} - 9}{x^{2} - x - 6}$, where $x \\ne 3$ and $x \\ne -2$?',
  choices:['$\\frac{x + 3}{x + 2}$','$\\frac{x - 3}{x + 2}$','$\\frac{x + 3}{x - 2}$','$\\frac{3}{2}$'], ans:0,
  verify:'(1**2 - 9)/(1**2 - 1 - 6)', verifyKey:'(1 + 3)/(1 + 2)',
  steps:[
    { math:'$\\frac{x^{2} - 9}{x^{2} - x - 6}$', note:'Start' },
    { math:'$\\frac{(x - 3)(x + 3)}{(x - 3)(x + 2)}$', note:'Factor both. The top is a difference of squares', hi:'(x - 3)(x + 3)' },
    { math:'$\\frac{x + 3}{x + 2}$', note:'The shared factor (x − 3) cancels', hi:'$\\frac{x + 3}{x + 2}$' }
  ],
  why:'The numerator factors as $(x-3)(x+3)$ and the denominator as $(x-3)(x+2)$. Cancelling the shared factor leaves $\\frac{x+3}{x+2}$.',
  trap:'Choosing $\\frac{x + 3}{x - 2}$ means you factored the denominator as (x − 3)(x − 2), which expands to $x^{2} - 5x + 6$, not $x^{2} - x - 6$.' },

{ id:'M-ADV-EQX-005', sec:'M', dom:'ADV', skill:'EQX', band:3, fmt:'MC',
  concepts:['C-EXPONENTRULES'],
  trapAns:1,
  stem:'Which expression is equivalent to $\\frac{(2x^{3})^{2}}{4x^{-1}}$, where $x \\ne 0$?',
  choices:['$x^{7}$','$x^{5}$','$4x^{7}$','$x^{6}$'], ans:0,
  verify:'((2*2**3)**2)/(4*2**-1)', verifyKey:'2**7',
  steps:[
    { math:'$\\frac{(2x^{3})^{2}}{4x^{-1}}$', note:'Start' },
    { math:'$\\frac{4x^{6}}{4x^{-1}}$', note:'Square both the 2 and the exponent: 3 × 2 = 6', hi:'4x⁶' },
    { math:'$x^{6 - (-1)}$', note:'Dividing subtracts exponents — and the exponent below is negative', hi:'− (−1)' },
    { math:'$x^{7}$', note:'6 + 1 = 7', hi:'x⁷' }
  ],
  why:'The numerator becomes $4x^{6}$. Dividing subtracts exponents: $6 - (-1) = 7$, and the 4s cancel, leaving $x^{7}$.',
  trap:'Choosing $x^{5}$ means you computed 6 − 1 instead of 6 − (−1). Subtracting a negative adds.' },

{ id:'M-ADV-EQX-006', sec:'M', dom:'ADV', skill:'EQX', band:3, fmt:'SPR',
  concepts:['C-SQUARE','C-FACTORPAIR'],
  trapAns:'15',
  stem:'The expression $9x^{2} - 30x + 25$ can be written as $(ax - b)^{2}$, where a and b are positive constants. What is the value of $a + b$?',
  ans:'8',
  verify:'Math.sqrt(9) + Math.sqrt(25)',
  viz:{ kind:'grid', rows:['3x','− 5'], cols:['3x','− 5'],
        cells:[['9x²','−15x'],['−15x','25']],
        caption:'Two rectangles of −15x make −30x, confirming a = 3 and b = 5' },
  why:'Matching $(ax - b)^{2} = a^{2}x^{2} - 2abx + b^{2}$ gives $a^{2} = 9$ and $b^{2} = 25$, so a = 3 and b = 5. The middle term checks out: $-2(3)(5) = -30$. Then $a + b = 8$.',
  trap:'Answering 15 means you multiplied a and b instead of adding them.' },

{ id:'M-ADV-EQX-007', sec:'M', dom:'ADV', skill:'EQX', band:2, fmt:'MC',
  concepts:['C-FACTORPAIR','C-DISTRIB'],
  trapAns:1,
  stem:'Which expression is equivalent to $(3x - 4)(2x + 5)$?',
  choices:['$6x^{2} + 7x - 20$','$6x^{2} - 7x - 20$','$6x^{2} + 7x + 20$','$6x^{2} - 20$'], ans:0,
  verify:'(3*2 - 4)*(2*2 + 5)', verifyKey:'6*2**2 + 7*2 - 20',
  viz:{ kind:'grid', rows:['3x','− 4'], cols:['2x','+ 5'],
        cells:[['6x²','15x'],['−8x','−20']],
        caption:'15x − 8x = 7x, so the middle term is positive' },
  why:'The box gives $6x^{2}$, then 15x and −8x, then −20. The middle terms combine to +7x.',
  trap:'Choosing $6x^{2} - 7x - 20$ means you subtracted 15x − 8x in the wrong order, or lost the sign on the 15x.' },

/* ── NLE — nonlinear equations and systems ───────────────────────────── */

{ id:'M-ADV-NLE-001', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'MC',
  concepts:['C-FACTORPAIR'],
  trapAns:1,
  stem:'What is the sum of the solutions to $x^{2} - 7x + 12 = 0$?',
  choices:['7','12','−7','1'], ans:0, val:7,
  verify:'quad(1,-7,12)[0] + quad(1,-7,12)[1]',
  steps:[
    { math:'$x^{2} - 7x + 12 = 0$', note:'Start' },
    { math:'(x − 3)(x − 4) = 0', note:'Two numbers multiplying to 12 and adding to −7', hi:'(x − 3)(x − 4)' },
    { math:'x = 3 or x = 4', note:'A product is zero only if a factor is zero' },
    { math:'3 + 4 = 7', note:'The question asks for the sum', hi:'7' }
  ],
  why:'The equation factors as $(x-3)(x-4) = 0$, so the solutions are 3 and 4 and their sum is 7.',
  trap:'Choosing 12 means you reported the product of the solutions rather than the sum.' },

{ id:'M-ADV-NLE-002', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'SPR',
  concepts:['C-FACTORPAIR'],
  trapAns:'-2',
  stem:'What is the positive solution to $x^{2} - 6x - 16 = 0$?',
  ans:'8',
  verify:'quad(1,-6,-16)[1]',
  viz:{ kind:'xy', curves:[{ a:1, b:-6, c:-16 }], marks:[[8,0],[-2,0]], win:[-6,12,-30,20],
        caption:'The curve crosses the x-axis at −2 and 8; only 8 is positive' },
  why:'Two numbers multiplying to −16 and adding to −6 are −8 and 2, so the equation factors as $(x-8)(x+2) = 0$. The solutions are 8 and −2, and 8 is the positive one.',
  trap:'Answering −2 means you gave the other root. The question asks specifically for the positive solution.' },

{ id:'M-ADV-NLE-003', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-DISC'],
  trapAns:0,
  stem:'The equation $2x^{2} + bx + 8 = 0$ has exactly one real solution, and b is positive. What is the value of b?',
  choices:['4','8','16','32'], ans:1, val:8,
  verify:'Math.sqrt(4*2*8)',
  steps:[
    { math:'$b^{2} - 4ac = 0$', note:'Exactly one solution means the discriminant is zero' },
    { math:'$b^{2} - 4(2)(8) = 0$', note:'Substitute a = 2 and c = 8', hi:'4(2)(8)' },
    { math:'$b^{2} = 64$', note:'Move the product across' },
    { math:'b = 8', note:'b is positive, so take the positive root', hi:'8' }
  ],
  why:'Exactly one real solution means $b^{2} - 4ac = 0$. Here $b^{2} = 4(2)(8) = 64$, so b = 8 for the positive value.',
  trap:'Choosing 4 means you solved $b^{2} = 4ac$ as $b = \\sqrt{ac}$ and forgot the factor of 4 under the root.' },

{ id:'M-ADV-NLE-004', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'SPR',
  concepts:['C-EXTRANEOUS'],
  trapAns:'1',
  stem:'If $\\sqrt{2x + 7} = x - 4$, what is the value of x?',
  ans:'9',
  verify:'quad(1,-10,9)[1]',
  steps:[
    { math:'$\\sqrt{2x + 7}$ = x − 4', note:'Start' },
    { math:'2x + 7 = $x^{2}$ − 8x + 16', note:'Square both sides', hi:'$x^{2}$ − 8x + 16' },
    { math:'$x^{2}$ − 10x + 9 = 0', note:'Collect everything on one side' },
    { math:'x = 1 or x = 9', note:'Factors as (x − 1)(x − 9)' },
    { math:'x = 9', note:'Check both: x = 1 gives 3 = −3, which is false', hi:'9' }
  ],
  why:'Squaring gives $x^{2} - 10x + 9 = 0$, whose roots are 1 and 9. Checking in the original: at x = 1 the left side is 3 but the right side is −3, so 1 is extraneous. At x = 9 both sides equal 5.',
  trap:'Answering 1 means you skipped the check. A square root is never negative, so x − 4 must be at least zero — which already rules out x = 1.' },

{ id:'M-ADV-NLE-005', sec:'M', dom:'ADV', skill:'NLE', band:3, fmt:'MC',
  concepts:['C-DISC','C-SYSMEANING'],
  trapAns:1,
  stem:'The system $y = x^{2} - 4x + 5$ and $y = 2x - 4$ has exactly one solution. What is the x-coordinate of that solution?',
  choices:['1','2','3','5'], ans:2, val:3,
  verify:'quad(1,-6,9)[0]',
  viz:{ kind:'xy', curves:[{ a:1, b:-4, c:5 }], lines:[{ m:2, b:-4 }], marks:[[3,2]],
        win:[-2,8,-6,14],
        caption:'The line just touches the parabola at (3, 2) — one point, not two' },
  why:'Setting the two expressions equal gives $x^{2} - 6x + 9 = 0$, which is $(x-3)^{2} = 0$. The repeated root x = 3 is why there is exactly one intersection.',
  trap:'Choosing 2 means you stopped at $x^{2} - 6x + 9$ and misfactored it. Check by expanding: $(x-3)^{2}$ gives back $x^{2} - 6x + 9$.' },

{ id:'M-ADV-NLE-006', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'MC',
  concepts:['C-EXPRATE'],
  trapAns:1,
  stem:'A colony of 400 bacteria doubles every 6 hours. Which equation gives the number of bacteria, P, after t hours?',
  choices:['$P = 400(2)^{\\frac{t}{6}}$','$P = 400(2)^{6t}$','$P = 400(6)^{\\frac{t}{2}}$','$P = 400 + 2t$'], ans:0,
  verify:'400*2*2', verifyKey:'400*2**(12/6)',
  viz:{ kind:'grid', rows:['t = 0','t = 6','t = 12'], cols:['bacteria','doublings'],
        cells:[['400','0'],['800','1'],['1600','2']],
        caption:'After 12 hours there have been 2 doublings, so the exponent must be t ÷ 6' },
  why:'The exponent counts how many doublings have happened. After t hours that is $\\frac{t}{6}$, so $P = 400(2)^{\\frac{t}{6}}$. At t = 12 this gives 400(2²) = 1,600, matching two doublings.',
  trap:'Choosing $P = 400(2)^{6t}$ means the colony would double every 10 minutes. Check a value: at t = 6 it gives 400(2³⁶), which is absurd.' },

{ id:'M-ADV-NLE-007', sec:'M', dom:'ADV', skill:'NLE', band:2, fmt:'MC',
  concepts:['C-EXPONENTRULES'],
  trapAns:2,
  stem:'If $3^{2x} = 81$, what is the value of x?',
  choices:['1','2','4','8'], ans:1, val:2,
  verify:'(Math.log(81)/Math.log(3))/2',
  steps:[
    { math:'$3^{2x}$ = 81', note:'Start' },
    { math:'$3^{2x}$ = $3^{4}$', note:'81 is 3 × 3 × 3 × 3', hi:'$3^{4}$' },
    { math:'2x = 4', note:'Same base, so the exponents must match' },
    { math:'x = 2', note:'Divide by 2', hi:'2' }
  ],
  why:'Writing 81 as $3^{4}$ makes both sides powers of 3, so the exponents are equal: 2x = 4 and x = 2.',
  trap:'Choosing 4 means you solved $3^{x} = 81$ and ignored the 2 in the exponent.' },

/* ── NLF — nonlinear functions ───────────────────────────────────────── */

{ id:'M-ADV-NLF-001', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC',
  concepts:['C-VERTEXFORM'],
  trapAns:1,
  stem:'The function f is defined by $f(x) = (x - 3)^{2} - 7$. What is the minimum value of f?',
  choices:['−7','3','7','−3'], ans:0, val:-7,
  verify:'Math.min(...[0,1,2,3,4,5,6].map(x => (x-3)**2 - 7))',
  viz:{ kind:'xy', curves:[{ a:1, b:-6, c:2 }], marks:[[3,-7]], win:[-2,8,-10,10],
        caption:'$(x-3)^{2}$ is never negative, so the lowest point is where it equals zero' },
  why:'$(x-3)^{2}$ is zero at x = 3 and positive everywhere else, so the smallest f can be is $0 - 7 = -7$.',
  trap:'Choosing 3 means you reported where the minimum occurs rather than the minimum value itself.' },

{ id:'M-ADV-NLF-002', sec:'M', dom:'ADV', skill:'NLF', band:3, fmt:'MC',
  concepts:['C-DISC'],
  trapAns:0,
  stem:'In the xy-plane, the graph of $y = x^{2} + bx + 9$ is tangent to the x-axis. If b is negative, what is the value of b?',
  choices:['−9','−6','−3','−18'], ans:1, val:-6,
  verify:'-Math.sqrt(4*1*9)',
  viz:{ kind:'xy', curves:[{ a:1, b:-6, c:9 }], marks:[[3,0]], win:[-2,8,-4,16],
        caption:'Tangent means the curve touches the axis once, at the vertex' },
  why:'Tangent to the x-axis means exactly one root, so $b^{2} - 4(1)(9) = 0$ and $b^{2} = 36$. The negative value is b = −6.',
  trap:'Choosing −9 means you set b equal to −c. The discriminant condition gives $b^{2} = 4ac = 36$, not 81.' },

{ id:'M-ADV-NLF-003', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'SPR',
  concepts:['C-VERTEXFORM'],
  trapAns:'-2',
  stem:'For the function $g(x) = 2x^{2} - 8x + 5$, what is the x-coordinate of the vertex of its graph?',
  ans:'2',
  verify:'8/(2*2)',
  viz:{ kind:'xy', curves:[{ a:2, b:-8, c:5 }], marks:[[2,-3]], win:[-2,6,-8,12],
        caption:'The turning point sits at x = 2, halfway between the two roots' },
  why:'The vertex of $ax^{2} + bx + c$ is at $x = -\\frac{b}{2a}$. Here that is $-\\frac{-8}{2(2)} = 2$.',
  trap:'Answering −2 means you dropped the minus sign in $-\\frac{b}{2a}$. Since b is already negative, the result is positive.' },

{ id:'M-ADV-NLF-004', sec:'M', dom:'ADV', skill:'NLF', band:3, fmt:'MC', interp:true,
  concepts:['C-EXPRATE'],
  trapAns:0,
  stem:'The function $V(t) = 24{,}000(0.85)^{t}$ gives the value, in dollars, of a vehicle t years after purchase. Which of the following is the best interpretation of 0.85 in this context?',
  choices:[
    'The value of the vehicle decreases by 85% each year',
    'The value of the vehicle decreases by 15% each year',
    'The value of the vehicle increases by 85% each year',
    'The vehicle loses $0.85 of value each year'],
  ans:1,
  viz:{ kind:'grid', rows:['t = 0','t = 1','t = 2'], cols:['value','kept'],
        cells:[['$24,000','100%'],['$20,400','85%'],['$17,340','85%'],],
        caption:'Each year keeps 85% of the previous value, so 15% is lost' },
  why:'Each year the value is multiplied by 0.85, so 85% of the value is kept. What is lost is the other 15%.',
  trap:'Choosing the 85% decrease reads the base as the amount removed. It is the fraction that remains — the percent change is always the base minus 1.' },

{ id:'M-ADV-NLF-005', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'SPR',
  concepts:['C-FACTORPAIR','C-VERTEXFORM'],
  trapAns:'-2',
  stem:'The function f is defined by $f(x) = x^{2} - 4x - 12$. What is the positive x-intercept of the graph of f?',
  ans:'6',
  verify:'quad(1,-4,-12)[1]',
  viz:{ kind:'xy', curves:[{ a:1, b:-4, c:-12 }], marks:[[6,0],[-2,0]], win:[-6,10,-20,16],
        caption:'The graph crosses at −2 and 6; the question asks for the positive one' },
  why:'Setting f(x) = 0 and factoring gives $(x-6)(x+2) = 0$, so the intercepts are at x = 6 and x = −2. The positive one is 6.',
  trap:'Answering −2 means you gave the negative intercept. Both are correct roots; only one answers the question asked.' },

{ id:'M-ADV-NLF-006', sec:'M', dom:'ADV', skill:'NLF', band:2, fmt:'MC', interp:true,
  concepts:['C-VERTEXFORM'],
  trapAns:2,
  stem:'The graph of $y = f(x)$ is shifted down 3 units to produce the graph of $y = g(x)$. Which equation defines g?',
  choices:['$g(x) = f(x) - 3$','$g(x) = f(x) + 3$','$g(x) = f(x - 3)$','$g(x) = f(x + 3)$'], ans:0,
  viz:{ kind:'xy', curves:[{ a:1, b:0, c:0 },{ a:1, b:0, c:-3 }], win:[-5,5,-6,12],
        caption:'Subtracting 3 from the output lowers every point by 3' },
  why:'Shifting down changes the output, so 3 is subtracted after f does its work: $g(x) = f(x) - 3$.',
  trap:'Choosing $f(x - 3)$ shifts the graph 3 units right, not down. Changes inside the parentheses move the graph horizontally.' },

{ id:'M-ADV-NLF-007', sec:'M', dom:'ADV', skill:'NLF', band:3, fmt:'MC',
  concepts:['C-VERTEXFORM','C-SQUARE'],
  trapAns:0,
  stem:'In the xy-plane, the graph of $y = 2x^{2} - 12x + 22$ has its vertex at $(h, k)$. What is the value of k?',
  choices:['3','4','22','−4'], ans:1, val:4,
  verify:'2*3**2 - 12*3 + 22',
  steps:[
    { math:'h = $-\\frac{-12}{2(2)}$ = 3', note:'The vertex x-coordinate is −b ÷ 2a', hi:'3' },
    { math:'k = 2(3)² − 12(3) + 22', note:'Substitute x = 3 back into the equation' },
    { math:'k = 18 − 36 + 22', note:'Evaluate each term' },
    { math:'k = 4', note:'The vertex is (3, 4)', hi:'4' }
  ],
  why:'The vertex is at $x = -\\frac{b}{2a} = 3$. Substituting gives $y = 18 - 36 + 22 = 4$, so k = 4.',
  trap:'Choosing 3 means you reported h instead of k. The question asks for the y-coordinate of the vertex.' }

);
