const myNav = document.querySelector('#product-nav')
const myDisplay = document.querySelector('#product-display')


// fetch the local JSON product catalog
fetch('js/products.json')
    .then((response) => response.json())
    .then((products) => {
        console.log(products)
        buildNav(products)
        // show the first product on page load
        displayProduct(products[0])
        myNav.querySelectorAll('.nav-btn')[0].classList.add('active')
    })


// build a nav button for each product
function buildNav(products) {
    for (let i = 0; i < products.length; i++) {
        const btn = document.createElement('button')
        btn.textContent = products[i].name
        btn.className = 'nav-btn'

        btn.addEventListener('click', () => {
            // remove active from all buttons, then set on clicked
            myNav.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'))
            btn.classList.add('active')
            displayProduct(products[i])
        })

        myNav.appendChild(btn)
    }
}
// comment

// display the full details for one product
function displayProduct(product) {
    // clear previous content
    myDisplay.textContent = ''

    const card = document.createElement('article')
    card.className = 'product-card'

    // product image
    const img = document.createElement('img')
    img.src = `images/${product.id}.png`
    img.alt = product.name
    img.className = 'product-img'
    card.appendChild(img)

    // info section
    const info = document.createElement('div')
    info.className = 'product-info'

    const name = document.createElement('h2')
    name.textContent = product.name
    info.appendChild(name)

    const price = document.createElement('p')
    price.className = 'product-price'
    price.textContent = `$${product.price.toLocaleString()}`
    info.appendChild(price)

    const brand = document.createElement('p')
    brand.textContent = `Brand: ${product.brand}`
    info.appendChild(brand)

    const type = document.createElement('p')
    type.textContent = `Type: ${product.type}`
    info.appendChild(type)

    const polar = document.createElement('p')
    polar.textContent = `Polar Pattern: ${product.polar_pattern}`
    info.appendChild(polar)

    const connection = document.createElement('p')
    connection.textContent = `Connection: ${product.connection}`
    info.appendChild(connection)

    const freq = document.createElement('p')
    freq.textContent = `Frequency Response: ${product.frequency_response}`
    info.appendChild(freq)

    // uses array — rendered as a labeled list
    const usesLabel = document.createElement('p')
    usesLabel.className = 'uses-label'
    usesLabel.textContent = 'Best For:'
    info.appendChild(usesLabel)

    const usesList = document.createElement('ul')
    usesList.className = 'uses-list'
    product.uses.forEach((use) => {
        const li = document.createElement('li')
        li.textContent = use
        usesList.appendChild(li)
    })
    info.appendChild(usesList)

    card.appendChild(info)
    myDisplay.appendChild(card)
}
