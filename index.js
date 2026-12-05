

const imagenes=document.querySelectorAll(".imagen")

console.log(imagenes)

let index=0


setInterval(() => {


        

  imagenes[index].classList.remove("active") 

        index=(index +1) % imagenes.length 
        console.log(index)
       
imagenes[index].classList.add("active")

        
    
    
}, 2000);


const elementos = document.querySelectorAll(".card-main, .content-section-two");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        } else {
            entry.target.classList.remove("visible");
        }
    });
}, {
    threshold: 0.2
});

elementos.forEach(el => observer.observe(el));



const bolsa=document.querySelector(".bolsa-inversores").textContent
console.log(bolsa)
const bol=document.querySelector(".bolsa-inversores")


let  parrafo=""

let indice=0


/*const intervalo= setInterval(() => { 

        parrafo+=bolsa[indice] 

        bol.innerHTML=parrafo 
        hero.append(bol)

              
            indice++
            console.log(bolsa[indice])
   

         if(indice===bolsa.length){ 
          

            clearInterval(intervalo)

         } 


    
 }, 1000);*/ 

        let inde=0

  function  escritura() {

  

    setTimeout(() => { 

        parrafo+=bolsa[inde] 
       
        bol.innerHTML=parrafo
           
         inde++

        if(inde<bolsa.length){

            escritura()

        }
        
    }, 1000);
    
  }

  escritura()