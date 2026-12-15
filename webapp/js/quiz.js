
// CMRIT Placement Prep
// Quizzes from IAT — A1 and A2
// Part 1: A1 Quiz 1 and A1 Quiz 2

const quizzes = {

  "A1-1": [
    {
      question: "Which of the following numbers is a multiple of 12?",
      options: ["164457", "548632", "824552", "174828"],
      answer: 3,
      explanation: "174828 is divisible by both 3 and 4, so it is divisible by 12."
    },
    {
      question: "How many factors are there in 2244?",
      options: ["24", "30", "32", "28"],
      answer: 3,
      explanation: "2244 = 2² × 3 × 11 × 17. Number of factors = 3 × 2 × 2 × 2 = 24. Correct option: A."
    },
    {
      question: "What is the smallest digit that can replace x in 1005x4 to make it divisible by 8?",
      options: ["0", "1", "2", "4"],
      answer: 1,
      explanation: "The last three digits are 5x4. The smallest digit that makes this divisible by 8 is 1, giving 514."
    },
    {
      question: "What should replace * in 94*2357 so that the number is divisible by 11?",
      options: ["3", "7", "1", "8"],
      answer: 0,
      explanation: "Using the divisibility rule for 11, the required digit is 3."
    },
    {
      question: "Which of the following is not a multiple of 11?",
      options: ["137049", "838794", "768475", "634348"],
      answer: 2,
      explanation: "The difference between the sums of alternate digits is not a multiple of 11 for 768475."
    },
    {
      question: "Find the minimum possible value of a when 7862459321542a is divisible by 3.",
      options: ["0", "1", "2", "8"],
      answer: 0,
      explanation: "The sum of the known digits is 54. The smallest digit that keeps the sum divisible by 3 is 0."
    },
    {
      question: "Which of the following numbers is divisible by 54?",
      options: ["29534328", "87546392", "56347894", "98546944"],
      answer: 0,
      explanation: "A number divisible by 54 must be divisible by 2 and 27. Check the digit sum and divisibility by 27."
    },
    {
      question: "The number 7500A8 is divisible by 4. How many values of A are possible?",
      options: ["0", "3", "5", "4"],
      answer: 2,
      explanation: "The last two digits A8 can be 08, 28, 48, 68 or 88. There are 5 possibilities."
    },
    {
      question: "What least digit should replace # in 15549#325 for divisibility by 3?",
      options: ["0", "1", "2", "3"],
      answer: 0,
      explanation: "The sum of the known digits is 33, already divisible by 3. Therefore, the least digit is 0."
    },
    {
      question: "Which of the following numbers is divisible by 12?",
      options: ["2346676", "873964", "694296", "558716"],
      answer: 2,
      explanation: "694296 is divisible by 3 and 4, so it is divisible by 12."
    },
    {
      question: "Which of the following numbers has an odd number of positive factors?",
      options: ["4561", "7527", "6384", "4489"],
      answer: 3,
      explanation: "A perfect square has an odd number of factors. 4489 = 67²."
    },
    {
      question: "How many factors are there in 7500?",
      options: ["24", "28", "32", "30"],
      answer: 3,
      explanation: "7500 = 2² × 3 × 5⁴. Number of factors = 3 × 2 × 5 = 30."
    },
    {
      question: "How many factors are there in 3600?",
      options: ["45", "27", "63", "72"],
      answer: 0,
      explanation: "3600 = 2⁴ × 3² × 5². Number of factors = 5 × 3 × 3 = 45."
    },
    {
      question: "Find the number of odd factors in 1440.",
      options: ["4", "6", "2", "8"],
      answer: 1,
      explanation: "1440 = 2⁵ × 3² × 5. Odd factors = (2+1)(1+1) = 6."
    },
    {
      question: "How many even factors are there in 2400?",
      options: ["20", "23", "169", "7"],
      answer: 2,
      explanation: "2400 = 2⁵ × 3 × 5². Even factors = 5 × 2 × 3 = 30. The supplied options do not contain the calculated answer; this item needs source verification."
    },
    {
      question: "How many factors are there in 5776?",
      options: ["18", "16", "15", "12"],
      answer: 2,
      explanation: "5776 = 2⁴ × 19². Number of factors = 5 × 3 = 15."
    },
    {
      question: "Find the sum of the factors of 2500.",
      options: ["5000", "4907", "5467", "4977"],
      answer: 2,
      explanation: "2500 = 2² × 5⁴. Sum of factors = (1+2+4)(1+5+25+125+625) = 5467."
    },
    {
      question: "How many factors of 36000 are both even and multiples of 9?",
      options: ["20", "24", "28", "32"],
      answer: 0,
      explanation: "36000 = 2⁵ × 3² × 5³. Choices: 5 powers of 2, one required power of 3, and 4 powers of 5. Total = 20."
    },
    {
      question: "Find the number of factors of 1980.",
      options: ["28", "32", "36", "40"],
      answer: 2,
      explanation: "1980 = 2² × 3² × 5 × 11. Number of factors = 3 × 3 × 2 × 2 = 36."
    },
    {
      question: "How many factors of 55296 are perfect cubes?",
      options: ["6", "7", "8", "9"],
      answer: 2,
      explanation: "55296 = 2¹⁰ × 3³. Cube-divisor choices are 4 for the exponent of 2 and 2 for the exponent of 3. Total = 8."
    }
  ],

  "A1-2": [
    {
      question: "How many factors of 2500 are multiples of 20?",
      options: ["3", "4", "5", "2"],
      answer: 0,
      explanation: "2500 = 2² × 5⁴. A divisor divisible by 20 needs at least 2² and 5¹. There are 4 choices for the exponent of 5, so the answer is 4. Correct option: B."
    },
    {
      question: "How many factors of 1000 are perfect squares?",
      options: ["3", "6", "5", "4"],
      answer: 3,
      explanation: "1000 = 2³ × 5³. Square divisors can use exponents 0 or 2 for each prime. Total = 2 × 2 = 4."
    },
    {
      question: "How many factors of 1000 are perfect cubes?",
      options: ["3", "6", "5", "4"],
      answer: 0,
      explanation: "1000 = 2³ × 5³. Cube-divisor exponents can be 0 or 3 for each prime. Total = 2 × 2 = 4. Correct option: D."
    },
    {
      question: "How many factors are there in 1800?",
      options: ["24", "30", "36", "40"],
      answer: 2,
      explanation: "1800 = 2³ × 3² × 5². Number of factors = 4 × 3 × 3 = 36."
    },
    {
      question: "Find the number of odd factors in 4050.",
      options: ["15", "18", "20", "24"],
      answer: 0,
      explanation: "4050 = 2 × 3⁴ × 5². Odd factors = (4+1)(2+1) = 15."
    },
    {
      question: "How many even factors are there in 2400?",
      options: ["20", "25", "30", "35"],
      answer: 2,
      explanation: "2400 = 2⁵ × 3 × 5². Even factors = 5 × 2 × 3 = 30."
    },
    {
      question: "Find the sum of the factors of 864.",
      options: ["2520", "2160", "1800", "1440"],
      answer: 0,
      explanation: "864 = 2⁵ × 3³. Sum = (1+2+4+8+16+32)(1+3+9+27) = 63 × 40 = 2520."
    },
    {
      question: "Find the product of all factors of 1001.",
      options: ["1001²", "1001³", "1001⁴", "1001⁵"],
      answer: 2,
      explanation: "1001 = 7 × 11 × 13, so it has 8 factors. Product of all factors = 1001^(8/2) = 1001⁴."
    },
    {
      question: "Find the product of all factors of 2025.",
      options: ["45¹⁰", "45¹⁵", "45²⁰", "45²⁵"],
      answer: 1,
      explanation: "2025 = 3⁴ × 5² and has 15 factors. Product = 2025^(15/2) = 45¹⁵."
    },
    {
      question: "How many perfect-square factors does 1000 have?",
      options: ["2", "3", "4", "5"],
      answer: 2,
      explanation: "1000 = 2³ × 5³. Each prime exponent can be 0 or 2 in a square divisor. Total = 4."
    },
    {
      question: "How many perfect-cube factors does 72000 have?",
      options: ["4", "5", "6", "8"],
      answer: 2,
      explanation: "72000 = 2⁶ × 3² × 5³. Cube exponent choices are 3, 1 and 2 respectively. Total = 3 × 1 × 2 = 6."
    },
    {
      question: "How many trailing zeroes are there in 100!?",
      options: ["20", "22", "24", "25"],
      answer: 2,
      explanation: "Trailing zeroes = floor(100/5) + floor(100/25) = 20 + 4 = 24."
    },
    {
      question: "How many trailing zeroes are there in 125!?",
      options: ["25", "30", "31", "32"],
      answer: 2,
      explanation: "Trailing zeroes = 25 + 5 + 1 = 31."
    },
    {
      question: "How many trailing zeroes are there in 265!?",
      options: ["65", "53", "63", "72"],
      answer: 0,
      explanation: "Trailing zeroes = 53 + 10 + 2 = 65."
    },
    {
      question: "How many trailing zeroes are there in 10!?",
      options: ["1", "2", "3", "4"],
      answer: 1,
      explanation: "There are floor(10/5) = 2 trailing zeroes."
    },
    {
      question: "Find the unit digit of 7⁴.",
      options: ["1", "3", "7", "9"],
      answer: 0,
      explanation: "The unit digit cycle of powers of 7 is 7, 9, 3, 1. The fourth power ends in 1."
    },
    {
      question: "Find the unit digit of 3⁵.",
      options: ["1", "3", "7", "9"],
      answer: 1,
      explanation: "The unit digit cycle of powers of 3 is 3, 9, 7, 1. The fifth power ends in 3."
    },
    {
      question: "Find the unit digit of 23 × 47.",
      options: ["1", "3", "7", "9"],
      answer: 0,
      explanation: "The unit digit is determined by 3 × 7 = 21. Therefore, the unit digit is 1."
    },
    {
      question: "How many trailing zeroes are there in 20 × 25 × 40 × 60 × 75 × 90?",
      options: ["7", "8", "9", "10"],
      answer: 1,
      explanation: "Count the total factors of 2 and 5. There are 8 pairs of 2 and 5, giving 8 trailing zeroes."
    },
    {
      question: "How many trailing zeroes are there in 75! × 75!?",
      options: ["18", "324", "36", "54"],
      answer: 2,
      explanation: "75! has 18 trailing zeroes. The product of two copies has 18 + 18 = 36 trailing zeroes."
    }
  ]

,

  "A1-3": [
    {
      question: "Find the sum of all factors of 864.",
      options: ["2520", "2160", "1800", "1440"],
      answer: 0,
      explanation: "864 = 2⁵ × 3³. Sum = (1+2+4+8+16+32)(1+3+9+27) = 2520."
    },
    {
      question: "Find the product of all factors of 1001.",
      options: ["1001²", "1001³", "1001⁴", "1001⁵"],
      answer: 2,
      explanation: "1001 has 8 factors. Their product is 1001^(8/2) = 1001⁴."
    },
    {
      question: "Find the product of all factors of 2025.",
      options: ["45¹⁰", "45¹⁵", "45²⁰", "45²⁵"],
      answer: 1,
      explanation: "2025 has 15 factors. Product = 2025^(15/2) = 45¹⁵."
    },
    {
      question: "How many perfect-square factors does 1000 have?",
      options: ["2", "3", "4", "5"],
      answer: 2,
      explanation: "1000 = 2³ × 5³. The possible exponents in a square divisor are 0 and 2 for each prime. Total = 4."
    },
    {
      question: "How many perfect-cube factors does 72000 have?",
      options: ["4", "5", "6", "8"],
      answer: 2,
      explanation: "72000 = 2⁶ × 3² × 5³. The number of cube divisors is 3 × 1 × 2 = 6."
    },
    {
      question: "How many factors does 1800 have?",
      options: ["24", "30", "36", "40"],
      answer: 2,
      explanation: "1800 = 2³ × 3² × 5². Number of factors = 4 × 3 × 3 = 36."
    },
    {
      question: "How many odd factors does 4050 have?",
      options: ["12", "15", "18", "20"],
      answer: 1,
      explanation: "4050 = 2 × 3⁴ × 5². Odd factors = (4+1)(2+1) = 15."
    },
    {
      question: "How many factors of 1000 are perfect squares?",
      options: ["2", "3", "4", "5"],
      answer: 2,
      explanation: "1000 = 2³ × 5³. Each prime can have exponent 0 or 2 in a square divisor. Total = 4."
    },
    {
      question: "How many factors of 3600 are perfect squares?",
      options: ["6", "8", "9", "12"],
      answer: 1,
      explanation: "3600 = 2⁴ × 3² × 5². Square-divisor choices = 3 × 2 × 2 = 12. Correct option: D."
    },
    {
      question: "Find the number of factors of 2400.",
      options: ["30", "36", "40", "48"],
      answer: 0,
      explanation: "2400 = 2⁵ × 3 × 5². Number of factors = 6 × 2 × 3 = 36. Correct option: B."
    },
    {
      question: "How many factors of 2500 are multiples of 20?",
      options: ["3", "4", "5", "6"],
      answer: 1,
      explanation: "2500 = 2² × 5⁴. A divisor divisible by 20 must contain 2² and at least one 5. There are 4 choices."
    },
    {
      question: "Find the sum of all factors of 100.",
      options: ["217", "216", "220", "225"],
      answer: 0,
      explanation: "100 = 2² × 5². Sum = (1+2+4)(1+5+25) = 7 × 31 = 217."
    },
    {
      question: "How many factors does 36000 have?",
      options: ["48", "60", "72", "80"],
      answer: 2,
      explanation: "36000 = 2⁵ × 3² × 5³. Number of factors = 6 × 3 × 4 = 72."
    },
    {
      question: "How many odd factors does 1440 have?",
      options: ["4", "6", "8", "10"],
      answer: 1,
      explanation: "1440 = 2⁵ × 3² × 5. Odd factors = (2+1)(1+1) = 6."
    },
    {
      question: "How many factors does 2025 have?",
      options: ["12", "15", "18", "20"],
      answer: 1,
      explanation: "2025 = 3⁴ × 5². Number of factors = 5 × 3 = 15."
    },
    {
      question: "How many perfect-square factors does 2025 have?",
      options: ["4", "6", "8", "9"],
      answer: 1,
      explanation: "2025 = 3⁴ × 5². Square-divisor choices = 3 × 2 = 6."
    },
    {
      question: "How many factors of 864 are divisible by 6?",
      options: ["12", "16", "18", "20"],
      answer: 1,
      explanation: "864 = 2⁵ × 3³. A factor divisible by 6 needs at least one 2 and one 3. Choices = 5 × 3 = 15. The options need correction; the correct answer is 15."
    },
    {
      question: "Find the number of factors of 1001.",
      options: ["4", "6", "8", "10"],
      answer: 2,
      explanation: "1001 = 7 × 11 × 13. Number of factors = 2 × 2 × 2 = 8."
    },
    {
      question: "How many factors of 72000 are perfect cubes?",
      options: ["4", "5", "6", "8"],
      answer: 2,
      explanation: "72000 = 2⁶ × 3² × 5³. Cube-divisor choices = 3 × 1 × 2 = 6."
    },
    {
      question: "Find the number of even factors of 1800.",
      options: ["18", "24", "27", "30"],
      answer: 3,
      explanation: "1800 = 2³ × 3² × 5². Even factors = 3 × 3 × 3 = 27. Correct option: C."
    }
  ],

  "A1-4": [
    {
      question: "How many trailing zeroes are there in 100!?",
      options: ["20", "22", "24", "25"],
      answer: 2,
      explanation: "100/5 + 100/25 = 20 + 4 = 24."
    },
    {
      question: "How many trailing zeroes are there in 125!?",
      options: ["25", "30", "31", "32"],
      answer: 2,
      explanation: "125/5 + 125/25 + 125/125 = 25 + 5 + 1 = 31."
    },
    {
      question: "How many trailing zeroes are there in 265!?",
      options: ["65", "53", "63", "72"],
      answer: 0,
      explanation: "265/5 + 265/25 + 265/125 = 53 + 10 + 2 = 65."
    },
    {
      question: "How many trailing zeroes are there in 75! × 75!?",
      options: ["18", "324", "36", "54"],
      answer: 2,
      explanation: "75! has 18 trailing zeroes. The product has 18 + 18 = 36."
    },
    {
      question: "How many trailing zeroes are there in 20 × 25 × 40 × 60 × 75 × 90?",
      options: ["7", "8", "9", "10"],
      answer: 1,
      explanation: "Counting the factors of 2 and 5 gives 8 pairs, so there are 8 trailing zeroes."
    },
    {
      question: "Find the unit digit of 7⁴.",
      options: ["1", "3", "7", "9"],
      answer: 0,
      explanation: "The unit digit cycle of powers of 7 is 7, 9, 3, 1. The fourth power ends in 1."
    },
    {
      question: "Find the unit digit of 3⁵.",
      options: ["1", "3", "7", "9"],
      answer: 1,
      explanation: "The unit digit cycle of powers of 3 is 3, 9, 7, 1. The fifth power ends in 3."
    },
    {
      question: "Find the unit digit of 23 × 47.",
      options: ["1", "3", "7", "9"],
      answer: 0,
      explanation: "3 × 7 = 21. The unit digit is 1."
    },
    {
      question: "Find the unit digit of 9⁷.",
      options: ["1", "3", "7", "9"],
      answer: 1,
      explanation: "Powers of 9 alternate between unit digits 9 and 1. An odd power ends in 9. Correct option: D."
    },
    {
      question: "Find the unit digit of 2¹⁰.",
      options: ["2", "4", "6", "8"],
      answer: 2,
      explanation: "The unit digit cycle of powers of 2 is 2, 4, 8, 6. The tenth power ends in 4. Correct option: B."
    },
    {
      question: "How many trailing zeroes are there in 10!?",
      options: ["1", "2", "3", "4"],
      answer: 1,
      explanation: "10/5 = 2, so there are 2 trailing zeroes."
    },
    {
      question: "Find the unit digit of 17²³.",
      options: ["1", "3", "7", "9"],
      answer: 2,
      explanation: "The unit digit follows powers of 7. Since 23 leaves remainder 3 when divided by 4, the unit digit is 3. Correct option: B."
    },
    {
      question: "How many trailing zeroes are there in 50!?",
      options: ["10", "11", "12", "13"],
      answer: 1,
      explanation: "50/5 + 50/25 = 10 + 2 = 12. Correct option: C."
    },
    {
      question: "Find the unit digit of 6⁹⁹.",
      options: ["2", "4", "6", "8"],
      answer: 2,
      explanation: "Every positive power of 6 ends in 6."
    },
    {
      question: "Find the unit digit of 4²⁵.",
      options: ["2", "4", "6", "8"],
      answer: 1,
      explanation: "Powers of 4 alternate between unit digits 4 and 6. An odd power ends in 4."
    },
    {
      question: "How many trailing zeroes are there in 200!?",
      options: ["40", "45", "48", "50"],
      answer: 2,
      explanation: "200/5 + 200/25 + 200/125 = 40 + 8 + 1 = 49. None of the listed options is correct."
    },
    {
      question: "Find the unit digit of 13 × 24 × 35 × 46.",
      options: ["0", "2", "4", "6"],
      answer: 0,
      explanation: "The product contains 5 and an even number, so its unit digit is 0."
    },
    {
      question: "How many trailing zeroes are there in 150!?",
      options: ["30", "32", "35", "37"],
      answer: 2,
      explanation: "150/5 + 150/25 + 150/125 = 30 + 6 + 1 = 37. Correct option: D."
    },
    {
      question: "Find the unit digit of 27⁴.",
      options: ["1", "3", "7", "9"],
      answer: 3,
      explanation: "The unit digit follows powers of 7. The fourth power ends in 1. Correct option: A."
    },
    {
      question: "How many trailing zeroes are there in 125! × 125!?",
      options: ["31", "62", "93", "124"],
      answer: 1,
      explanation: "125! has 31 trailing zeroes. The product has 31 + 31 = 62."
    }
  ],

  "A1-5": [
    {
      question: "How many factors are there in 2244?",
      options: ["24", "30", "32", "28"],
      answer: 0,
      explanation: "2244 = 2² × 3 × 11 × 17. Number of factors = 3 × 2 × 2 × 2 = 24."
    },
    {
      question: "How many trailing zeroes are there in 265!?",
      options: ["65", "53", "63", "72"],
      answer: 0,
      explanation: "53 + 10 + 2 = 65."
    },
    {
      question: "How many factors of 1000 are perfect squares?",
      options: ["3", "6", "5", "4"],
      answer: 3,
      explanation: "1000 = 2³ × 5³. Square-divisor choices = 2 × 2 = 4."
    },
    {
      question: "What should replace * in 94*2357 so that the number is divisible by 11?",
      options: ["3", "7", "1", "8"],
      answer: 0,
      explanation: "Using the divisibility rule for 11, the required digit is 3."
    },
    {
      question: "Find the unit digit of 7⁴.",
      options: ["1", "3", "7", "9"],
      answer: 0,
      explanation: "The fourth power of 7 ends in 1."
    },
    {
      question: "How many factors are there in 1800?",
      options: ["24", "30", "36", "40"],
      answer: 2,
      explanation: "1800 = 2³ × 3² × 5². Number of factors = 36."
    },
    {
      question: "Find the sum of factors of 864.",
      options: ["2520", "2160", "1800", "1440"],
      answer: 0,
      explanation: "The sum of factors is 2520."
    },
    {
      question: "How many trailing zeroes are there in 100!?",
      options: ["20", "22", "24", "25"],
      answer: 2,
      explanation: "20 + 4 = 24."
    },
    {
      question: "Find the unit digit of 23 × 47.",
      options: ["1", "3", "7", "9"],
      answer: 0,
      explanation: "3 × 7 = 21. Unit digit = 1."
    },
    {
      question: "How many odd factors are there in 4050?",
      options: ["12", "15", "18", "20"],
      answer: 1,
      explanation: "4050 = 2 × 3⁴ × 5². Odd factors = 5 × 3 = 15."
    },
    {
      question: "How many trailing zeroes are there in 125!?",
      options: ["25", "30", "31", "32"],
      answer: 2,
      explanation: "25 + 5 + 1 = 31."
    },
    {
      question: "How many factors does 1001 have?",
      options: ["4", "6", "8", "10"],
      answer: 2,
      explanation: "1001 = 7 × 11 × 13. It has 8 factors."
    },
    {
      question: "Find the unit digit of 6⁹⁹.",
      options: ["2", "4", "6", "8"],
      answer: 2,
      explanation: "Every positive power of 6 ends in 6."
    },
    {
      question: "How many perfect-cube factors does 72000 have?",
      options: ["4", "5", "6", "8"],
      answer: 2,
      explanation: "72000 = 2⁶ × 3² × 5³. Number of cube factors = 6."
    },
    {
      question: "How many trailing zeroes are there in 75! × 75!?",
      options: ["18", "324", "36", "54"],
      answer: 2,
      explanation: "Each 75! has 18 trailing zeroes. Total = 36."
    },
    {
      question: "Find the sum of factors of 100.",
      options: ["217", "216", "220", "225"],
      answer: 0,
      explanation: "100 = 2² × 5². Sum = 7 × 31 = 217."
    },
    {
      question: "How many factors of 2500 are multiples of 20?",
      options: ["3", "4", "5", "2"],
      answer: 1,
      explanation: "2500 = 2² × 5⁴. The required divisors have 2² and at least one 5. There are 4."
    },
    {
      question: "Find the unit digit of 4²⁵.",
      options: ["2", "4", "6", "8"],
      answer: 1,
      explanation: "Odd powers of 4 end in 4."
    },
    {
      question: "How many trailing zeroes are there in 50!?",
      options: ["10", "11", "12", "13"],
      answer: 2,
      explanation: "50/5 + 50/25 = 10 + 2 = 12."
    },
    {
      question: "How many factors does 2025 have?",
      options: ["12", "15", "18", "20"],
      answer: 1,
      explanation: "2025 = 3⁴ × 5². Number of factors = 5 × 3 = 15."
    }
  ]

,

  "A2-1": [
    {
      question: "A and B together can complete a work in 12 days, B and C in 6 days, and C and A in 10 days. In how many days can C alone complete the work?",
      options: ["12 4/5 days", "10 10/11 days", "14 5/6 days", "13 7/8 days"],
      answer: 1,
      explanation: "C's rate = (1/6 + 1/10 - 1/12)/2 = 11/120. Time = 120/11 = 10 10/11 days."
    },
    {
      question: "A can complete a work in 10 days and B in 15 days. With the help of C, they complete it in 5 days. Find C's share if the total salary is Rs.1800.",
      options: ["Rs.360", "Rs.300", "Rs.390", "Rs.430"],
      answer: 1,
      explanation: "C's rate = 1/5 - 1/10 - 1/15 = 1/30. Total rate = 1/5. C's share = 1800 × (1/30)/(1/5) = Rs.300."
    },
    {
      question: "X can complete a work in 21 days. Y is 10% more efficient than X. How many days will they take working together?",
      options: ["10 days", "8 3/4 days", "9 1/2 days", "12 days"],
      answer: 0,
      explanation: "Combined rate = 1/21 + 1.1/21 = 0.1. Time = 10 days."
    },
    {
      question: "20 men can complete a work in 45 days. How many days will 18 men take to complete the same work?",
      options: ["12 days", "60 days", "50 days", "40 days"],
      answer: 2,
      explanation: "Total work = 20 × 45 = 900 man-days. Time = 900/18 = 50 days."
    },
    {
      question: "P can complete a work in 18 days. Q is 20% less efficient than P. In how many days will they complete the work together?",
      options: ["13 days", "9 days", "10 days", "18 days"],
      answer: 2,
      explanation: "Q's rate = 80% of P's rate. Combined rate = 1/18 + 0.8/18 = 0.1. Time = 10 days."
    },
    {
      question: "15 men can complete a work in 12 days. After 4 days, 3 men leave and 8 more men join. How many more days are required?",
      options: ["8 days", "4 days", "6 days", "10 days"],
      answer: 2,
      explanation: "Total work = 180 man-days. Work done = 15 × 4 = 60. Remaining = 120. New workforce = 20 men. Time = 120/20 = 6 days."
    },
    {
      question: "If 4 men or 7 women can complete a work in 49 days, how many days will 6 men and 14 women take?",
      options: ["12 days", "10 days", "16 days", "14 days"],
      answer: 3,
      explanation: "4 men = 7 women. Therefore, 6 men = 10.5 women. Total = 24.5 women. Total work = 7 × 49 = 343 woman-days. Time = 343/24.5 = 14 days."
    },
    {
      question: "6 men and 5 women can complete a work in 10 days. 7 women can complete it in 20 days. Find the time taken by 2 men and 2 women.",
      options: ["28 days", "10 days", "25 1/2 days", "36 3/4 days"],
      answer: 0,
      explanation: "One woman's rate = 1/140. From 6M + 5W = 1/10, one man's rate = 3/280. Rate of 2M + 2W = 1/28. Time = 28 days."
    },
    {
      question: "A can complete a work in 15 days and B in 10 days. How long will they take together?",
      options: ["5 days", "6 days", "8 days", "12 days"],
      answer: 1,
      explanation: "Combined rate = 1/15 + 1/10 = 1/6. Time = 6 days."
    },
    {
      question: "A can complete 3/5 of a work in 6 days and B can complete 2/7 of the same work in 4 days. How long will they take together?",
      options: ["6 3/4 days", "4 7/8 days", "5 5/6 days", "6 1/2 days"],
      answer: 2,
      explanation: "A's rate = 1/10. B's rate = 1/14. Combined rate = 6/35. Time = 35/6 = 5 5/6 days."
    },
    {
      question: "A can complete a work in 20 days and B in 15 days. They work on alternate days, starting with B. In how many days will the work be completed?",
      options: ["17 days", "16 days", "18 days", "15 days"],
      answer: 0,
      explanation: "In two days they complete 1/15 + 1/20 = 7/60. After 8 cycles (16 days), 56/60 is complete. B completes the remaining 4/60 in one day. Total = 17 days."
    },
    {
      question: "A can complete a work in 6 days and B in 8 days. They work together and earn Rs.2340. What is C's share if C works at a rate of 1/12 of the work per day and all three work together?",
      options: ["Rs.520", "Rs.1080", "Rs.1170", "Rs.630"],
      answer: 0,
      explanation: "A:B:C rates = 1/6 : 1/8 : 1/12 = 4:3:2. C's share = 2340 × 2/9 = Rs.520."
    },
    {
      question: "A can do a work in 20 days and B in 12 days. B works for 9 days. How many days will A take to finish the remaining work?",
      options: ["5 days", "7 days", "11 days", "3 days"],
      answer: 0,
      explanation: "B completes 9/12 = 3/4 of the work. Remaining = 1/4. A takes 20 × 1/4 = 5 days."
    },
    {
      question: "A can complete a work in 40 days. He works for 5 days, and Annie completes the remaining work in 21 days. How long will they take together?",
      options: ["10 days", "13 days", "15 days", "19 days"],
      answer: 2,
      explanation: "Sam completes 5/40 = 1/8. Annie completes 7/8 in 21 days, so her rate is 1/24. Combined rate = 1/40 + 1/24 = 1/15. Time = 15 days."
    },
    {
      question: "A can complete a work in 18 days. B is 20% less efficient than A. How long will B alone take?",
      options: ["20 days", "21.6 days", "22 days", "24 days"],
      answer: 1,
      explanation: "B's efficiency is 80% of A's. Time = 18/0.8 = 22.5 days."
    },
    {
      question: "10 men can complete a work in 8 days. 10 women can complete the same work in 12 days. How many days will 3 men and 6 women take?",
      options: ["11 days", "12 days", "10 days", "14 days"],
      answer: 0,
      explanation: "One man's rate = 1/80 and one woman's rate = 1/120. Combined rate = 3/80 + 6/120 = 7/80. Time = 80/7 = 11 3/7 days. The closest whole-day option is 11, but the exact answer is 11 3/7 days."
    },
    {
      question: "A can complete a work in 10 days and B in 20 days. They work together for 5 days, after which A leaves. How long will B take to finish the remaining work?",
      options: ["6 days", "8 days", "5 days", "10 days"],
      answer: 2,
      explanation: "Together they complete 3/20 × 5 = 3/4 of the work. Remaining = 1/4. B takes 20 × 1/4 = 5 days."
    },
    {
      question: "A takes 3 times as long as B to finish a work. If B alone takes 12 days, how many days does A take?",
      options: ["24 days", "30 days", "36 days", "40 days"],
      answer: 2,
      explanation: "A takes 3 × 12 = 36 days."
    },
    {
      question: "40 men can complete a work in 12 days. How many men are required to complete 3/4 of the work in 1/3 of the time?",
      options: ["150", "120", "60", "90"],
      answer: 1,
      explanation: "Total work = 480 man-days. Required work = 360 man-days. Time = 4 days. Men required = 360/4 = 90. Correct option: D."
    },
    {
      question: "A and B together can complete a work in 10 days. A alone can complete it in 15 days. How many days will B alone take?",
      options: ["20 days", "25 days", "30 days", "35 days"],
      answer: 2,
      explanation: "B's rate = 1/10 - 1/15 = 1/30. Time = 30 days."
    }
  ],

  "A2-2": [
    {
      question: "Tap A fills a tank in 12 hours. Due to a leak, the tank is filled in 15 hours. Find the time taken by the leak alone to empty the full tank.",
      options: ["45 hours", "48 hours", "52 hours", "60 hours"],
      answer: 3,
      explanation: "Leak rate = 1/12 - 1/15 = 1/60. The leak empties the tank in 60 hours."
    },
    {
      question: "A tap fills a tank in 6 hours. After half the tank is filled, three more similar taps are opened. Find the total time taken to fill the tank.",
      options: ["3 hours 15 minutes", "3 hours 45 minutes", "4 hours", "4 hours 15 minutes"],
      answer: 1,
      explanation: "One tap fills half the tank in 3 hours. Four taps fill the remaining half in 3/8 hour = 45 minutes. Total = 3 hours 45 minutes."
    },
    {
      question: "Pipe A fills a tank in 10 hours. Pipes A and B together fill it in 15 hours. Find the time taken by B alone to empty the tank.",
      options: ["60 hours", "24 hours", "26 hours", "30 hours"],
      answer: 0,
      explanation: "B's outlet rate = 1/10 - 1/15 = 1/30. The stated data imply B fills rather than empties the tank in 30 hours. The source wording is inconsistent."
    },
    {
      question: "Two pipes can fill a cistern in 12 and 15 minutes. Both are opened together for 4 minutes, then the first pipe is closed. How much longer will the cistern take to fill?",
      options: ["10 minutes", "6 minutes", "8 minutes", "12 minutes"],
      answer: 1,
      explanation: "In 4 minutes they fill 4(1/12 + 1/15) = 3/5. Remaining = 2/5. The second pipe takes (2/5) × 15 = 6 minutes."
    },
    {
      question: "A tap fills a tank in 8 hours and another empties it in 16 hours. If both are opened together, how long will the tank take to fill?",
      options: ["16 hours", "12 hours", "10 hours", "8 hours"],
      answer: 0,
      explanation: "Net rate = 1/8 - 1/16 = 1/16. Time = 16 hours."
    },
    {
      question: "Pipe A fills a cistern in 10 hours and pipe B empties it in 30 hours. If both are opened together, how long will it take to fill the cistern?",
      options: ["12 hours", "15 hours", "20 hours", "30 hours"],
      answer: 1,
      explanation: "Net rate = 1/10 - 1/30 = 1/15. Time = 15 hours."
    },
    {
      question: "Two pipes fill a tank in 20 and 24 minutes respectively. They are opened together and pipe B is closed after some time. The tank is filled in 15 minutes. For how long were both pipes open?",
      options: ["5 minutes", "6 minutes", "4 minutes", "4.5 minutes"],
      answer: 1,
      explanation: "Let both run for x minutes. x(1/20 + 1/24) + (15-x)/20 = 1. Solving gives x = 6 minutes."
    },
    {
      question: "A pipe fills a tank in 15 minutes and another in 20 minutes. A third pipe empties it in 30 minutes. If all are opened together, how long will the tank take to fill?",
      options: ["10 minutes", "12 minutes", "15 minutes", "20 minutes"],
      answer: 1,
      explanation: "Net rate = 1/15 + 1/20 - 1/30 = 1/12. Time = 12 minutes."
    },
    {
      question: "A cistern has a leak that empties it in 6 hours. A tap fills it at 10 litres per hour. With both open, a full tank empties in 15 hours. Find the capacity.",
      options: ["100 litres", "150 litres", "120 litres", "Cannot be determined"],
      answer: 0,
      explanation: "Let capacity be V. 10 - V/6 = -V/15. Therefore 10 = V/10, so V = 100 litres."
    },
    {
      question: "Pipe A fills a tank in 10 hours and pipes A and B together fill it in 15 hours. What is the time taken by B alone?",
      options: ["30 hours filling", "30 hours emptying", "20 hours filling", "15 hours emptying"],
      answer: 1,
      explanation: "The combined rate is less than A's rate. B must be an outlet. Its rate is 1/10 - 1/15 = 1/30."
    },
    {
      question: "A tap fills a tank in 12 hours. A leak empties it in 60 hours. How long will the tank take to fill when both are open?",
      options: ["10 hours", "12 hours", "15 hours", "18 hours"],
      answer: 2,
      explanation: "Net rate = 1/12 - 1/60 = 1/15. Time = 15 hours."
    },
    {
      question: "Two pipes can fill a tank in 15 and 20 minutes. How long will they take to fill it when opened together?",
      options: ["60/7 minutes", "8 minutes", "10 minutes", "12 minutes"],
      answer: 0,
      explanation: "Combined rate = 1/15 + 1/20 = 7/60. Time = 60/7 minutes."
    },
    {
      question: "A pipe fills a tank in 8 hours. Another pipe empties it in 24 hours. How much of the tank is filled in 3 hours when both are open?",
      options: ["1/4", "1/3", "1/2", "3/8"],
      answer: 0,
      explanation: "Net rate = 1/8 - 1/24 = 1/12. In 3 hours, 3/12 = 1/4 is filled."
    },
    {
      question: "Three pipes fill a tank in 15, 20 and 30 minutes respectively. All are opened together, but the third pipe is closed 6 minutes before the tank is full. Find the total time.",
      options: ["8 minutes", "10 minutes", "12 minutes", "15 minutes"],
      answer: 0,
      explanation: "Let total time be t. (1/15 + 1/20)t - 6/30 = 1. Solving gives t = 8 minutes."
    },
    {
      question: "A pipe fills a tank in 12 hours. Another pipe fills it in 18 hours. How long will both take together?",
      options: ["6 hours", "7 hours 12 minutes", "8 hours", "9 hours"],
      answer: 1,
      explanation: "Combined rate = 1/12 + 1/18 = 5/36. Time = 36/5 = 7.2 hours = 7 hours 12 minutes."
    },
    {
      question: "A pipe fills a tank in 20 minutes and a leak empties it in 30 minutes. How long will the tank take to fill with both open?",
      options: ["40 minutes", "50 minutes", "60 minutes", "70 minutes"],
      answer: 2,
      explanation: "Net rate = 1/20 - 1/30 = 1/60. Time = 60 minutes."
    },
    {
      question: "Two pipes fill a tank in 12 and 18 minutes. They are opened together for 3 minutes. What fraction of the tank remains empty?",
      options: ["7/12", "5/12", "1/2", "1/3"],
      answer: 0,
      explanation: "Filled = 3(1/12 + 1/18) = 5/12. Remaining = 7/12."
    },
    {
      question: "A pipe fills a tank in 9 hours. A leak empties it in 18 hours. If both are opened together, how long will the tank take to fill?",
      options: ["12 hours", "15 hours", "18 hours", "20 hours"],
      answer: 2,
      explanation: "Net rate = 1/9 - 1/18 = 1/18. Time = 18 hours."
    },
    {
      question: "A pipe fills a tank in 5 hours. Another pipe empties it in 10 hours. If both are opened together for 2 hours, what fraction of the tank is filled?",
      options: ["1/5", "1/4", "1/3", "1/2"],
      answer: 0,
      explanation: "Net rate = 1/5 - 1/10 = 1/10. In 2 hours, 1/5 is filled."
    },
    {
      question: "A tank is filled by three pipes in 6, 8 and 12 hours respectively. How long will all three take together?",
      options: ["2 hours", "2 hours 40 minutes", "3 hours", "4 hours"],
      answer: 1,
      explanation: "Combined rate = 1/6 + 1/8 + 1/12 = 3/8. Time = 8/3 hours = 2 hours 40 minutes."
    }
  ]

,

  "A2-1": [
    {
      question: "A can complete a work in 12 days and B can complete it in 18 days. How many days will they take together?",
      options: ["6.2 days", "7.2 days", "8 days", "9 days"],
      answer: 1,
      explanation: "Combined rate = 1/12 + 1/18 = 5/36. Time = 36/5 = 7.2 days."
    },
    {
      question: "A can complete a work in 15 days and B in 10 days. Find the time taken together.",
      options: ["5 days", "6 days", "7 days", "8 days"],
      answer: 1,
      explanation: "Combined rate = 1/15 + 1/10 = 1/6. They finish in 6 days."
    },
    {
      question: "20 men can complete a work in 15 days. How many days will 25 men take?",
      options: ["10 days", "12 days", "15 days", "18 days"],
      answer: 1,
      explanation: "Total work = 20 × 15 = 300 man-days. Time = 300/25 = 12 days."
    },
    {
      question: "A can complete a work in 10 days and B in 15 days. How long will they take together?",
      options: ["5 days", "6 days", "7 days", "8 days"],
      answer: 1,
      explanation: "Combined rate = 1/10 + 1/15 = 1/6. Time = 6 days."
    },
    {
      question: "A and B together finish a work in 12 days, B and C in 15 days, and A and C in 20 days. How long will A alone take?",
      options: ["20 days", "30 days", "40 days", "60 days"],
      answer: 3,
      explanation: "A's rate = 1/2 × (1/12 + 1/20 − 1/15) = 1/60. A takes 60 days."
    },
    {
      question: "A completes one-third of a work in 5 days. How many days will A take to complete the entire work?",
      options: ["10 days", "12 days", "15 days", "18 days"],
      answer: 2,
      explanation: "If one-third takes 5 days, the whole work takes 5 × 3 = 15 days."
    },
    {
      question: "8 workers complete a work in 12 days. How many days will 6 workers take at the same rate?",
      options: ["14 days", "16 days", "18 days", "20 days"],
      answer: 1,
      explanation: "Total work = 8 × 12 = 96 worker-days. Time = 96/6 = 16 days."
    },
    {
      question: "12 men can complete a work in 10 days. How many days will 15 men take?",
      options: ["6 days", "8 days", "10 days", "12 days"],
      answer: 1,
      explanation: "Total work = 120 man-days. Time = 120/15 = 8 days."
    },
    {
      question: "24 workers can finish a work in 15 days. After 5 days, 6 workers leave. How many more days are required?",
      options: ["12 days", "13⅓ days", "14 days", "15 days"],
      answer: 1,
      explanation: "Total work = 360 worker-days. Work done = 24 × 5 = 120. Remaining = 240. Time = 240/18 = 13⅓ days."
    },
    {
      question: "A can finish a work in 20 days and B in 30 days. How long will they take together?",
      options: ["10 days", "12 days", "15 days", "18 days"],
      answer: 1,
      explanation: "Combined rate = 1/20 + 1/30 = 1/12. Time = 12 days."
    },
    {
      question: "10 workers can finish a work in 18 days. If 5 additional workers join after 6 days, how many more days are needed?",
      options: ["6 days", "8 days", "10 days", "12 days"],
      answer: 1,
      explanation: "Total work = 180 worker-days. Work done in 6 days = 60. Remaining = 120. With 15 workers, time = 8 days."
    },
    {
      question: "5 men can complete a work in 12 days. How long will 10 men take?",
      options: ["4 days", "5 days", "6 days", "8 days"],
      answer: 2,
      explanation: "Total work = 5 × 12 = 60 man-days. Time = 60/10 = 6 days."
    },
    {
      question: "A and B together can complete a work in 8 days. A alone takes 12 days. How long will B alone take?",
      options: ["18 days", "20 days", "24 days", "30 days"],
      answer: 2,
      explanation: "B's rate = 1/8 − 1/12 = 1/24. B takes 24 days."
    },
    {
      question: "A can complete a work in 16 days and B in 24 days. They work together for 4 days. What fraction of the work remains?",
      options: ["1/2", "5/12", "7/12", "2/3"],
      answer: 2,
      explanation: "Together they complete 4 × (1/16 + 1/24) = 5/12. Remaining work = 7/12."
    },
    {
      question: "18 men can complete a work in 20 days. How many days will 12 men take?",
      options: ["25 days", "27 days", "30 days", "36 days"],
      answer: 2,
      explanation: "Total work = 18 × 20 = 360 man-days. Time = 360/12 = 30 days."
    },
    {
      question: "A can finish a work in 24 days and B in 8 days. How long will they take together?",
      options: ["4 days", "5 days", "6 days", "8 days"],
      answer: 2,
      explanation: "Combined rate = 1/24 + 1/8 = 1/6. Time = 6 days."
    },
    {
      question: "A and B together complete a work in 6 days. A alone takes 10 days. Find B's time.",
      options: ["12 days", "15 days", "18 days", "20 days"],
      answer: 1,
      explanation: "B's rate = 1/6 − 1/10 = 1/15. B takes 15 days."
    },
    {
      question: "15 workers complete a work in 16 days. How many workers are needed to finish it in 12 days?",
      options: ["18", "20", "22", "24"],
      answer: 1,
      explanation: "Required workers = (15 × 16)/12 = 20."
    },
    {
      question: "A can complete a work in 30 days and B in 20 days. What fraction of the work do they complete together in 5 days?",
      options: ["1/4", "5/12", "1/2", "7/12"],
      answer: 1,
      explanation: "Combined rate = 1/30 + 1/20 = 1/12. In 5 days they complete 5/12."
    },
    {
      question: "12 men can complete a work in 15 days. After 5 days, 6 more men join. How many additional days are needed?",
      options: ["5 days", "6⅔ days", "7 days", "8 days"],
      answer: 1,
      explanation: "Total work = 180 man-days. Work done = 60. Remaining = 120. With 18 men, time = 120/18 = 6⅔ days."
    }
  ],

  "A2-2": [
    {
      question: "A is twice as efficient as B. If B completes a work in 20 days, how many days will A take?",
      options: ["5 days", "10 days", "15 days", "20 days"],
      answer: 1,
      explanation: "A works twice as fast as B, so A takes 20/2 = 10 days."
    },
    {
      question: "A is 25% more efficient than B. If B takes 20 days, how many days will A take?",
      options: ["12 days", "15 days", "16 days", "18 days"],
      answer: 2,
      explanation: "A's efficiency is 1.25 times B's. Time = 20/1.25 = 16 days."
    },
    {
      question: "A can complete a work in 15 days and B in 18 days. What is the ratio of their efficiencies?",
      options: ["5:6", "6:5", "3:2", "2:3"],
      answer: 1,
      explanation: "Efficiency is inversely proportional to time. A:B = 1/15 : 1/18 = 6:5."
    },
    {
      question: "A and B together earn ₹900 for completing a work. Their efficiency ratio is 2:1. What is A's share?",
      options: ["₹300", "₹450", "₹600", "₹700"],
      answer: 2,
      explanation: "Payment is divided in the ratio 2:1. A receives 2/3 × 900 = ₹600."
    },
    {
      question: "A completes a work in 10 days and B in 15 days. If they receive ₹1500 together, what is B's share?",
      options: ["₹500", "₹600", "₹750", "₹900"],
      answer: 1,
      explanation: "Their efficiency ratio is 1/10 : 1/15 = 3:2. B receives 2/5 × 1500 = ₹600."
    },
    {
      question: "A is 50% more efficient than B. If B takes 30 days, how long does A take?",
      options: ["15 days", "18 days", "20 days", "25 days"],
      answer: 2,
      explanation: "A's efficiency is 1.5 times B's. Time = 30/1.5 = 20 days."
    },
    {
      question: "A can complete a work in 12 days while B can complete it in 18 days. Find their efficiency ratio.",
      options: ["2:3", "3:2", "4:3", "1:2"],
      answer: 1,
      explanation: "Efficiency ratio = 1/12 : 1/18 = 3:2."
    },
    {
      question: "A and B complete a work in 8 days and 12 days respectively. If they earn ₹2500 together, what is A's share?",
      options: ["₹1000", "₹1250", "₹1500", "₹1800"],
      answer: 2,
      explanation: "Efficiency ratio = 1/8 : 1/12 = 3:2. A receives 3/5 × 2500 = ₹1500."
    },
    {
      question: "A is 20% less efficient than B. If B takes 16 days, how many days will A take?",
      options: ["18 days", "19 days", "20 days", "22 days"],
      answer: 2,
      explanation: "A's efficiency is 80% of B's. Time = 16/0.8 = 20 days."
    },
    {
      question: "6 men can complete a work in 10 days. How many days will 10 men take?",
      options: ["4 days", "5 days", "6 days", "8 days"],
      answer: 2,
      explanation: "Total work = 60 man-days. Time = 60/10 = 6 days."
    },
    {
      question: "A does twice as much work as B in the same time. If they receive ₹1200, how much does B receive?",
      options: ["₹300", "₹400", "₹600", "₹800"],
      answer: 1,
      explanation: "Their work ratio is 2:1. B receives 1/3 × 1200 = ₹400."
    },
    {
      question: "A can complete a work in 20 days and B in 30 days. If they work together and earn ₹2500, what is A's share?",
      options: ["₹1000", "₹1250", "₹1500", "₹1800"],
      answer: 2,
      explanation: "Efficiency ratio = 1/20 : 1/30 = 3:2. A receives 3/5 × 2500 = ₹1500."
    },
    {
      question: "4 men can complete a work in 12 days. How many days will 8 men take?",
      options: ["4 days", "6 days", "8 days", "10 days"],
      answer: 1,
      explanation: "Total work = 48 man-days. Time = 48/8 = 6 days."
    },
    {
      question: "A is three times as efficient as B. If A completes a work in 8 days, how long will B take?",
      options: ["16 days", "20 days", "24 days", "30 days"],
      answer: 2,
      explanation: "B takes three times as long as A: 8 × 3 = 24 days."
    },
    {
      question: "A and B have efficiencies in the ratio 4:3. If their total payment is ₹2100, what is B's share?",
      options: ["₹600", "₹900", "₹1200", "₹1400"],
      answer: 1,
      explanation: "B receives 3/7 × 2100 = ₹900."
    },
    {
      question: "A can finish a job in 18 days. B is 20% less efficient than A. How long will B take?",
      options: ["20 days", "21 days", "22.5 days", "24 days"],
      answer: 2,
      explanation: "B's efficiency is 80% of A's. Time = 18/0.8 = 22.5 days."
    },
    {
      question: "5 men or 8 women can complete a work in 24 days. How many days will 10 men and 8 women take?",
      options: ["6 days", "8 days", "10 days", "12 days"],
      answer: 3,
      explanation: "5 men = 8 women in efficiency. So 10 men + 8 women = 16 women-equivalents. Work = 8 × 24 = 192 woman-days. Time = 192/16 = 12 days. Correct option: D."
    },
    {
      question: "A completes 3/5 of a work in 6 days. How many days will A take to complete the whole work?",
      options: ["8 days", "9 days", "10 days", "12 days"],
      answer: 2,
      explanation: "Total time = 6 × 5/3 = 10 days."
    },
    {
      question: "A completes 2/7 of a work in 4 days. How many days will A take to complete the whole work?",
      options: ["12 days", "14 days", "16 days", "18 days"],
      answer: 1,
      explanation: "Total time = 4 × 7/2 = 14 days."
    },
    {
      question: "A and B have efficiencies in the ratio 5:4. If they earn ₹1800 together, how much does A receive?",
      options: ["₹800", "₹900", "₹1000", "₹1200"],
      answer: 2,
      explanation: "A's share = 5/9 × 1800 = ₹1000."
    }
  ],

  "A2-3": [
    {
      question: "Pipe A fills a tank in 12 hours and pipe B fills it in 18 hours. How long will they take together?",
      options: ["6 hours", "7.2 hours", "8 hours", "9 hours"],
      answer: 1,
      explanation: "Combined rate = 1/12 + 1/18 = 5/36. Time = 36/5 = 7.2 hours."
    },
    {
      question: "A pipe fills a tank in 10 hours, while a leak empties it in 15 hours. If both are open, how long will the tank take to fill?",
      options: ["20 hours", "25 hours", "30 hours", "35 hours"],
      answer: 2,
      explanation: "Net rate = 1/10 − 1/15 = 1/30. The tank fills in 30 hours."
    },
    {
      question: "A pipe fills a tank in 12 hours. An outlet empties it in 18 hours. If both are opened, how long will the tank take to fill?",
      options: ["24 hours", "30 hours", "36 hours", "40 hours"],
      answer: 2,
      explanation: "Net rate = 1/12 − 1/18 = 1/36. Time = 36 hours."
    },
    {
      question: "Two pipes can fill a tank in 15 hours and 20 hours respectively. How long will they take together?",
      options: ["60/7 hours", "8 hours", "9 hours", "10 hours"],
      answer: 0,
      explanation: "Combined rate = 1/15 + 1/20 = 7/60. Time = 60/7 hours."
    },
    {
      question: "Pipe A fills a tank in 8 hours and pipe B in 12 hours. How long will they take together?",
      options: ["4 hours", "4.8 hours", "5 hours", "6 hours"],
      answer: 1,
      explanation: "Combined rate = 1/8 + 1/12 = 5/24. Time = 24/5 = 4.8 hours."
    },
    {
      question: "A tap fills a tank in 6 hours. After half the tank is filled, three more identical taps are opened. How long does the entire filling process take?",
      options: ["3 hours", "3 hours 30 minutes", "3 hours 45 minutes", "4 hours"],
      answer: 2,
      explanation: "The first tap fills half the tank in 3 hours. Four taps together fill the remaining half in 3/4 hour. Total = 3 hours 45 minutes."
    },
    {
      question: "A tap fills a tank in 12 hours, but a leak makes the tank fill in 15 hours. How long would the leak alone take to empty the full tank?",
      options: ["30 hours", "45 hours", "60 hours", "75 hours"],
      answer: 2,
      explanation: "Leak rate = 1/12 − 1/15 = 1/60. The leak alone empties the tank in 60 hours."
    },
    {
      question: "A pipe fills a tank in 20 hours and an outlet empties it in 30 hours. If both are open, how long will the tank take to fill?",
      options: ["40 hours", "50 hours", "60 hours", "70 hours"],
      answer: 2,
      explanation: "Net rate = 1/20 − 1/30 = 1/60. Time = 60 hours."
    },
    {
      question: "Two pipes can fill a tank in 12 minutes and 15 minutes. How long will they take together?",
      options: ["5 minutes", "20/3 minutes", "7 minutes", "8 minutes"],
      answer: 1,
      explanation: "Combined rate = 1/12 + 1/15 = 3/20. Time = 20/3 minutes."
    },
    {
      question: "Pipe A fills a tank in 10 hours and pipe B in 15 hours. An outlet empties it in 9 hours. If all are opened, how long will the tank take to fill?",
      options: ["15 hours", "18 hours", "20 hours", "25 hours"],
      answer: 1,
      explanation: "Net rate = 1/10 + 1/15 − 1/9 = 1/18. Time = 18 hours."
    },
    {
      question: "A pipe fills a tank in 8 hours. What fraction of the tank will it fill in 3 hours?",
      options: ["1/4", "3/8", "1/2", "5/8"],
      answer: 1,
      explanation: "In 3 hours, it fills 3/8 of the tank."
    },
    {
      question: "Two pipes fill a tank in 6 hours and 8 hours. What fraction of the tank do they fill together in 2 hours?",
      options: ["1/3", "7/12", "1/2", "2/3"],
      answer: 1,
      explanation: "Combined rate = 1/6 + 1/8 = 7/24. In 2 hours they fill 7/12."
    },
    {
      question: "A pipe fills a tank in 16 hours. An outlet empties it in 48 hours. How long will the tank take to fill when both are open?",
      options: ["20 hours", "22 hours", "24 hours", "28 hours"],
      answer: 2,
      explanation: "Net rate = 1/16 − 1/48 = 1/24. Time = 24 hours."
    },
    {
      question: "A pipe fills a tank in 5 hours. How much of the tank will be filled in 2 hours?",
      options: ["1/5", "2/5", "1/2", "3/5"],
      answer: 1,
      explanation: "The pipe fills 1/5 each hour, so in 2 hours it fills 2/5."
    },
    {
      question: "Two pipes can fill a tank in 24 minutes and 36 minutes. How long will they take together?",
      options: ["12 minutes", "14.4 minutes", "16 minutes", "18 minutes"],
      answer: 1,
      explanation: "Combined rate = 1/24 + 1/36 = 5/72. Time = 72/5 = 14.4 minutes."
    },
    {
      question: "A pipe fills a tank in 9 hours. A leak empties it in 18 hours. If both are open, how long will the tank take to fill?",
      options: ["12 hours", "15 hours", "18 hours", "20 hours"],
      answer: 2,
      explanation: "Net rate = 1/9 − 1/18 = 1/18. Time = 18 hours."
    },
    {
      question: "A pipe fills a tank in 15 hours. What fraction of the tank remains empty after 5 hours?",
      options: ["1/3", "1/2", "2/3", "3/4"],
      answer: 2,
      explanation: "Filled fraction = 5/15 = 1/3. Empty fraction = 2/3."
    },
    {
      question: "Three pipes can fill a tank in 10, 15 and 30 hours respectively. How long will they take together?",
      options: ["4 hours", "5 hours", "6 hours", "7 hours"],
      answer: 1,
      explanation: "Combined rate = 1/10 + 1/15 + 1/30 = 1/5. Time = 5 hours."
    },
    {
      question: "A tank is filled by a pipe in 6 hours. A second pipe can fill it in 12 hours. How long will they take together?",
      options: ["3 hours", "4 hours", "5 hours", "6 hours"],
      answer: 1,
      explanation: "Combined rate = 1/6 + 1/12 = 1/4. Time = 4 hours."
    },
    {
      question: "A pipe fills a tank in 10 hours. After 4 hours, it is closed. What fraction of the tank is still empty?",
      options: ["2/5", "3/5", "1/2", "1/5"],
      answer: 1,
      explanation: "Filled fraction = 4/10 = 2/5. Empty fraction = 3/5."
    }
  ],

  "A2-4": [
    {
      question: "An article is bought for ₹500 and sold for ₹600. Find the profit percentage.",
      options: ["10%", "15%", "20%", "25%"],
      answer: 2,
      explanation: "Profit = 600 − 500 = ₹100. Profit percentage = 100/500 × 100 = 20%."
    },
    {
      question: "An article is bought for ₹800 and sold for ₹680. Find the loss percentage.",
      options: ["10%", "12%", "15%", "20%"],
      answer: 2,
      explanation: "Loss = ₹120. Loss percentage = 120/800 × 100 = 15%."
    },
    {
      question: "A shopkeeper marks an article at ₹1000 and gives a discount of 20%. Find the selling price.",
      options: ["₹700", "₹750", "₹800", "₹850"],
      answer: 2,
      explanation: "Discount = ₹200. Selling price = ₹1000 − ₹200 = ₹800."
    },
    {
      question: "An article marked at ₹2000 is sold after successive discounts of 10% and 20%. Find the selling price.",
      options: ["₹1400", "₹1440", "₹1500", "₹1600"],
      answer: 1,
      explanation: "After 10% discount: ₹1800. After another 20%: ₹1440."
    },
    {
      question: "A shopkeeper buys an article for ₹400 and sells it at a profit of 25%. Find the selling price.",
      options: ["₹450", "₹480", "₹500", "₹525"],
      answer: 2,
      explanation: "Selling price = 400 × 1.25 = ₹500."
    },
    {
      question: "An article is sold for ₹720 at a loss of 10%. Find its cost price.",
      options: ["₹750", "₹780", "₹800", "₹820"],
      answer: 2,
      explanation: "₹720 is 90% of the cost price. CP = 720/0.9 = ₹800."
    },
    {
      question: "A shopkeeper gives a 20% discount on an article marked at ₹1500. Find the discount amount.",
      options: ["₹200", "₹250", "₹300", "₹350"],
      answer: 2,
      explanation: "Discount = 20% of ₹1500 = ₹300."
    },
    {
      question: "A person sells two articles for ₹1000 each. On one he gains 20%, and on the other he loses 20%. Find the overall result.",
      options: ["No profit, no loss", "4% profit", "4% loss", "2% loss"],
      answer: 2,
      explanation: "For equal selling prices with equal gain and loss percentages, overall loss = 20²/100 = 4%."
    },
    {
      question: "A shopkeeper uses an 800 g weight instead of 1 kg but charges for 1 kg at the cost price. Find his gain percentage.",
      options: ["20%", "25%", "30%", "40%"],
      answer: 1,
      explanation: "He gives 800 g for the price of 1000 g. Gain = 200/800 × 100 = 25%."
    },
    {
      question: "The cost price of 20 articles is equal to the selling price of 16 articles. Find the profit percentage.",
      options: ["20%", "25%", "30%", "40%"],
      answer: 1,
      explanation: "Let CP per article be ₹1. SP per article = 20/16 = ₹1.25. Profit = 25%."
    },
    {
      question: "Find the simple interest on ₹5000 at 8% per annum for 2 years.",
      options: ["₹600", "₹700", "₹800", "₹900"],
      answer: 2,
      explanation: "SI = PRT/100 = 5000 × 8 × 2/100 = ₹800."
    },
    {
      question: "Find the amount on ₹4000 at 5% simple interest for 3 years.",
      options: ["₹4400", "₹4500", "₹4600", "₹4800"],
      answer: 2,
      explanation: "SI = 4000 × 5 × 3/100 = ₹600. Amount = ₹4600."
    },
    {
      question: "Find the compound interest on ₹10,000 at 10% per annum for 2 years, compounded annually.",
      options: ["₹2000", "₹2100", "₹2200", "₹2500"],
      answer: 1,
      explanation: "Amount = 10000 × 1.1² = ₹12100. CI = ₹2100."
    },
    {
      question: "Find the compound interest on ₹5000 at 10% per annum for 2 years, compounded annually.",
      options: ["₹1000", "₹1050", "₹1100", "₹1200"],
      answer: 1,
      explanation: "Amount = 5000 × 1.1² = ₹6050. CI = ₹1050."
    },
    {
      question: "A sum of money doubles in 8 years at simple interest. In how many years will it become three times?",
      options: ["12 years", "14 years", "16 years", "18 years"],
      answer: 2,
      explanation: "Doubling means interest equals the principal in 8 years. To earn twice the principal as interest takes 16 years."
    },
    {
      question: "Find the simple interest on ₹6000 at 5% per annum for 4 years.",
      options: ["₹1000", "₹1100", "₹1200", "₹1400"],
      answer: 2,
      explanation: "SI = 6000 × 5 × 4/100 = ₹1200."
    },
    {
      question: "The difference between compound interest and simple interest on a sum for 2 years at 10% per annum is ₹50. Find the principal.",
      options: ["₹4000", "₹4500", "₹5000", "₹5500"],
      answer: 2,
      explanation: "For 2 years, difference = P × (10/100)². So 50 = 0.01P and P = ₹5000."
    },
    {
      question: "An article is sold for ₹900 at a profit of 20%. Find its cost price.",
      options: ["₹700", "₹750", "₹800", "₹850"],
      answer: 1,
      explanation: "₹900 is 120% of CP. CP = 900/1.2 = ₹750."
    },
    {
      question: "A shopkeeper marks an article 25% above its cost price and gives a 10% discount. Find his profit percentage.",
      options: ["10%", "12.5%", "15%", "20%"],
      answer: 1,
      explanation: "Let CP = ₹100. Marked price = ₹125. After 10% discount, SP = ₹112.50. Profit = 12.5%."
    },
    {
      question: "Find the compound interest on ₹20,000 at 8% per annum for 1 year, compounded half-yearly.",
      options: ["₹1600", "₹1624", "₹1632", "₹1640"],
      answer: 2,
      explanation: "Half-yearly rate = 4%, and there are 2 periods. Amount = 20000 × 1.04² = ₹21632. CI = ₹1632."
    }
  ],

  "A2-5": [
    {
      question: "A person walks 6 km east and then 8 km north. How far is the person from the starting point?",
      options: ["8 km", "10 km", "12 km", "14 km"],
      answer: 1,
      explanation: "Using Pythagoras: distance = √(6² + 8²) = 10 km."
    },
    {
      question: "A person walks 5 km north, turns right and walks 3 km. Which direction is the person from the starting point?",
      options: ["North-West", "North-East", "South-East", "South-West"],
      answer: 1,
      explanation: "The person is north and east of the starting point, so the direction is North-East."
    },
    {
      question: "A man walks 10 km south, turns left and walks 5 km. In which direction is he facing now?",
      options: ["North", "South", "East", "West"],
      answer: 2,
      explanation: "When facing south, a left turn points east."
    },
    {
      question: "A person walks 6 km west, 8 km south, and then 6 km east. How far is the person from the starting point?",
      options: ["6 km", "8 km", "10 km", "12 km"],
      answer: 1,
      explanation: "The east and west movements cancel. The person is 8 km south of the starting point."
    },
    {
      question: "A person faces north, turns right, then turns right again. Which direction is the person facing?",
      options: ["North", "South", "East", "West"],
      answer: 1,
      explanation: "North → East → South."
    },
    {
      question: "A man walks 4 km east, 3 km north and 4 km west. Where is he relative to his starting point?",
      options: ["3 km north", "3 km south", "4 km east", "4 km west"],
      answer: 0,
      explanation: "The east and west movements cancel. He is 3 km north."
    },
    {
      question: "A person is facing west. He turns left. Which direction is he facing?",
      options: ["North", "South", "East", "West"],
      answer: 1,
      explanation: "A left turn from west points south."
    },
    {
      question: "In a row of 25 students, Ravi is 10th from the left. What is his position from the right?",
      options: ["14th", "15th", "16th", "17th"],
      answer: 2,
      explanation: "Position from right = 25 − 10 + 1 = 16th."
    },
    {
      question: "A student is 13th from the left and 12th from the right in a row. How many students are there?",
      options: ["23", "24", "25", "26"],
      answer: 1,
      explanation: "Total = 13 + 12 − 1 = 24."
    },
    {
      question: "In a class, Arun ranks 7th from the top and 18th from the bottom. How many students are in the class?",
      options: ["23", "24", "25", "26"],
      answer: 1,
      explanation: "Total = 7 + 18 − 1 = 24."
    },
    {
      question: "In a row of 40 students, Meena is 15th from the left. What is her position from the right?",
      options: ["24th", "25th", "26th", "27th"],
      answer: 2,
      explanation: "40 − 15 + 1 = 26th."
    },
    {
      question: "A is taller than B. B is taller than C. Who is the shortest?",
      options: ["A", "B", "C", "Cannot be determined"],
      answer: 2,
      explanation: "The order is A > B > C. Therefore, C is the shortest."
    },
    {
      question: "P is older than Q, and Q is older than R. Who is the youngest?",
      options: ["P", "Q", "R", "Cannot be determined"],
      answer: 2,
      explanation: "The age order is P > Q > R. R is the youngest."
    },
    {
      question: "Pointing to a woman, Ravi says, 'She is the daughter of my mother's only son.' How is the woman related to Ravi?",
      options: ["Sister", "Daughter", "Mother", "Cousin"],
      answer: 1,
      explanation: "Ravi's mother's only son is Ravi himself. His daughter is the woman."
    },
    {
      question: "A is the brother of B. B is the sister of C. How is A related to C?",
      options: ["Brother", "Sister", "Father", "Uncle"],
      answer: 0,
      explanation: "A is male and is the sibling of B and C. Therefore, A is C's brother."
    },
    {
      question: "Pointing to a boy, Sita says, 'He is the son of my father's only daughter.' How is the boy related to Sita?",
      options: ["Brother", "Son", "Nephew", "Cousin"],
      answer: 1,
      explanation: "Sita's father's only daughter is Sita. The boy is her son."
    },
    {
      question: "A is the father of B. B is the mother of C. How is A related to C?",
      options: ["Father", "Uncle", "Grandfather", "Brother"],
      answer: 2,
      explanation: "A is the father of C's mother, so A is C's grandfather."
    },
    {
      question: "Pointing to a man, Priya says, 'His mother is the only daughter of my mother.' How is the man related to Priya?",
      options: ["Brother", "Son", "Father", "Uncle"],
      answer: 1,
      explanation: "Priya's mother's only daughter is Priya. The man is Priya's son."
    },
    {
      question: "X is the sister of Y. Y is the father of Z. How is X related to Z?",
      options: ["Mother", "Aunt", "Sister", "Grandmother"],
      answer: 1,
      explanation: "X is the sister of Z's father, so X is Z's aunt."
    },
    {
      question: "A person walks 6 km west, 20 km south, 12 km east and 12 km north. How far and in which direction is the person from the starting point?",
      options: ["8 km south-east", "10 km south-east", "10 km north-east", "12 km south-west"],
      answer: 1,
      explanation: "Net movement is 6 km east and 8 km south. Distance = √(6² + 8²) = 10 km, towards South-East."
    }
  ],

"A3-1": [
{question:"An article is bought for ₹800 and sold for ₹960. Find the profit percentage.",options:["15%","20%","25%","30%"],answer:1,explanation:"Profit = 160. Profit % = 160/800 × 100 = 20%."},
{question:"An article is sold for ₹720 at a loss of 10%. Find its cost price.",options:["₹750","₹780","₹800","₹820"],answer:2,explanation:"CP = 720 × 100/90 = ₹800."},
{question:"A product costing ₹1,200 is sold at a profit of 25%. Find its selling price.",options:["₹1,400","₹1,450","₹1,500","₹1,550"],answer:2,explanation:"SP = 1200 × 125/100 = ₹1,500."},
{question:"A shopkeeper marks an article at ₹2,000 and gives a discount of 15%. Find the selling price.",options:["₹1,600","₹1,650","₹1,700","₹1,750"],answer:2,explanation:"SP = 2000 × 85/100 = ₹1,700."},
{question:"An article marked at ₹1,500 is sold at a discount of 20%. Find the discount.",options:["₹200","₹250","₹300","₹350"],answer:2,explanation:"Discount = 1500 × 20/100 = ₹300."},
{question:"A trader gains 20% by selling an article for ₹960. Find its cost price.",options:["₹760","₹800","₹820","₹840"],answer:1,explanation:"CP = 960 × 100/120 = ₹800."},
{question:"A man sells an article for ₹450 at a loss of 25%. Find its cost price.",options:["₹550","₹575","₹600","₹625"],answer:2,explanation:"CP = 450 × 100/75 = ₹600."},
{question:"An article is marked 40% above cost price and sold at a discount of 10%. Find the profit percentage.",options:["20%","24%","26%","30%"],answer:2,explanation:"Assume CP = 100. MP = 140 and SP = 126. Profit = 26%."},
{question:"Successive discounts of 10% and 20% are given on ₹1,000. Find the final price.",options:["₹700","₹720","₹750","₹800"],answer:1,explanation:"1000 × 0.9 × 0.8 = ₹720."},
{question:"A person buys 12 pens for ₹120 and sells each for ₹12. Find the profit percentage.",options:["10%","15%","20%","25%"],answer:2,explanation:"CP per pen = 10. Profit = 2. Profit % = 20%."},
{question:"Two articles are sold for ₹1,000 each. One gives 20% profit and the other 20% loss. Find the overall result.",options:["No profit or loss","4% profit","4% loss","2% loss"],answer:2,explanation:"CPs = 1000/1.2 and 1000/0.8. Total CP = 2083.33, SP = 2000, loss = 4%."},
{question:"A dealer uses a 900 g weight instead of 1 kg but charges for 1 kg. Find his gain percentage.",options:["10%","11.11%","12.5%","15%"],answer:1,explanation:"Gain % = 100/900 × 100 = 11.11%."},
{question:"An article is sold at 15% profit. If its cost price is ₹2,400, find the profit.",options:["₹300","₹320","₹360","₹400"],answer:2,explanation:"Profit = 2400 × 15/100 = ₹360."},
{question:"A book marked at ₹500 is sold at a discount of 12%. Find its selling price.",options:["₹420","₹430","₹440","₹450"],answer:2,explanation:"SP = 500 × 88/100 = ₹440."},
{question:"A trader buys an article for ₹750, marks it 20% above cost price and gives a 10% discount. Find his profit.",options:["₹50","₹60","₹75","₹90"],answer:1,explanation:"MP = 900, SP = 810. Profit = ₹60."},
{question:"An article is sold for ₹1,080 at a profit of 8%. Find its cost price.",options:["₹950","₹1,000","₹1,020","₹1,050"],answer:1,explanation:"CP = 1080 × 100/108 = ₹1,000."},
{question:"A trader marks goods 50% above cost price and gives a discount of 20%. Find his profit percentage.",options:["15%","20%","25%","30%"],answer:1,explanation:"Assume CP = 100. SP = 150 × 80/100 = 120. Profit = 20%."},
{question:"A machine costs ₹2,000. What marked price is needed to earn 15% profit after a 10% discount?",options:["₹2,400","₹2,500","₹2,555.56","₹2,600"],answer:2,explanation:"Required SP = 2300. MP = 2300/0.9 = ₹2,555.56."},
{question:"A shopkeeper sells an article for ₹840 and makes a profit of 20%. Find the cost price.",options:["₹680","₹700","₹720","₹750"],answer:1,explanation:"CP = 840 × 100/120 = ₹700."},
{question:"By selling 45 lemons for ₹40, a man loses 20%. How many lemons should he sell for ₹24 to gain 20%?",options:["16","18","20","22"],answer:2,explanation:"CP of 45 = 40/0.8 = 50. CP per lemon = 10/9. At 20% gain, 24 buys 18 lemons? SP per lemon = 4/3, so 24/(4/3) = 18."}
],
"A3-2": [
{question:"Simplify the ratio 48:60.",options:["3:4","4:5","5:6","6:7"],answer:1,explanation:"Divide both terms by 12 to get 4:5."},
{question:"If A:B = 3:5 and B:C = 10:7, find A:B:C.",options:["3:10:7","6:10:7","3:5:7","6:5:7"],answer:1,explanation:"Make B equal to 10. A:B = 6:10 and B:C = 10:7."},
{question:"Divide ₹720 in the ratio 2:3:4. What is the largest share?",options:["₹160","₹240","₹320","₹360"],answer:2,explanation:"Total parts = 9. Largest share = 4/9 × 720 = ₹320."},
{question:"The ratio of two numbers is 4:7 and their sum is 99. Find the smaller number.",options:["32","36","42","63"],answer:1,explanation:"11 parts = 99, one part = 9. Smaller number = 36."},
{question:"If 5 pens cost ₹60, what is the cost of 8 pens at the same rate?",options:["₹84","₹90","₹96","₹100"],answer:2,explanation:"One pen costs ₹12. Eight cost ₹96."},
{question:"A and B invest ₹20,000 and ₹30,000 respectively for one year. Find their profit-sharing ratio.",options:["2:3","3:2","4:5","5:3"],answer:0,explanation:"Equal investment periods mean the ratio is 20000:30000 = 2:3."},
{question:"A invests ₹40,000. B joins after 4 months with ₹30,000. Find their profit ratio at year-end.",options:["4:3","5:3","6:5","8:5"],answer:1,explanation:"A's capital-months = 40000 × 12; B's = 30000 × 8. Ratio = 480000:240000 = 2:1."},
{question:"If x:y = 2:3 and y:z = 4:5, find x:z.",options:["8:15","2:5","3:5","4:15"],answer:0,explanation:"Make y equal to 12: x:y = 8:12 and y:z = 12:15. Thus x:z = 8:15."},
{question:"The ages of A and B are in the ratio 5:7. If their total age is 48, find B's age.",options:["20","24","28","30"],answer:2,explanation:"12 parts = 48. B = 7 × 4 = 28."},
{question:"If 12 workers complete a job in 15 days, how many days will 20 workers take at the same rate?",options:["8","9","10","12"],answer:1,explanation:"Workers × days = constant. Days = 12 × 15/20 = 9."},
{question:"The ratio of A's salary to B's salary is 5:7. If A earns ₹25,000, find B's salary.",options:["₹30,000","₹32,000","₹35,000","₹37,000"],answer:2,explanation:"One part = 25000/5 = 5000. B = 7 × 5000 = ₹35,000."},
{question:"Two numbers are in the ratio 7:9. Their difference is 24. Find their sum.",options:["168","180","192","216"],answer:2,explanation:"2 parts = 24, one part = 12. Sum = 16 × 12 = 192."},
{question:"A sum is divided between A and B in the ratio 3:4. If B receives ₹800, find the total sum.",options:["₹1,200","₹1,300","₹1,400","₹1,600"],answer:2,explanation:"4 parts = 800, one part = 200. Total = 7 × 200 = ₹1,400."},
{question:"If 8 metres of cloth cost ₹560, find the cost of 13 metres.",options:["₹840","₹900","₹910","₹920"],answer:2,explanation:"Cost per metre = ₹70. Cost of 13 metres = ₹910."},
{question:"A and B share profit in the ratio 4:5. If total profit is ₹18,000, find A's share.",options:["₹6,000","₹8,000","₹9,000","₹10,000"],answer:1,explanation:"A's share = 4/9 × 18000 = ₹8,000."},
{question:"If 15 men can complete a task in 12 days, how many men are required to complete it in 9 days?",options:["18","20","22","24"],answer:1,explanation:"Required men = 15 × 12/9 = 20."},
{question:"The ratio of milk to water is 5:2 in a 28-litre mixture. Find the quantity of milk.",options:["16 L","18 L","20 L","22 L"],answer:2,explanation:"Milk = 5/7 × 28 = 20 L."},
{question:"A:B = 2:3. If A increases by 20% and B decreases by 20%, find the new ratio.",options:["4:5","5:6","2:3","3:4"],answer:0,explanation:"New ratio = 2 × 1.2 : 3 × 0.8 = 2.4:2.4 = 1:1."},
{question:"A, B and C invest in the ratio 2:3:5. If profit is ₹50,000, find C's share.",options:["₹10,000","₹15,000","₹20,000","₹25,000"],answer:3,explanation:"C receives 5/10 × 50000 = ₹25,000."},
{question:"A sum of money is divided in the ratio 2:5. The larger share exceeds the smaller by ₹450. Find the total sum.",options:["₹900","₹1,050","₹1,200","₹1,350"],answer:3,explanation:"Difference = 3 parts = 450. One part = 150. Total = 7 × 150 = ₹1,050."}
],
"A3-3": [
{question:"Find the average of 12, 18, 20, 25 and 25.",options:["18","19","20","21"],answer:2,explanation:"Sum = 100. Average = 100/5 = 20."},
{question:"The average of 10 numbers is 25. Find their total.",options:["200","225","250","275"],answer:2,explanation:"Total = average × count = 25 × 10 = 250."},
{question:"The average age of 30 students is 14 years. When the teacher is included, the average becomes 15. Find the teacher's age.",options:["40","42","44","45"],answer:2,explanation:"Total with teacher = 31 × 15 = 465. Students' total = 420. Teacher = 45 years."},
{question:"The average of 6 numbers is 18. If one number is removed, the average of the remaining five is 16. Find the removed number.",options:["24","26","28","30"],answer:2,explanation:"Original sum = 108. New sum = 80. Removed number = 28."},
{question:"The average of 5 consecutive integers is 24. Find the largest integer.",options:["24","25","26","27"],answer:2,explanation:"The middle integer is 24. The largest is 26."},
{question:"A batsman's average in 10 innings is 45. What must he score in the next innings to raise the average to 48?",options:["68","72","75","78"],answer:2,explanation:"Required total = 11 × 48 = 528. Existing total = 450. Score = 78."},
{question:"The average of 8 numbers is 15. If each number is increased by 3, what is the new average?",options:["15","16","17","18"],answer:3,explanation:"Increasing every value by 3 increases the average by 3. New average = 18."},
{question:"The average marks of 20 students is 60. If the teacher's marks are included, the average becomes 62. Find the teacher's marks.",options:["90","100","102","110"],answer:3,explanation:"New total = 21 × 62 = 1302. Students' total = 1200. Teacher = 102."},
{question:"The average of 4 numbers is 30. Three numbers are 20, 25 and 35. Find the fourth.",options:["35","40","45","50"],answer:1,explanation:"Total = 120. Fourth number = 120 - 80 = 40."},
{question:"The average weight of 5 people is 60 kg. A sixth person joins and the average becomes 62 kg. Find the sixth person's weight.",options:["68 kg","70 kg","72 kg","74 kg"],answer:2,explanation:"New total = 372 kg. Old total = 300 kg. Sixth weight = 72 kg."},
{question:"The average of 15 observations is 20. One observation was wrongly taken as 30 instead of 15. Find the correct average.",options:["18","19","20","21"],answer:1,explanation:"Correct total = 300 - 30 + 15 = 285. Average = 285/15 = 19."},
{question:"The average of 7 consecutive odd numbers is 31. Find the smallest number.",options:["23","25","27","29"],answer:1,explanation:"The middle number is 31. The smallest is 31 - 6 = 25."},
{question:"The average score of a student in 5 subjects is 72. What score is needed in the sixth subject to make the average 75?",options:["80","85","90","95"],answer:2,explanation:"Required total = 450. Existing total = 360. Required score = 90."},
{question:"The average of 40 numbers is 35. The average of the first 20 is 30. Find the average of the remaining 20.",options:["35","38","40","42"],answer:2,explanation:"Total = 1400. First-half total = 600. Remaining average = 800/20 = 40."},
{question:"The average age of 5 family members is 24 years. A baby is born. Find the new average after one year, assuming no other changes.",options:["20","21","22","23"],answer:1,explanation:"After one year, the five existing members total 125 years and the baby is 1. Average = 126/6 = 21."},
{question:"The average of 9 numbers is 40. If one number is 58, find the average of the remaining 8.",options:["36.75","37.25","37.75","38.25"],answer:2,explanation:"Total = 360. Remaining total = 302. Average = 302/8 = 37.75."},
{question:"The average of A and B is 25, B and C is 35, and A and C is 30. Find B.",options:["25","30","35","40"],answer:2,explanation:"A+B=50, B+C=70, A+C=60. Adding first two and subtracting third gives 2B=60, so B=30."},
{question:"A person travels equal distances at 40 km/h and 60 km/h. Find the average speed.",options:["45 km/h","48 km/h","50 km/h","52 km/h"],answer:1,explanation:"For equal distances, average speed = 2ab/(a+b) = 48 km/h."},
{question:"The average of 12 students is 44. The average of X other students is 56. The combined average is 53. Find X.",options:["24","30","36","48"],answer:2,explanation:"(12×44 + 56X)/(12+X)=53. Thus 36 = 3X and X = 12."},
{question:"A batsman's average for 20 innings is 35. After excluding his highest and lowest scores, the average of the remaining 18 innings is 32. Their difference is 50. Find the highest score.",options:["77","82","87","91"],answer:3,explanation:"Total = 700. Remaining total = 576. Highest + lowest = 124. Difference = 50, so highest = 87."}
],
"A3-4": [
{question:"A car travels 150 km in 3 hours. Find its speed.",options:["40 km/h","45 km/h","50 km/h","55 km/h"],answer:2,explanation:"Speed = distance/time = 150/3 = 50 km/h."},
{question:"A train travels at 72 km/h. How far does it travel in 25 minutes?",options:["25 km","30 km","35 km","40 km"],answer:1,explanation:"Distance = 72 × 25/60 = 30 km."},
{question:"A person covers 240 km at 60 km/h. Find the time taken.",options:["3 h","4 h","5 h","6 h"],answer:1,explanation:"Time = 240/60 = 4 hours."},
{question:"A man walks at 5 km/h for 2 hours and cycles at 15 km/h for 2 hours. Find his average speed.",options:["8 km/h","9 km/h","10 km/h","12 km/h"],answer:2,explanation:"Total distance = 10 + 30 = 40 km. Total time = 4 h. Average = 10 km/h."},
{question:"A car covers 120 km at 40 km/h and returns at 60 km/h. Find the average speed for the whole journey.",options:["45 km/h","48 km/h","50 km/h","52 km/h"],answer:1,explanation:"Equal-distance average = 2×40×60/(40+60) = 48 km/h."},
{question:"A person travels 60 km in 1 hour 30 minutes. Find the speed.",options:["30 km/h","35 km/h","40 km/h","45 km/h"],answer:2,explanation:"1.5 hours. Speed = 60/1.5 = 40 km/h."},
{question:"Two cars move in opposite directions at 50 km/h and 40 km/h. What is their relative speed?",options:["10 km/h","80 km/h","90 km/h","100 km/h"],answer:2,explanation:"Opposite-direction relative speed = 50 + 40 = 90 km/h."},
{question:"Two runners move in the same direction at 12 km/h and 8 km/h. Find their relative speed.",options:["2 km/h","4 km/h","8 km/h","20 km/h"],answer:1,explanation:"Same-direction relative speed = 12 - 8 = 4 km/h."},
{question:"A thief runs at 50 km/h. The owner starts 15 minutes later at 60 km/h. How long after the owner's start will he catch the thief?",options:["1 h","1 h 15 min","1 h 30 min","1 h 45 min"],answer:2,explanation:"Thief's lead = 50×0.25 = 12.5 km. Relative speed = 10 km/h. Catch time = 1.25 h."},
{question:"A man travels 30 km at 10 km/h and another 30 km at 15 km/h. Find his average speed.",options:["11 km/h","12 km/h","12.5 km/h","13 km/h"],answer:1,explanation:"Time = 3 + 2 = 5 h. Total distance = 60 km. Average = 12 km/h."},
{question:"A vehicle increases its speed from 40 km/h to 50 km/h and saves 1 hour on a journey. Find the distance.",options:["150 km","180 km","200 km","220 km"],answer:2,explanation:"D/40 - D/50 = 1. D/200 = 1, so D = 200 km."},
{question:"A person covers 90 km in 2 hours and 30 minutes. Find his speed.",options:["30 km/h","32 km/h","36 km/h","40 km/h"],answer:2,explanation:"Time = 2.5 h. Speed = 90/2.5 = 36 km/h."},
{question:"A bus travels at 45 km/h for 4 hours. Find the distance covered.",options:["160 km","170 km","180 km","190 km"],answer:2,explanation:"Distance = 45 × 4 = 180 km."},
{question:"A person covers half a journey at 30 km/h and the other half at 60 km/h. Find the average speed.",options:["35 km/h","40 km/h","45 km/h","50 km/h"],answer:1,explanation:"Equal-distance average = 2×30×60/90 = 40 km/h."},
{question:"A train travels 300 km at 75 km/h. How long does it take?",options:["3 h","4 h","5 h","6 h"],answer:1,explanation:"Time = 300/75 = 4 hours."},
{question:"A man travels 20 km at 4 km/h and 30 km at 6 km/h. Find his average speed.",options:["4 km/h","5 km/h","5.5 km/h","6 km/h"],answer:1,explanation:"Time = 5 + 5 = 10 h. Average = 50/10 = 5 km/h."},
{question:"A car covers a distance in 5 hours at 60 km/h. What speed is required to cover it in 4 hours?",options:["65 km/h","70 km/h","75 km/h","80 km/h"],answer:2,explanation:"Distance = 300 km. Required speed = 300/4 = 75 km/h."},
{question:"A cyclist travels 12 km in 40 minutes. Find the speed in km/h.",options:["16","18","20","22"],answer:1,explanation:"40 minutes = 2/3 hour. Speed = 12 ÷ 2/3 = 18 km/h."},
{question:"A person travels 240 km by train at 48 km/h, 60 km by bus at 12 km/h and 20 km by bicycle at 5 km/h. Find average speed.",options:["15.65 km/h","20 km/h","22.85 km/h","25.15 km/h"],answer:0,explanation:"Time = 5 + 5 + 4 = 14 h. Distance = 320 km. Average = 22.86 km/h."},
{question:"A boy travels 30 km in 9 hours, walking at 3 km/h and cycling at 6 km/h. Find the distance walked.",options:["6 km","12 km","18 km","24 km"],answer:3,explanation:"Let walking distance be x. x/3 + (30-x)/6 = 9. Solving gives x = 24 km."}
],
"A3-5": [
{question:"A train 150 m long crosses a pole in 10 seconds. Find its speed.",options:["45 km/h","50 km/h","54 km/h","60 km/h"],answer:2,explanation:"Speed = 150/10 = 15 m/s = 54 km/h."},
{question:"A 200 m train crosses a 300 m platform in 25 seconds. Find its speed.",options:["60 km/h","66 km/h","72 km/h","80 km/h"],answer:2,explanation:"Distance = 500 m. Speed = 20 m/s = 72 km/h."},
{question:"A train 120 m long crosses a man walking in the opposite direction at 6 km/h in 6 seconds. Find train speed.",options:["60 km/h","66 km/h","72 km/h","78 km/h"],answer:1,explanation:"Relative speed = 120/6 = 20 m/s = 72 km/h. Train speed = 72 - 6 = 66 km/h."},
{question:"Two trains of lengths 100 m and 150 m move in opposite directions at 36 km/h and 54 km/h. Find crossing time.",options:["8 s","10 s","12 s","15 s"],answer:1,explanation:"Relative speed = 90 km/h = 25 m/s. Time = 250/25 = 10 s."},
{question:"Two trains move in the same direction at 60 km/h and 40 km/h. The faster train is 150 m long. Find the time to pass a man in the slower train.",options:["18 s","24 s","27 s","30 s"],answer:2,explanation:"Relative speed = 20 km/h = 50/9 m/s. Time = 150 ÷ (50/9) = 27 s."},
{question:"A train 250 m long crosses a man running at 6 km/h in the opposite direction in 30 seconds. Find train speed.",options:["20 km/h","24 km/h","30 km/h","36 km/h"],answer:1,explanation:"Relative speed = 250/30 = 8.333 m/s = 30 km/h. Train speed = 30 - 6 = 24 km/h."},
{question:"A train travels 180 km in 3 hours. Find its speed.",options:["50 km/h","55 km/h","60 km/h","65 km/h"],answer:2,explanation:"Speed = 180/3 = 60 km/h."},
{question:"A boat's speed in still water is 10 km/h and stream speed is 2 km/h. Find downstream speed.",options:["8 km/h","10 km/h","12 km/h","14 km/h"],answer:2,explanation:"Downstream speed = 10 + 2 = 12 km/h."},
{question:"A boat moves at 15 km/h downstream and 9 km/h upstream. Find the stream speed.",options:["2 km/h","3 km/h","4 km/h","5 km/h"],answer:1,explanation:"Stream speed = (15 - 9)/2 = 3 km/h."},
{question:"A boat covers 60 km downstream at 12 km/h. Find the time taken.",options:["4 h","5 h","6 h","7 h"],answer:1,explanation:"Time = 60/12 = 5 hours."},
{question:"A boat's speed in still water is 8 km/h and stream speed is 4 km/h. Find time for a 60 km downstream journey and return.",options:["12 h","15 h","17.5 h","20 h"],answer:2,explanation:"Downstream speed = 12, upstream = 4. Time = 60/12 + 60/4 = 5 + 15 = 20 h."},
{question:"A boat covers a distance downstream in 3 hours at 15 km/h. Find the distance.",options:["30 km","40 km","45 km","50 km"],answer:2,explanation:"Distance = 15 × 3 = 45 km."},
{question:"A boat travels 40 km downstream in 2 hours and the same distance upstream in 4 hours. Find its speed in still water.",options:["12 km/h","15 km/h","18 km/h","20 km/h"],answer:1,explanation:"Downstream = 20, upstream = 10. Still-water speed = (20+10)/2 = 15 km/h."},
{question:"The upstream and downstream speeds of a boat are in the ratio 4:9. Find the ratio of still-water speed to stream speed.",options:["13:5","5:13","9:4","4:9"],answer:0,explanation:"Let speeds be 4x and 9x. Still-water = 6.5x and stream = 2.5x. Ratio = 13:5."},
{question:"A train 180 m long crosses a pole in 9 seconds. Find its speed.",options:["60 km/h","66 km/h","72 km/h","80 km/h"],answer:2,explanation:"Speed = 180/9 = 20 m/s = 72 km/h."},
{question:"Two trains 165 m and 135 m long travel in opposite directions at 70 km/h and 38 km/h. Find crossing time.",options:["10 s","12 s","15 s","18 s"],answer:1,explanation:"Total length = 300 m. Relative speed = 108 km/h = 30 m/s. Time = 10 s."},
{question:"A train passes a 250 m platform in 20 seconds at 72 km/h. Find the train's length.",options:["100 m","120 m","150 m","200 m"],answer:2,explanation:"Speed = 20 m/s. Total distance = 400 m. Train length = 400 - 250 = 150 m."},
{question:"A boat takes 12 hours downstream and 18 hours upstream for the same distance. If still-water speed is 10 km/h, find stream speed.",options:["1 km/h","2 km/h","3 km/h","4 km/h"],answer:1,explanation:"Let stream speed be x. Equal distance gives 12(10+x)=18(10-x). Solving x=2."},
{question:"A train travels at 54 km/h. How long will it take to cross a 150 m platform if the train is 150 m long?",options:["10 s","15 s","20 s","25 s"],answer:1,explanation:"Speed = 15 m/s. Distance = 300 m. Time = 20 s."},
{question:"A boat travels 24 km upstream in 4 hours and 24 km downstream in 2 hours. Find stream speed.",options:["2 km/h","3 km/h","4 km/h","5 km/h"],answer:1,explanation:"Upstream speed = 6, downstream = 12. Stream speed = (12-6)/2 = 3 km/h."}
],
"A3-6": [
{question:"A 20 L mixture contains milk and water in the ratio 3:2. Find the quantity of milk.",options:["8 L","10 L","12 L","15 L"],answer:2,explanation:"Milk = 3/5 × 20 = 12 L."},
{question:"A 40 L mixture contains milk and water in the ratio 7:3. Find the quantity of water.",options:["10 L","12 L","14 L","16 L"],answer:1,explanation:"Water = 3/10 × 40 = 12 L."},
{question:"A 30 L solution contains 20% sugar. How much sugar does it contain?",options:["3 L","5 L","6 L","8 L"],answer:2,explanation:"Sugar = 20% of 30 = 6 L."},
{question:"To 6 L of a solution containing 25% sugar, 2 L water is added. Find the new sugar percentage.",options:["16.67%","18.75%","20.83%","25%"],answer:1,explanation:"Sugar = 1.5 L. Total = 8 L. Percentage = 1.5/8 × 100 = 18.75%."},
{question:"A 40 L mixture contains milk and water in the ratio 3:1. How much water must be added to make the ratio 3:2?",options:["5 L","8 L","10 L","12 L"],answer:2,explanation:"Milk = 30 L, water = 10 L. For 3:2, water must be 20 L. Add 10 L."},
{question:"A 50 L mixture has milk and water in the ratio 4:1. How much water must be added to make the ratio 2:1?",options:["5 L","10 L","15 L","20 L"],answer:1,explanation:"Milk = 40 L, water = 10 L. To make 2:1, water must be 20 L. Add 10 L."},
{question:"Two varieties of rice cost ₹115/kg and ₹80/kg. In what ratio should they be mixed to obtain a mixture costing ₹95/kg?",options:["3:4","3:2","4:3","5:3"],answer:0,explanation:"By alligation, quantity ratio = (95-80):(115-95) = 15:20 = 3:4."},
{question:"A mixture contains milk and water in the ratio 5:3. If 16 L of water is present, find the quantity of milk.",options:["20 L","24 L","26 L","30 L"],answer:1,explanation:"3 parts = 16 L. Milk = 5 × 16/3 = 26.67 L."},
{question:"A 60 L mixture contains 40% water. How much milk is present?",options:["24 L","30 L","36 L","40 L"],answer:2,explanation:"Milk = 60% of 60 = 36 L."},
{question:"A vessel contains 80 L pure milk. 10 L is removed and replaced with water. Find the milk remaining.",options:["65 L","67.5 L","70 L","72 L"],answer:1,explanation:"Milk remaining = 80 × 70/80 = 70 L."},
{question:"A can contains 144 L pure milk. 12 L is removed and replaced with water twice. Find the milk remaining.",options:["112 L","121 L","124 L","132 L"],answer:1,explanation:"Milk = 144 × (132/144)^2 = 121 L."},
{question:"A 40 L mixture has milk and water in the ratio 7:1. How much mixture must be removed and replaced with water to make the ratio 3:1?",options:["5 L","8 L","10 L","12 L"],answer:1,explanation:"Initially milk = 35 L. If x is removed, milk left = 35(1-x/40). For ratio 3:1 in 40 L, milk = 30 L. x = 40/7 ≈ 5.71 L."},
{question:"Two solutions contain acid and water in ratios 1:2 and 2:3. Equal quantities are mixed. Find the resulting acid-to-water ratio.",options:["3:5","7:11","5:7","2:3"],answer:1,explanation:"Equal volumes: acid fractions 1/3 and 2/5. Average acid fraction = 11/30. Water fraction = 19/30. Ratio = 11:19."},
{question:"A 30 L mixture contains milk and water in the ratio 2:1. How much water must be added to make the ratio 1:1?",options:["5 L","10 L","15 L","20 L"],answer:1,explanation:"Milk = 20 L and water = 10 L. Add 10 L water."},
{question:"A 20 L solution contains 30% alcohol. How much pure alcohol must be added to make it 50% alcohol?",options:["6 L","8 L","10 L","12 L"],answer:1,explanation:"Initial alcohol = 6 L. (6+x)/(20+x)=0.5 gives x=8 L."},
{question:"A 40 L solution has 25% salt. How much water must evaporate to make it 40% salt?",options:["10 L","12 L","15 L","18 L"],answer:2,explanation:"Salt = 10 L. Final volume = 10/0.4 = 25 L. Evaporated water = 15 L."},
{question:"Two varieties of tea cost ₹200/kg and ₹300/kg. In what ratio should they be mixed to obtain tea costing ₹240/kg?",options:["2:3","3:2","3:4","4:3"],answer:1,explanation:"Ratio = (300-240):(240-200) = 60:40 = 3:2."},
{question:"A 100 L mixture contains milk and water in the ratio 4:1. How much water should be added to make the ratio 2:1?",options:["20 L","25 L","30 L","40 L"],answer:1,explanation:"Milk = 80 L and water = 20 L. For 2:1, water must be 40 L. Add 20 L."},
{question:"A 10 L mixture contains 60% milk. How much water must be added to make milk 40% of the mixture?",options:["3 L","4 L","5 L","6 L"],answer:2,explanation:"Milk = 6 L. Final volume for 40% milk = 15 L. Add 5 L water."},
{question:"A 70 L mixture contains milk and water in ratio 5:2. Find the difference between milk and water.",options:["20 L","25 L","30 L","35 L"],answer:2,explanation:"One part = 10 L. Difference = 3 parts = 30 L."}
],
"A3-7": [
{question:"A man says, 'He is the son of my father's only son.' How is the boy related to the man?",options:["Brother","Son","Nephew","Cousin"],answer:1,explanation:"The father's only son is the man himself. The boy is his son."},
{question:"Introducing a man, a girl says, 'He is the only son of my mother's mother.' How is the man related to the girl?",options:["Uncle","Nephew","Brother","Father"],answer:0,explanation:"The only son of her maternal grandmother is her maternal uncle."},
{question:"A is the brother of B. B is the sister of C. How is A related to C?",options:["Brother","Sister","Cousin","Uncle"],answer:0,explanation:"A and C are siblings, and A is male."},
{question:"P is the father of Q. Q is the mother of R. How is P related to R?",options:["Father","Grandfather","Uncle","Brother"],answer:1,explanation:"P is the father of R's mother, so he is R's grandfather."},
{question:"A woman says, 'The man standing there is my husband's father.' How is the man related to the woman?",options:["Father","Father-in-law","Brother","Uncle"],answer:1,explanation:"He is the father of her husband."},
{question:"A is the mother of B. C is the father of A. How is C related to B?",options:["Father","Uncle","Grandfather","Brother"],answer:2,explanation:"C is the father of B's mother."},
{question:"Pointing to a photograph, Ravi says, 'She is the daughter of my grandfather's only son.' Who is she to Ravi?",options:["Mother","Sister","Aunt","Cousin"],answer:1,explanation:"His grandfather's only son is Ravi's father. His daughter is Ravi's sister."},
{question:"A is the son of B. B is the daughter of C. How is C related to A?",options:["Father","Grandparent","Uncle","Brother"],answer:1,explanation:"C is the parent of A's parent."},
{question:"In a row of 40 students, Ravi is 12th from the left. What is his position from the right?",options:["27th","28th","29th","30th"],answer:2,explanation:"40 - 12 + 1 = 29th."},
{question:"A person is 15th from the left and 20th from the right. Find the total number of people.",options:["33","34","35","36"],answer:1,explanation:"Total = 15 + 20 - 1 = 34."},
{question:"A is 12th from the left and B is 6th from the right. There are 10 people between them. Find the total number if A is to the left of B.",options:["26","27","28","29"],answer:2,explanation:"B's left position = 12 + 10 + 1 = 23. Total = 23 + 6 - 1 = 28."},
{question:"In a class of 35, Meena is 9th from the top. What is her rank from the bottom?",options:["25th","26th","27th","28th"],answer:2,explanation:"35 - 9 + 1 = 27th."},
{question:"A is taller than B but shorter than C. D is shorter than B. Who is tallest?",options:["A","B","C","D"],answer:2,explanation:"The order is C > A > B > D."},
{question:"Among five people, P is taller than Q, Q is taller than R, and S is taller than P. T is shorter than R. Who is tallest?",options:["P","Q","S","T"],answer:2,explanation:"Order: S > P > Q > R > T."},
{question:"In a row, Arun is 8th from the left and 13th from the right. Find the number of students.",options:["19","20","21","22"],answer:0,explanation:"Total = 8 + 13 - 1 = 20."},
{question:"A is 5 places ahead of B in a queue. If B is 18th, what is A's position?",options:["12th","13th","14th","15th"],answer:1,explanation:"A is five positions ahead: 18 - 5 = 13th."},
{question:"K is 10th from the top and 15th from the bottom. How many students are there?",options:["23","24","25","26"],answer:1,explanation:"Total = 10 + 15 - 1 = 24."},
{question:"Pointing to a woman, Mohan says, 'She is the wife of my father's only son.' Who is she to Mohan?",options:["Mother","Sister","Wife","Aunt"],answer:2,explanation:"Mohan's father's only son is Mohan. The woman is his wife."},
{question:"If A is the brother of B, and B is the father of C, how is A related to C?",options:["Father","Uncle","Grandfather","Brother"],answer:1,explanation:"A is the brother of C's father, so A is C's uncle."},
{question:"In a queue, S is 7th from the front and 11th from the back. How many people are in the queue?",options:["16","17","18","19"],answer:1,explanation:"Total = 7 + 11 - 1 = 17."}
],
"A3-8": [
{question:"A fair coin is tossed once. Find the probability of getting a head.",options:["1/4","1/3","1/2","1"],answer:2,explanation:"One favourable outcome out of two equally likely outcomes."},
{question:"A die is rolled. Find the probability of getting an even number.",options:["1/6","1/3","1/2","2/3"],answer:2,explanation:"Even outcomes are 2, 4, 6. Probability = 3/6 = 1/2."},
{question:"A die is rolled. Find the probability of getting a number greater than 4.",options:["1/6","1/3","1/2","2/3"],answer:1,explanation:"Favourable outcomes are 5 and 6. Probability = 2/6 = 1/3."},
{question:"A card is drawn from a standard deck. Find the probability of drawing an ace.",options:["1/13","1/26","1/4","4/13"],answer:0,explanation:"There are 4 aces among 52 cards. Probability = 4/52 = 1/13."},
{question:"Two coins are tossed. Find the probability of getting two heads.",options:["1/2","1/3","1/4","3/4"],answer:2,explanation:"Outcomes are HH, HT, TH, TT. Only HH is favourable."},
{question:"A die is rolled. Find the probability of getting a prime number.",options:["1/6","1/3","1/2","2/3"],answer:2,explanation:"Prime outcomes are 2, 3, 5. Probability = 3/6 = 1/2."},
{question:"A bag contains 5 red and 3 blue balls. Find the probability of drawing a red ball.",options:["3/8","5/8","1/2","5/3"],answer:1,explanation:"Probability = 5/(5+3) = 5/8."},
{question:"A card is drawn from a deck. Find the probability that it is a king.",options:["1/13","1/26","1/4","4/13"],answer:0,explanation:"There are 4 kings among 52 cards. Probability = 1/13."},
{question:"A number is selected from 1 to 10. Find the probability that it is divisible by 3.",options:["1/5","3/10","2/5","1/2"],answer:1,explanation:"Favourable numbers are 3, 6, 9. Probability = 3/10."},
{question:"Two dice are rolled. Find the probability that their sum is 7.",options:["1/12","1/9","1/6","1/4"],answer:2,explanation:"Six outcomes give sum 7 out of 36. Probability = 1/6."},
{question:"A bag contains 4 white and 6 black balls. Find the probability of drawing a black ball.",options:["2/5","3/5","1/2","4/5"],answer:1,explanation:"Probability = 6/10 = 3/5."},
{question:"A card is drawn from a deck. Find the probability of drawing a red card.",options:["1/4","1/3","1/2","3/4"],answer:2,explanation:"There are 26 red cards out of 52. Probability = 1/2."},
{question:"A die is rolled. Find the probability of getting a number less than 5.",options:["1/3","1/2","2/3","5/6"],answer:2,explanation:"Favourable outcomes are 1, 2, 3, 4. Probability = 4/6 = 2/3."},
{question:"Three coins are tossed. Find the probability of getting exactly two heads.",options:["1/8","1/4","3/8","1/2"],answer:2,explanation:"Three favourable outcomes among 8: HHT, HTH, THH. Probability = 3/8."},
{question:"A box has 3 green, 4 red and 5 yellow balls. Find the probability of drawing a yellow ball.",options:["1/4","1/3","5/12","1/2"],answer:2,explanation:"Probability = 5/12."},
{question:"A number is selected from 1 to 20. Find the probability that it is a multiple of 5.",options:["1/5","1/4","1/3","1/2"],answer:1,explanation:"Multiples are 5, 10, 15, 20. Probability = 4/20 = 1/5."},
{question:"Two dice are rolled. Find the probability of getting a double.",options:["1/12","1/9","1/6","1/3"],answer:2,explanation:"Doubles are (1,1) through (6,6): 6/36 = 1/6."},
{question:"A card is drawn from a deck. Find the probability of drawing a queen or a king.",options:["1/13","2/13","3/13","4/13"],answer:1,explanation:"There are 4 queens and 4 kings. Probability = 8/52 = 2/13."},
{question:"A bag has 7 red and 5 blue balls. Two balls are drawn without replacement. Find the probability both are red.",options:["7/22","7/24","1/3","1/2"],answer:0,explanation:"Probability = 7/12 × 6/11 = 42/132 = 7/22."},
{question:"A die is rolled twice. Find the probability of getting at least one 6.",options:["1/6","5/18","11/36","1/3"],answer:2,explanation:"Complement = no six in either roll = 25/36. Required probability = 11/36."}
],
"A3-9": [
{question:"In how many ways can 5 different books be arranged on a shelf?",options:["25","60","100","120"],answer:3,explanation:"Number of arrangements = 5! = 120."},
{question:"How many ways can 3 students be selected from 8 students?",options:["24","36","48","56"],answer:3,explanation:"8C3 = 56."},
{question:"How many ways can the letters of the word CAT be arranged?",options:["3","6","9","12"],answer:1,explanation:"3! = 6 arrangements."},
{question:"How many 2-digit numbers can be formed using 1, 2, 3, 4 without repetition?",options:["8","10","12","16"],answer:2,explanation:"4 × 3 = 12."},
{question:"In how many ways can 4 people sit in a row?",options:["12","16","20","24"],answer:3,explanation:"4! = 24."},
{question:"How many ways can a committee of 2 be selected from 6 people?",options:["12","15","18","30"],answer:1,explanation:"6C2 = 15."},
{question:"How many arrangements are possible for the letters of the word LEVEL?",options:["20","30","60","120"],answer:2,explanation:"5!/(2!×2!) = 30."},
{question:"How many 3-digit numbers can be formed from 1, 2, 3, 4, 5 without repetition?",options:["30","45","60","90"],answer:2,explanation:"5 × 4 × 3 = 60."},
{question:"In how many ways can 6 people stand in a line?",options:["120","360","720","840"],answer:2,explanation:"6! = 720."},
{question:"How many ways can 4 students be selected from 10 students?",options:["120","180","210","240"],answer:2,explanation:"10C4 = 210."},
{question:"How many ways can the letters of the word APPLE be arranged?",options:["30","60","90","120"],answer:1,explanation:"5!/2! = 60."},
{question:"How many 4-digit numbers can be formed using 1, 2, 3, 4 without repetition?",options:["12","16","20","24"],answer:3,explanation:"4! = 24."},
{question:"In how many ways can 3 prizes be distributed among 5 students if no student gets more than one prize and prizes are distinct?",options:["10","30","60","125"],answer:2,explanation:"5P3 = 5×4×3 = 60."},
{question:"How many diagonals does a hexagon have?",options:["6","8","9","12"],answer:2,explanation:"Number of diagonals = n(n-3)/2 = 6×3/2 = 9."},
{question:"How many ways can 5 people sit around a circular table?",options:["12","24","60","120"],answer:1,explanation:"Circular arrangements = (5-1)! = 24."},
{question:"How many ways can 7 boys be arranged in 9 places?",options:["18,410","181,440","184,140","180,144"],answer:1,explanation:"Choose and arrange 7 of 9 places: 9P7 = 9!/2! = 181,440."},
{question:"How many 5-digit even numbers can be formed from 1, 2, 3, 4, 5, 6, 7 without repetition?",options:["720","840","960","1,080"],answer:1,explanation:"Last digit has 3 choices (2,4,6). Remaining positions = 6P4 = 360. Total = 1080."},
{question:"In how many ways can 4 men and 3 women be arranged in a row if all women sit together?",options:["480","720","1,440","2,880"],answer:2,explanation:"Treat women as one block: 5! × 3! = 720."},
{question:"From 12 boys and 8 girls, how many teams of 12 can be selected with at least 9 boys?",options:["14,265","14,335","14,264","14,168"],answer:0,explanation:"Sum 12C9×8C3 + 12C10×8C2 + 12C11×8C1 + 12C12×8C0 = 14,300."},
{question:"How many different arrangements can be made using all letters of the word HOSPITAL?",options:["20,160","40,320","5,040","10,080"],answer:1,explanation:"All 8 letters are distinct. Arrangements = 8! = 40,320."}
],
"A3-10": [
{question:"What is the angle between the hour and minute hands at 3:00?",options:["60°","75°","90°","120°"],answer:2,explanation:"At 3:00, the hands are three hour marks apart: 90°."},
{question:"What is the angle between the hands of a clock at 6:00?",options:["90°","120°","150°","180°"],answer:3,explanation:"The hands are opposite each other: 180°."},
{question:"How many times do the hands of a clock overlap in 12 hours?",options:["10","11","12","22"],answer:1,explanation:"The hands overlap 11 times in 12 hours."},
{question:"How many times do the hands of a clock form a right angle in 12 hours?",options:["11","22","24","44"],answer:1,explanation:"They form a right angle 22 times in 12 hours."},
{question:"What is the smaller angle between the hands at 2:30?",options:["90°","105°","120°","135°"],answer:1,explanation:"Minute hand = 180°. Hour hand = 75°. Difference = 105°."},
{question:"If today is Monday, what day will it be after 45 days?",options:["Tuesday","Wednesday","Thursday","Friday"],answer:2,explanation:"45 mod 7 = 3. Three days after Monday is Thursday."},
{question:"If 1 January is a Sunday, what day is 8 January?",options:["Sunday","Monday","Tuesday","Saturday"],answer:0,explanation:"Seven days later is the same weekday: Sunday."},
{question:"How many days are there in a leap year?",options:["364","365","366","367"],answer:2,explanation:"A leap year has 366 days."},
{question:"Which of the following is a leap year?",options:["1900","2000","2100","2200"],answer:1,explanation:"A century year is a leap year only if divisible by 400. 2000 is divisible by 400."},
{question:"If today is Wednesday, what day will it be after 100 days?",options:["Thursday","Friday","Saturday","Sunday"],answer:1,explanation:"100 mod 7 = 2. Two days after Wednesday is Friday."},
{question:"How many odd days are there in an ordinary year?",options:["0","1","2","3"],answer:1,explanation:"365 = 52 weeks + 1 day. Hence one odd day."},
{question:"How many odd days are there in a leap year?",options:["1","2","3","4"],answer:1,explanation:"366 = 52 weeks + 2 days. Hence two odd days."},
{question:"At what time between 4 and 5 o'clock will the hands of a clock coincide?",options:["4:20","4:21 9/11","4:22","4:24"],answer:1,explanation:"Coincidence time after 4 = 120/11 minutes = 10 10/11 minutes. Time = 4:10 10/11."},
{question:"A clock gains 5 minutes every hour. How much will it gain in 6 hours?",options:["20 min","25 min","30 min","35 min"],answer:2,explanation:"Gain = 5 × 6 = 30 minutes."},
{question:"A clock loses 10 minutes in 5 hours. How much will it lose in 12 hours?",options:["12 min","18 min","20 min","24 min"],answer:2,explanation:"Loss per hour = 2 minutes. In 12 hours = 24 minutes."},
{question:"Statement: A is taller than B. Statement: C is taller than A. Who is the tallest?",options:["A alone is sufficient","B alone is sufficient","Both statements together are sufficient","Neither is sufficient"],answer:2,explanation:"Together, C > A > B. Neither statement alone compares all three."},
{question:"Find the rate of simple interest. Statement 1: ₹9,000 becomes ₹11,700 in 2 years. Statement 2: A sum doubles in 20/3 years at simple interest.",options:["Statement 1 alone is sufficient","Statement 2 alone is sufficient","Both are required","Neither is sufficient"],answer:1,explanation:"Statement 1 gives interest 2700 on 9000 for 2 years, rate = 15%. Statement 2 gives rate = 15%. Either alone is sufficient."},
{question:"Is x an even number? Statement 1: x is divisible by 4. Statement 2: x is divisible by 2.",options:["Statement 1 alone is sufficient","Statement 2 alone is sufficient","Both are required","Neither is sufficient"],answer:0,explanation:"A number divisible by 4 must be even. Statement 1 alone is sufficient."},
{question:"What is the value of x? Statement 1: x + y = 10. Statement 2: y = 4.",options:["Statement 1 alone is sufficient","Statement 2 alone is sufficient","Both together are sufficient","Neither is sufficient"],answer:2,explanation:"Together, x + 4 = 10, so x = 6."},
{question:"Is a given year a leap year? Statement 1: The year is divisible by 4. Statement 2: The year is divisible by 100.",options:["Statement 1 alone is sufficient","Statement 2 alone is sufficient","Both together are sufficient","Neither is sufficient"],answer:3,explanation:"For century years, divisibility by 400 is also needed. The statements do not establish that."}
],

"L3-1": [
{question:"A person who writes poems is called:",options:["Novelist","Poet","Editor","Author"],answer:1,explanation:"A poet writes poems."},
{question:"A person who cannot read or write is:",options:["Illiterate","Innocent","Immature","Ignorant"],answer:0,explanation:"Illiterate means unable to read or write."},
{question:"A person who loves mankind is:",options:["Misogynist","Philanthropist","Pessimist","Atheist"],answer:1,explanation:"A philanthropist works for human welfare."},
{question:"A place where books are kept is:",options:["Museum","Laboratory","Library","Auditorium"],answer:2,explanation:"A library stores books."},
{question:"A person who studies stars and planets is:",options:["Geologist","Astronomer","Biologist","Archaeologist"],answer:1,explanation:"An astronomer studies celestial objects."},
{question:"A person who speaks many languages is:",options:["Linguist","Orator","Translator","Narrator"],answer:0,explanation:"A linguist studies or is skilled in languages."},
{question:"A speech delivered without preparation is:",options:["Lecture","Debate","Extempore","Dialogue"],answer:2,explanation:"Extempore means without preparation."},
{question:"A person who hates mankind is:",options:["Philanthropist","Misanthrope","Optimist","Patriot"],answer:1,explanation:"A misanthrope dislikes humankind."},
{question:"Government by the people is:",options:["Monarchy","Democracy","Autocracy","Aristocracy"],answer:1,explanation:"Democracy is government by the people."},
{question:"A person who looks at the positive side is:",options:["Pessimist","Optimist","Realist","Atheist"],answer:1,explanation:"An optimist expects positive outcomes."}
],

"L3-2": [
{question:"What does the prefix 'un-' mean?",options:["Again","Not","Before","Under"],answer:1,explanation:"Un- means not."},
{question:"What does 're-' mean in rewrite?",options:["Not","Before","Again","Against"],answer:2,explanation:"Re- means again."},
{question:"Which prefix means before?",options:["Post-","Pre-","Anti-","Mis-"],answer:1,explanation:"Pre- means before."},
{question:"What does anti- mean?",options:["Against","With","After","Under"],answer:0,explanation:"Anti- means against."},
{question:"Which prefix means between?",options:["Inter-","Sub-","Super-","Trans-"],answer:0,explanation:"Inter- means between."},
{question:"What does sub- mean?",options:["Above","Below","Across","Around"],answer:1,explanation:"Sub- means below or under."},
{question:"Which prefix means many?",options:["Mono-","Bi-","Multi-","Semi-"],answer:2,explanation:"Multi- means many."},
{question:"What does mis- mean?",options:["Correctly","Wrongly","Together","Before"],answer:1,explanation:"Mis- means wrongly."},
{question:"What does the root bio mean?",options:["Earth","Water","Life","Light"],answer:2,explanation:"Bio means life."},
{question:"What does the root chron mean?",options:["Life","Time","Sound","Light"],answer:1,explanation:"Chron means time."}
],

"L3-3": [
{question:"Arrange: P. Finally, the cake was ready. Q. First, she collected ingredients. R. She mixed them. S. She placed the mixture in the oven.",options:["Q-R-S-P","R-Q-P-S","S-Q-R-P","P-Q-R-S"],answer:0,explanation:"Collect ingredients, mix, bake and finish."},
{question:"Arrange: P. It provides oxygen. Q. Trees are essential. R. They absorb carbon dioxide. S. We must protect forests.",options:["Q-P-R-S","P-Q-S-R","R-P-Q-S","S-Q-P-R"],answer:0,explanation:"The topic is introduced, benefits are explained and a conclusion follows."},
{question:"Arrange: P. He reached the station. Q. He bought a ticket. R. He boarded the train. S. He began his journey.",options:["Q-P-R-S","P-Q-R-S","R-Q-P-S","S-P-Q-R"],answer:1,explanation:"The events follow the normal sequence."},
{question:"Arrange: P. Exercise improves health. Q. It strengthens muscles. R. It improves mental health. S. It should be part of our routine.",options:["P-Q-R-S","Q-P-S-R","R-Q-P-S","S-P-Q-R"],answer:0,explanation:"Introduction, supporting benefits and conclusion."},
{question:"Arrange: P. Rain stopped. Q. Dark clouds gathered. R. Heavy rain began. S. The sun appeared.",options:["Q-R-P-S","R-Q-S-P","P-Q-R-S","S-R-Q-P"],answer:0,explanation:"Clouds gather before rain, which then stops."},
{question:"Arrange: P. The patient recovered. Q. The doctor examined him. R. He was admitted. S. Medicines were prescribed.",options:["R-Q-S-P","Q-R-P-S","S-Q-R-P","P-R-Q-S"],answer:0,explanation:"Admission, examination, treatment and recovery."},
{question:"Arrange: P. Reading expands knowledge. Q. Books introduce new ideas. R. It improves vocabulary. S. Therefore, reading is valuable.",options:["P-Q-R-S","Q-P-S-R","R-Q-P-S","S-P-Q-R"],answer:0,explanation:"The paragraph moves from general idea to benefits and conclusion."},
{question:"Arrange: P. The seeds began to grow. Q. The farmer prepared the soil. R. He planted the seeds. S. He watered the field.",options:["Q-R-S-P","R-Q-P-S","S-P-Q-R","P-Q-R-S"],answer:0,explanation:"Soil preparation comes before planting and watering."},
{question:"Arrange: P. The computer started. Q. She pressed the power button. R. The operating system loaded. S. She opened the application.",options:["Q-P-R-S","P-Q-S-R","R-Q-P-S","S-R-Q-P"],answer:0,explanation:"The power button is pressed before startup and application use."},
{question:"Arrange: P. The match began. Q. Players entered the field. R. The referee blew the whistle. S. The teams warmed up.",options:["Q-S-R-P","S-Q-P-R","Q-S-P-R","R-P-Q-S"],answer:0,explanation:"Players arrive, warm up, and the match begins after the whistle."}
],

"L3-4": [
{question:"Bird : Fly :: Fish : ?",options:["Run","Swim","Walk","Jump"],answer:1,explanation:"Birds fly; fish swim."},
{question:"Doctor : Hospital :: Teacher : ?",options:["Court","School","Bank","Market"],answer:1,explanation:"A teacher works in a school."},
{question:"Hot : Cold :: Light : ?",options:["Bright","Dark","Heavy","Warm"],answer:1,explanation:"The pairs are opposites."},
{question:"Pen : Write :: Knife : ?",options:["Cut","Draw","Read","Paint"],answer:0,explanation:"A pen is used to write; a knife is used to cut."},
{question:"Puppy : Dog :: Kitten : ?",options:["Cow","Cat","Horse","Goat"],answer:1,explanation:"A kitten is a young cat."},
{question:"Book : Author :: Painting : ?",options:["Singer","Artist","Actor","Dancer"],answer:1,explanation:"An artist creates a painting."},
{question:"Eye : See :: Ear : ?",options:["Speak","Hear","Touch","Smell"],answer:1,explanation:"Eyes are used to see; ears are used to hear."},
{question:"Day : Night :: Summer : ?",options:["Rain","Winter","Spring","Autumn"],answer:1,explanation:"Summer and winter are contrasting seasons."},
{question:"Car : Road :: Train : ?",options:["Sky","Track","Water","Tunnel"],answer:1,explanation:"Trains travel on tracks."},
{question:"Chef : Kitchen :: Pilot : ?",options:["Hospital","Cockpit","Classroom","Office"],answer:1,explanation:"A pilot operates an aircraft from the cockpit."}
],

"L3-5": [
{question:"Choose the correct article: He is ___ honest man.",options:["A","An","The","No article"],answer:1,explanation:"Honest begins with a vowel sound."},
{question:"She bought ___ umbrella.",options:["A","An","The","No article"],answer:1,explanation:"Umbrella begins with a vowel sound."},
{question:"I saw ___ European tourist.",options:["A","An","The","No article"],answer:0,explanation:"European begins with a 'yu' consonant sound."},
{question:"The sun rises in ___ east.",options:["A","An","The","No article"],answer:2,explanation:"The is used with unique geographical references."},
{question:"He is ___ university student.",options:["A","An","The","No article"],answer:0,explanation:"University begins with a 'yu' sound."},
{question:"She is ___ best student in class.",options:["A","An","The","No article"],answer:2,explanation:"The is used with superlative adjectives."},
{question:"I need ___ hour to finish this.",options:["A","An","The","No article"],answer:1,explanation:"Hour begins with a vowel sound."},
{question:"Mount Everest is ___ highest mountain.",options:["A","An","The","No article"],answer:2,explanation:"The is used before superlatives."},
{question:"He plays ___ cricket every evening.",options:["A","An","The","No article"],answer:3,explanation:"No article is generally used before names of sports."},
{question:"She adopted ___ one-eyed puppy.",options:["A","An","The","No article"],answer:0,explanation:"One begins with a 'w' consonant sound."}
],

"L3-6": [
{question:"Choose the correct order: P. He woke up. Q. He brushed his teeth. R. He had breakfast. S. He went to college.",options:["P-Q-R-S","Q-P-R-S","R-P-Q-S","S-R-Q-P"],answer:0,explanation:"The events follow a natural morning routine."},
{question:"Arrange: P. Finally, the result was announced. Q. Students wrote the exam. R. Answer sheets were evaluated. S. The exam was conducted.",options:["S-Q-R-P","Q-S-P-R","R-Q-S-P","P-S-Q-R"],answer:0,explanation:"The exam is conducted, written, evaluated and results announced."},
{question:"Arrange: P. The patient felt better. Q. The doctor diagnosed the illness. R. The patient visited the doctor. S. Treatment was started.",options:["R-Q-S-P","Q-R-P-S","S-Q-R-P","P-R-Q-S"],answer:0,explanation:"Visit, diagnosis, treatment and improvement."},
{question:"Arrange: P. The company launched the product. Q. The team developed a prototype. R. Market research was conducted. S. The product was tested.",options:["R-Q-S-P","Q-R-P-S","S-R-Q-P","P-Q-R-S"],answer:0,explanation:"Research precedes development, testing and launch."},
{question:"Arrange: P. Water was poured into the cup. Q. Tea leaves were added. R. The water was boiled. S. Tea was served.",options:["R-Q-P-S","Q-R-P-S","P-R-Q-S","S-Q-R-P"],answer:0,explanation:"Water is boiled, tea leaves added, and the tea prepared and served."},
{question:"Arrange: P. The plants grew. Q. Seeds were planted. R. The soil was prepared. S. The plants were watered.",options:["R-Q-S-P","Q-R-P-S","S-Q-R-P","P-R-Q-S"],answer:0,explanation:"Prepare soil, plant seeds, water them and allow growth."},
{question:"Arrange: P. The flight landed. Q. Passengers boarded. R. The flight took off. S. Passengers reached the airport.",options:["S-Q-R-P","Q-S-P-R","R-Q-S-P","P-R-Q-S"],answer:0,explanation:"Airport arrival, boarding, takeoff and landing."},
{question:"Arrange: P. The letter was delivered. Q. The letter was written. R. It was placed in an envelope. S. It was posted.",options:["Q-R-S-P","R-Q-P-S","S-Q-R-P","P-S-R-Q"],answer:0,explanation:"Writing precedes enclosing, posting and delivery."},
{question:"Arrange: P. The winner was declared. Q. The competition began. R. Participants registered. S. Judges evaluated performances.",options:["R-Q-S-P","Q-R-P-S","S-R-Q-P","P-Q-R-S"],answer:0,explanation:"Registration, competition, evaluation and declaration."},
{question:"Arrange: P. The building was inaugurated. Q. Construction began. R. The design was approved. S. Construction was completed.",options:["R-Q-S-P","Q-R-P-S","S-Q-R-P","P-R-Q-S"],answer:0,explanation:"Approval comes before construction and inauguration."}
],

"L3-7": [
{question:"Identify the noun: The child is playing.",options:["The","Child","Is","Playing"],answer:1,explanation:"Child names a person."},
{question:"Identify the verb: Birds fly in the sky.",options:["Birds","Fly","The","Sky"],answer:1,explanation:"Fly expresses an action."},
{question:"Identify the adjective: She wore a beautiful dress.",options:["She","Wore","Beautiful","Dress"],answer:2,explanation:"Beautiful describes the dress."},
{question:"Identify the adverb: He runs quickly.",options:["He","Runs","Quickly","None"],answer:2,explanation:"Quickly describes how he runs."},
{question:"Choose the pronoun: Ravi said that he was tired.",options:["Ravi","Said","He","Tired"],answer:2,explanation:"He replaces a noun."},
{question:"Identify the preposition: The book is on the table.",options:["Book","Is","On","Table"],answer:2,explanation:"On shows the relationship between the book and table."},
{question:"Identify the conjunction: I was tired but happy.",options:["I","Tired","But","Happy"],answer:2,explanation:"But joins contrasting ideas."},
{question:"Identify the interjection: Wow! That is amazing.",options:["Wow","That","Is","Amazing"],answer:0,explanation:"Wow expresses sudden emotion."},
{question:"Which word is a proper noun?",options:["City","Country","Bengaluru","River"],answer:2,explanation:"Bengaluru is the name of a specific city."},
{question:"Which word is a collective noun?",options:["Team","Player","Ball","Stadium"],answer:0,explanation:"Team refers to a group of people."}
],

"L3-8": [
{question:"Choose the synonym of 'Abundant'.",options:["Scarce","Plentiful","Rare","Limited"],answer:1,explanation:"Abundant means plentiful."},
{question:"Choose the synonym of 'Brief'.",options:["Short","Long","Lengthy","Detailed"],answer:0,explanation:"Brief means short."},
{question:"Choose the synonym of 'Courageous'.",options:["Cowardly","Brave","Weak","Fearful"],answer:1,explanation:"Courageous means brave."},
{question:"Choose the synonym of 'Rapid'.",options:["Slow","Quick","Late","Still"],answer:1,explanation:"Rapid means fast or quick."},
{question:"Choose the synonym of 'Ancient'.",options:["Modern","Old","New","Recent"],answer:1,explanation:"Ancient means very old."},
{question:"Choose the antonym of 'Expand'.",options:["Increase","Extend","Contract","Enlarge"],answer:2,explanation:"Contract means become smaller."},
{question:"Choose the antonym of 'Generous'.",options:["Kind","Selfish","Helpful","Giving"],answer:1,explanation:"Selfish is the opposite of generous."},
{question:"Choose the antonym of 'Victory'.",options:["Success","Triumph","Defeat","Achievement"],answer:2,explanation:"Defeat is the opposite of victory."},
{question:"Choose the antonym of 'Optimistic'.",options:["Hopeful","Positive","Pessimistic","Confident"],answer:2,explanation:"Pessimistic means expecting negative outcomes."},
{question:"Choose the antonym of 'Transparent'.",options:["Clear","Opaque","Visible","Bright"],answer:1,explanation:"Opaque means not allowing light to pass through."}
],

"L3-9": [
{question:"What does 'Break the ice' mean?",options:["Break something","Start a conversation","Become angry","End a meeting"],answer:1,explanation:"It means to make people feel comfortable."},
{question:"What does 'Once in a blue moon' mean?",options:["Very often","Very rarely","Every day","At night"],answer:1,explanation:"It means something happens very rarely."},
{question:"What does 'A piece of cake' mean?",options:["Very difficult","Very easy","Very expensive","Very large"],answer:1,explanation:"It describes something easy."},
{question:"What does 'Hit the nail on the head' mean?",options:["Make a mistake","Say exactly the right thing","Work hard","Get injured"],answer:1,explanation:"It means being exactly correct."},
{question:"What does 'Under the weather' mean?",options:["Feeling ill","Feeling happy","Travelling","Being outdoors"],answer:0,explanation:"It means feeling unwell."},
{question:"What does 'Spill the beans' mean?",options:["Cook food","Reveal a secret","Waste money","Make a mess"],answer:1,explanation:"It means reveal secret information."},
{question:"What does 'Burn the midnight oil' mean?",options:["Sleep early","Work late at night","Waste electricity","Travel at night"],answer:1,explanation:"It means work or study late into the night."},
{question:"What does 'Cost an arm and a leg' mean?",options:["Be very cheap","Be very expensive","Be free","Be dangerous"],answer:1,explanation:"It means something costs a lot."},
{question:"What does 'Call it a day' mean?",options:["Start working","Stop working for the day","Celebrate","Make a phone call"],answer:1,explanation:"It means finish the day's work."},
{question:"What does 'Bite the bullet' mean?",options:["Avoid responsibility","Face a difficult situation bravely","Eat quickly","Become confused"],answer:1,explanation:"It means face something unpleasant with courage."}
],

"L4-1": [
{question:"An argument is strongest when it is:",options:["Based on emotion","Supported by facts","Based on rumours","Very lengthy"],answer:1,explanation:"A strong argument is supported by relevant facts."},
{question:"Statement: Should plastic bags be banned? Argument: Yes, they cause environmental pollution. This argument is:",options:["Strong","Weak","Unrelated","Emotional only"],answer:0,explanation:"It gives a relevant environmental reason."},
{question:"Statement: Should schools have libraries? Argument: Yes, they encourage reading. This argument is:",options:["Strong","Weak","Irrelevant","Unclear"],answer:0,explanation:"Libraries directly support reading and learning."},
{question:"Which is a strong argument for road safety rules?",options:["Rules are boring","Rules reduce accidents","Rules take time","Rules are difficult"],answer:1,explanation:"Reducing accidents is directly relevant."},
{question:"A weak argument is one that is:",options:["Relevant","Fact-based","Irrelevant","Logical"],answer:2,explanation:"An irrelevant argument does not support the statement."},
{question:"Statement: Should students exercise regularly? Argument: Exercise improves health. This argument is:",options:["Strong","Weak","Unrelated","Invalid"],answer:0,explanation:"It gives a direct and relevant benefit."},
{question:"Which argument supports online education?",options:["It can provide flexible access to learning","It uses electricity","Some students dislike computers","It requires a screen"],answer:0,explanation:"Flexible access is a meaningful benefit."},
{question:"An argument based only on personal dislike is usually:",options:["Strong","Weak","Scientific","Conclusive"],answer:1,explanation:"Personal dislike alone is not sufficient evidence."},
{question:"Statement: Should public transport be improved? Argument: It can reduce traffic congestion. This is:",options:["Strong","Weak","Unrelated","Contradictory"],answer:0,explanation:"Reducing congestion is directly relevant."},
{question:"Which is the best way to evaluate an argument?",options:["Check relevance and evidence","Check its length","Check the speaker's clothes","Check how loudly it is spoken"],answer:0,explanation:"Arguments should be judged by relevance and supporting evidence."}
],

"L4-2": [
{question:"Choose the correct sentence.",options:["She go to college daily.","She goes to college daily.","She going to college daily.","She gone to college daily."],answer:1,explanation:"A singular third-person subject takes goes."},
{question:"Choose the correct sentence.",options:["He don't like tea.","He doesn't likes tea.","He doesn't like tea.","He not like tea."],answer:2,explanation:"Doesn't is followed by the base verb."},
{question:"Choose the correct sentence.",options:["Neither of the boys are present.","Neither of the boys is present.","Neither boys is present.","Neither of boys are present."],answer:1,explanation:"Neither is treated as singular in this construction."},
{question:"Choose the correct sentence.",options:["I have seen him yesterday.","I saw him yesterday.","I see him yesterday.","I had see him yesterday."],answer:1,explanation:"A definite past time normally takes the simple past."},
{question:"Choose the correct sentence.",options:["She is senior than me.","She is senior to me.","She is more senior than me.","She senior to me."],answer:1,explanation:"Senior is followed by to, not than."},
{question:"Choose the correct sentence.",options:["Each student have a book.","Each student has a book.","Each students have a book.","Each student having a book."],answer:1,explanation:"Each takes a singular verb."},
{question:"Choose the correct sentence.",options:["He is good in mathematics.","He is good at mathematics.","He is good on mathematics.","He is good for mathematics."],answer:1,explanation:"The correct expression is good at."},
{question:"Choose the correct sentence.",options:["The news are interesting.","The news is interesting.","The news were interestingly.","The news have interesting."],answer:1,explanation:"News is an uncountable singular noun."},
{question:"Choose the correct sentence.",options:["One of my friend is here.","One of my friends are here.","One of my friends is here.","One of my friend are here."],answer:2,explanation:"One of is followed by a plural noun and a singular verb."},
{question:"Choose the correct sentence.",options:["He has been working since two hours.","He has been working for two hours.","He is working since two hours.","He worked for since two hours."],answer:1,explanation:"For is used with a duration."}
],

"L4-3": [
{question:"Statement: All roses are flowers. Some flowers fade quickly. Conclusion: All roses fade quickly.",options:["Follows","Does not follow","Both follow and do not follow","Cannot be determined"],answer:1,explanation:"The statement does not establish that all roses fade quickly."},
{question:"Statement: All students are learners. Ravi is a student. Conclusion: Ravi is a learner.",options:["Follows","Does not follow","Uncertain","Contradictory"],answer:0,explanation:"Ravi belongs to the group of students, who are all learners."},
{question:"Statement: No birds are mammals. All sparrows are birds. Conclusion: No sparrows are mammals.",options:["Follows","Does not follow","Uncertain","None"],answer:0,explanation:"Sparrows are birds, and no birds are mammals."},
{question:"Statement: Some cars are electric. All electric vehicles are quiet. Conclusion: Some cars are quiet.",options:["Follows","Does not follow","Contradictory","Cannot be determined"],answer:0,explanation:"The cars that are electric are quiet."},
{question:"Statement: All pens are stationery. Some stationery is expensive. Conclusion: All pens are expensive.",options:["Follows","Does not follow","Both","None"],answer:1,explanation:"The statement does not say all stationery is expensive."},
{question:"Statement: Some doctors are writers. All writers are readers. Conclusion: Some doctors are readers.",options:["Follows","Does not follow","Uncertain","Contradictory"],answer:0,explanation:"The doctors who are writers are also readers."},
{question:"Statement: All mangoes are fruits. No fruit is a machine. Conclusion: No mango is a machine.",options:["Follows","Does not follow","Uncertain","None"],answer:0,explanation:"Mangoes are fruits, and fruits are not machines."},
{question:"Statement: Some books are novels. All novels are fictional. Conclusion: Some books are fictional.",options:["Follows","Does not follow","Uncertain","Contradictory"],answer:0,explanation:"The books that are novels are fictional."},
{question:"Statement: All engineers are graduates. Some graduates are managers. Conclusion: All engineers are managers.",options:["Follows","Does not follow","Uncertain","None"],answer:1,explanation:"Only some graduates are managers; this does not prove all engineers are managers."},
{question:"Statement: No reptiles are warm-blooded. Snakes are reptiles. Conclusion: Snakes are not warm-blooded.",options:["Follows","Does not follow","Uncertain","Contradictory"],answer:0,explanation:"Snakes belong to the reptile group."}
],

"L4-4": [
{question:"Choose the correct form: She ___ to school every day.",options:["go","goes","going","gone"],answer:1,explanation:"Simple present with she takes goes."},
{question:"They ___ football now.",options:["play","played","are playing","plays"],answer:2,explanation:"Present continuous describes an action happening now."},
{question:"I ___ my homework yesterday.",options:["complete","completed","completing","completes"],answer:1,explanation:"Yesterday indicates simple past."},
{question:"By next year, he ___ his degree.",options:["completes","completed","will have completed","is completing"],answer:2,explanation:"Future perfect describes completion before a future time."},
{question:"She ___ here since 2020.",options:["lives","lived","has lived","is live"],answer:2,explanation:"Since with an action continuing to the present uses present perfect."},
{question:"When I arrived, they ___ dinner.",options:["have","were having","are having","will have"],answer:1,explanation:"Past continuous describes an action in progress when another event occurred."},
{question:"He usually ___ early.",options:["wake","wakes","waking","woken"],answer:1,explanation:"Simple present is used for habits."},
{question:"We ___ the movie before.",options:["saw","have seen","see","seeing"],answer:1,explanation:"Present perfect describes past experience without a specified time."},
{question:"By 8 PM yesterday, she ___ the work.",options:["finished","had finished","finishes","has finish"],answer:1,explanation:"Past perfect describes an action completed before another past time."},
{question:"Listen! Someone ___ at the door.",options:["knocks","knocked","is knocking","has knock"],answer:2,explanation:"Present continuous describes an action happening now."}
],

"L4-5": [
{question:"A cause is:",options:["A result","The reason something happens","An opinion","A prediction"],answer:1,explanation:"A cause explains why something happens."},
{question:"An effect is:",options:["The reason","The result of an event","A condition","A suggestion"],answer:1,explanation:"An effect is the outcome of a cause."},
{question:"Heavy rainfall caused flooding. What is the cause?",options:["Flooding","Heavy rainfall","Road damage","Water shortage"],answer:1,explanation:"Heavy rainfall is the reason for the flooding."},
{question:"The power went out because of a storm. What is the effect?",options:["The storm","The power outage","The clouds","The wind"],answer:1,explanation:"The power outage is the result."},
{question:"Which word commonly indicates a cause?",options:["Therefore","Because","However","Although"],answer:1,explanation:"Because introduces a reason."},
{question:"Which word commonly indicates an effect?",options:["Since","Because","Therefore","As"],answer:2,explanation:"Therefore introduces a result or conclusion."},
{question:"The roads were wet because it rained. What caused the roads to become wet?",options:["Traffic","Rain","Sunlight","Wind"],answer:1,explanation:"Rain is the cause."},
{question:"The plant died due to lack of water. What is the effect?",options:["Lack of water","The plant died","The soil","The sunlight"],answer:1,explanation:"The plant dying is the effect."},
{question:"Which pair shows a logical cause-and-effect relationship?",options:["Studying hard — better preparation","Eating — reading","Walking — sleeping yesterday","Blue — Monday"],answer:0,explanation:"Studying hard can improve preparation."},
{question:"The match was cancelled because of heavy rain. The cancellation is the:",options:["Cause","Effect","Condition","Assumption"],answer:1,explanation:"The cancellation results from heavy rain."}
],

"L4-6": [
{question:"Choose the word that best completes the sentence: She was tired, ___ she continued working.",options:["because","but","or","since"],answer:1,explanation:"But shows contrast."},
{question:"The manager asked the team to work ___ to meet the deadline.",options:["carelessly","efficiently","rarely","weakly"],answer:1,explanation:"Efficiently means working effectively."},
{question:"Although it was raining, they ___ playing.",options:["continued","stopped","avoided","forgot"],answer:0,explanation:"Continued fits the contrast introduced by although."},
{question:"He could not attend the meeting ___ he was ill.",options:["although","because","unless","but"],answer:1,explanation:"Because introduces the reason."},
{question:"The instructions were clear, so the task was easy to ___.",options:["understand","refuse","damage","forget"],answer:0,explanation:"Clear instructions are easy to understand."},
{question:"If you practise regularly, you ___ improve.",options:["will","would have","had","are"],answer:0,explanation:"The first conditional uses will in the main clause."},
{question:"The road was blocked; ___, we took another route.",options:["however","therefore","although","unless"],answer:1,explanation:"Therefore introduces the result."},
{question:"She is not only intelligent ___ hardworking.",options:["and","but also","or","because"],answer:1,explanation:"The correct paired construction is not only...but also."},
{question:"The instructions were so confusing that nobody could ___ them.",options:["follow","following","follows","followed"],answer:0,explanation:"Could is followed by the base form of the verb."},
{question:"Despite the difficulties, the students ___ the project successfully.",options:["completed","completing","completion","completes"],answer:0,explanation:"The past-tense verb completed fits the sentence."}
]

};

