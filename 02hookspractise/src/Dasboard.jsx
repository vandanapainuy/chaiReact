import withAuth from "./HOC/withAuth";
import withDarkMode from "./HOC/withDarkMode";

function Dashboard (){

    return (
        <>
        <h2>Hello Dashboard!!</h2>
        </>
    )
}
const AuthDashboard = withDarkMode(withAuth(Dashboard));

export default AuthDashboard;