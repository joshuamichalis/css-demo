function PlanComparision(){
    return(
        <table border={1}>
            <tr>
                <th colSpan={4}>Plan Comparison</th>
            </tr>
            <tr>
                <th>Features</th>
                <th>Basic</th>
                <th>Standard</th>
                <th>Premium</th>
            </tr>
            <tr>
                <td>Users</td>
                <td>1</td>
                <td>5</td>
                <td>Unlimited</td>
            </tr>
            <tr>
                <td>Projects</td>
                <td>5</td>
                <td>20</td>
                <td>Unlimited</td>
            </tr>
            <tr>
                <td>Support</td>
                <td>Email</td>
                <td>Priority</td>
                <td>24/7</td>
            </tr>

        </table>
    );
}
export default PlanComparision