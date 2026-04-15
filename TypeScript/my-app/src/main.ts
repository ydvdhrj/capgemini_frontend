import './style.css'
import { setupCounter } from './counter.ts'
import { populateLaptops } from './laptop.ts'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<section id="center">
    <h1>Get started</h1>
  <button id="counter" type="button" class="counter"></button>
  <table id="laptops"></table>
</section>
`

setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)

populateLaptops(document.querySelector<HTMLTableElement>('#laptops')!)

function getdata(): Promise<any> | string {
  var data = localStorage.getItem('mydata')
  if (data) return data;
  return fetch('http://localhost:3434/laptops')
}

function showdata() {
  var data = getdata()

  if (typeof data === 'string') {
    //  data is from localStorage
    console.log(`from local storage data ${data}`)
    const jsonObj = JSON.parse(data)
    console.log(jsonObj)

  } else {
    // data is a Promise (from fetch)
    data
      .then(res => res.json())
      .then((jsonObj) => {
        console.log(`from server ${jsonObj}`)
        localStorage.setItem('mydata', JSON.stringify(jsonObj))
      })
      .catch(err => console.error('Fetch error:', err))
  }
}

showdata()
