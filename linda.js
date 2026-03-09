const num1Input=document.getElementById('num1');
const num2Input=document.getElementById('num2');
const summation=document.getElementById('sum')
summation.addEventListener('click',function checkSum(num1, num2) {
  if (num1 + num2 < 10) {
    console.log('Yes');
  } else {
    console.log('No');
  }
})
