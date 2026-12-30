/* ==========================================================================
   CONCEPTS — the fundamental idea underneath a family of questions.

   A concept is not a solution and not a procedure. `idea` states the rule,
   `deep` explains WHY the rule is true, and `misread` names the wrong mental
   model students actually carry. A student who reads `deep` should be able to
   reconstruct the rule from scratch after forgetting it.

   Items reference concepts by id. Missing a question surfaces its concept, not
   just its worked solution.
   ========================================================================== */

CONCEPTS.push(

{ id:'C-BALANCE', skills:['ALG.LE1'], name:'An equation is a claim that two names refer to the same number',
  idea:'You may do anything to an equation as long as you do it to both sides.',
  deep:'"3x − 12 = 5x + 2" does not mean two things are being compared. It means the expression on the left and the expression on the right are two different names for one single number. That is why applying the same operation to both sides is legal: you are renaming the same number twice, in the same way. Solving is not moving symbols around — it is renaming that number over and over until one of its names is just "x".',
  misread:'Thinking of solving as a set of moves ("move the 5x over and flip its sign"). That shortcut works, but a student who only has the shortcut cannot tell when it breaks, and cannot check their own work.',
  viz:{ kind:'balance', left:'3x − 12', right:'5x + 2' } },

{ id:'C-SIGNFLIP', skills:['ALG.LIQ'], name:'Multiplying by a negative reverses order',
  idea:'When you multiply or divide both sides of an inequality by a negative number, the inequality sign flips.',
  deep:'Multiplying by −1 reflects the entire number line across zero. Reflection reverses left-and-right. 2 sits to the left of 5, so 2 < 5. After reflecting, −2 sits to the RIGHT of −5, so −2 > −5. Nothing about the numbers changed — the order changed because the line got flipped. This is why the rule exists, and why it applies to any negative multiplier, not just −1.',
  misread:'Treating the flip as an arbitrary rule to memorize. Students who memorize it forget it under time pressure; students who picture the reflection do not.',
  viz:{ kind:'numberline', pairs:[[2,5],[-2,-5]], caption:'Reflecting across 0 swaps which number is on the left' } },

{ id:'C-STRICTNESS', skills:['ALG.LIQ'], name:'The boundary either belongs to the solution set or it does not',
  idea:'< and > exclude the boundary value. ≤ and ≥ include it.',
  deep:'An inequality describes a region of the number line. The boundary is the single point where the two sides are equal. A strict inequality says "everything up to here, but not here"; an inclusive one says "everything up to here, and here too." When a question asks for the greatest or least integer that satisfies an inequality, the entire question is about which side of that one point you land on.',
  misread:'Solving the inequality correctly and then reporting the boundary itself as the answer to a "greatest value" question, even when the inequality was strict.',
  viz:{ kind:'numberline', point:5, open:true, dir:'left', caption:'x < 5 — open circle, 5 is not included' } },

{ id:'C-DISTRIB', skills:['ALG.LE1','ADV.EQX'], name:'Distribution is area',
  idea:'a(b + c) = ab + ac.',
  deep:'Draw a rectangle a units tall and (b + c) units wide. Its area is a(b + c). Now cut it with a vertical line so the width splits into b and c. You have two rectangles, of area ab and ac, and cutting a rectangle does not change how much area is there. That is the whole proof. It also explains the sign rule: distributing −4 over (x − 2) gives −4x + 8, because −4 × −2 = +8 — the second piece is a negative times a negative.',
  misread:'Distributing the sign to the first term only: −4(x − 2) becoming −4x − 8. This single error is one of the most common on the entire Math section.',
  viz:{ kind:'areamodel', height:'a', widths:['b','c'] } },

{ id:'C-SLOPE', skills:['ALG.LFN','ALG.LE2'], name:'Slope is the constant rate of change',
  idea:'Slope is the amount y changes for each 1-unit increase in x.',
  deep:'What makes a relationship linear is not that its graph looks straight — it is that equal steps in x always produce equal steps in y, everywhere on the line. That constancy is exactly what slope measures. Once you know the rate is constant, you can travel from any known point to any other point on the line by multiplying: move Δx units across, and y changes by slope × Δx. Point-slope, slope-intercept, and "rise over run" are all this one idea wearing different clothes.',
  misread:'Believing you need the y-intercept to work with a line. If you have any point and the slope, you can reach every other point, including the intercept.',
  viz:{ kind:'xy', line:{ m:3, b:-7 }, marks:[[2,-1],[6,11]], caption:'Equal steps across produce equal steps up' } },

{ id:'C-INTERCEPT', skills:['ALG.LE2'], name:'An intercept is where the other variable is zero',
  idea:'For the x-intercept set y = 0. For the y-intercept set x = 0.',
  deep:'The x-axis is not a decoration on the graph — it is precisely the set of all points whose y-coordinate is zero. So asking "where does this line cross the x-axis?" is asking "which point on this line has y = 0?" You do not need a special procedure; you substitute 0 for y and solve the equation you already know how to solve. The same logic gives the y-intercept.',
  misread:'Swapping them — setting x = 0 to find the x-intercept because the names sound like they should match.',
  viz:{ kind:'xy', line:{ m:2.5, b:-15 }, marks:[[6,0],[0,-15]], caption:'x-intercept has y = 0; y-intercept has x = 0' } },

{ id:'C-SYSMEANING', skills:['ALG.SYS'], name:'A solution to a system is a point on both lines at once',
  idea:'Solving a system means finding the coordinates where the two graphs meet.',
  deep:'Each equation describes a set of points. A pair (x, y) solves the system only if it belongs to both sets — which is the intersection point of the two graphs. Substitution and elimination are not two different topics; they are two routes to that same point. Substitution says "use one line to describe x in terms of y, then ask the other line about it." Elimination says "add multiples of the equations so one variable cancels." Graphing on Desmos gets there a third way, and on the digital SAT that third way is available on every question.',
  misread:'Treating substitution and elimination as unrelated procedures to be chosen at random, rather than as two ways of asking the same geometric question.',
  viz:{ kind:'xy', lines:[{ m:-2/3, b:4 },{ m:1, b:-1 }], marks:[[3,2]], caption:'The solution is the crossing point' } },

{ id:'C-SAMELINE', skills:['ALG.SYS'], name:'Infinitely many solutions means one line described twice',
  idea:'If two equations have infinitely many common solutions, they are the same line.',
  deep:'Two distinct straight lines can cross at most once — so if there is more than one shared point, there are not two lines. There is one line with two different names. That is why these questions always reduce to forcing the two equations to become identical after simplification: match the coefficients, then match the constants. The question "for what k are there infinitely many solutions?" is really "what value of k makes these two descriptions describe the same thing?"',
  misread:'Trying to solve for x and y. There is no single (x, y) to find — the unknown is the parameter that makes the equations coincide.',
  viz:{ kind:'xy', lines:[{ m:4, b:-6 }], marks:[], caption:'Both equations draw this one line' } },

{ id:'C-PARALLEL', skills:['ALG.SYS','ALG.LE2'], name:'No solution means parallel',
  idea:'Same slope, different intercept — the lines never meet.',
  deep:'If two lines have the same slope they run in the same direction forever, so either they are the same line or they never touch. Which one you have is decided by the constants: if the constants are in the same ratio as the coefficients, the equations are multiples of each other and you have one line; if not, you have two parallel lines and no solution. So a "no solution" question has two steps, and most students only do the first: make the coefficients proportional, THEN confirm the constants are not.',
  misread:'Stopping after matching the slopes. Without checking the constants you cannot tell "no solution" from "infinitely many solutions" — they are opposite answers reached by nearly the same work.',
  viz:{ kind:'xy', lines:[{ m:-4/3, b:5 },{ m:-4/3, b:3 }], caption:'Same direction, different position — never meet' } },

{ id:'C-PERP', skills:['ALG.LE2'], name:'Perpendicular slopes are negative reciprocals',
  idea:'If a line has slope m, a perpendicular line has slope −1/m.',
  deep:'Slope is a direction: "go a units right, b units up," giving slope b/a. Turning that direction a quarter turn counterclockwise sends the step (a, b) to (−b, a) — the same lengths, rotated. The new slope is a/(−b) = −a/b, which is the negative reciprocal of b/a. So the rule is not two arbitrary operations glued together; the reciprocal comes from the swap and the negative comes from the quarter turn.',
  misread:'Doing one half of it — using the reciprocal without the sign change, or the negative without the flip. Both produce a line that is not perpendicular.',
  viz:{ kind:'xy', lines:[{ m:2/5, b:-4 },{ m:-5/2, b:9 }], caption:'A quarter turn: (5, 2) becomes (−2, 5)' } },

{ id:'C-FUNCNOTATION', skills:['ALG.LFN','ADV.NLF'], name:'f(5) is an instruction, not a multiplication',
  idea:'f(5) means "the output of f when the input is 5." Substitute 5 wherever x appears.',
  deep:'The parentheses in f(x) are not grouping symbols and f is not a quantity being multiplied by x. The whole symbol f(x) is a name for the output that the rule f produces from the input x. So f(5) is answered by doing what the rule says to the number 5 — nothing more. This also explains the difference between the two questions students confuse: "what is f(5)?" gives you the input and asks for the output, while "for what x does f(x) = 5?" gives you the output and asks for the input. They run the machine in opposite directions.',
  misread:'Reading f(5) as f × 5, or solving f(x) = 5 when the question asked for f(5). The second is the more expensive error because it produces a number that appears in the answer choices.',
  viz:{ kind:'machine', rule:'2x − 7', input:5, output:3 } },

{ id:'C-INTERPRET', skills:['ALG.LFN'], name:'In a linear model, the constant is the starting value and the coefficient is the rate',
  idea:'In y = a + bx, a is the value when x = 0 and b is the change per unit of x.',
  deep:'Every interpretation question about a linear model is answered by asking what happens at x = 0 and what happens when x increases by exactly 1. Set x = 0 and the whole bx term vanishes, leaving a — so a is whatever exists before the process starts: the flat fee, the initial population, the deposit already in the account. Increase x by 1 and y increases by exactly b — so b is the per-unit rate: dollars per hour, growth per year. Two substitutions answer every question of this type.',
  misread:'Matching by units instead of by role — seeing "dollars" in both the constant and the rate and guessing. Both are in dollars; only one survives setting x = 0.',
  viz:{ kind:'xy', line:{ m:95, b:45 }, marks:[[0,45]], caption:'The constant is the value at x = 0' } }

);
