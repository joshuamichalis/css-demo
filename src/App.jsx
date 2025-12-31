import Header from './components/Header.jsx';
import Description from './components/Description.jsx';
import PricingPlans from './components/PricingPlans.jsx';
import PlanComparision from './components/PlanComparison.jsx';
import Footer from './components/Footer.jsx';
function App(){
  return(
    <div>
      <Header></Header>
      <Description></Description>
      <PricingPlans></PricingPlans>
      <PlanComparision></PlanComparision>
      <Footer></Footer>
    </div>
  );
}

export default App