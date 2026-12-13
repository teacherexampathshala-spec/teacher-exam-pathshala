const mrNotes = {
  maths_notes: {
    title: "Maths Formula & Short Tricks",
    icon: "🧮",
    readTime: "4 min read",
    sections: [
      {
        heading: "1. Number System, HCF & LCM",
        points: [
          "Product of two numbers = HCF × LCM.",
          "HCF of fractions = HCF of Numerators / LCM of Denominators; LCM of fractions = LCM of Numerators / HCF of Denominators.",
          "Sum of first n natural numbers = n(n + 1) / 2; Sum of first n odd numbers = n²; Sum of first n even numbers = n(n + 1).",
          "Sum of squares of first n natural numbers = n(n + 1)(2n + 1) / 6; Sum of cubes = [n(n + 1) / 2]².",
          "Divisibility Rules: By 3 or 9 (sum of digits divisible by 3 or 9); By 4 (last 2 digits); By 8 (last 3 digits); By 11 (difference of sum of alternating digits is 0 or multiple of 11).",
          "2 is the only even prime number; 1 is neither prime nor composite. There are 25 prime numbers between 1 and 100."
        ]
      },
      {
        heading: "2. Percentage, Profit-Loss & Interest",
        points: [
          "Key Fraction-to-Percent values: 1/2 = 50%, 1/3 = 33.33%, 1/4 = 25%, 1/5 = 20%, 1/6 = 16.67%, 1/8 = 12.5%, 1/9 = 11.11%, 1/12 = 8.33%.",
          "Successive % change (x% and y%): Net change = x + y + (xy / 100)%. (Use negative sign for decrease/discount).",
          "Profit % = (Profit / CP) × 100; Loss % = (Loss / CP) × 100; Discount % = (Discount / Marked Price) × 100.",
          "If two items are sold at the same SP, one at x% profit and the other at x% loss, there is ALWAYS an overall loss of (x² / 100)%.",
          "Simple Interest (SI) = (P × R × T) / 100. Compound Interest Amount: A = P(1 + R/100)ᵀ.",
          "Difference between CI and SI for 2 years = P × (R / 100)²."
        ]
      },
      {
        heading: "3. Average, Time & Work, Speed & Distance",
        points: [
          "Average = Sum of observations / Number of observations. Average of consecutive numbers = (First + Last) / 2.",
          "If A does a job in x days and B in y days, together they finish it in (x × y) / (x + y) days.",
          "MDH Formula: (M₁ × D₁ × H₁) / W₁ = (M₂ × D₂ × H₂) / W₂.",
          "Speed = Distance / Time. Convert km/h to m/s by multiplying by 5/18; convert m/s to km/h by multiplying by 18/5.",
          "Average speed for equal distances at speeds x and y = 2xy / (x + y).",
          "Relative Speed: Same direction = (S₁ − S₂); Opposite direction = (S₁ + S₂). Boat downstream = (u + v); upstream = (u − v)."
        ]
      },
      {
        heading: "4. Mensuration & Geometry",
        points: [
          "Triangle Area = ½ × base × height; Equilateral Triangle Area = (√3 / 4) × a²; Heron's Formula = √[s(s−a)(s−b)(s−c)].",
          "Circle: Area = πr², Circumference = 2πr. Rectangle: Area = l × b, Perimeter = 2(l + b). Square: Area = a², Diagonal = a√2.",
          "Cube: Volume = a³, TSA = 6a², Diagonal = a√3. Cuboid: Volume = lbh, TSA = 2(lb + bh + hl).",
          "Cylinder: Volume = πr²h, CSA = 2πrh. Cone: Volume = (1/3)πr²h, CSA = πrl. Sphere: Volume = (4/3)πr³, Surface Area = 4πr².",
          "Sum of interior angles of an n-sided polygon = (n − 2) × 180°; sum of all exterior angles is always 360°."
        ]
      }
    ]
  },

  reas_notes: {
    title: "Reasoning Rules & Short Tricks",
    icon: "🧩",
    readTime: "4 min read",
    sections: [
      {
        heading: "1. Alphabet Positions & Coding-Decoding",
        points: [
          "EJOTY Rule for forward letter positions: E=5, J=10, O=15, T=20, Y=25.",
          "Reverse position of any letter = 27 − Forward position (e.g., A=1 ↔ Z=26, B=2 ↔ Y=25, M=13 ↔ N=14).",
          "Opposite Letter Pairs trick: AZ (Azad), BY (Boy), CX (Crux), DW (Dew), EV (Evening), FU (Full), GT (GT Road), HS (High School), IR (Indian Railway), JQ (Jungle Queen), KP (Kanpur), LO (Love), MN (Man).",
          "In Number Series, check in this order: Prime numbers → Squares/Cubes (±1) → Difference of differences → Multiplication + Addition → Alternate series."
        ]
      },
      {
        heading: "2. Direction Sense & Blood Relations",
        points: [
          "Standard Directions: North (Top), South (Bottom), East (Right), West (Left). Right turn = 90° Clockwise; Left turn = 90° Anti-clockwise.",
          "Pythagoras Theorem for shortest distance: H = √(P² + B²). Common triplets: (3,4,5), (5,12,13), (8,15,17), (7,24,25).",
          "Shadow Trick: In the Morning (Sun in East), shadows fall to the West. In the Evening (Sun in West), shadows fall to the East.",
          "Blood Relations Family Tree: Use (+) for Male, (−) for Female, (=) for Married Couple, vertical line for Generation gap, and horizontal line for Siblings."
        ]
      },
      {
        heading: "3. Ranking, Syllogism, Clocks & Calendars",
        points: [
          "Ranking Formula: Total persons in a row = (Position from Left + Position from Right) − 1.",
          "Syllogism (Venn Diagrams): 'All A are B' → A circle inside B; 'Some A are B' → overlapping circles; 'No A is B' → separate circles. Never assume 'Some' means 'Some not'.",
          "Clock Angle Formula: Angle between hour (H) and minute (M) hands = |30H − 5.5M| degrees.",
          "Hands of a clock coincide (0°) 11 times in 12 hours (22 times in 24 hours) and form a 90° angle 22 times in 12 hours (44 times in 24 hours).",
          "Calendar Odd Days: Ordinary year (365 days) = 1 odd day; Leap year (366 days) = 2 odd days. Century leap years must be divisible by 400 (e.g., 2000 is leap, 1900 is not)."
        ]
      }
    ]
  }
};
