import benchmark from "utils/benchmark";
import day1puzzle1 from "2025/day1/puzzle1";
import day1puzzle2 from "2025/day1/puzzle2";
import day2puzzle1 from "2025/day2/puzzle1";
import day2puzzle2 from "2025/day2/puzzle2";
import day3puzzle1 from "2025/day3/puzzle1";
import day3puzzle2 from "2025/day3/puzzle2";
import day4puzzle1 from "2025/day4/puzzle1";
import day4puzzle2 from "2025/day4/puzzle2";
import day4puzzle2Faster from "2025/day4/puzzle2Faster";
import day5puzzle1 from "2025/day5/puzzle1";
import day5puzzle2 from "2025/day5/puzzle2";
import day5Puzzle2WithUnionFind from "2025/day5/puzzle2WithUnionFind";
import day6puzzle1 from "2025/day6/puzzle1";
import day6puzzle2 from "2025/day6/puzzle2";
import day7puzzle1 from "2025/day7/puzzle1";
import day7puzzle2 from "2025/day7/puzzle2";
import day8puzzle1 from "2025/day8/puzzle1";
import day8puzzle2 from "2025/day8/puzzle2";
import day9puzzle1 from "2025/day9/puzzle1";
import day9puzzle2 from "2025/day9/puzzle2";
import day10puzzle1 from "2025/day10/puzzle1";
import day10puzzle2 from "2025/day10/puzzle2";
import day11puzzle1 from "2025/day11/puzzle1";
import day11puzzle2 from "2025/day11/puzzle2";
import day12puzzle1 from "2025/day12/puzzle1";
import day12puzzle2 from "2025/day12/puzzle2";

const inputFileDay1Sample = "2025/day1/inputSample.txt";
const inputFileDay1 = "2025/day1/input.txt";

const inputFileDay2Sample = "2025/day2/inputSample.txt";
const inputFileDay2 = "2025/day2/input.txt";

const inputFileDay3Sample = "2025/day3/inputSample.txt";
const inputFileDay3 = "2025/day3/input.txt";

const inputFileDay4Sample = "2025/day4/inputSample.txt";
const inputFileDay4 = "2025/day4/input.txt";
const inputFileDay4_2 = "2025/day4/input2.txt";

const inputFileDay5Sample = "2025/day5/inputSample.txt";
const inputFileDay5 = "2025/day5/input.txt";

const inputFileDay6Sample = "2025/day6/inputSample.txt";
const inputFileDay6 = "2025/day6/input.txt";

const inputFileDay7Sample = "2025/day7/inputSample.txt";
const inputFileDay7 = "2025/day7/input.txt";

const inputFileDay8Sample = "2025/day8/inputSample.txt";
const inputFileDay8 = "2025/day8/input.txt";

const inputFileDay9Sample = "2025/day9/inputSample.txt";
const inputFileDay9 = "2025/day9/input.txt";

const inputFileDay10Sample = "2025/day10/inputSample.txt";
const inputFileDay10 = "2025/day10/input.txt";

const inputFileDay11Sample = "2025/day11/inputSample.txt";
const inputFileDay11 = "2025/day11/input.txt";

const inputFileDay12Sample = "2025/day12/inputSample.txt";
const inputFileDay12 = "2025/day12/input.txt";

// await benchmark("Day 1, Puzzle 1: ", () => day1puzzle1(inputFileDay1));
// await benchmark("Day 1, Puzzle 2: ", () => day1puzzle2(inputFileDay1));

// await benchmark("Day 2, Puzzle 1: ", () => day2puzzle1(inputFileDay2));
// await benchmark("Day 2, Puzzle 2: ", () => day2puzzle2(inputFileDay2));

// await benchmark("Day 3, Puzzle 1: ", () => day3puzzle1(inputFileDay3));
// await benchmark("Day 3, Puzzle 2: ", () => day3puzzle2(inputFileDay3));

// await benchmark("Day 4, Puzzle 1: ", () => day4puzzle1(inputFileDay4));
// await benchmark("Day 4, Puzzle 2: ", () => day4puzzle2(inputFileDay4));

// await benchmark("Day 4, Puzzle 2 Faster: ", () =>
//   day4puzzle2Faster(inputFileDay4)
// );
// await benchmark("Day 5, Puzzle 1: ", () => day5puzzle1(inputFileDay5_2));

// await benchmark("Day 5, Puzzle 2: ", () => day5puzzle2(inputFileDay5));
// await benchmark("Day 5, Puzzle 2 day5Puzzle2WithUnionFind: ", () =>
//   day5Puzzle2WithUnionFind(inputFileDay5)
// );

// await benchmark("Day 6, Puzzle 1: ", () => day6puzzle1(inputFileDay6));
// await benchmark("Day 6, Puzzle 2: ", () => day6puzzle2(inputFileDay6));
// 84506282 too low
// 1043285996 too low
// 11327240822597 too high
// 1445630860712 wrong
// 11263080263712 wrong
// 11270227961905 wrong
// 11299263623062 // correct
// await benchmark("Day 7, Puzzle 1: ", () => day7puzzle1(inputFileDay7Sample));
// await benchmark("Day 7, Puzzle 2: ", () => day7puzzle2(inputFileDay7));

// benchmark("Day 8, Puzzle 1: ", () => day8puzzle1(inputFileDay8));
// benchmark("Day 8, Puzzle 2: ", () => day8puzzle2(inputFileDay8));

// benchmark("Day 9, Puzzle 1: ", () => day9puzzle1(inputFileDay9));
// benchmark("Day 9, Puzzle 2: ", () => day9puzzle2(inputFileDay9));
// day9puzzle2W
// 4613357005 too high
// 49780 too low
// 97916 wrong
// 4543946154 // not correct
// 1501292304 correct

// benchmark("Day 10, Puzzle 1: ", () => day10puzzle1(inputFileDay10));
// benchmark("Day 10, Puzzle 2: ", () => day10puzzle2(inputFileDay10));
// benchmark("Day 10, Puzzle 2: ", () => day10puzzle2WithILP(inputFileDay10));

// benchmark("RREF test: ", () => runREFTest());

// 16761 too high
// 16757 worked
// benchmark("Day 11, Puzzle 1: ", () => day11puzzle1(inputFileDay11));
// benchmark("Day 11, Puzzle 2: ", () => day11puzzle2(inputFileDay11));

// benchmark("Day 12, Puzzle 1: ", () => day12puzzle1(inputFileDay12Sample));
benchmark("Day 12, Puzzle 1: ", () => day12puzzle1(inputFileDay12));
// benchmark("Day 12, Puzzle 2: ", () => day12puzzle2(inputFileDay12));
