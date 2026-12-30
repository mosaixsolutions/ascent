/* ==========================================================================
   MATH — FOUNDATION BAND
   Single-step items across all four Math domains.

   The bank was deliberately skewed toward the hard band, which is right for a
   1600 target but leaves the mock's easier module 2 with nothing to draw on.
   Adaptive routing needs both rails, so this batch supplies the lower one.
   ========================================================================== */

ITEMS.push(

/* ── Algebra ─────────────────────────────────────────────────────────── */

{ id:'M-ALG-LE1-005', sec:'M', dom:'ALG', skill:'LE1', band:1, fmt:'SPR',
  concepts:['C-BALANCE'],
  trapAns:'11',
  stem:'If $2x + 5 = 17$, what is the value of x?',
  ans:'6',
  verify:'lin2(2,5,0,17)',
  steps:[
    { math:'2x + 5 = 17', note:'Start' },
    { math:'2x = 12', note:'Subtract 5 from both sides', hi:'12' },
    { math:'x = 6', note:'Divide both sides by 2', hi:'6' }
  ],
  why:'Subtracting 5 leaves $2x = 12$, and dividing by 2 gives $x = 6$.',
  trap:'Answering 11 subtracts 5 but never divides by the coefficient.' },

{ id:'M-ALG-LFN-004', sec:'M', dom:'ALG', skill:'LFN', band:1, fmt:'MC',
  concepts:['C-FUNCNOTATION'],
  trapAns:1,
  stem:'The function f is defined by $f(x) = 3x + 1$. What is the value of $f(4)$?',
  choices:['13','12','7','4'], ans:0, val:13,
  verify:'3*4+1',
  viz:{ kind:'machine', rule:'3x + 1', input:4, output:13,
        caption:'Put 4 in, apply the rule, read the output' },
  why:'Substituting 4 for x gives $3(4) + 1 = 12 + 1 = 13$.',
  trap:'Choosing 12 stops after multiplying and never adds the 1.' },

{ id:'M-ALG-LE2-004', sec:'M', dom:'ALG', skill:'LE2', band:1, fmt:'MC',
  concepts:['C-INTERCEPT','C-SLOPE'],
  trapAns:1,
  stem:'In the xy-plane, what is the y-coordinate of the y-intercept of the line $y = 4x - 3$?',
  choices:['−3','4','3','0.75'], ans:0, val:-3,
  verify:'4*0-3',
  viz:{ kind:'xy', line:{ m:4, b:-3 }, marks:[[0,-3]],
        caption:'The y-intercept is the point where x = 0' },
  why:'At the y-intercept x is 0, so $y = 4(0) - 3 = -3$.',
  trap:'Choosing 4 reports the slope. In $y = mx + b$ the intercept is b, the constant.' },

{ id:'M-ALG-LE1-006', sec:'M', dom:'ALG', skill:'LE1', band:1, fmt:'MC',
  concepts:['C-BALANCE'],
  trapAns:1,
  stem:'If $x - 7 = 2x + 1$, what is the value of x?',
  choices:['−8','8','−6','6'], ans:0, val:-8,
  verify:'lin2(1,-7,2,1)',
  steps:[
    { math:'x − 7 = 2x + 1', note:'Start' },
    { math:'−7 = x + 1', note:'Subtract x from both sides', hi:'x + 1' },
    { math:'−8 = x', note:'Subtract 1 from both sides', hi:'−8' }
  ],
  why:'Subtracting x from both sides gives $-7 = x + 1$, so $x = -8$.',
  trap:'Choosing 8 drops the negative. Check by substituting: $8 - 7 = 1$ but $2(8) + 1 = 17$.' },

/* ── Advanced Math ───────────────────────────────────────────────────── */

{ id:'M-ADV-EQX-008', sec:'M', dom:'ADV', skill:'EQX', band:1, fmt:'MC',
  concepts:['C-FACTORPAIR','C-DISTRIB'],
  trapAns:1,
  stem:'Which expression is equivalent to $(x + 2)(x + 5)$?',
  choices:['$x^{2} + 7x + 10$','$x^{2} + 10x + 7$','$x^{2} + 7x + 7$','$x^{2} + 10$'], ans:0,
  verify:'(3+2)*(3+5)', verifyKey:'3**2 + 7*3 + 10',
  viz:{ kind:'grid', rows:['x','+ 2'], cols:['x','+ 5'],
        cells:[['x²','5x'],['2x','10']],
        caption:'The middle cells add to 7x; the corner gives 10' },
  why:'The box gives $x^2$, then 5x and 2x, then 10. The middle terms combine to 7x.',
  trap:'Choosing $x^{2} + 10x + 7$ swaps the roles: 10 is the product of 2 and 5, and 7 is their sum.' },

{ id:'M-ADV-NLE-008', sec:'M', dom:'ADV', skill:'NLE', band:1, fmt:'SPR',
  concepts:['C-FACTORPAIR'],
  trapAns:'18',
  stem:'If $x^{2} = 36$ and x is positive, what is the value of x?',
  ans:'6',
  verify:'Math.sqrt(36)',
  viz:{ kind:'numberline', pairs:[[-6,6]],
        caption:'Both −6 and 6 square to 36; the question asks for the positive one' },
  why:'The numbers whose square is 36 are 6 and −6. The question specifies the positive value, so $x = 6$.',
  trap:'Answering 18 halves 36 instead of taking its square root.' },

{ id:'M-ADV-NLF-008', sec:'M', dom:'ADV', skill:'NLF', band:1, fmt:'MC',
  concepts:['C-FUNCNOTATION'],
  trapAns:1,
  stem:'The function f is defined by $f(x) = x^{2} - 4$. What is the value of $f(3)$?',
  choices:['5','2','13','−1'], ans:0, val:5,
  verify:'3**2-4',
  viz:{ kind:'machine', rule:'x² − 4', input:3, output:5,
        caption:'Square the input first, then subtract' },
  why:'Substituting 3 gives $3^2 - 4 = 9 - 4 = 5$.',
  trap:'Choosing 2 subtracts before squaring, computing $(3 - 4)$ and then losing the square entirely.' },

{ id:'M-ADV-EQX-009', sec:'M', dom:'ADV', skill:'EQX', band:1, fmt:'MC',
  concepts:['C-EXPONENTRULES'],
  trapAns:1,
  stem:'Which expression is equivalent to $x^{2} \\cdot x^{3}$?',
  choices:['$x^{5}$','$x^{6}$','$x^{1}$','$2x^{5}$'], ans:0,
  verify:'2**2 * 2**3', verifyKey:'2**5',
  viz:{ kind:'grid', rows:['x²','x³','together'], cols:['copies of x','count'],
        cells:[['x·x','2'],['x·x·x','3'],['x·x·x·x·x','5']],
        caption:'Multiplying puts the piles together: 2 + 3 = 5' },
  why:'An exponent counts copies of the base. Two copies beside three copies make five, so the product is $x^5$.',
  trap:'Choosing $x^{6}$ multiplies the exponents. That rule applies to a power raised to a power, not to a product.' },

/* ── Problem-Solving and Data Analysis ───────────────────────────────── */

{ id:'M-PSD-PCT-004', sec:'M', dom:'PSD', skill:'PCT', band:1, fmt:'MC',
  concepts:['C-PARTWHOLE'],
  trapAns:1,
  stem:'What is 25 percent of 80?',
  choices:['20','60','32','25'], ans:0, val:20,
  verify:'80*0.25',
  viz:{ kind:'bars', totalLabel:'80',
        parts:[{ label:'25%', value:20 },{ label:'the rest', value:60 }],
        caption:'One quarter of 80' },
  why:'25 percent is one quarter, and one quarter of 80 is 20.',
  trap:'Choosing 60 gives the remaining 75 percent rather than the 25 percent asked for.' },

{ id:'M-PSD-ODV-004', sec:'M', dom:'PSD', skill:'ODV', band:1, fmt:'SPR',
  concepts:['C-CENTERSPREAD'],
  trapAns:'24',
  stem:'What is the mean of the values 4, 8, and 12?',
  ans:'8',
  verify:'mean([4,8,12])',
  steps:[
    { math:'4 + 8 + 12 = 24', note:'Add every value' },
    { math:'24 ÷ 3 = 8', note:'Divide by how many there are', hi:'8' }
  ],
  why:'The values total 24, and dividing by the three values gives a mean of 8.',
  trap:'Answering 24 reports the total without dividing by the count.' },

{ id:'M-PSD-PRB-004', sec:'M', dom:'PSD', skill:'PRB', band:1, fmt:'MC',
  concepts:['C-PARTWHOLE'],
  trapAns:1,
  stem:'A bag contains 3 red marbles and 7 blue marbles. If one marble is selected at random, what is the probability that it is red?',
  choices:['0.3','0.7','3','0.43'], ans:0, val:0.3,
  verify:'3/(3+7)',
  viz:{ kind:'bars', totalLabel:'10 marbles',
        parts:[{ label:'red', value:3 },{ label:'blue', value:7 }],
        caption:'3 of the 10 marbles are red' },
  why:'There are 10 marbles in all and 3 are red, so the probability is $\\frac{3}{10} = 0.3$.',
  trap:'Choosing 0.7 gives the probability of blue, the complement of what was asked.' },

/* ── Geometry and Trigonometry ───────────────────────────────────────── */

{ id:'M-GEO-CIR-006', sec:'M', dom:'GEO', skill:'CIR', band:1, fmt:'MC',
  concepts:['C-CIRCLEPARTS'],
  trapAns:1,
  stem:'A circle has a radius of 5 units. What is the diameter of the circle, in units?',
  choices:['10','2.5','25','5'], ans:0, val:10,
  verify:'2*5',
  viz:{ kind:'circle', r:5, rLabel:'5',
        caption:'The diameter runs all the way across, so it is twice the radius' },
  why:'The diameter is twice the radius: $2 \\times 5 = 10$ units.',
  trap:'Choosing 2.5 halves the radius. The diameter is larger than the radius, not smaller.' },

{ id:'M-GEO-ARV-006', sec:'M', dom:'GEO', skill:'ARV', band:1, fmt:'SPR',
  concepts:['C-PRISMVOLUME'],
  trapAns:'54',
  stem:'A rectangle has a length of 9 units and a width of 6 units. What is the perimeter of the rectangle, in units?',
  ans:'30',
  verify:'2*(9+6)',
  viz:{ kind:'grid', rows:['9 units'], cols:['6 units'], cells:[['perimeter 30']],
        caption:'Perimeter adds all four sides: 9 + 6 + 9 + 6' },
  why:'Perimeter is the distance around: $2(9 + 6) = 30$ units.',
  trap:'Answering 54 computes the area instead. Perimeter adds the sides; area multiplies them.' },

{ id:'M-GEO-RTT-006', sec:'M', dom:'GEO', skill:'RTT', band:1, fmt:'MC',
  concepts:['C-PYTHAG'],
  trapAns:1,
  stem:'A right triangle has legs of length 3 and 4. What is the length of the hypotenuse?',
  choices:['5','7','12','25'], ans:0, val:5,
  verify:'hyp(3,4)',
  viz:{ kind:'triangle', legs:[4,3], labels:{ a:'4', b:'3', c:'5' },
        caption:'$3^2 + 4^2 = 25$, and the hypotenuse is $\\sqrt{25}$' },
  why:'By the Pythagorean theorem, $c^2 = 9 + 16 = 25$, so $c = 5$.',
  trap:'Choosing 7 adds the legs. The theorem adds their squares and then takes a square root.' }

);
