const addBtn = document.getElementById("addBtn");
const input = document.getElementById("input");
const listItem = document.getElementById("listItem");
const ShowBtn = document.getElementById("ShowBtn");
const counter = document.getElementById("counter");

let texts = [];
let count = 0;
 


function nnn(){
    
    const text = input.value.toLowerCase().trim();
    
    if (text !== "") {
        texts.push(text);
        input.value = "";
        AddItems();
        
        count++;
        counter.textContent = "counter : " + texts.length;
    }
}


addBtn.addEventListener("click", () => {
    nnn();
});


function AddItems(itemToDisplay = texts) {
 
  listItem.innerHTML = "";
  
  itemToDisplay.forEach((item) => {
      const orginalIndex =texts.indexOf(item);

      
    listItem.innerHTML += `<div class="flex flex-wrap gap-3 p-2 " >
            <li class="w-[150px] px-2" >${item}</li>
            <button  onclick="deleteItems(${orginalIndex})" class="text-[#0578B7] border-2 border-[#0578B7]  rounded-xl py-1 px-6 hover:scale-95 cursor-pointer " >Delet</button> </div>`;
  counter.textContent= "counter : " + itemToDisplay.length;


  });
}



function deleteItems(index) {
    
  texts.splice(index, 1);
  count--;
  counter.textContent= "counter : " + texts.length;
  AddItems();
}


input.addEventListener('keydown',(event) =>{
    if(event.key==="Enter"){

        nnn();
    }
});
ShowBtn.addEventListener('input',() =>{

    const searchText =ShowBtn.value.toLowerCase().trim();

    const filtertext =texts.filter((item) =>
        item.toLowerCase().includes(searchText) 
     );
    

     AddItems(filtertext);
    

});


