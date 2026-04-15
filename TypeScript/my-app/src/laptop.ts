export async function populateLaptops(element: HTMLElement) {

    // Fetch laptops from API
    const response = await fetch('http://localhost:3434/laptops')
    const laptops = await response.json()

    // Build table HTML
    let html = `
    <table border="1" cellpadding="8" cellspacing="0">
      <thead>
        <tr>
          <th>ID</th>
          <th>Brand</th>
          <th>Model</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>
  `

    // Loop through laptops
    laptops.forEach((laptop: any) => {
        html += `
      <tr>
        <td>${laptop.id}</td>
        <td>${laptop.brand}</td>
        <td>${laptop.model}</td>
        <td>₹${laptop.price.toLocaleString()}</td>
      </tr>
    `
    })

    html += `</tbody></table>`

    // Inject into element
    element.innerHTML = html
}