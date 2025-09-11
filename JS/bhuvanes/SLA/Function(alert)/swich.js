
let day = 2
switch (day) {
    case 1:
        console.log('today day is Monday')
        break;
    case 2:
        console.log('today is tuesday')
        break;
    case 3:
        console.log('today is wenesday')
        break;
    case 4:
        console.log('today is thursuday ')
        break
    case 5:
        console.log(' today is friday')
        break
    case 6:
        console.log('today is staturday')
        break
    case 7:
        console.log('today is Sunday')
        break
    default:
        console.log('Invalid day')
}


//ABCD-B Grade
let Grade = 2;
switch (Grade) {
    case 1:
        console.log('Grade A')
        break;
    case 2:
        console.log('Grade B')
        break;
    case 3:
        console.log('Grade C')
        break;
    case 4:
        console.log('Grade D')
        break;
}

// Other way to execute a  switch statment
let Day = 'Friday'
let message; // this is and empty vareiable gng to
//hold out returned value.
switch (Day) {
    case 'Manday':
        message = 'First day of Week'
        break;
    case 'Thusday':
        message = 'Second day of Week'
        break;
    case 'wenesday':
        message = 'Third day of Week'
        break;
    case 'Thursday':
        message = 'Fourth day of Week'
        break;
    case 'Friday':
        message = 'Happy weekend'
        break;
    case 'Saturday':
        message = 'Sixth  day of Week'
        break;
    default:
        message= 'no day Ivalide'
        break;    
}
console.log(message)
