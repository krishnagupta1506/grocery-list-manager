async function addItem() {

    let groceryDetails = {
        grocery : document.getElementById('groceryName').value,
        price : document.getElementById('groceryPrice').value,
        quantity : document.getElementById('groceryQTY').value,
        type : document.getElementById('groceryType').value
    }
    
    if(!groceryDetails.grocery || !groceryDetails.type || !groceryDetails.price || !groceryDetails.quantity){
        alert('please fill all the fields')
        return;
    }

    let res = await fetch('https://grocery-list-manager-e8061-default-rtdb.asia-southeast1.firebasedatabase.app/grocery.json',{
        method : 'POST',
        headers : {'Content-Type' : 'application/json'},
        body : JSON.stringify(groceryDetails)
    })
}

async function getData(){
    let res = await fetch('https://grocery-list-manager-e8061-default-rtdb.asia-southeast1.firebasedatabase.app/grocery.json')
    let data = await res.json()

    // if(!data){
    //     alert('no data found')
    //     return;
    // }

    return Object.entries(data).map(([id,grocery])=>({id,...grocery}))
}

async function displayData() {
    let data = await getData()
    
    // if(!data){
    //     alert('no data found')
    //     return
    // }

    let container = document.getElementById('grocery_container')
    // container.innerHTML = ''

    data.forEach((grocery)=>{
        let card = document.createElement('div')
        card.className = 'card'

        card.innerHTML =  `
        


        `
    })
}
displayData()

