var choice = prompt("Welcome to Area Calculator.\n Please enter your choice.\n1.Area of rectangle.\n2.Area of triangle.\n3.Area of circle.\n4.Area of parellelogram");

if (choice == '1') {
    var l = prompt('Enter the length')
    var b = prompt('Enter the breadth')
    var res = Number(l) * Number(b)
    alert('The area is' + res)
    
}
if (choice == '2') {
   var h = prompt('Enter the height')
    var b = prompt('Enter the base')
    var res = Number(h) * Number(b) / 2
    alert('The area is' + res)
    
}
if (choice == '3') {
    var r = prompt('Enter the radius')
    var res =3.14 *  Number(r) * Number(r)
    alert('The area is' + res)
    
}
if (choice == '4') {
   var h = prompt('Enter the height')
    var cb = prompt('Enter the corresponding base')
    var res = Number(h) * Number(cb) / 2
    alert('The area is' + res)
}