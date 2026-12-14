const itemBtn = document.getElementById("itemBtn");
const money = document.getElementById("money");
const addBtn = document.getElementById("addBtn");
const counter = document.getElementById("counter");
const filterInput = document.getElementById("filterInput");

let items = [];


function showItems() {
    money.innerHTML = "";

    let serchText =filterInput.value.toLowerCase();
    
    items.forEach((item, index) => {
        if(item.toLowerCase().includes(serchText)){

            money.innerHTML += `
            <li>
            ${item}
            <button onclick="deleteItems(${index})" >Delet</button>
            </li>  `;
            }
    });
}

function deleteItems(index) {
    items.splice(index, 1);
    showItems();
}

function addItem() {
    let item = addBtn.value.trim();
    
    if (item == null) {
        return;
    }
  items.push(item);
  addBtn.value = "";

  showItems();
};
itemBtn.addEventListener('click',() =>{
    addItem();
})
addBtn.addEventListener('keydown',(event) =>{
    if(event.key === "Enter"){

        addItem();
    }
})
// end