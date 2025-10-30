


var qutes = [

    {
        qo: "Be yourself; everyone else is already taken. ",
        qoo: "― Oscar Wilde",
    },

    {
    qo: "So many books, so little time.",
    qoo: "FrankZappa"
},

    {
        qo: "A room without books is like a body without a soul. ",
        qoo: "― Marcus Tullius Cicer.",

    },
    {
        qo: "Be yourself; everyone else is already taken. ",
        qoo: "― Oscar Wilde",
    },
    {
        qo: "Be yourself; everyone else is already taken. ",
        qoo: "― Oscar Wilde",
    },


];


var qolElement =document.getElementById ("qo");

var qooElement=document.getElementById ("qoo");



function generateQuote() {
    var randomIndex = Math.floor(Math.random()*qutes.length);

  qolElement.innerHTML =  qutes[randomIndex].qo;
  qooElement.innerHTML  = qutes[randomIndex].qoo;

   
}