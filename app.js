var name = "ABC";

var english = 85;
var urdu = 90;
var islamiat = 40;
var biology = 80;
var computer = 90;

var totalMarks = 450;

var obtainedMarks = english + urdu + islamiat + biology + computer;

var percentage = (obtainedMarks / totalMarks) * 100;

var grade;

if (percentage >= 80) {
    grade = "A+ Grade";
}
else if (percentage >= 70) {
    grade = "A Grade";
}
else if (percentage >= 60) {
    grade = "B Grade";
}
else if (percentage >= 50) {
    grade = "C Grade";
}
else {
    grade = "Fail";
}

document.write("<table border='2' cellspacing='0' cellpadding='12'>");

document.write("<tr><td colspan='4'>Name: " + name + "</td></tr>");

document.write("<tr>");
document.write("<th rowspan='2'>S.No.</th>");
document.write("<th rowspan='2'>Subjects</th>");
document.write("<th colspan='2'>Marks</th>");
document.write("</tr>");

document.write("<tr>");
document.write("<th>Obtained Marks</th>");
document.write("<th>Total Marks</th>");
document.write("</tr>");

document.write("<tr><td>1</td><td>English</td><td>" + english + "</td><td>100</td></tr>");

document.write("<tr><td>2</td><td>Urdu</td><td>" + urdu + "</td><td>100</td></tr>");

document.write("<tr><td>3</td><td>Islamiat</td><td>" + islamiat + "</td><td>50</td></tr>");

document.write("<tr><td>4</td><td>Biology</td><td>" + biology + "</td><td>100</td></tr>");

document.write("<tr><td>5</td><td>Computer</td><td>" + computer + "</td><td>100</td></tr>");

document.write("</table>");

document.write("<h3>Grand Total: " + obtainedMarks + " / " + totalMarks + "</h3>");

document.write("<h3>Grade: " + grade + "</h3>");