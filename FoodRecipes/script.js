// Select all dessert images
const images = document.querySelectorAll('.Desert-pics img, .breakfast-pics img' );
const modal = document.getElementById('modal');
const modalReceipt = document.getElementById('modal-receipt');
const closeBtn = document.querySelector('.close-btn');

// Add click events to images
images.forEach(img => {
  img.addEventListener('click', () => {
    const item = img.getAttribute('data-item');
    showModal(item);
  });
});

// Function to show modal
function showModal(item) {
  modalReceipt.innerHTML = `<h3>🧾 Receipt</h3><p>${item}</p><p>Thank you for trying our luxurious reciepts!✅</p>`;
  modal.style.display = 'block';
}

// Close modal when clicking X
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Close modal if clicking outside content
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

