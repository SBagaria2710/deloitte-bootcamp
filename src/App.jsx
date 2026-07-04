import ShoppingCart from './components/ShoppingCart'
// import EmployeeDirectory from './components/EmployeeDirectory'
import { sampleCartItems } from './data/sampleData'
// import { sampleEmployees } from './data/sampleData'
import './App.css'

function App() {
  return (
    <section id="center">
      <ShoppingCart initialItems={sampleCartItems} />

      {/* Section 4: uncomment when you reach the Employee Directory walkthrough */}
      {/* <EmployeeDirectory employees={sampleEmployees} /> */}
    </section>
  )
}

export default App
