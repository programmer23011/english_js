'use strict'
function toScroll(e){
  let targetId = e.target.getAttribute('href');
  let targetElement = document.querySelector(targetId); 
  targetElement.scrollIntoView({
    behavior: 'smooth'
  })
}
function exam(){
  xhr.open("GET", apiUrl, false)
  try {
    xhr.send()
    if(xhr.status == 200){
      console.log("успешно")
    }
  } catch (error) {
    console.log("ОШИБКА")
  }
}
//fetch api
let apiUrl = "http://web4.informatics.ru:82/api/netcity-play";
let xhr = new XMLHttpRequest();
// тема 
let sec = document.querySelectorAll('secc')
let change_theme= document.getElementById('theme');
let body = document.body;
let header = document.getElementById('header');
//let sec = document.getElementById('section1');
change_theme.addEventListener('click', function() {
    body.classList.toggle('change');
    header.classList.toggle('changehed');
    for (let i = 0; i < sec.length; i++) {
      sec[i].classList.toggle('changesec');
    }
    console.log('Классы переключены');
});
// бургер меню
let burgerBtn = document.getElementById('burger');
burgerBtn.addEventListener('click', function(){
    let menu = document.getElementById('menu');
    if (menu.style.display === 'none') {
      menu.style.display = 'block'; 
    } else {
      menu.style.display = 'none'; 
    }
})
// якори
let link1 = document.getElementById('main')
link1.addEventListener('click', function(e){
  toScroll();
}) 
// learn english online
let title = document.getElementById('title');
let secret = document.getElementById('secret');
title.addEventListener('mouseenter', function(e) {
  secret.style.display = 'block';
});
title.addEventListener('mouseleave', function() {
  secret.style.display = 'none';
});

//localStorage
let saveButton = document.getElementById('reg');
reg.addEventListener('click', function() {
    let val1 = document.getElementById('input1').value;
    let val2 = document.getElementById('input2').value;
    let val3 = document.getElementById('input3').value;
    localStorage.setItem('Name', val1);
    localStorage.setItem('Number', val2);
    localStorage.setItem('Email', val3);
    console.log('Сохраненные значения:');
    console.log('Input 1:', val1);
    console.log('Input 2:', val2);
    console.log('Input 3:', val3);
});

//тест 
document.getElementById('checkBtn').addEventListener('click', function() {
  const questions = [
    { groupName: 'group1', correctValue: '2' },
    { groupName: 'group2', correctValue: '4' },
    { groupName: 'group3', correctValue: '7' },
    { groupName: 'group4', correctValue: '10' },
    { groupName: 'group5', correctValue: '15' },
    { groupName: 'group6', correctValue: '16' }
  ];
  let count = 0;
  let length = questions.length;
  let check = document.getElementById('checkBtn');
  for (let i = 0; i < length; i++) {
    let q = questions[i];
    let selected = document.querySelector('input[name="' + q.groupName + '"]:checked');
    if (selected) {
      if (selected.value === q.correctValue) {
        count++;
      }
    }
  }
  console.log(count)
  if (count>=5){
    alert(count + ' из 6 праильно! Уровень английского высокий')
  }
  if (3<=count<5){
    alert(count + ' из 6 праильно! Уровень английского средний')
  }
  if (count<=2){
    alert(count + ' из 6 праильно! Уровень английского низкий')
  }
  exam();
});