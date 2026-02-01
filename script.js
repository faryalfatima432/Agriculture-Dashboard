// const menuBtn = document.getElementById("menuBtn");
// const sidebar = document.getElementById("sidebar");

// menuBtn.addEventListener("click", () => {
//   sidebar.classList.toggle("hide");
// });
// // Sample Data
// let crops = ["Wheat", "Rice", "Corn"];
// let farms = ["Farm A", "Farm B"];
// let farmers = ["Ali", "Ahmed", "Sara"];
// let yieldTotal = 1200;

// // Display Data
// document.getElementById("totalCrops").innerText = crops.length;
// document.getElementById("totalFarms").innerText = farms.length;
// document.getElementById("totalFarmers").innerText = farmers.length;
// document.getElementById("totalYield").innerText = yieldTotal;
// Sidebar toggle
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
  // For desktop: collapse sidebar
  if (window.innerWidth > 768) {
    sidebar.classList.toggle("hide");
  } else {
    // For mobile: show/hide sidebar
    sidebar.classList.toggle("show");
  }
});
// Load page in iframe and highlight active menu
function loadPage(page) {
  document.getElementById('contentFrame').src = page;
  const items = document.querySelectorAll('.sidebar-item');
  items.forEach(i => i.classList.remove('active'));
  event.currentTarget.classList.add('active');

  // Close sidebar on mobile after click
  if (window.innerWidth <= 768) {
    sidebar.classList.remove('show');
  }
}