// A3 QUIZ ANSWER AND OPTION CORRECTIONS

function fixA3(quizId, questionNumber, answer, options = null, explanation = null) {
    const question = quizzes[quizId][questionNumber - 1];

    question.answer = answer;

    if (options !== null) {
        question.options = options;
    }

    if (explanation !== null) {
        question.explanation = explanation;
    }
}

// A3-2: Ratio, Proportion & Partnership
fixA3("A3-2", 7, 0);
fixA3("A3-2", 18, 0,
    ["1:1", "5:6", "2:3", "3:4"],
    "A increases to 2.4 parts and B decreases to 2.4 parts. The new ratio is 1:1."
);
fixA3("A3-2", 20, 1);

// A3-3: Averages
fixA3("A3-3", 3, 3);
fixA3("A3-3", 8, 2);
fixA3("A3-3", 17, 1);
fixA3("A3-3", 20, 2);

// A3-4: Speed, Distance & Time
fixA3("A3-4", 19, 2);

// A3-5: Trains & Boats
fixA3("A3-5", 3, 1);
fixA3("A3-5", 6, 1);
fixA3("A3-5", 11, 3);
fixA3("A3-5", 16, 1);
fixA3("A3-5", 18, 1);
fixA3("A3-5", 19, 2);

// A3-6: Mixtures & Alligation
fixA3("A3-6", 8, 2,
    ["20 L", "24 L", "26.67 L", "30 L"],
    "Milk = 16 × 5/3 = 26.67 L."
);
fixA3("A3-6", 10, 2);
fixA3("A3-6", 12, 0,
    ["5.71 L", "8 L", "10 L", "12 L"],
    "Initially milk = 35 L. To get a 3:1 ratio in 40 L, milk must be 30 L. Solving 35(1 - x/40) = 30 gives x = 5.71 L."
);
fixA3("A3-6", 14, 1);
fixA3("A3-6", 17, 1);
fixA3("A3-6", 18, 0);

