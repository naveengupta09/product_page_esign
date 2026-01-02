// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function() {
  const productImg = document.getElementById("product-img");
  const btns = document.getElementsByClassName("btn");
  const addToCartBtn = document.querySelector("button[type='button']");

  const images = [
    "image/image1.png",
    "image/image2.png",
    "image/image3.png"
  ];

  // Image gallery functionality
  if (productImg && btns.length > 0) {
    Array.from(btns).forEach((btn, index) => {
      btn.addEventListener("click", function() {
        if (index < images.length) {
          productImg.src = images[index];
          
          // Remove active class from all buttons
          Array.from(btns).forEach((b) => b.classList.remove("active"));
          // Add active class to clicked button
          this.classList.add("active");
        }
      });
    });
  }

  // Add to cart button click feedback
  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", function() {
      const originalText = this.textContent;
      this.textContent = "Added! ✓";
      this.style.background = "linear-gradient(135deg, #00d874 0%, #00b960 100%)";

      setTimeout(() => {
        this.textContent = originalText;
        this.style.background = "";
      }, 2000);
    });
  }
});
