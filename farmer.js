let farmers = [];
let editFarmerIndex = null;

// Open Add
function openAddFarmer(){
  editFarmerIndex = null;
  farmerModalTitle.innerText = "Add Farmer";

  farmerName.value="";
  farmerPhone.value="";
  farmerVillage.value="";

  new bootstrap.Modal(farmerModal).show();
}

// Save
function saveFarmer(){
    let name = farmerName.value;
    let phone = farmerPhone.value;
    let village = farmerVillage.value;
  
    if(name=="" || phone=="" || village==""){
      alert("Fill all fields");
      return;
    }
  
    if(editFarmerIndex === null){
      farmers.push({name,phone,village});
    }else{
      farmers[editFarmerIndex] = {name,phone,village};
    }
  
    displayFarmers();
  
    let modal = bootstrap.Modal.getOrCreateInstance(
      document.getElementById("farmerModal")
    );
    modal.hide();
  }
  


// Display
function displayFarmers(){
  farmerTable.innerHTML="";

  farmers.forEach((f,index)=>{
    farmerTable.innerHTML += `
      <tr>
        <td>${f.name}</td>
        <td>${f.phone}</td>
        <td>${f.village}</td>
        <td>
          <button class="btn btn-sm btn-primary" onclick="editFarmer(${index})">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteFarmer(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

// Edit
function editFarmer(index){
  editFarmerIndex=index;

  farmerModalTitle.innerText="Edit Farmer";
  farmerName.value=farmers[index].name;
  farmerPhone.value=farmers[index].phone;
  farmerVillage.value=farmers[index].village;

  new bootstrap.Modal(farmerModal).show();
}

// Delete
function deleteFarmer(index){
  if(confirm("Delete this farmer?")){
    farmers.splice(index,1);
    displayFarmers();
  }
}
