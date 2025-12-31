import Styles from './PricingPlans.module.css' 

function PricingPlans(){
    return(
        <div className={Styles.card}>
            <h3>Pricing Plan</h3>
            <div className={Styles.cards}>
            <div className={Styles.card1}>
                <h4>Basic</h4>
                <h2>$499/month</h2>
                <ul>
                    <li>✔︎ 1 User</li>
                    <li>✔︎ 5 Projects</li>
                    <li>✔︎ Email Support</li>
                </ul>
                <button>Choose Plan</button>
            </div>
            <div className='card2'>
                <p className={Styles.p}>Most Popular</p>
                <h4>Standard</h4>
                <h2>$999/month</h2>
                <ul>
                    <li>✔︎ 5 Users</li>
                    <li>✔︎ 20 Projects</li>
                    <li>✔︎ Priority Support</li>
                </ul>
                <button>Choose Plan</button>
            </div>
            <div className={Styles.card1}>
                <h4>Premium</h4>
                <h2>$1499/month</h2>
                <ul>
                    <li>✔︎ Unlimited Users</li>
                    <li>✔︎ Unlimited Projects</li>
                    <li>✔︎ 24/7 Support</li>
                </ul>
                <button>Choose Plan</button>
            </div>
            </div>
        </div>
    );
}

export default PricingPlans 