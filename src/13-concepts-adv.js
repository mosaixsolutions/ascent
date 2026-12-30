/* ==========================================================================
   CONCEPTS — Advanced Math (≈35% of the Math section)
   Skills: EQX equivalent expressions · NLE nonlinear equations and systems
           · NLF nonlinear functions
   ========================================================================== */

CONCEPTS.push(

{ id:'C-FACTORPAIR', skills:['ADV.EQX','ADV.NLE'], name:'Factoring is multiplication run backwards',
  idea:'To factor $x^2 + bx + c$, find the pair of numbers that multiply to c and add to b.',
  deep:'Multiplying $(x + p)(x + q)$ fills a two-by-two box: $x^2$, then $qx$ and $px$, then $pq$. The two middle cells are the only ones with a single x, so they combine into $(p + q)x$, and the corner is $pq$. That is the entire reason the rule works — the constant term is the product because it is the corner of the box, and the middle coefficient is the sum because it is two cells added together. Factoring just reads the box in reverse: you know the corner and the middle, so you are hunting the two numbers that produced them.',
  misread:'Hunting numbers that add to c and multiply to b. Getting the roles backwards produces a factorization that expands into a different trinomial, which is why checking by re-expanding catches it instantly.',
  viz:{ kind:'grid', rows:['x','+ p'], cols:['x','+ q'],
        cells:[['x²','qx'],['px','pq']],
        caption:'The two middle cells add to give the x-term; the corner gives the constant' } },

{ id:'C-SQUARE', skills:['ADV.EQX','ADV.NLF'], name:'A perfect square trinomial is a square drawn out',
  idea:'$x^2 + bx + c$ is a perfect square exactly when $c = (\\frac{b}{2})^2$.',
  deep:'Picture a square of side $x + \\frac{b}{2}$. Its area is $x^2$, plus two rectangles of area $\\frac{b}{2}x$ each — which together are the $bx$ term — plus a small corner square of area $(\\frac{b}{2})^2$. So the constant that completes the square is forced: it is whatever fills that corner. Halving b and squaring it is not an arbitrary recipe, it is measuring the missing corner. This is also why completing the square works: you add the corner that is missing, and subtract it again to keep the value unchanged.',
  misread:'Halving b and stopping, or squaring b without halving. The corner has side $\\frac{b}{2}$, so it takes both operations in that order.',
  viz:{ kind:'grid', rows:['x','+ b/2'], cols:['x','+ b/2'],
        cells:[['x²','(b/2)x'],['(b/2)x','(b/2)²']],
        caption:'Two matching rectangles make bx; the corner is what completes the square' } },

{ id:'C-DISC', skills:['ADV.NLE','ADV.NLF'], name:'The discriminant counts the crossings',
  idea:'For $ax^2 + bx + c = 0$, $b^2 - 4ac$ is positive for two real solutions, zero for exactly one, and negative for none.',
  deep:'The quadratic formula takes $\\pm\\sqrt{b^2 - 4ac}$ and adds it to and subtracts it from the same centre point, $-\\frac{b}{2a}$. So the two roots are always the vertex\'s x-coordinate plus and minus the same distance. When that square root is a positive number the parabola crosses the x-axis twice, once on each side of the vertex. When it is zero both roots collapse onto the vertex itself, so the parabola touches the axis exactly once — it is tangent. When the inside is negative there is no real square root and the parabola misses the axis entirely. "Exactly one solution" and "tangent to the x-axis" are therefore the same statement.',
  misread:'Treating "exactly one solution" as a special trick to memorise. It is just the discriminant being zero, which is the most common way these questions are phrased.',
  viz:{ kind:'xy', curves:[{ a:1, b:-6, c:9 }], marks:[[3,0]],
        caption:'A zero discriminant puts the single root at the vertex — the curve touches, never crosses' } },

{ id:'C-EXTRANEOUS', skills:['ADV.NLE'], name:'Squaring can invent solutions that were never there',
  idea:'After squaring both sides of an equation, every candidate solution must be checked in the original.',
  deep:'Squaring destroys sign information: $3$ and $-3$ both square to $9$, so an equation that was false because one side was negative can become true after squaring. When you solve $\\sqrt{2x + 7} = x - 4$ by squaring, you are really solving the pair of equations $\\sqrt{2x+7} = \\pm(x-4)$ at once, and the algebra hands back the roots of both. Only the ones where the original right-hand side is actually non-negative are genuine. This is not an unlucky edge case — it is a guaranteed consequence of the method, which is why the check is part of the procedure rather than an optional last step.',
  misread:'Treating the check as busywork. On a radical equation the extraneous root is almost always offered as an answer choice, precisely because skipping the check is the expected error.',
  viz:{ kind:'numberline', pairs:[[-3,3]],
        caption:'Both −3 and 3 square to 9 — squaring forgets which one you started with' } },

{ id:'C-VERTEXFORM', skills:['ADV.NLF'], name:'Each form of a quadratic advertises a different fact',
  idea:'Vertex form $a(x-h)^2 + k$ shows the turning point; factored form shows the x-intercepts; standard form shows the y-intercept.',
  deep:'A quadratic is one curve, and the three forms are three ways of writing the same rule. Vertex form is built around $(x-h)^2$, which is zero only at $x = h$ and positive everywhere else — so the whole expression is at its smallest (or largest, if a is negative) exactly at $x = h$, giving the value k. That is why h and k can be read straight off. Factored form $a(x-p)(x-q)$ is zero exactly when one factor is zero, so p and q are the x-intercepts. Standard form $ax^2+bx+c$ evaluated at $x=0$ leaves c, the y-intercept. Choosing a form is choosing which fact you want handed to you for free.',
  misread:'Reading the vertex of $a(x-h)^2+k$ as $(-h, k)$. The form has a minus sign built into it, so $(x-3)^2$ has its vertex at $x = +3$.',
  viz:{ kind:'xy', curves:[{ a:1, b:-6, c:2 }], marks:[[3,-7]],
        caption:'$(x-3)^2 - 7$ turns at (3, −7) — the h in the form is the x of the vertex' } },

{ id:'C-EXPRATE', skills:['ADV.NLF'], name:'In exponential growth the base is the multiplier per period',
  idea:'In $y = a\\cdot b^t$, a is the starting amount and b is what the amount is multiplied by each period.',
  deep:'Every time t goes up by one, the expression gains one more factor of b — so the quantity is not increasing by a fixed amount, it is being multiplied by a fixed amount. That single difference separates exponential from linear. It also converts the base into a percent directly: $b = 1.07$ multiplies by 1.07, which is a 7% increase, and $b = 0.85$ multiplies by 0.85, which is a 15% decrease because 15% of the value is what got removed. So the percent change is always $b - 1$, and a base below 1 always means decay. When the doubling or halving time is given instead, the exponent carries it: doubling every 6 years is $2^{t/6}$, because t has to reach 6 before the exponent reaches 1.',
  misread:'Reading the 0.85 in $24000(0.85)^t$ as an 85% decrease. It is a decrease *to* 85%, which is a decrease *of* 15%.',
  viz:{ kind:'grid', rows:['t = 0','t = 6','t = 12'], cols:['population','multiplied by'],
        cells:[['400','×1'],['800','×2'],['1600','×4']],
        caption:'Doubling every 6 years: each period multiplies, it does not add' } },

{ id:'C-EXPONENTRULES', skills:['ADV.EQX'], name:'Exponent rules are just counting factors',
  idea:'$x^m \\cdot x^n = x^{m+n}$, $\\frac{x^m}{x^n} = x^{m-n}$, and $(x^m)^n = x^{mn}$.',
  deep:'An exponent is a tally of how many copies of the base are being multiplied. Multiplying $x^3$ by $x^4$ puts three copies next to four copies, so there are seven — the exponents add because you are counting a combined pile. Dividing cancels copies one for one, so the exponents subtract. Raising a power to a power makes n groups of m copies each, which is mn copies, so they multiply. Every rule is the same act of counting, which is why a negative exponent means the copies are on the bottom: $x^{-1}$ is one copy in the denominator. Reconstructing the count beats memorising three separate rules that are easy to swap under pressure.',
  misread:'Adding exponents when raising a power to a power, or multiplying them when multiplying like bases. The two rules get swapped constantly; counting copies tells you which is which every time.',
  viz:{ kind:'grid', rows:['x³','x⁴'], cols:['copies','tally'],
        cells:[['x·x·x','3'],['x·x·x·x','4']],
        caption:'Multiplying puts the piles together: 3 + 4 = 7 copies, so $x^7$' } }

);
