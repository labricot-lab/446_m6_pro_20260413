document.addEventListener("DOMContentLoaded", () => {

  const buttons = document.querySelectorAll('.add-cart');

  buttons.forEach((btn, index) => {
    btn.addEventListener('click', () => {

      fetch('/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id: index + 1 })  // sending item id
      })
      .then(res => res.json())
      .then(data => {   
        if (data && data.cart) {
          alert(`Added to cart: ${data.cart.length} item(s)`);
        } else {
          alert("Cart data is missing or invalid");
          console.error("Invalid response data:", data);
        }
      })
      .catch(err => console.error(err));

    });
  });

});
