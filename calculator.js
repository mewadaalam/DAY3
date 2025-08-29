// Student object with marks
const student = {
  name: "Aman",
  marks: [85, 78, 92, 74, 88]  // array of marks
};

// Total using reduce
const total = student.marks.reduce((sum, mark) => sum + mark, 0);

// Average
const average = total / student.marks.length;

console.log('Student: ${student.name}');
console.log('Total Marks: ${total}');
console.log('Average Marks: ${average}');