/* ==========================================================================
   CONCEPTS — Geometry and Trigonometry (≈15% of the Math section)
   Skills: ARV area and volume · LAT lines, angles, and triangles
           · RTT right triangles and trigonometry · CIR circles
   ========================================================================== */

CONCEPTS.push(

{ id:'C-PYTHAG', skills:['GEO.RTT'], name:'The Pythagorean theorem is a statement about areas',
  idea:'In a right triangle, $a^2 + b^2 = c^2$, where c is the side opposite the right angle.',
  deep:'The squares in the formula are literal squares. Build a square on each of the three sides of a right triangle, and the two smaller ones together hold exactly as much area as the big one. That is why the relationship involves squaring rather than adding the sides directly, and it is why the equation only works when the angle between the two legs is exactly ninety degrees — tilt that angle and the areas stop matching. The practical consequence is that c must always be the hypotenuse, the side facing the right angle, never whichever side happens to be labeled c in a diagram.',
  misread:'Adding the legs instead of adding their squares, or solving for a leg with $a^2 + b^2$ when the hypotenuse was the number given. When you know the hypotenuse, you subtract.',
  viz:{ kind:'triangle', legs:[9,12], labels:{ a:'9', b:'12', c:'15' },
        caption:'$9^2 + 12^2 = 81 + 144 = 225 = 15^2$' } },

{ id:'C-SPECIALTRI', skills:['GEO.RTT'], name:'The special triangles come from cutting a square and a triangle',
  idea:'45-45-90 sides are $x : x : x\\sqrt{2}$. 30-60-90 sides are $x : x\\sqrt{3} : 2x$.',
  deep:'Cut a square along its diagonal and you get a 45-45-90 triangle: two equal legs, and a hypotenuse the Pythagorean theorem puts at $x\\sqrt{2}$. Cut an equilateral triangle down the middle and you get a 30-60-90: the hypotenuse is still a full side, length $2x$, the short leg is the halved base, length x, and the remaining leg works out to $x\\sqrt{3}$. Both ratios are derivable in about fifteen seconds, which matters because the reference sheet provides them but panic makes them easy to misread. The one fact worth holding is which side is which: the short leg always faces the smallest angle.',
  misread:'Assigning $x\\sqrt{3}$ to the hypotenuse. In a 30-60-90 the hypotenuse is $2x$; the $\\sqrt{3}$ side is the longer leg, facing the sixty-degree angle.',
  viz:{ kind:'triangle', legs:[7,7], labels:{ a:'x', b:'x', c:'x√2', angle:'45°' },
        caption:'Half a square: the two legs match, so the hypotenuse is $x\\sqrt{2}$' } },

{ id:'C-SOHCAHTOA', skills:['GEO.RTT'], name:'A trig ratio belongs to the angle, not to the triangle',
  idea:'sin = opposite ÷ hypotenuse, cos = adjacent ÷ hypotenuse, tan = opposite ÷ adjacent.',
  deep:'Every right triangle containing a thirty-degree angle is a scaled copy of every other one, so the ratio of any two sides is fixed by the angle alone. That is what a trig function is: a lookup from an angle to a ratio that does not care how big the triangle is. Two consequences follow. First, "opposite" and "adjacent" are defined relative to the angle you chose, so switching which acute angle you are working from swaps sine and cosine. Second, because the hypotenuse is always the longest side, sine and cosine of an acute angle are always between 0 and 1 — a value above 1 means something went wrong.',
  misread:'Fixing "opposite" to one particular side of the drawing. It is opposite the angle named in the question, and naming the other acute angle changes it.',
  viz:{ kind:'triangle', legs:[12,5], labels:{ a:'12', b:'5', c:'13', angle:'A' },
        caption:'From angle A: $\\sin A = \\frac{5}{13}$ and $\\cos A = \\frac{12}{13}$' } },

{ id:'C-ANGLESUM', skills:['GEO.LAT'], name:'A triangle\'s angles always total 180 degrees',
  idea:'The three interior angles of any triangle sum to 180°, so an exterior angle equals the two remote interior angles added together.',
  deep:'Slide a copy of the triangle\'s three angles together at a single point along a straight line and they close it exactly — a straight line being 180°. Because the total is fixed, knowing two angles always gives the third by subtraction. The exterior angle rule falls straight out of this: an exterior angle and its adjacent interior angle also make a straight line, so the exterior angle equals 180° minus that interior angle, which is precisely the sum of the other two. That is why these questions can be answered by addition rather than by two separate subtractions.',
  misread:'Subtracting the exterior angle from 180 and reporting that. The exterior angle equals the sum of the two *remote* interior angles, not the one beside it.',
  viz:{ kind:'triangle', mode:'angles', angles:['42°','71°','?'],
        caption:'The third angle is forced: $180 - 42 - 71 = 67$' } },

{ id:'C-SIMILAR', skills:['GEO.LAT'], name:'Similar figures are the same shape at a different scale',
  idea:'Similar triangles have equal angles and proportional sides. Two equal angles are enough to prove it.',
  deep:'If two angles of one triangle match two angles of another, the third pair must match too, because all three sum to 180. Equal angles force the same shape, and same shape means every pair of corresponding sides shares one scale factor. Setting up these problems correctly comes down to pairing sides that face equal angles — the longest side of one goes with the longest of the other. Once the scale factor is found from a pair you know, every other length follows by multiplying. Parallel lines are the usual hidden source of the equal angles, so a diagram with a line parallel to a side almost always contains similar triangles.',
  misread:'Setting up the proportion with mismatched sides, which inverts the scale factor and produces an answer that is too small when it should be too large.',
  viz:{ kind:'grid', rows:['small','large'], cols:['side AB','side BC'],
        cells:[['6','8'],['15','20']],
        caption:'One scale factor throughout: $15 \\div 6 = 2.5$, so $8 \\times 2.5 = 20$' } },

{ id:'C-PARALLELCUT', skills:['GEO.LAT'], name:'A transversal makes only two different angles',
  idea:'When parallel lines are crossed by a third line, every angle is either equal to a given angle or supplementary to it.',
  deep:'The transversal meets each parallel line at the same tilt, so the pattern of four angles at the first intersection repeats exactly at the second. That leaves only two distinct values in the whole figure, and they add to 180 because each pair sits on a straight line. So the practical method is not to memorise the names — corresponding, alternate interior, co-interior — but to mark one angle, mark every angle equal to it, and know that all the rest are its supplement. Any question then reduces to deciding which of the two groups the target angle belongs to.',
  misread:'Trying to recall which named pair is equal and which is supplementary. Marking the two groups on the figure answers it without the vocabulary.',
  viz:{ kind:'clauses', mark:'+',
        parts:[{ text:'118°', independent:true },
               { text:'62°', independent:false }],
        caption:'Only two values exist, and they sum to 180' } },

{ id:'C-SCALEFACTOR', skills:['GEO.ARV'], name:'Scaling hits length once, area twice, volume three times',
  idea:'Multiply every length by k and area is multiplied by $k^2$, volume by $k^3$.',
  deep:'Area is built from two lengths multiplied together, so scaling both of them by k multiplies the product by $k \\times k$. Volume is built from three, so it gains $k^3$. This is why tripling the edge of a cube does not triple its volume but multiplies it by twenty-seven — a result that feels wrong until you notice that twenty-seven small cubes now fit inside. The same reasoning runs backwards: if one figure has four times the area of a similar figure, its lengths are only doubled, because 4 is $2^2$.',
  misread:'Applying the scale factor once to an area or a volume. The exponent matches the number of dimensions involved.',
  viz:{ kind:'grid', rows:['length','area','volume'], cols:['scaled by','example k = 3'],
        cells:[['k','×3'],['k²','×9'],['k³','×27']],
        caption:'Each added dimension multiplies in another factor of k' } },

{ id:'C-PRISMVOLUME', skills:['GEO.ARV'], name:'A prism\'s volume is its base area times its height',
  idea:'For any prism or cylinder, volume = area of the base × height.',
  deep:'A prism is one flat shape stacked straight upward, so its volume is that shape\'s area repeated through the height — exactly like stacking identical sheets of paper. The formula for a cylinder, $\\pi r^2 h$, is not a separate rule to memorise; it is this same statement with a circle\'s area substituted in. Recognising the pattern also means the question can be run backwards: given a volume and a base, the height is a division, and given a volume and a height, the base area is a division. Cones and pyramids taper instead of stacking straight, which costs exactly a factor of one third.',
  misread:'Multiplying all three given dimensions when the base is not a rectangle. Compute the base area first, in its own right, and only then multiply by the height.',
  viz:{ kind:'grid', rows:['cylinder','rectangular prism'], cols:['base area','volume'],
        cells:[['πr²','πr²h'],['lw','lwh']],
        caption:'One idea in two costumes: base area, then stack it through the height' } },

{ id:'C-CIRCLEPARTS', skills:['GEO.CIR'], name:'Arcs and sectors are fractions of the whole circle',
  idea:'A central angle of n degrees takes $\\frac{n}{360}$ of the circumference and $\\frac{n}{360}$ of the area.',
  deep:'A full turn is 360°, so an angle of n degrees claims that fraction of everything the circle has. Arc length is that fraction of the circumference $2\\pi r$; sector area is the same fraction of the area $\\pi r^2$. There is no separate arc formula to remember — there is one fraction applied to whichever whole the question asks about. The inscribed angle rule is the one genuinely extra fact: an angle with its vertex on the circle measures half the arc it intercepts, which is why a triangle drawn on a diameter always contains a right angle, the diameter being a 180° arc.',
  misread:'Applying the fraction to the radius rather than to the circumference or area. The fraction acts on the whole quantity being asked for, not on r.',
  viz:{ kind:'circle', r:9, sector:40, rLabel:'9',
        caption:'40° is $\\frac{40}{360}$ of the circle, so the arc is $\\frac{1}{9}$ of $18\\pi$' } },

{ id:'C-CIRCLEEQ', skills:['GEO.CIR'], name:'A circle\'s equation is the distance formula in disguise',
  idea:'$(x - h)^2 + (y - k)^2 = r^2$ describes every point at distance r from the centre $(h, k)$.',
  deep:'The equation is the Pythagorean theorem applied to the horizontal and vertical gaps between a point and the centre: those gaps are the legs, the radius is the hypotenuse. That is why the terms are squared and why the right side is $r^2$ rather than r — a step that costs points when students report the squared value as the radius. When the equation arrives expanded, as $x^2 + y^2 - 6x + 8y - 24 = 0$, completing the square on the x terms and again on the y terms converts it back into the recognisable form, and whatever those completions added must also be added to the other side.',
  misread:'Reading the number on the right as the radius. It is the radius squared, so a right side of 49 means a radius of 7.',
  viz:{ kind:'circle', r:7, rLabel:'r',
        caption:'Horizontal gap and vertical gap are legs; the radius is the hypotenuse' } }

);