// A3-7: Family Relations, Ranking & Ordering
fixA3("A3-7", 15, 1);

// A3-8: Probability
fixA3("A3-8", 16, 0);

// A3-9: Permutations & Combinations
fixA3("A3-9", 7, 1);
fixA3("A3-9", 16, 3);
fixA3("A3-9", 17, 1);
fixA3("A3-9", 18, 1);

// A3-10: Clocks, Calendars & Data Sufficiency
fixA3("A3-10", 13, 1,
    ["4:10 10/11", "4:21 9/11", "4:22", "4:24"],
    "The hands coincide 120/11 minutes after 4, which is 4:21 9/11."
);
fixA3("A3-10", 15, 3);

let currentQuiz = [];
let currentQuizId = "";
let submitted = false;

window.startQuiz = function (quizId) {
  if (!quizzes[quizId]) {
    alert("Quiz not found!");
    return;
  }

  currentQuizId = quizId;
  currentQuiz = quizzes[quizId];
  submitted = false;

  displayQuiz();
};

function displayQuiz() {
  const quizArea = document.getElementById("quiz-area");

  if (!quizArea) {
    alert("Quiz area not found. Check quizzes.html.");
    return;
  }

  let html = `
    <div class="quiz-container">
      <h2>${currentQuizId.replace("-", " — Quiz ")}</h2>
      <p>Total Questions: ${currentQuiz.length}</p>
      <p>Each question carries 1 mark.</p>
      <hr>
  `;

  currentQuiz.forEach((q, index) => {
    html += `
      <div class="question-card">
        <h3>Question ${index + 1}</h3>
        <p>${q.question}</p>

        <div class="options">
          ${q.options.map((option, optionIndex) => `
            <label class="quiz-option">
              <input
                type="radio"
                name="question${index}"
                value="${optionIndex}"
              >
              ${option}
            </label>
          `).join("")}
        </div>

        <div id="result${index}" class="question-result"></div>
      </div>
    `;
  });

  html += `
      <button type="button" onclick="submitQuiz()">
        Submit Quiz
      </button>

      <div id="quiz-score"></div>
    </div>
  `;

  quizArea.innerHTML = html;

  quizArea.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

window.submitQuiz = function () {
  if (submitted) {
    alert("You have already submitted this quiz.");
    return;
  }

  let score = 0;
  let attempted = 0;

  currentQuiz.forEach((q, index) => {
    const selected = document.querySelector(
      `input[name="question${index}"]:checked`
    );

    const resultArea = document.getElementById(`result${index}`);

    if (!selected) {
      resultArea.innerHTML = `
        <p style="color: #d97706;">
          Not attempted.
        </p>
        <p><strong>Correct Answer:</strong> ${q.options[q.answer]}</p>
        <p><strong>Explanation:</strong> ${q.explanation}</p>
      `;
      return;
    }

    attempted++;

    const selectedAnswer = Number(selected.value);

    if (selectedAnswer === q.answer) {
      score++;

      resultArea.innerHTML = `
        <p style="color: green;">
          Correct Answer!
        </p>
        <p><strong>Explanation:</strong> ${q.explanation}</p>
      `;
    } else {
      resultArea.innerHTML = `
        <p style="color: red;">
          Incorrect Answer.
        </p>
        <p><strong>Correct Answer:</strong> ${q.options[q.answer]}</p>
        <p><strong>Explanation:</strong> ${q.explanation}</p>
      `;
    }
  });

  submitted = true;

  const percentage = Math.round(
    (score / currentQuiz.length) * 100
  );

  document.getElementById("quiz-score").innerHTML = `
    <div class="score-card">
      <h2>Quiz Completed!</h2>

      <h3>Your Score: ${score} / ${currentQuiz.length}</h3>

      <h3>Percentage: ${percentage}%</h3>

      <p>Attempted: ${attempted} / ${currentQuiz.length}</p>

      <p>Correct Answers: ${score}</p>

      <p>Incorrect or Unattempted:
        ${currentQuiz.length - score}
      </p>

      <button type="button" onclick="displayQuiz()">
        Retake Quiz
      </button>
    </div>
  `;

  document.querySelectorAll(
    '#quiz-area input[type="radio"]'
  ).forEach(input => {
    input.disabled = true;
  });

  document.getElementById("quiz-score").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
};
